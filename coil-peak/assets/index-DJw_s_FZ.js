var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var c=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}function y(){}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)},y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var ee=b.prototype=new y;ee.constructor=b,g(ee,v.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var x={H:null,A:null,T:null,S:null},S=Object.prototype.hasOwnProperty;function re(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=function(e,t){return re(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=se(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(function(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var C=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ue(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,C)}catch(e){C(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function de(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ue(de.bind(null,e))}var fe={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=fe,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=de,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!S.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return re(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)S.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return re(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ue,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),u=e(((e,t)=>{t.exports=c()})),f=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ae());else{var t=n(l);t!==null&&ce(ee,t.startTime-e)}}}var te=!1,ne=-1,x=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<x)}function ie(){if(g=!1,te){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():te=!1}}}var ae;if(typeof y==`function`)ae=function(){y(ie)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=ie,ae=function(){se.postMessage(null)}}else ae=function(){_(ie,0)};function ce(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):x=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,ce(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ae()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=f()})),a=e((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),n=u(),r=o();function a(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function s(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function c(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function l(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function d(e){if(s(e)!==e)throw Error(a(188))}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=f(e))!==null)return t;e=e.sibling}return null}function p(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function m(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function h(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function g(e){var t=[null,null],n=m(e);return n===null||_(t,e,n.child,{foundSelf:!1}),t}function _(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&_(e,t,n.child,r))return!0;n=n.sibling}return!1}function v(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(a(559))}}var y=null,b=null;function ee(e,t,n){return e===n||e===t&&(y=e,!0)}function te(e,t,n){return e===n?(b=e,!1):e===t&&(b!==null&&(y=e),!0)}function ne(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function x(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,re=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),ue=Symbol.for(`react.forward_ref`),de=Symbol.for(`react.suspense`),fe=Symbol.for(`react.suspense_list`),pe=Symbol.for(`react.memo`),me=Symbol.for(`react.lazy`),he=Symbol.for(`react.activity`),ge=Symbol.for(`react.legacy_hidden`),_e=Symbol.for(`react.memo_cache_sentinel`),ve=Symbol.for(`react.view_transition`),ye=Symbol.for(`react.recoverable`),be=Symbol.iterator;function xe(e){return typeof e!=`object`||!e?null:typeof(e=be&&e[be]||e[`@@iterator`])==`function`?e:null}var Se=Symbol.for(`react.client.reference`);function Ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case de:return`Suspense`;case fe:return`SuspenseList`;case he:return`Activity`;case ve:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case C:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case ue:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case pe:return(t=e.displayName||null)===null?Ce(e.type)||`Memo`:t;case me:t=e._payload,e=e._init;try{return Ce(e(t))}catch{}}return null}var we=Array.isArray,w=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Te={pending:!1,data:null,method:null,action:null},Ee=[],et=-1;function tt(e){return{current:e}}function E(e){0>et||(e.current=Ee[et],Ee[et]=null,et--)}function D(e,t){et++,Ee[et]=e.current,e.current=t}var nt=tt(null),rt=tt(null),it=tt(null),at=tt(null);function ot(e,t){switch(D(it,t),D(rt,e),D(nt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?g6(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=g6(t),e=_6(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}E(nt),D(nt,e)}function st(){E(nt),E(rt),E(it)}function ct(e){var t=e.memoizedState;t!==null&&(Cx._currentValue=t.memoizedState,D(at,e)),t=nt.current;var n=_6(t,e.type);t!==n&&(D(rt,e),D(nt,n))}function lt(e){rt.current===e&&(E(nt),E(rt)),at.current===e&&(E(at),Cx._currentValue=Te)}var ut,dt;function ft(e){if(ut===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ut=t&&t[1]||``,dt=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ut+e+dt}var pt=!1;function mt(e,t){if(!e||pt)return``;pt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{pt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ft(n):``}function ht(e,t){switch(e.tag){case 26:case 27:case 5:return ft(e.type);case 16:return ft(`Lazy`);case 13:return e.child!==t&&t!==null?ft(`Suspense Fallback`):ft(`Suspense`);case 19:return ft(`SuspenseList`);case 0:case 15:return mt(e.type,!1);case 11:return mt(e.type.render,!1);case 1:return mt(e.type,!0);case 31:return ft(`Activity`);case 30:return ft(`ViewTransition`);default:return``}}function gt(e){try{var t=``,n=null;do t+=ht(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var _t=Object.prototype.hasOwnProperty,vt=t.unstable_scheduleCallback,yt=t.unstable_cancelCallback,bt=t.unstable_shouldYield,xt=t.unstable_requestPaint,St=t.unstable_now,Ct=t.unstable_getCurrentPriorityLevel,wt=t.unstable_ImmediatePriority,Tt=t.unstable_UserBlockingPriority,Et=t.unstable_NormalPriority,en=t.unstable_LowPriority,tn=t.unstable_IdlePriority,nn=t.log,rn=t.unstable_setDisableYieldValue,an=null,on=null;function sn(e){if(typeof nn==`function`&&rn(e),on&&typeof on.setStrictMode==`function`)try{on.setStrictMode(an,e)}catch{}}var cn=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(ln(e)/un|0)|0},ln=Math.log,un=Math.LN2,dn=256,fn=262144,pn=4194304;function mn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function hn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=mn(n)):i=mn(o):i=mn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=mn(n)):i=mn(o):i=mn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function gn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _n(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-cn(n),i=1<<r;t|=e[r],n&=~i}return t}function vn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function yn(){var e=pn;return!((pn<<=1)&62914560)&&(pn=4194304),e}function bn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Sn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-cn(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Cn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-cn(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function wn(e,t){var n=t&-t;return((n=n&42?1:Tn(n))&(e.suspendedLanes|t))===0?n:0}function Tn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function En(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function er(){var e=T.p;return e===0?(e=window.event)===void 0?32:u5(e.type):e}function tr(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var nr=Math.random().toString(36).slice(2),rr=`__reactFiber$`+nr,ir=`__reactProps$`+nr,ar=`__reactContainer$`+nr,or=`__reactEvents$`+nr,sr=`__reactListeners$`+nr,cr=`__reactHandles$`+nr,lr=`__reactResources$`+nr,ur=`__reactMarker$`+nr,dr=`__reactLoad$`+nr;function fr(e){delete e[rr],delete e[ir],delete e[sr],delete e[cr]}function pr(e){var t;if(t=e[rr])return t;for(var n=e.parentNode;n;){if(t=n[ar]||n[rr]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=m8(e);e!==null;){if(n=e[rr])return n;e=m8(e)}return t}e=n,n=e.parentNode}return null}function mr(e){if(e=e[rr]||e[ar]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function hr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(a(33))}function gr(e){var t=e[lr];return t||=e[lr]={hoistableStyles:new Map,hoistableScripts:new Map}}function O(e){e[ur]=!0}function _r(e){e[dr]=void 0}var vr=new Set,yr={};function br(e,t){xr(e,t),xr(e+`Capture`,t)}function xr(e,t){for(yr[e]=t,e=0;e<t.length;e++)vr.add(t[e])}var Sr=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Cr={},wr={},k=!1;function Tr(){var e=k;return k=!1,e}function Er(e,t,n){if(_t.call(wr,t)||!_t.call(Cr,t)&&(Sr.test(t)?wr[t]=!0:(Cr[t]=!0,0))){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function ei(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function ti(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function ni(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ri(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ii(e){if(!e._valueTracker){var t=ri(e)?`checked`:`value`;e._valueTracker=function(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e,t,``+e[t])}}function ai(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ri(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var oi=/[\n"\\]/g;function si(e){return e.replace(oi,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function ci(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+ni(t)):e.value!==``+ni(t)&&(e.value=``+ni(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):ui(e,ni(n)):o===`number`&&e.value==t?ui(e,ni(e.value)):ui(e,ni(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+ni(s):e.removeAttribute(`name`)}function li(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ii(e);return}n=n==null?``:``+ni(n),t=t==null?n:``+ni(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ii(e)}function ui(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function di(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ni(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function fi(e,t,n){t!=null&&((t=``+ni(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+ni(n)}function pi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(a(92));if(we(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}t=n??=``}n=ni(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ii(e)}function mi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var hi=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function gi(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||hi.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function _i(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(a(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,k=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(gi(e,i,r),k=!0)}else for(var o in t)t.hasOwnProperty(o)&&gi(e,o,t[o])}function vi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var yi=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),bi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function xi(e){return bi.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Si(){}var Ci=null;function wi(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ti=null,Ei=null;function ea(e){var t=mr(e);if(t&&(e=t.stateNode)){var n=e[ir]||null;switch(e=t.stateNode,t.type){case`input`:if(ci(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+si(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[ir]||null;if(!i)throw Error(a(90));ci(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&ai(r)}break;case`textarea`:fi(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&di(e,!!n.multiple,t,!1)}}}var ta=!1;function na(e,t,n){if(ta)return e(t,n);ta=!0;try{return e(t)}finally{if(ta=!1,(Ti!==null||Ei!==null)&&(T2(),Ti&&(t=Ti,e=Ei,Ei=Ti=null,ea(t),e)))for(t=0;t<e.length;t++)ea(e[t])}}function ra(e,t){var n=e.stateNode;if(n===null)return null;var r=n[ir]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(a(231,t,typeof n));return n}var ia=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,aa=!1;if(ia)try{var oa={};Object.defineProperty(oa,"passive",{get:function(){aa=!0}}),window.addEventListener(`test`,oa,oa),window.removeEventListener(`test`,oa,oa)}catch{aa=!1}var sa=null,ca=null,la=null;function ua(){if(la)return la;var e,t=ca,n=t.length,r,i=`value`in sa?sa.value:sa.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return la=i.slice(e,1<r?1-r:void 0)}function da(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function fa(){return!0}function pa(){return!1}function ma(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?fa:pa,this.isPropagationStopped=pa,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=fa)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=fa)},persist:function(){},isPersistent:fa}),t}var ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ga=ma(ha),_a=S({},ha,{view:0,detail:0}),va=ma(_a),ya,ba,xa,Sa=S({},_a,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:oo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==xa&&(xa&&e.type===`mousemove`?(ya=e.screenX-xa.screenX,ba=e.screenY-xa.screenY):ba=ya=0,xa=e),ya)},movementY:function(e){return`movementY`in e?e.movementY:ba}}),Ca=ma(Sa),wa=ma(S({},Sa,{dataTransfer:0})),Ta=ma(S({},_a,{relatedTarget:0})),Ea=ma(S({},ha,{animationName:0,elapsedTime:0,pseudoElement:0})),eo=ma(S({},ha,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),to=ma(S({},ha,{data:0})),no={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},ro={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},io={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ao(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=io[e])?!!t[e]:!1}function oo(){return ao}var so=ma(S({},_a,{key:function(e){if(e.key){var t=no[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=da(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?ro[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:oo,charCode:function(e){return e.type===`keypress`?da(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?da(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),co=ma(S({},Sa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),lo=ma(S({},ha,{submitter:0})),uo=ma(S({},_a,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:oo})),fo=ma(S({},ha,{propertyName:0,elapsedTime:0,pseudoElement:0})),po=ma(S({},Sa,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),mo=ma(S({},ha,{newState:0,oldState:0,source:0})),ho=[9,13,27,32],go=ia&&`CompositionEvent`in window,_o=null;ia&&`documentMode`in document&&(_o=document.documentMode);var vo=ia&&`TextEvent`in window&&!_o,yo=ia&&(!go||_o&&8<_o&&11>=_o),bo=` `,xo=!1;function So(e,t){switch(e){case`keyup`:return ho.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Co(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var wo=!1,To={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Eo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!To[e.type]:t===`textarea`}function es(e,t,n,r){Ti?Ei?Ei.push(r):Ei=[r]:Ti=r,t=t6(t,`onChange`),0<t.length&&(n=new ga(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var ts=null,ns=null;function rs(e){x3(e,0)}function is(e){if(ai(hr(e)))return e}function as(e,t){if(e===`change`)return t}var os=!1;if(ia){var ss;if(ia){var cs=`oninput`in document;if(!cs){var ls=document.createElement(`div`);ls.setAttribute(`oninput`,`return;`),cs=typeof ls.oninput==`function`}ss=cs}else ss=!1;os=ss&&(!document.documentMode||9<document.documentMode)}function us(){ts&&(ts.detachEvent(`onpropertychange`,ds),ns=ts=null)}function ds(e){if(e.propertyName===`value`&&is(ns)){var t=[];es(t,ns,e,wi(e)),na(rs,t)}}function fs(e,t,n){e===`focusin`?(us(),ts=t,ns=n,ts.attachEvent(`onpropertychange`,ds)):e===`focusout`&&us()}function ps(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return is(ns)}function ms(e,t){if(e===`click`)return is(t)}function hs(e,t){if(e===`input`||e===`change`)return is(t)}var gs=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function _s(e,t){if(gs(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!_t.call(t,i)||!gs(e[i],t[i]))return!1}return!0}function vs(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ys(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bs(e,t){var n=ys(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ys(n)}}function xs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?xs(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ss(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=vs(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=vs(e.document)}return t}function Cs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ws=ia&&`documentMode`in document&&11>=document.documentMode,Ts=null,Es=null,ec=null,tc=!1;function nc(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;tc||Ts==null||Ts!==vs(r)||(r=Ts,`selectionStart`in r&&Cs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ec&&_s(ec,r)||(ec=r,r=t6(Es,`onSelect`),0<r.length&&(t=new ga(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Ts)))}function rc(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ic={animationend:rc(`Animation`,`AnimationEnd`),animationiteration:rc(`Animation`,`AnimationIteration`),animationstart:rc(`Animation`,`AnimationStart`),transitionrun:rc(`Transition`,`TransitionRun`),transitionstart:rc(`Transition`,`TransitionStart`),transitioncancel:rc(`Transition`,`TransitionCancel`),transitionend:rc(`Transition`,`TransitionEnd`)},ac={},oc={};ia&&(oc=document.createElement(`div`).style,`AnimationEvent`in window||(delete ic.animationend.animation,delete ic.animationiteration.animation,delete ic.animationstart.animation),`TransitionEvent`in window||delete ic.transitionend.transition);function sc(e){if(ac[e])return ac[e];if(!ic[e])return e;var t=ic[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in oc)return ac[e]=t[n];return e}var cc=sc(`animationend`),lc=sc(`animationiteration`),uc=sc(`animationstart`),dc=sc(`transitionrun`),fc=sc(`transitionstart`),pc=sc(`transitioncancel`),mc=sc(`transitionend`),hc=new Map,gc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);gc.push(`scrollEnd`);function _c(e,t){hc.set(e,t),br(t,[e])}var vc=0;function yc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=o2.identifierPrefix;var n=vc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function bc(e){if(e==null||typeof e==`string`)return e;var t=null,n=m2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function xc(e,t){return e=bc(e),(t=bc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var Sc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Cc=[],wc=0,Tc=0;function Ec(){for(var e=wc,t=Tc=wc=0;t<e;){var n=Cc[t];Cc[t++]=null;var r=Cc[t];Cc[t++]=null;var i=Cc[t];Cc[t++]=null;var a=Cc[t];if(Cc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&rl(n,i,a)}}function el(e,t,n,r){Cc[wc++]=e,Cc[wc++]=t,Cc[wc++]=n,Cc[wc++]=r,Tc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function tl(e,t,n,r){return el(e,t,n,r),il(e)}function nl(e,t){return el(e,null,null,t),il(e)}function rl(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-cn(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function il(e){if(50<h2)throw h2=0,g2=null,Error(a(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var al={};function ol(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function sl(e,t,n,r){return new ol(e,t,n,r)}function cl(e){return!(!(e=e.prototype)||!e.isReactComponent)}function ll(e,t){var n=e.alternate;return n===null?(n=sl(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ul(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function dl(e,t,n,r,i,o){var s=0;if(typeof(r=e)==`function`)cl(r)&&(s=1);else if(typeof r==`string`)s=function(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}(e,n,nt.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case he:return e=sl(31,n,t,i),e.elementType=he,e.lanes=o,e;case oe:return fl(n.children,i,o,t);case se:s=8,i|=24;break;case ce:return e=sl(12,n,t,i|2),e.elementType=ce,e.lanes=o,e;case de:return e=sl(13,n,t,i),e.elementType=de,e.lanes=o,e;case fe:return e=sl(19,n,t,i),e.elementType=fe,e.lanes=o,e;case ge:case ve:return e=i|32,e=sl(30,n,t,e),e.elementType=ve,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case C:s=10;break e;case le:s=9;break e;case ue:s=11;break e;case pe:s=14;break e;case me:s=16,r=null;break e}s=29,n=Error(a(130,e===null?`null`:typeof e,``)),r=null}return t=sl(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function fl(e,t,n,r){return e=sl(7,e,r,t),e.lanes=n,e}function pl(e,t,n){return e=sl(6,e,null,t),e.lanes=n,e}function ml(e){var t=sl(18,null,null,0);return t.stateNode=e,t}function hl(e,t,n){return t=sl(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var gl=new WeakMap;function _l(e,t){if(typeof e==`object`&&e){var n=gl.get(e);return n===void 0?(t={value:e,source:t,stack:gt(t)},gl.set(e,t),t):n}return{value:e,source:t,stack:gt(t)}}var vl=[],yl=0,bl=null,xl=0,Sl=[],Cl=0,wl=null,Tl=1,El=``;function eu(e,t){vl[yl++]=xl,vl[yl++]=bl,bl=e,xl=t}function tu(e,t,n){Sl[Cl++]=Tl,Sl[Cl++]=El,Sl[Cl++]=wl,wl=e;var r=Tl;e=El;var i=32-cn(r)-1;r&=~(1<<i),n+=1;var a=32-cn(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Tl=1<<32-cn(t)+i|n<<i|r,El=a+e}else Tl=1<<a|n<<i|r,El=e}function nu(e){e.return!==null&&(eu(e,1),tu(e,1,0))}function ru(e){for(;e===bl;)bl=vl[--yl],vl[yl]=null,xl=vl[--yl],vl[yl]=null;for(;e===wl;)wl=Sl[--Cl],Sl[Cl]=null,El=Sl[--Cl],Sl[Cl]=null,Tl=Sl[--Cl],Sl[Cl]=null}function iu(e,t){Sl[Cl++]=Tl,Sl[Cl++]=El,Sl[Cl++]=wl,Tl=t.id,El=t.overflow,wl=e}var A=null,j=null,M=!1,au=null,ou=!1,su=Error(a(519));function cu(e){throw mu(_l(Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),su}function lu(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[rr]=e,t[ir]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<y3.length;n++)Q(y3[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),li(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),pi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||s6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Si),t=!0):t=!1,t||cu(e,!0)}function uu(e){for(A=e.return;A;)switch(A.tag){case 5:case 31:case 13:ou=!1;return;case 27:case 3:ou=!0;return;default:A=A.return}}function du(e){if(e!==A)return!1;if(!M)return uu(e),M=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||y6(e.type,e.memoizedProps)),n=!n),n&&j&&cu(e),uu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(317));j=p8(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(317));j=p8(e)}else t===27?(t=j,eb(e.type)?(e=f8,f8=null,j=e):j=t):j=A?d8(e.stateNode.nextSibling):null;return!0}function fu(){j=A=null,M=!1}function pu(){var e=au;return e!==null&&(Ey===null?Ey=e:Ey.push.apply(Ey,e),au=null),e}function mu(e){au===null?au=[e]:au.push(e)}var hu=tt(null),gu=null,_u=null;function vu(e,t,n){D(hu,t._currentValue),t._currentValue=n}function yu(e){e._currentValue=hu.current,E(hu)}function bu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function xu(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var s=i.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),bu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(i.tag===18){if((s=i.return)===null)throw Error(a(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),bu(s,n,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,(s=i.alternate)!==null&&(s.lanes|=n),bu(i.return,n,e),s=i.child,s=s===null?null:s.sibling):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if((i=s.sibling)!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function Su(e,t,n,r){e=null;for(var i=t,o=!1;i!==null;){if(!o){if(i.flags&524288)o=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(a(387));if((s=s.memoizedProps)!==null){var c=i.type;gs(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===at.current){if((s=i.alternate)===null)throw Error(a(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[Cx]:e.push(Cx))}i=i.return}return e!==null&&xu(t,e,n,r),t.flags|=262144,e!==null}function Cu(e){for(e=e.firstContext;e!==null;){if(!gs(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function wu(e){gu=e,_u=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function Tu(e){return ed(gu,e)}function Eu(e,t){return gu===null&&wu(e),ed(e,t)}function ed(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},_u===null){if(e===null)throw Error(a(308));_u=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else _u=_u.next=t;return n}var td=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},nd=t.unstable_scheduleCallback,rd=t.unstable_NormalPriority,N={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function id(){return{controller:new td,data:new Map,refCount:0}}function ad(e){e.refCount--,e.refCount===0&&nd(rd,function(){e.controller.abort()})}function od(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var sd=null,cd=null,ld=0,ud=0,dd=null;function fd(){if(--ld===0&&(sd=null,cd!==null)){dd!==null&&(dd.status=`fulfilled`);var e=cd;cd=null,ud=0,dd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function pd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var md=w.S;w.S=function(e,t){if(n2=St(),typeof t==`object`&&t&&typeof t.then==`function`&&function(e,t){if(cd===null){var n=cd=[];ld=0,ud=h3(),dd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ld++,t.then(fd,fd),t}(e,t),sd!==null)for(var n=n3;n!==null;)od(n,sd),n=n.next;if((n=e.types)!==null){for(var r=n3;r!==null;)od(r,n),r=r.next;if(ud!==0){(r=sd)===null&&(r=sd=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}md!==null&&md(e,t)};var hd=tt(null);function gd(){var e=hd.current;return e===null?G.pooledCache:e}function _d(e,t){t===null?D(hd,hd.current):D(hd,t.pool)}function vd(){var e=gd();return e===null?null:{parent:N._currentValue,pool:e}}var yd=Error(a(460)),bd=Error(a(474)),xd=Error(a(542)),Sd={then:function(){}};function Cd(e){return(e=e.status)===`fulfilled`||e===`rejected`}function wd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(Si,Si),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,tf(e),e===void 0&&!(`reason`in t)?Error(a(600)):e;default:if(typeof t.status==`string`)t.then(Si,Si);else{if((e=G)!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,tf(e),e}throw Ed=t,yd}}function Td(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ed=e,yd):e}}var Ed=null;function ef(){if(Ed===null)throw Error(a(459));var e=Ed;return Ed=null,e}function tf(e){if(e===yd||e===xd)throw Error(a(483))}var nf=null,rf=0;function af(e){var t=rf;return rf+=1,nf===null&&(nf=[]),wd(nf,e,t)}function of(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function sf(e,t){throw t.$$typeof===re?Error(a(525)):(e=Object.prototype.toString.call(t),Error(a(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function cf(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=ll(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t=t===null||t.tag!==6?pl(n,e.mode,r):i(t,n),t.return=e,t}function l(e,t,n,r){var a=n.type;return a===oe?(e=d(e,t,n.props.children,r,n.key),of(e,n),e):(t=t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===me&&Td(a)===t.type)?i(t,n.props):dl(n.type,n.key,n.props,null,e.mode,r),of(t,n),t.return=e,t)}function u(e,t,n,r){return t=t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?hl(n,e.mode,r):i(t,n.children||[]),t.return=e,t}function d(e,t,n,r,a){return t=t===null||t.tag!==7?fl(n,e.mode,r,a):i(t,n),t.return=e,t}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=pl(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=dl(t.type,t.key,t.props,null,e.mode,n),of(n,t),n.return=e,n;case ae:return t=hl(t,e.mode,n),t.return=e,t;case me:return t=Td(t),f(e,t,n)}if(we(t)||xe(t))return t=fl(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,af(t),n);if(t.$$typeof===C)return f(e,Eu(e,t),n);sf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case me:return n=Td(n),p(e,t,n,r)}if(we(n)||xe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,af(n),r);if(n.$$typeof===C)return p(e,t,Eu(e,n),r);sf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case me:return r=Td(r),m(e,t,n,r,i)}if(we(r)||xe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,af(r),i);if(r.$$typeof===C)return m(e,t,n,Eu(t,r),i);sf(t,r)}return null}function h(c,l,u,d){if(typeof u==`object`&&u&&u.type===oe&&u.key===null&&u.props.ref===void 0&&(u=u.props.children),typeof u==`object`&&u){switch(u.$$typeof){case ie:e:{for(var g=u.key;l!==null;){if(l.key===g){if((g=u.type)===oe){if(l.tag===7){n(c,l.sibling),d=i(l,u.props.children),of(d,u),d.return=c,c=d;break e}}else if(l.elementType===g||typeof g==`object`&&g&&g.$$typeof===me&&Td(g)===l.type){n(c,l.sibling),d=i(l,u.props),of(d,u),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=u.type===oe?fl(u.props.children,c.mode,d,u.key):dl(u.type,u.key,u.props,null,c.mode,d),of(d,u),d.return=c,c=d}return s(c);case ae:e:{for(g=u.key;l!==null;){if(l.key===g){if(l.tag===4&&l.stateNode.containerInfo===u.containerInfo&&l.stateNode.implementation===u.implementation){n(c,l.sibling),d=i(l,u.children||[]),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=hl(u,c.mode,d),d.return=c,c=d}return s(c);case me:return u=Td(u),h(c,l,u,d)}if(we(u))return function(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),M&&eu(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return M&&eu(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),M&&eu(i,h),l}(c,l,u,d);if(xe(u)){if(typeof(g=xe(u))!=`function`)throw Error(a(150));return u=g.call(u),function(i,s,c,l){if(c==null)throw Error(a(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),M&&eu(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(i,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return M&&eu(i,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,i,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),M&&eu(i,g),u}(c,l,u,d)}if(typeof u.then==`function`)return h(c,l,af(u),d);if(u.$$typeof===C)return h(c,l,Eu(c,u),d);sf(c,u)}return typeof u==`string`&&u!==``||typeof u==`number`||typeof u==`bigint`?(u=``+u,l!==null&&l.tag===6?(n(c,l.sibling),d=i(l,u)):(n(c,l),d=pl(u,c.mode,d)),d.return=c,c=d,s(c)):n(c,l)}return function(e,t,n,r){try{rf=0;var i=h(e,t,n,r);return nf=null,i}catch(t){if(t===yd||t===xd)throw t;var a=sl(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var lf=cf(!0),uf=cf(!1),df=!1;function ff(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function mf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function hf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=il(e),rl(e,null,n),t}return el(e,r,t,n),il(e)}function gf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cn(e,n)}}function _f(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var vf=!1;function yf(){if(vf){var e=dd;if(e!==null)throw e}}function bf(e,t,n,r){vf=!1;var i=e.updateQueue;df=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===ud&&(vf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=S({},d,f);break e;case 2:df=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),by|=o,e.lanes=o,e.memoizedState=d}}function xf(e,t){if(typeof e!=`function`)throw Error(a(191,e));e.call(t)}function Sf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)xf(n[e],t)}var Cf=tt(null),wf=tt(0);function Tf(e,t){e=yy,D(wf,e),D(Cf,t),yy=e|t.baseLanes}function Ef(){D(wf,yy),D(Cf,Cf.current)}function ep(){yy=wf.current,E(Cf),E(wf)}var tp=tt(null),np=null;function rp(e){var t=e.alternate;D(cp,cp.current&1),D(tp,e),np===null&&(t===null||Cf.current!==null||t.memoizedState!==null)&&(np=e)}function ip(e){D(cp,cp.current),D(tp,e),np===null&&(np=e)}function ap(e){e.tag===22?(D(cp,cp.current),D(tp,e),np===null&&(np=e)):op()}function op(){D(cp,cp.current),D(tp,tp.current)}function sp(e){E(tp),np===e&&(np=null),E(cp)}var cp=tt(0);function lp(e,t){D(tp,tp.current),D(cp,t)}function up(e){E(cp),E(tp),np===e&&(np=null)}function dp(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||c8(n)||l8(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var fp=0,P=null,F=null,I=null,pp=!1,mp=!1,hp=!1,gp=0,_p=0,vp=null,yp=0;function L(){throw Error(a(321))}function bp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!gs(e[n],t[n]))return!1;return!0}function xp(e,t,n,r,i,a){return fp=a,P=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?lg:ug,hp=!1,a=n(r,i),hp=!1,mp&&(a=Cp(t,n,r,i)),Sp(e),a}function Sp(e){w.H=cg;var t=F!==null&&F.next!==null;if(fp=0,I=F=P=null,pp=!1,_p=0,vp=null,t)throw Error(a(300));e===null||z||(e=e.dependencies)!==null&&Cu(e)&&(z=!0)}function Cp(e,t,n,r){P=e;var i=0;do{if(mp&&(vp=null),_p=0,mp=!1,25<=i)throw Error(a(301));if(i+=1,I=F=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}w.H=dg,o=t(n,r)}while(mp);return o}function wp(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?rm(t):t,e=e.useState()[0],(F===null?null:F.memoizedState)!==e&&(P.flags|=1024),t}function Tp(){var e=gp!==0;return gp=0,e}function Ep(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function em(e){if(pp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}pp=!1}fp=0,I=F=P=null,mp=!1,_p=gp=0,vp=null}function tm(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return I===null?P.memoizedState=I=e:I=I.next=e,I}function R(){if(F===null){var e=P.alternate;e=e===null?null:e.memoizedState}else e=F.next;var t=I===null?P.memoizedState:I.next;if(t!==null)I=t,F=e;else{if(e===null)throw P.alternate===null?Error(a(467)):Error(a(310));F=e,e={memoizedState:F.memoizedState,baseState:F.baseState,baseQueue:F.baseQueue,queue:F.queue,next:null},I===null?P.memoizedState=I=e:I=I.next=e}return I}function nm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function rm(e){var t=_p;return _p+=1,vp===null&&(vp=[]),e=wd(vp,e,t),t=P,(I===null?t.memoizedState:I.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?lg:ug),e}function im(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return rm(e);if(e.$$typeof===ye)return;if(e.$$typeof===C)return Tu(e)}throw Error(a(438,String(e)))}function am(e){var t=null,n=P.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=P.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=nm(),P.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=_e;return t.index++,n}function om(e,t){return typeof t==`function`?t(e):t}function sm(e){return cm(R(),F,e)}function cm(e,t,n){var r=e.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=n;var i=e.baseQueue,o=r.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}t.baseQueue=i=o,r.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(fp&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ud&&(d=!0);else if((fp&p)===p){u=u.next,p===ud&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,P.lanes|=p,by|=p;f=u.action,hp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,P.lanes|=f,by|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!gs(o,e.memoizedState)&&(z=!0,d&&(n=dd)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function lm(e){var t=R(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);gs(o,t.memoizedState)||(z=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function um(e,t,n){var r=P,i=R(),o=M;if(o){if(n===void 0)throw Error(a(407));n=n()}else n=t();var s=!gs((F||i).memoizedState,n);if(s&&(i.memoizedState=n,z=!0),i=i.queue,ch(pm.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||s||I!==null&&!!(I.memoizedState.tag&1),rh(e?9:8,{destroy:void 0},fm.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(a(349));o||fp&127||dm(r,t,n)}return n}function dm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=P.updateQueue)===null?(t=nm(),P.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function fm(e,t,n,r){t.value=n,t.getSnapshot=r,mm(t)&&hm(e)}function pm(e,t,n){return n(function(){mm(t)&&hm(e)})}function mm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!gs(e,n)}catch{return!0}}function hm(e){var t=nl(e,2);t!==null&&b2(t,e,2)}function gm(e){var t=tm();if(typeof e==`function`){var n=e;if(e=n(),hp){sn(!0);try{n()}finally{sn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:om,lastRenderedState:e},t}function _m(e,t,n,r){return e.baseState=n,cm(e,F,typeof r==`function`?r:om)}function vm(e,t,n,r,i){if(ag(e))throw Error(a(485));if((e=t.action)!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};w.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,ym(t,o)):(o.next=n.next,t.pending=n.next=o)}}function ym(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};o.types=a===null?null:a.types,w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),bm(e,t,s)}catch(n){Sm(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),bm(e,t,a)}catch(n){Sm(e,t,n)}}function bm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){xm(e,t,n)},function(n){return Sm(e,t,n)}):xm(e,t,n)}function xm(e,t,n){t.status=`fulfilled`,t.value=n,Cm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,ym(e,n)))}function Sm(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Cm(t),t=t.next;while(t!==r)}e.action=null}function Cm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function wm(e,t){return t}function Tm(e,t){if(M){var n=G.formState;if(n!==null){e:{var r=P;if(M){if(j){t:{for(var i=j,a=ou;i.nodeType!==8;)if(!a||(i=d8(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){j=d8(i.nextSibling),r=i.data===`F!`;break e}}cu(r)}r=!1}r&&(t=n[0])}}return n=tm(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wm,lastRenderedState:t},n.queue=r,n=ng.bind(null,P,r),r.dispatch=n,r=gm(!1),a=ig.bind(null,P,!1,r.queue),r=tm(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=vm.bind(null,P,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Em(e){return eh(R(),F,e)}function eh(e,t,n){if(t=cm(e,t,wm)[0],e=sm(om)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=rm(t)}catch(e){throw e===yd?xd:e}else r=t;t=R();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(P.flags|=2048,rh(9,{destroy:void 0},th.bind(null,i,n),null)),[r,a,e]}function th(e,t){e.action=t}function nh(e){var t=R(),n=F;if(n!==null)return eh(t,n,e);R(),t=t.memoizedState,n=R();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function rh(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=P.updateQueue)===null&&(t=nm(),P.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ih(){return R().memoizedState}function ah(e,t,n,r){var i=tm();P.flags|=e,i.memoizedState=rh(1|t,{destroy:void 0},n,r===void 0?null:r)}function oh(e,t,n,r){var i=R();r=r===void 0?null:r;var a=i.memoizedState.inst;F!==null&&r!==null&&bp(r,F.memoizedState.deps)?i.memoizedState=rh(t,a,n,r):(P.flags|=e,i.memoizedState=rh(1|t,a,n,r))}function sh(e,t){ah(8390656,8,e,t)}function ch(e,t){oh(2048,8,e,t)}function lh(e){var t=R().memoizedState;return function(e){P.flags|=4;var t=P.updateQueue;if(t===null)t=nm(),P.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}({ref:t,nextImpl:e}),function(){if(W&2)throw Error(a(440));return t.impl.apply(void 0,arguments)}}function uh(e,t){return oh(4,2,e,t)}function dh(e,t){return oh(4,4,e,t)}function fh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ph(e,t,n){n=n==null?null:n.concat([e]),oh(4,4,fh.bind(null,t,e),n)}function mh(){}function hh(e,t){var n=R();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&bp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function gh(e,t){var n=R();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&bp(t,r[1]))return r[0];if(r=e(),hp){sn(!0);try{e()}finally{sn(!1)}}return n.memoizedState=[r,t],r}function _h(e,t,n){return n===void 0||fp&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=v2(),P.lanes|=e,by|=e,n)}function vh(e,t,n,r){return gs(n,t)?n:Cf.current===null?!(fp&106)||fp&0x40000000&&!(q&261930)?(z=!0,e.memoizedState=n):(e=v2(),P.lanes|=e,by|=e,t):(e=_h(e,n,r),gs(e,t)||(z=!0),e)}function yh(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};s.types=o===null?null:o.types,w.T=s,ig(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?rg(e,t,pd(c,r),_2(e)):rg(e,t,r,_2(e))}catch(n){rg(e,t,{then:function(){},status:`rejected`,reason:n},_2())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function bh(){}function xh(e,t,n,r){if(e.tag!==5)throw Error(a(476));yh(e,Sh(e).queue,t,Te,n===null?bh:function(){return Ch(e),n(r)})}function Sh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Te,baseState:Te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:om,lastRenderedState:Te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:om,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function Ch(e){var t=Sh(e);t.next===null&&(t=e.alternate.memoizedState),rg(e,t.next.queue,{},_2())}function wh(){return Tu(Cx)}function Th(){return R().memoizedState}function Eh(){return R().memoizedState}function eg(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=_2();e=mf(n);var r=hf(t,e,n);r!==null&&(b2(r,t,n),gf(r,t,n)),t={cache:id()},e.payload=t;return}t=t.return}}function tg(e,t,n){var r=_2();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ag(e)?og(t,n):(n=tl(e,t,n,r))!==null&&(b2(n,e,r),sg(n,t,r))}function ng(e,t,n){rg(e,t,n,_2())}function rg(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ag(e))og(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,gs(s,o))return el(e,t,i,0),G===null&&Ec(),!1}catch{}if((n=tl(e,t,i,r))!==null)return b2(n,e,r),sg(n,t,r),!0}return!1}function ig(e,t,n,r){if(r={lane:2,revertLane:h3(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ag(e)){if(t)throw Error(a(479))}else(t=tl(e,n,r,2))!==null&&b2(t,e,2)}function ag(e){var t=e.alternate;return e===P||t!==null&&t===P}function og(e,t){mp=pp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function sg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cn(e,n)}}var cg={readContext:Tu,use:im,useCallback:L,useContext:L,useEffect:L,useImperativeHandle:L,useLayoutEffect:L,useInsertionEffect:L,useMemo:L,useReducer:L,useRef:L,useState:L,useDebugValue:L,useDeferredValue:L,useTransition:L,useSyncExternalStore:L,useId:L,useHostTransitionStatus:L,useFormState:L,useActionState:L,useOptimistic:L,useMemoCache:L,useCacheRefresh:L,useEffectEvent:L},lg={readContext:Tu,use:im,useCallback:function(e,t){return tm().memoizedState=[e,t===void 0?null:t],e},useContext:Tu,useEffect:sh,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ah(4194308,4,fh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ah(4194308,4,e,t)},useInsertionEffect:function(e,t){ah(4,2,e,t)},useMemo:function(e,t){var n=tm();t=t===void 0?null:t;var r=e();if(hp){sn(!0);try{e()}finally{sn(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=tm();if(n!==void 0){var i=n(t);if(hp){sn(!0);try{n(t)}finally{sn(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=tg.bind(null,P,e),[r.memoizedState,e]},useRef:function(e){var t=tm();return e={current:e},t.memoizedState=e},useState:function(e){e=gm(e);var t=e.queue,n=ng.bind(null,P,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:mh,useDeferredValue:function(e,t){return _h(tm(),e,t)},useTransition:function(){var e=gm(!1);return e=yh.bind(null,P,e.queue,!0,!1),tm().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=P,i=tm();if(M){if(n===void 0)throw Error(a(407));n=n()}else{if(n=t(),G===null)throw Error(a(349));q&127||dm(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,sh(pm.bind(null,r,o,e),[e]),r.flags|=2048,rh(9,{destroy:void 0},fm.bind(null,r,o,n,t),null),n},useId:function(){var e=tm(),t=G.identifierPrefix;if(M){var n=El,r=Tl;n=(r&~(1<<32-cn(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=gp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=yp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:wh,useFormState:Tm,useActionState:Tm,useOptimistic:function(e){var t=tm();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ig.bind(null,P,!0,n),n.dispatch=t,[e,t]},useMemoCache:am,useCacheRefresh:function(){return tm().memoizedState=eg.bind(null,P)},useEffectEvent:function(e){var t=tm(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(a(440));return n.impl.apply(void 0,arguments)}}},ug={readContext:Tu,use:im,useCallback:hh,useContext:Tu,useEffect:ch,useImperativeHandle:ph,useInsertionEffect:uh,useLayoutEffect:dh,useMemo:gh,useReducer:sm,useRef:ih,useState:function(){return sm(om)},useDebugValue:mh,useDeferredValue:function(e,t){return vh(R(),F.memoizedState,e,t)},useTransition:function(){var e=sm(om)[0],t=R().memoizedState;return[typeof e==`boolean`?e:rm(e),t]},useSyncExternalStore:um,useId:Th,useHostTransitionStatus:wh,useFormState:Em,useActionState:Em,useOptimistic:function(e,t){return _m(R(),F,e,t)},useMemoCache:am,useCacheRefresh:Eh,useEffectEvent:lh},dg={readContext:Tu,use:im,useCallback:hh,useContext:Tu,useEffect:ch,useImperativeHandle:ph,useInsertionEffect:uh,useLayoutEffect:dh,useMemo:gh,useReducer:lm,useRef:ih,useState:function(){return lm(om)},useDebugValue:mh,useDeferredValue:function(e,t){var n=R();return F===null?_h(n,e,t):vh(n,F.memoizedState,e,t)},useTransition:function(){var e=lm(om)[0],t=R().memoizedState;return[typeof e==`boolean`?e:rm(e),t]},useSyncExternalStore:um,useId:Th,useHostTransitionStatus:wh,useFormState:nh,useActionState:nh,useOptimistic:function(e,t){var n=R();return F===null?(n.baseState=e,[e,n.queue.dispatch]):_m(n,F,e,t)},useMemoCache:am,useCacheRefresh:Eh,useEffectEvent:lh};function fg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var pg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=_2(),i=mf(r);i.payload=t,n!=null&&(i.callback=n),(t=hf(e,i,r))!==null&&(b2(t,e,r),gf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=_2(),i=mf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=hf(e,i,r))!==null&&(b2(t,e,r),gf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=_2(),r=mf(n);r.tag=2,t!=null&&(r.callback=t),(t=hf(e,r,n))!==null&&(b2(t,e,n),gf(t,e,n))}};function mg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!_s(n,r)||!_s(i,a):!0}function hg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&pg.enqueueReplaceState(t,t.state,null)}function gg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function _g(e){Sc(e)}function vg(e){console.error(e)}function yg(e){Sc(e)}function bg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function xg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Sg(e,t,n){return n=mf(n),n.tag=3,n.payload={element:null},n.callback=function(){bg(e,t)},n}function Cg(e){return e=mf(e),e.tag=3,e}function wg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){xg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){xg(t,n,r),typeof i!=`function`&&(a2===null?a2=new Set([this]):a2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Tg(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&Su(t,n,i,!0),(n=tp.current)!==null){switch(n.tag){case 31:case 13:case 19:return np===null?a4():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===Sd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),w4(e,r,i)),!1;case 22:return n.flags|=65536,r===Sd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),w4(e,r,i)),!1}throw Error(a(435,n.tag))}return w4(e,r,i),a4(),!1}if(M)return(t=tp.current)===null?(r!==su&&(t=Error(a(423),{cause:r}),mu(_l(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=_l(r,n),i=Sg(e.stateNode,r,i),_f(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==su&&(e=Error(a(422),{cause:r}),mu(_l(e,n)))),!1;var o=Error(a(520),{cause:r});if(o=_l(o,n),Ty===null?Ty=[o]:Ty.push(o),Y!==4&&(Y=2),t===null)return!0;r=_l(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Sg(n.stateNode,r,e),_f(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(a2===null||!a2.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Cg(i),wg(i,e,n,r),_f(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Eg=Error(a(461)),z=!1;function B(e,t,n,r){t.child=e===null?uf(t,null,n,r):lf(t,e.child,n,r)}function e_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return wu(t),r=xp(e,t,n,o,a,i),s=Tp(),e!==null&&!z?(Ep(e,t,i),e1(e,t,i)):(M&&s&&nu(t),t.flags|=1,B(e,t,r,i),t.child)}function t_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!cl(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,n_(e,t,a,r,i)):(e=dl(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!t1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?_s:n,n(o,r)&&e.ref===t.ref)return e1(e,t,i)}return t.flags|=1,e=ll(a,r),e.ref=t.ref,e.return=t,t.child=e}function n_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(_s(a,r)&&e.ref===t.ref){if(z=!1,t.pendingProps=r=a,t1(e,i))e.flags&131072&&(z=!0);else return t.lanes=e.lanes,e1(e,t,i)}}return u_(e,t,n,r,i)}function r_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return a_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&_d(t,a===null?null:a.cachePool),a===null?Ef():Tf(t,a),ap(t);else return r=t.lanes=536870912,a_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&_d(t,null),Ef(),op()):(_d(t,a.cachePool),Tf(t,a),op(),t.memoizedState=null);return B(e,t,i,n),t.child}function i_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function a_(e,t,n,r,i){var a=gd();return a=a===null?null:{parent:N._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&_d(t,null),Ef(),ap(t),e!==null&&Su(e,t,r,!0),t.childLanes=i,null}function o_(e,t){return t=y_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function s_(e,t,n){return lf(t,e.child,null,n),e=o_(t,t.pendingProps),e.flags|=2,sp(t),t.memoizedState=null,e}function c_(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(M){if(r.mode===`hidden`)return e=o_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},i_(null,e);if(ip(t),(e=j)?(e=s8(e,ou),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:wl===null?null:{id:Tl,overflow:El},retryLane:536870912,hydrationErrors:null},n=ml(e),n.return=t,t.child=n,A=t,j=null)):e=null,e===null)throw cu(t);return t.lanes=536870912,null}return o_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(ip(t),i){if(t.flags&256)t.flags&=-257,t=s_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(a(558))}else if(z||Su(e,t,n,!1),i=(n&e.childLanes)!==0,z||i){if(Cf.current===null){if((r=G)!==null&&(s=wn(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,nl(e,s),b2(r,e,s),Eg;a4()}t=s_(e,t,n)}else e=o.treeContext,j=d8(s.nextSibling),A=t,M=!0,au=null,ou=!1,e!==null&&iu(t,e),t=o_(t,r),t.flags|=0x8001000;return t}return e=ll(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function l_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(a(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function u_(e,t,n,r,i){return wu(t),n=xp(e,t,n,r,void 0,i),r=Tp(),e!==null&&!z?(Ep(e,t,i),e1(e,t,i)):(M&&r&&nu(t),t.flags|=1,B(e,t,n,i),t.child)}function d_(e,t,n,r,i,a){return wu(t),t.updateQueue=null,n=Cp(t,r,n,i),Sp(e),r=Tp(),e!==null&&!z?(Ep(e,t,a),e1(e,t,a)):(M&&r&&nu(t),t.flags|=1,B(e,t,n,a),t.child)}function f_(e,t,n,r,i){if(wu(t),t.stateNode===null){var a=al,o=n.contextType;typeof o==`object`&&o&&(a=Tu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=pg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},ff(t),o=n.contextType,a.context=typeof o==`object`&&o?Tu(o):al,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(fg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&pg.enqueueReplaceState(a,a.state,null),bf(t,r,a,i),yf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=gg(n,s);a.props=c;var l=a.context,u=n.contextType;o=al,typeof u==`object`&&u&&(o=Tu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&hg(t,a,r,o),df=!1;var f=t.memoizedState;a.state=f,bf(t,r,a,i),yf(),l=t.memoizedState,s||f!==l||df?(typeof d==`function`&&(fg(t,n,d,r),l=t.memoizedState),(c=df||mg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,pf(e,t),o=t.memoizedProps,u=gg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=al,typeof l==`object`&&l&&(c=Tu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&hg(t,a,r,c),df=!1,f=t.memoizedState,a.state=f,bf(t,r,a,i),yf();var p=t.memoizedState;o!==d||f!==p||df||e!==null&&e.dependencies!==null&&Cu(e.dependencies)?(typeof s==`function`&&(fg(t,n,s,r),p=t.memoizedState),(u=df||mg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Cu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,l_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=lf(t,e.child,null,i),t.child=lf(t,null,n,i)):B(e,t,n,i),t.memoizedState=a.state,e=t.child):e=e1(e,t,i),e}function p_(e,t,n,r){return fu(),t.flags|=256,B(e,t,n,r),t.child}var m_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function h_(e){return{baseLanes:e,cachePool:vd()}}function g_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Cy),e}function __(e,t,n){var r=t.pendingProps,i=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(cp.current&2)),s&&(i=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(M){if(i?rp(t):op(),(e=j)?(e=s8(e,ou),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:wl===null?null:{id:Tl,overflow:El},retryLane:536870912,hydrationErrors:null},n=ml(e),n.return=t,t.child=n,A=t,j=null)):e=null,e===null)throw cu(t);return t.lanes=l8(e)?32:536870912,null}return o=r.children,r=r.fallback,i?(op(),i=t.mode,o=y_({mode:`hidden`,children:o},i),r=fl(r,i,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=h_(n),r.childLanes=g_(e,s,n),t.memoizedState=m_,i_(null,r)):(rp(t),v_(t,o))}var c=e.memoizedState;if(c!==null){var l=c.dehydrated;if(l!==null)return function(e,t,n,r,i,o,s,c){if(n)return t.flags&256?(rp(t),t.flags&=-257,b_(e,t,c)):t.memoizedState===null?(op(),o=i.fallback,s=t.mode,i=y_({mode:`visible`,children:i.children},s),o=fl(o,s,c,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,lf(t,e.child,null,c),i=t.child,i.memoizedState=h_(c),i.childLanes=g_(e,r,c),t.memoizedState=m_,i_(null,i)):(op(),t.child=e.child,t.flags|=128,null);if(rp(t),l8(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(i=Error(a(419)),i.stack=``,i.digest=r,mu({value:i,source:null,stack:null})),b_(e,t,c)}if(z||Su(e,t,c,!1),r=(c&e.childLanes)!==0,z||r){if(Cf.current!==null)return b_(e,t,c);if((r=G)!==null&&(i=wn(r,c))!==0&&i!==s.retryLane)throw s.retryLane=i,nl(e,i),b2(r,e,i),Eg;return c8(o)||a4(),b_(e,t,c)}return c8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,j=d8(o.nextSibling),A=t,M=!0,au=null,ou=!1,e!==null&&iu(t,e),t=v_(t,i.children),t.flags|=0x8001000,t)}(e,t,o,s,r,l,c,n)}return i?(op(),i=r.fallback,o=t.mode,c=e.child,l=c.sibling,r=ll(c,{mode:`hidden`,children:r.children}),r.subtreeFlags=c.subtreeFlags&0x47f00000,l===null?(i=fl(i,o,n,null),i.flags|=2):i=ll(l,i),i.return=t,r.return=t,r.sibling=i,t.child=r,i_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=h_(n):((o=i.cachePool)===null?o=vd():(c=N._currentValue,o=o.parent===c?o:{parent:c,pool:c}),i={baseLanes:i.baseLanes|n,cachePool:o}),r.memoizedState=i,r.childLanes=g_(e,s,n),t.memoizedState=m_,i_(e.child,r)):(rp(t),n=e.child,e=n.sibling,n=ll(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((s=t.deletions)===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function v_(e,t){return t=y_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function y_(e,t){return e=sl(22,e,null,t),e.lanes=0,e}function b_(e,t,n){return lf(t,e.child,null,n),e=v_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function x_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),bu(e.return,t,n)}function S_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&dp(n)===null&&(t=e),e=e.sibling}return t}function C_(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function w_(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function T_(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=cp.current;if(t.flags&128)return lp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,lp(t,o),i===`backwards`&&e!==null?(w_(e),B(e,t,r,n),w_(e)):B(e,t,r,n),r=M?xl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&x_(e,n,t);else if(e.tag===19)x_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=S_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,w_(t)),C_(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&dp(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}C_(t,!0,n,null,a,r);break;case`together`:C_(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=S_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),C_(t,!1,i,n,a,r)}return t.child}function E_(e,t,n){var r=t.pendingProps;return vu(t,t.type,r.value),B(e,t,r.children,n),t.child}function e1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),by|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Su(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(a(153));if(t.child!==null){for(e=t.child,n=ll(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ll(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function t1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&Cu(e))}function n1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)z=!0;else{if(!t1(e,n)&&!(t.flags&128))return z=!1,function(e,t,n){switch(t.tag){case 3:ot(t,t.stateNode.containerInfo),vu(t,N,e.memoizedState.cache),fu();break;case 27:case 5:ct(t);break;case 4:ot(t,t.stateNode.containerInfo);break;case 10:vu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ip(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return rp(t),t.flags|=128,null;r=Su(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?__(e,t,n):(rp(t),(e=e1(e,t,n))===null?null:e.sibling)}rp(t);break;case 19:if(t.flags&128)return T_(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Su(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return T_(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),lp(t,cp.current),r)break;return null;case 22:return t.lanes=0,r_(e,t,n,t.pendingProps);case 24:vu(t,N,e.memoizedState.cache)}return e1(e,t,n)}(e,t,n);z=!!(e.flags&131072)}}else z=!1,M&&t.flags&1048576&&tu(t,xl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Td(t.elementType),t.type=e,typeof e==`function`)cl(e)?(r=gg(e,r),t.tag=1,t=f_(null,t,e,r,n)):(t.tag=0,t=u_(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===ue){t.tag=11,t=e_(null,t,e,r,n);break e}if(i===pe){t.tag=14,t=t_(null,t,e,r,n);break e}if(i===C){t.tag=10,t.type=e,t=E_(null,t,n);break e}}throw t=Ce(e)||e,Error(a(306,t,``))}}return t;case 0:return u_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=gg(r,t.pendingProps),f_(e,t,r,i,n);case 3:e:{if(ot(t,t.stateNode.containerInfo),e===null)throw Error(a(387));r=t.pendingProps;var o=t.memoizedState;i=o.element,pf(e,t),bf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,vu(t,N,r),r!==o.cache&&xu(t,[N],n,!0),yf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=p_(e,t,r,n);break e}if(r!==i){i=_l(Error(a(424)),t),mu(i),t=p_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,j=d8(e.firstChild),A=t,M=!0,au=null,ou=!0,n=uf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(fu(),r===i){t=e1(e,t,n);break e}B(e,t,r,n)}t=t.child}return t;case 26:return l_(e,t),e===null?(n=w8(t.type,null,t.pendingProps,null))?t.memoizedState=n:M||(t.stateNode=v6(t.type,t.pendingProps,it.current,t)):t.memoizedState=w8(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ct(t),e===null&&M&&(r=t.stateNode=h8(t.type,t.pendingProps,it.current),A=t,ou=!0,i=j,eb(t.type)?(f8=i,j=d8(r.firstChild)):j=i),B(e,t,t.pendingProps.children,n),l_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&M&&((i=r=j)&&((r=a8(r,t.type,t.pendingProps,ou))===null?i=!1:(t.stateNode=r,A=t,j=d8(r.firstChild),ou=!1,i=!0)),i||cu(t)),ct(t),i=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,y6(i,o)?r=null:s!==null&&y6(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=xp(e,t,wp,null,null,n),Cx._currentValue=i),l_(e,t),B(e,t,r,n),t.child;case 6:return e===null&&M&&((e=n=j)&&((n=o8(n,t.pendingProps,ou))===null?e=!1:(t.stateNode=n,A=t,j=null,e=!0)),e||cu(t)),null;case 13:return __(e,t,n);case 4:return ot(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=lf(t,null,r,n):B(e,t,r,n),t.child;case 11:return e_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,l_(e,t),B(e,t,r,n),t.child;case 8:case 12:return B(e,t,t.pendingProps.children,n),t.child;case 10:return E_(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,wu(t),i=Tu(i),r=r(i),t.flags|=1,B(e,t,r,n),t.child;case 14:return t_(e,t,t.type,t.pendingProps,n);case 15:return n_(e,t,t.type,t.pendingProps,n);case 19:return T_(e,t,n);case 31:return c_(e,t,n);case 22:return r_(e,t,n,t.pendingProps);case 24:return wu(t),r=Tu(N),e===null?((i=gd())===null&&(i=G,o=id(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:r,cache:i},ff(t),vu(t,N,i)):((e.lanes&n)!==0&&(pf(e,t),bf(t,null,null,n),yf()),i=e.memoizedState,o=t.memoizedState,i.parent===r?(r=o.cache,vu(t,N,r),r!==i.cache&&xu(t,[N],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),vu(t,N,r))),B(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:M&&nu(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:l_(e,t),B(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(a(156,t.tag))}function r1(e){e.flags|=4}function i1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?dx(t,r):dx(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(n4())e.flags|=8192;else throw Ed=Sd,bd}}else e.flags&=-16777217}function a1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!fx(t)){if(n4())e.flags|=8192;else throw Ed=Sd,bd}}function o1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:yn(),e.lanes|=t,wy|=t)}function s1(e,t){if(!M)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function c1(e,t,n){var r=t.pendingProps;switch(ru(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),yu(N),st(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(du(t)?r1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,pu())),V(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(r1(t),o===null?(V(t),i1(t,i,null,r,n)):(V(t),a1(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(r1(t),V(t),a1(t,o)):((e=e.memoizedProps)!==r&&r1(t),V(t),i1(t,i,e,r,n)),null;case 27:if(lt(t),n=it.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&r1(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return V(t),t.subtreeFlags&=-33554433,null}e=nt.current,du(t)?lu(t,e):(e=h8(i,r,n),t.stateNode=e,r1(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(lt(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&r1(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=nt.current,du(t))lu(t,o);else{var s=h6(it.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}o[rr]=t,o[ir]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,l6(o,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&r1(t)}}return V(t),t.subtreeFlags&=-33554433,i1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&r1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(a(166));if(e=it.current,du(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(i=A)!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[rr]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||s6(e.nodeValue,n)))||cu(t,!0)}else e=h6(e).createTextNode(r),e[rr]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=du(t),n!==null){if(e===null){if(!r)throw Error(a(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(557));e[rr]=t}else fu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=pu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(sp(t),t):(sp(t),null);if(t.flags&128)throw Error(a(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=du(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(a(318));if(i=t.memoizedState,!(i=i===null?null:i.dehydrated))throw Error(a(317));i[rr]=t}else fu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),i=!1}else i=pu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(sp(t),t):(sp(t),null)}return sp(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),o1(t,t.updateQueue),V(t),null);case 4:return st(),e===null&&w3(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return yu(t.type),V(t),null;case 19:if(up(t),(r=t.memoizedState)===null)return V(t),null;if(i=!!(t.flags&128),(o=r.rendering)===null){if(i)s1(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=dp(e))!==null){for(t.flags|=128,s1(r,!1),e=o.updateQueue,t.updateQueue=e,o1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ul(n,e),n=n.sibling;return lp(t,cp.current&1|2),M&&eu(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&St()>r2&&(t.flags|=128,i=!0,s1(r,!1),t.lanes=4194304)}}else{if(!i){if((e=dp(o))!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,o1(t,e),s1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!M)return V(t),null}else 2*St()-r.renderingStartTime>r2&&n!==536870912&&(t.flags|=128,i=!0,s1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=St(),e.sibling=null,o=cp.current,o=i?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||M?lp(t,o):(n=o,D(tp,t),D(cp,n),np===null&&(np=t)),M&&eu(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return sp(t),ep(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),(n=t.updateQueue)!==null&&o1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&E(hd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),yu(N),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(a(156,t.tag))}function l1(e,t){switch(ru(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return yu(N),st(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return lt(t),null;case 31:if(t.memoizedState!==null){if(sp(t),t.alternate===null)throw Error(a(340));fu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(sp(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(a(340));fu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return up(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return st(),null;case 10:return yu(t.type),null;case 22:case 23:return sp(t),ep(),e!==null&&E(hd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return yu(N),null;default:return null}}function u1(e,t){switch(ru(t),t.tag){case 3:yu(N),st();break;case 26:case 27:case 5:lt(t);break;case 4:st();break;case 31:t.memoizedState!==null&&sp(t);break;case 13:sp(t);break;case 19:up(t);break;case 10:yu(t.type);break;case 22:case 23:sp(t),ep(),e!==null&&E(hd);break;case 24:yu(N)}}function d1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function f1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function p1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Sf(t,n)}catch(t){Z(e,e.return,t)}}}function m1(e,t,n){n.props=gg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function h1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=yc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=db(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new fb(e);p(e.child,!1,e8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function g1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function _1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)n8(e.stateNode,t[n])}function v1(e){for(var t=e.return;t!==null&&(x1(t)&&n8(e.stateNode,t.stateNode),!b1(t));)t=t.return}function y1(e){for(var t=e.return;t!==null&&(x1(t)&&r8(e.stateNode,t.stateNode),!b1(t));)t=t.return}function b1(e){return e.tag===5||e.tag===3||e.tag===27}function x1(e){return e&&e.tag===7&&e.stateNode!==null}function S1(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function C1(e,t,n){try{var r=e.stateNode;d6(r,e.type,n,t),r[ir]=t}catch(t){Z(e,e.return,t)}}function w1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&eb(e.type)||e.tag===4}function T1(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||w1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&eb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function E1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=Si)),_1(e,r),k=!0;else if(i!==4&&(i===27&&(_1(e,r),r=null,eb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(E1(e,t,n,r),e=e.sibling;e!==null;)E1(e,t,n,r),e=e.sibling}function e0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),_1(e,r),k=!0;else if(i!==4&&(i===27&&(_1(e,r),r=null,eb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(e0(e,t,n,r),e=e.sibling;e!==null;)e0(e,t,n,r),e=e.sibling}function t0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);l6(t,r,n),t[rr]=e,t[ir]=n}catch(t){Z(e,e.return,t)}}var n0=!1,r0=null;function i0(e){(e.tag===30||e.subtreeFlags&33554432)&&(n0=!0)}var a0=null;function o0(){var e=a0;return a0=null,e}var s0=0;function c0(e,t,n,r,i){return s0=0,l0(e.child,t,n,r,i)}function l0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=ob(o);r.push(s),s.view&&(a=!0)}else a||ob(o).view&&(a=!0);n0=!0,rb(o,s0===0?t:t+`_`+s0,n),s0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||l0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function u0(e,t){for(;e!==null;)e.tag===5?ib(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||u0(e.child,t),e=e.sibling}function d0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(d0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(a(544));var n=t.name;(t=xc(t.default,t.share))!==`none`&&(c0(e,n,t,null,!1)||u0(e.child,!1))}e=e.sibling}}function f0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=yc(r,n),a=xc(r.default,n.paired?r.share:r.enter);a===`none`?d0(e):c0(e,i,a,null,!1)?(d0(e),n.paired||t||y2(e,r.onEnter)):u0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)f0(e,t),e=e.sibling;else d0(e)}function p0(e){if(r0!==null&&r0.size!==0){var t=r0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=xc(n.default,n.share);if(a!==`none`&&(c0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,y2(e,n.onShare)):u0(e.child,!1)),t.delete(r),t.size===0)break}}}p0(e)}e=e.sibling}}}function m0(e){if(e.tag===30){var t=e.memoizedProps,n=yc(t,e.stateNode),r=r0===null?void 0:r0.get(n),i=xc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(c0(e,n,i,null,!1)?r===void 0?y2(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,r0.delete(n),y2(e,t.onShare)):u0(e.child,!1)),r0!==null&&p0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)m0(e),e=e.sibling;else r0!==null&&p0(e)}function h0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=yc(t,e.stateNode);t=xc(t.default,t.update),e.flags&=-5,t!==`none`&&c0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&h0(e);e=e.sibling}}function g0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,u0(e.child,!1))}g0(e)}e=e.sibling}}function _0(e){if(e.tag===30)e.stateNode.paired=null,u0(e.child,!1),g0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)_0(e),e=e.sibling;else g0(e)}function v0(e){for(e=e.child;e!==null;)e.tag===30?u0(e.child,!1):e.subtreeFlags&33554432&&v0(e),e=e.sibling}function y0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&s0<a.length){var l=a[s0],u=ob(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&rb(c,s0===0?n:n+`_`+s0,i),s&&e.flags&4||(a0===null&&(a0=[]),a0.push(c,s0===0?r:r+`_`+s0,t.memoizedProps)),s0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:y0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function b0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=yc(n,r),a=xc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;s0=0,i=y0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||y2(e,n.onUpdate))}else e.subtreeFlags&33554432&&b0(e,t);e=e.sibling}}var x0=!1,H=!1,S0=!1,C0=!1,w0=typeof WeakSet==`function`?WeakSet:Set,T0=null,E0=!1,ev=!1,tv=!1,nv=!1;function rv(e,t,n){if(e=e.containerInfo,p6=r5,e=Ss(e),Cs(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(m6={focusedElem:e,selectionRange:r},r5=!1,n=(n&335544064)===n,T0=t,t=n?9270:1024;T0!==null;){if(e=T0,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&m0(r[a]);if(e.alternate===null&&e.flags&2)n&&i0(e),iv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&m0(r),iv(n);continue}if(r!==null&&r.memoizedState!==null){n&&i0(e),iv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,T0=r):(n&&h0(e),iv(n))}}r0=null}function iv(e){for(;T0!==null;){var t=T0,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=gg(t.type,i);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)i8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:i8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=yc(r.memoizedProps,r.stateNode),i=t.memoizedProps,(i=xc(i.default,i.update))!==`none`&&c0(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(a(163))}if((r=t.sibling)!==null){r.return=t.return,T0=r;break}T0=t.return}}function av(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Cv(e,n),r&4&&d1(5,n);break;case 1:if(Cv(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=gg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&p1(n),r&512&&h1(n,n.return);break;case 3:if(Cv(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Sf(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&t0(n);case 26:case 5:Cv(e,n),t===null&&r&4&&S1(n),r&512&&h1(n,n.return);break;case 12:Cv(e,n);break;case 31:Cv(e,n),r&4&&pv(e,n);break;case 13:Cv(e,n),r&4&&mv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=e3.bind(null,n),u8(e,n));break;case 22:if(!(r=n.memoizedState!==null||x0)){var a=t!==null&&t.memoizedState!==null||H;t=x0,i=H,x0=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Tv(e,n,r)):Cv(e,n),x0=t,H=i}break;case 30:Cv(e,n),r&512&&h1(n,n.return);break;case 7:r&512&&h1(n,n.return);default:Cv(e,n)}}function ov(e,t){for(e=e.child;e!==null;)sv(e,t),e=e.sibling}function sv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}cv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,k=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?nb(s,!0):nb(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&ov(e,t);break;default:ov(e,t)}}function cv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:sv(n,r);break e;case 22:n.memoizedState===null&&cv(n,r);break e;default:cv(n,r)}}e=e.sibling}}function lv(e){var t=e.alternate;t!==null&&(e.alternate=null,lv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&fr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,uv=!1;function dv(e,t,n){for(n=n.child;n!==null;)fv(e,t,n),n=n.sibling}function fv(e,t,n){if(on&&typeof on.onCommitFiberUnmount==`function`)try{on.onCommitFiberUnmount(an,n)}catch{}switch(n.tag){case 26:H||g1(n,t),dv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:H||g1(n,t),y1(n);var r=U,i=uv;eb(n.type)&&(U=n.stateNode,uv=!1),dv(e,t,n),g8(n.stateNode,n.type,n.memoizedProps),U=r,uv=i;break;case 5:H||g1(n,t),y1(n);case 6:if(n.tag===6&&y1(n),r=U,i=uv,U=null,dv(e,t,n),U=r,uv=i,U!==null){if(uv)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),k=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),k=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(uv?(e=U,tb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),t7(e)):tb(U,n.stateNode));break;case 4:r=U,i=uv,U=n.stateNode.containerInfo,uv=!0,dv(e,t,n),U=r,uv=i;break;case 0:case 11:case 14:case 15:f1(2,n,t),H||f1(4,n,t),dv(e,t,n);break;case 1:H||(g1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&m1(n,t,r)),dv(e,t,n);break;case 21:dv(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,dv(e,t,n),H=r;break;case 30:g1(n,t),dv(e,t,n);break;case 7:H||g1(n,t),dv(e,t,n);break;default:dv(e,t,n)}}function pv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{t7(e)}catch(e){Z(t,t.return,e)}}}function mv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{t7(e)}catch(e){Z(t,t.return,e)}}function hv(e,t){var n=function(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new w0),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new w0),t;default:throw Error(a(435,e.tag))}}(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=t3.bind(null,e,t);t.then(r,r)}})}function gv(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var o=r[i],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(eb(l.type)){U=l.stateNode,uv=!1;break e}break;case 5:U=l.stateNode,uv=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,uv=!0;break e}l=l.return}if(U===null)throw Error(a(160));fv(s,c,o),U=null,uv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vv(t,e,n),t=t.sibling}var _v=null;function vv(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}gv(t,e,n),yv(e),i&4&&(f1(3,e,e.return),d1(3,e),f1(5,e,e.return));break;case 1:gv(t,e,n),yv(e),i&512&&(H||r===null||g1(r,r.return)),i&64&&x0&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=_v,gv(t,e,n),yv(e),i&512&&(H||r===null||g1(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(x0)e.stateNode=v6(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=o.ownerDocument||o;t:switch(t){case`title`:(!(r=i.getElementsByTagName(`title`)[0])||r[ur]||r[rr]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),l6(r,t,n),r[rr]=e,O(r),t=r;break e;case`link`:if(o=lx(`link`,`href`,i).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=i.createElement(t),l6(r,t,n),i.head.appendChild(r);break;case`meta`:if(o=lx(`meta`,`content`,i).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=i.createElement(t),l6(r,t,n),i.head.appendChild(r);break;default:throw Error(a(468,t))}r[rr]=e,O(r),t=r}e.stateNode=t}}else x0||ux(o,e.type,e.stateNode)}else e.stateNode=ix(o,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&C1(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode)===null||H||t.parentNode.removeChild(t):i.count--,n===null?x0||ux(o,e.type,e.stateNode):ix(o,n,e.memoizedProps))}break;case 27:gv(t,e,n),yv(e),i&512&&(H||r===null||g1(r,r.return)),r!==null&&i&4&&C1(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=S0,S0=!1,gv(t,e,n),S0=o,yv(e),i&512&&(H||r===null||g1(r,r.return)),e.flags&32){t=e.stateNode;try{mi(t,``),k=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,C1(e,t,r===null?t:r.memoizedProps)),i&1024&&(C0=!0);break;case 6:if(gv(t,e,n),yv(e),i&4){if(e.stateNode===null)throw Error(a(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,k=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(k=!1,cx=null,o=_v,_v=b8(t.containerInfo),gv(t,e,n),_v=o,yv(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{t7(t.containerInfo)}catch(t){Z(e,e.return,t)}C0&&(C0=!1,bv(e)),k=!1;break;case 4:i=S0,S0=x0,r=Tr(),o=_v,_v=b8(e.stateNode.containerInfo),gv(t,e,n),yv(e),_v=o,k&&ev&&(tv=!0),k=r,S0=i;break;case 12:gv(t,e,n),yv(e);break;case 31:gv(t,e,n),yv(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,hv(e,t));break;case 13:gv(t,e,n),yv(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(t2=St()),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,hv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=x0,l=H,u=S0;x0=c||o,S0=u||o,H=l||s,gv(t,e,n),H=l,S0=u,x0=c,yv(e),i&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||x0||H||(t=s||H,n=x0,r=H,x0=o||x0,H=t,wv(e,2),x0=n,H=r),!o&&S0||ov(e,o)),i&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,hv(e,n));break;case 19:gv(t,e,n),yv(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,hv(e,t));break;case 30:i&512&&(H||r===null||g1(r,r.return)),i=Tr(),o=ev,s=(n&335544064)===n,c=e.memoizedProps,ev=s&&xc(c.default,c.update)!==`none`,gv(t,e,n),yv(e),s&&r!==null&&k&&(e.flags|=4),ev=o,k=i;break;case 21:break;case 7:i&512&&(H||r===null||g1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:gv(t,e,n),yv(e)}}function yv(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(w1(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(x1(i)){var o=i.stateNode;r===null?r=[o]:r.push(o)}if(b1(i))break;i=i.return}var s=r;if(n==null)throw Error(a(160));switch(n.tag){case 27:var c=n.stateNode;e0(e,T1(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(mi(l,``),n.flags&=-33),e0(e,T1(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;E1(e,T1(e),u,s);break;default:throw Error(a(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,r5=!0,t.reset(),r5=!1),e=e.sibling}}function xv(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Sv(t,e),t=t.sibling;else b0(t,!1)}function Sv(e,t){var n=e.alternate;if(n===null)f0(e,!1);else switch(e.tag){case 3:if(nv=E0=!1,o0(),xv(t,e),!E0&&!tv){if((e=a0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];ib(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),nv=!0}a0=null;break;case 5:xv(t,e);break;case 4:r=E0,E0=!1,xv(t,e),E0&&(tv=!0),E0=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?xv(t,e):f0(e,!1));break;case 30:r=E0,i=o0(),E0=!1,xv(t,e),E0&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=yc(a,o),o=yc(n.memoizedProps,o);var s=xc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,s0=0,t=y0(e,n,t,o,s,a,!0),s0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(y2(e,e.memoizedProps.onUpdate),a0=i):i!==null&&(i.push.apply(i,a0),a0=i),E0=e.flags&32?!0:r;break;default:xv(t,e)}}function Cv(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)av(e,t.alternate,t),t=t.sibling}function wv(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:f1(4,n,n.return),wv(n,r);break;case 1:g1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&m1(n,n.return,i),wv(n,r);break;case 27:r&2&&g8(n.stateNode,n.type,n.memoizedProps);case 5:g1(n,n.return),n.tag!==5&&n.tag!==27||y1(n),wv(n,r);break;case 6:y1(n);break;case 26:g1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),wv(n,r);break;case 22:n.memoizedState===null&&wv(n,r);break;case 30:g1(n,n.return),wv(n,r);break;case 7:g1(n,n.return);default:wv(n,r)}e=e.sibling}}function Tv(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Tv(i,a,n),d1(4,a);break;case 1:if(Tv(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)xf(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&p1(a),h1(a,a.return);break;case 27:n&2&&t0(a);case 5:a.tag!==5&&a.tag!==27||v1(a),Tv(i,a,n),s&&r===null&&o&4&&S1(a),h1(a,a.return);break;case 6:v1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||x0||ux(b8(c.ownerDocument),a.type,c),Tv(i,a,n),s&&r===null&&o&4&&S1(a),h1(a,a.return);break;case 12:Tv(i,a,n);break;case 31:Tv(i,a,n),s&&o&4&&pv(i,a);break;case 13:Tv(i,a,n),s&&o&4&&mv(i,a);break;case 22:a.memoizedState===null&&Tv(i,a,n),h1(a,a.return);break;case 30:Tv(i,a,n),h1(a,a.return);break;case 7:h1(a,a.return);default:Tv(i,a,n)}t=t.sibling}}function Ev(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ad(n))}function ey(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&ad(e))}function ty(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)ny(e,t,n,r),t=t.sibling;else i&&v0(t)}function ny(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&_0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:ty(e,t,n,r),a&2048&&d1(9,t);break;case 1:ty(e,t,n,r);break;case 3:ty(e,t,n,r),i&&nv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&ad(a)));break;case 12:if(a&2048){ty(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else ty(e,t,n,r);break;case 31:case 13:ty(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&_0(t),o._visibility&2?ty(e,t,n,r):(o._visibility|=2,ry(e,t,n,r,!!(t.subtreeFlags&10256)))):(i&&s!==null&&s.memoizedState===null&&_0(s),o._visibility&2?ty(e,t,n,r):iy(e,t)),a&2048&&Ev(s,t);break;case 24:ty(e,t,n,r),a&2048&&ey(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(u0(a.child,!0),u0(t.child,!0)),ty(e,t,n,r);break;default:ty(e,t,n,r)}}function ry(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:ry(a,o,s,c,i),d1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,ry(a,o,s,c,i)):u._visibility&2?ry(a,o,s,c,i):iy(a,o),i&&l&2048&&Ev(o.alternate,o);break;case 24:ry(a,o,s,c,i),i&&l&2048&&ey(o.alternate,o);break;default:ry(a,o,s,c,i)}t=t.sibling}}function iy(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:iy(n,r),i&2048&&Ev(r.alternate,r);break;case 24:iy(n,r),i&2048&&ey(r.alternate,r);break;default:iy(n,r)}t=t.sibling}}var ay=8192;function oy(e,t,n){if(e.subtreeFlags&ay)for(e=e.child;e!==null;)sy(e,t,n),e=e.sibling}function sy(e,t,n){switch(e.tag){case 26:oy(e,t,n),e.flags&ay&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&mx(n,e)):hx(n,_v,e.memoizedState,e.memoizedProps));break;case 5:oy(e,t,n),e.flags&ay&&(e=e.stateNode,(t&335544128)===t&&mx(n,e));break;case 3:case 4:var r=_v;_v=b8(e.stateNode.containerInfo),oy(e,t,n),_v=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=ay,ay=16777216,oy(e,t,n),ay=r):oy(e,t,n));break;case 30:if((e.flags&ay)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,r0===null&&(r0=new Map),r0.set(r,i)}oy(e,t,n);break;default:oy(e,t,n)}}function cy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ly(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];T0=r,fy(r,e)}cy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)uy(e),e=e.sibling}function uy(e){switch(e.tag){case 0:case 11:case 15:ly(e),e.flags&2048&&f1(9,e,e.return);break;case 3:case 12:ly(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,dy(e)):ly(e);break;default:ly(e)}}function dy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];T0=r,fy(r,e)}cy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:f1(8,t,t.return),dy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,dy(t));break;default:dy(t)}e=e.sibling}}function fy(e,t){for(;T0!==null;){var n=T0;switch(n.tag){case 0:case 11:case 15:f1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ad(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,T0=r;else for(n=e;T0!==null;){r=T0;var i=r.sibling,a=r.return;if(lv(r),r===n){T0=null;break}if(i!==null){i.return=a,T0=i;break}T0=a}}}var py={getCacheForType:function(e){var t=Tu(N),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Tu(N).controller.signal}},my=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,hy=null,gy=!1,_y=!1,vy=!1,yy=0,Y=0,by=0,xy=0,Sy=0,Cy=0,wy=0,Ty=null,Ey=null,e2=!1,t2=0,n2=0,r2=1/0,i2=null,a2=null,X=0,o2=null,s2=null,c2=0,l2=0,u2=null,d2=null,f2=null,p2=null,m2=null,h2=0,g2=null;function _2(){return W&2&&q!==0?q&-q:w.T===null?er():h3()}function v2(){if(Cy===0){if(!(q&536870912)||M){var e=fn;!((fn<<=1)&3932160)&&(fn=262144),Cy=e}else Cy=536870912}return(e=tp.current)!==null&&(e.flags|=32),Cy}function y2(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=db(yc(e.memoizedProps,n))),p2===null&&(p2=[]),p2.push(t.bind(null,r))}}function b2(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(e4(e,0),w2(e,q,Cy,!1)),xn(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(xy|=n),Y===4&&w2(e,q,Cy,!1)),c3(e))}function x2(e,t,n){if(W&6)throw Error(a(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||gn(e,t),i=r?function(e,t){var n=W;W|=2;var r=r4(),i=i4();G!==e||q!==t?(i2=null,r2=St()+500,e4(e,t)):_y=gn(e,t);e:do try{if(J!==0&&K!==null){t=K;var o=hy;t:switch(J){case 1:J=0,hy=null,d4(e,t,o,1);break;case 2:case 9:if(Cd(o)){J=0,hy=null,u4(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),c3(e)},o.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:Cd(o)?(J=0,hy=null,u4(t)):(J=0,hy=null,d4(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?fx(s):c.stateNode.complete){J=0,hy=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,f4(u))}break t}}J=0,hy=null,d4(e,t,o,5);break;case 6:J=0,hy=null,d4(e,t,o,6);break;case 8:E2(),Y=6;break e;default:throw Error(a(462))}}c4();break}catch(t){t4(e,t)}while(1);return _u=gu=null,w.H=r,w.A=i,W=n,K===null?(G=null,q=0,Ec(),Y):0}(e,t):o4(e,t,!0),o=r;do{if(i===0){_y&&!r&&w2(e,t,0,!1);break}if(n=e.current.alternate,o&&!C2(n))i=o4(e,t,!1),o=!1;else{if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;i=Ty;var l=c.current.memoizedState.isDehydrated;if(l&&(e4(c,s).flags|=256),(s=o4(c,s,!1))!==2&&s!==6){if(vy&&!l){c.errorRecoveryDisabledLanes|=o,xy|=o,i=4;break e}o=Ey,Ey=i,o!==null&&(Ey===null?Ey=o:Ey.push.apply(Ey,o))}i=s}if(o=!1,i!==2)continue}}if(i===1){e4(e,0),w2(e,t,0,!0);break}e:{switch(r=e,o=i){case 0:case 1:throw Error(a(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:w2(r,t,Cy,!gy);break e;case 2:Ey=null;break;case 3:case 5:break;default:throw Error(a(329))}if((t&62914560)===t&&(i=t2+300-St(),10<i)){if(w2(r,t,Cy,!gy),hn(r,0,!0)!==0)break e;c2=t,r.timeoutHandle=x6(S2.bind(null,r,n,Ey,i2,e2,t,Cy,xy,wy,gy,o,`Throttled`,-0,0),i);break e}S2(r,n,Ey,i2,e2,t,Cy,xy,wy,gy,o,null,-0,0)}break}}while(1);c3(e)}function S2(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Si},r0=null,sy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=vx.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?t2-St():(a&4194048)===a?n2-St():0,(m=function(e,t){return e.stylesheets&&e.count===0&&xx(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&gx===0&&(gx=62500*function(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&f6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&f6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>gx?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}(d,m))!==null)?(c2=a,e.cancelPendingCommit=m(m4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),w2(e,a,o,!l)):m4(e,t,a,n,r,i,o,s,c,l,u,d)}function C2(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!gs(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function w2(e,t,n,r){t=_n(e,t),t&=~Sy,t&=~xy,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-cn(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Sn(e,n,t)}function T2(){return W&6?!0:(l3(0,!1),!1)}function E2(){if(K!==null){if(J===0)var e=K.return;else e=K,_u=gu=null,em(e),nf=null,rf=0,e=K;for(;e!==null;)u1(e.alternate,e),e=e.return;K=null}}function e4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,S6(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),c2=0,E2(),G=e,K=n=ll(e.current,null),q=t,J=0,hy=null,gy=!1,_y=gn(e,t),vy=!1,wy=Cy=Sy=xy=by=Y=0,Ey=Ty=null,e2=!1,yy=_n(e,t),Ec(),n}function t4(e,t){P=null,w.H=cg,t===yd||t===xd?(t=ef(),J=3):t===bd?(t=ef(),J=4):J=t===Eg?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,hy=t,K===null&&(Y=1,bg(e,_l(t,e.current)))}function n4(){var e=tp.current;return e===null?!0:(q&4194048)===q?np===null:(q&62914560)===q||q&536870912?e===np:!1}function r4(){var e=w.H;return w.H=cg,e===null?cg:e}function i4(){var e=w.A;return w.A=py,e}function a4(){Y=4,gy||(q&4194048)!==q&&tp.current!==null||(_y=!0),!(by&0x7ffffff)&&!(xy&0x7ffffff)||G===null||w2(G,q,Cy,!1)}function o4(e,t,n){var r=W;W|=2;var i=r4(),a=i4();(G!==e||q!==t)&&(i2=null,e4(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=hy;switch(J){case 8:E2(),o=6;break e;case 3:case 2:case 9:case 6:tp.current===null&&(t=!0);var l=J;if(J=0,hy=null,d4(e,s,c,l),n&&_y){o=0;break e}break;default:l=J,J=0,hy=null,d4(e,s,c,l)}}s4(),o=Y;break}catch(t){t4(e,t)}while(1);return t&&e.shellSuspendCounter++,_u=gu=null,W=r,w.H=i,w.A=a,K===null&&(G=null,q=0,Ec()),o}function s4(){for(;K!==null;)l4(K)}function c4(){for(;K!==null&&!bt();)l4(K)}function l4(e){var t=n1(e.alternate,e,yy);e.memoizedProps=e.pendingProps,t===null?f4(e):K=t}function u4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=d_(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=d_(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:em(t);var r=t;r===A&&(M?(uu(r),r.tag===5&&r.stateNode!=null&&(j=r.stateNode)):(uu(r),M=!0));default:u1(n,t),t=K=ul(t,yy),t=n1(n,t,yy)}e.memoizedProps=e.pendingProps,t===null?f4(e):K=t}function d4(e,t,n,r){_u=gu=null,em(t),nf=null,rf=0;var i=t.return;try{if(Tg(e,i,t,n,q)){Y=1,bg(e,_l(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,bg(e,_l(n,e.current)),K=null;return}t.flags&32768?(M||r===1?e=!0:_y||q&536870912?e=!1:(gy=e=!0,(r===2||r===9||r===3||r===6)&&(r=tp.current)!==null&&r.tag===13&&(r.flags|=16384)),p4(t,e)):f4(t)}function f4(e){var t=e;do{if(t.flags&32768){p4(t,gy);return}e=t.return;var n=c1(t.alternate,t,yy);if(n!==null){K=n;return}if((t=t.sibling)!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function p4(e,t){do{var n=l1(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function m4(e,t,n,r,i,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do x4();while(X!==0);if(W&6)throw Error(a(327));if(t!==null){if(t===e.current)throw Error(a(177));e===G&&(K=G=null,q=0),s2=t,o2=e,c2=n,u2=i,d2=r,function(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(l2=s,s|=Tc,function(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-cn(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Sn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}(e,n,s,r,i,a),p2=null,(n&335544064)===n?(m2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(m2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return vt(e,t)}(Et,function(){return S4(),null})):(e.callbackNode=null,e.callbackPriority=0),n0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=w.T,w.T=null,i=T.p,T.p=2,a=W,W|=4;try{rv(e,t,n)}finally{W=a,T.p=i,w.T=r}}X=1,n0?f2=function(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=px(f))>gx){s.length=o;break}f=new Promise(lb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}(o,e.containerInfo,m2,_4,v4,g4,y4,S4,h4,null,null):(_4(),v4(),y4())}(e,t,n,s,c,l,f)}}function h4(e){X!==0&&(0,o2.onRecoverableError)(e,{componentStack:null})}function g4(){X===3&&(X=0,Sv(s2,o2),X=4)}function _4(){if(X===1){X=0;var e=o2,t=s2,n=c2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=w.T,w.T=null;var i=T.p;T.p=2;var a=W;W|=4;try{ev=tv=!1,vv(t,e,n),n=m6;var o=Ss(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&xs(s.ownerDocument.documentElement,s)){if(c!==null&&Cs(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=bs(s,h),v=bs(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}r5=!!p6,m6=p6=null}finally{W=a,T.p=i,w.T=r}}e.current=t,X=2}}function v4(){if(X===2){X=0;var e=o2,t=s2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=W;W|=4;try{av(e,t.alternate,t)}finally{W=i,T.p=r,w.T=n}}X=3}}function y4(){if(X===4||X===3){X=0;var e=f2;f2=null,xt();var t=o2,n=s2,r=c2,i=d2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,s2=o2=null,b4(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(a2=null),En(r),n=n.stateNode,on&&typeof on.onCommitFiberRoot==`function`)try{on.onCommitFiberRoot(an,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=w.T,a=T.p,T.p=2,w.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{w.T=n,T.p=a}}if(i=p2,o=m2,m2=null,i!==null&&(p2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);c2&3&&x4(),c3(t),a=t.pendingLanes,r&261930&&a&42?t===g2?h2++:(h2=0,g2=t):(h2=0,g2=null),l3(0,!1)}}function b4(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,ad(t))}function x4(){return f2!==null&&(f2.skipTransition(),f2=null),_4(),v4(),y4(),S4()}function S4(){if(X!==5)return!1;var e=o2,t=l2;l2=0;var n=En(c2),r=w.T,i=T.p;try{T.p=32>n?32:n,w.T=null,n=u2,u2=null;var o=o2,s=c2;if(X=0,s2=o2=null,c2=0,W&6)throw Error(a(331));var c=W;if(W|=4,uy(o.current),ny(o,o.current,s,n),W=c,l3(0,!1),on&&typeof on.onPostCommitFiberRoot==`function`)try{on.onPostCommitFiberRoot(an,o)}catch{}return!0}finally{T.p=i,w.T=r,b4(e,t)}}function C4(e,t,n){t=_l(n,t),t=Sg(e.stateNode,t,2),(e=hf(e,t,2))!==null&&(xn(e,2),c3(e))}function Z(e,t,n){if(e.tag===3)C4(e,e,n);else for(;t!==null;){if(t.tag===3){C4(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(a2===null||!a2.has(r))){e=_l(n,e),n=Cg(2),(r=hf(t,n,2))!==null&&(wg(n,r,t,e),xn(r,2),c3(r));break}}t=t.return}}function w4(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new my;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(vy=!0,i.add(n),e=T4.bind(null,e,t,n),t.then(e,e))}function T4(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>St()-t2?W&2?Sy|=n:e4(e,0):Sy|=n,wy===q&&(wy=0)),c3(e)}function E4(e,t){t===0&&(t=yn()),(e=nl(e,t))!==null&&(xn(e,t),c3(e))}function e3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),E4(e,n)}function t3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(a(314))}r!==null&&r.delete(t),E4(e,n)}var n3=null,r3=null,i3=!1,a3=!1,o3=!1,s3=0;function c3(e){e!==r3&&e.next===null&&(r3===null?n3=r3=e:r3=r3.next=e),a3=!0,i3||(i3=!0,T6(function(){W&6?vt(wt,u3):d3()}))}function l3(e,t){if(!o3&&a3){o3=!0;do for(var n=!1,r=n3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-cn(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,m3(r,a))}else a=q,!((a=hn(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||gn(r,a)||(n=!0,m3(r,a))}r=r.next}while(n);o3=!1}}function u3(){d3()}function d3(){a3=i3=!1;var e=0;s3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==b6&&(b6=e,!0):(b6=null,!1)}()&&(e=s3);for(var t=St(),n=null,r=n3;r!==null;){var i=r.next,a=f3(r,t);a===0?(r.next=null,n===null?n3=i:n.next=i,i===null&&(r3=n)):(n=r,(e!==0||a&3)&&(a3=!0)),r=i}X!==0&&X!==5||l3(e,!1),s3!==0&&(s3=0)}function f3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-cn(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=vn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=hn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&yt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||gn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&yt(r),En(n)){case 2:case 8:n=Tt;break;case 32:n=Et;break;case 268435456:n=tn;break;default:n=Et}return r=p3.bind(null,e),n=vt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&yt(r),e.callbackPriority=2,e.callbackNode=null,2}function p3(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(x4()&&e.callbackNode!==n)return null;var r=q;return(r=hn(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(x2(e,r,t),f3(e,St()),e.callbackNode!=null&&e.callbackNode===n?p3.bind(null,e):null)}function m3(e,t){if(x4())return null;x2(e,t,!0)}function h3(){if(s3===0){var e=ud;e===0&&(e=dn,!((dn<<=1)&261888)&&(dn=256)),s3=e}return s3}function g3(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:xi(e)}for(var _3=0;_3<gc.length;_3++){var v3=gc[_3];_c(v3.toLowerCase(),`on`+(v3[0].toUpperCase()+v3.slice(1)))}_c(cc,`onAnimationEnd`),_c(lc,`onAnimationIteration`),_c(uc,`onAnimationStart`),_c(`dblclick`,`onDoubleClick`),_c(`focusin`,`onFocus`),_c(`focusout`,`onBlur`),_c(dc,`onTransitionRun`),_c(fc,`onTransitionStart`),_c(pc,`onTransitionCancel`),_c(mc,`onTransitionEnd`),xr(`onMouseEnter`,[`mouseout`,`mouseover`]),xr(`onMouseLeave`,[`mouseout`,`mouseover`]),xr(`onPointerEnter`,[`pointerout`,`pointerover`]),xr(`onPointerLeave`,[`pointerout`,`pointerover`]),br(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),br(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),br(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),br(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),br(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),br(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var y3=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),b3=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(y3));function x3(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Sc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Sc(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[or];n===void 0&&(n=t[or]=new Set);var r=e+`__bubble`;n.has(r)||(T3(t,e,2,!1),n.add(r))}function S3(e,t,n){var r=0;t&&(r|=4),T3(n,e,r,t)}var C3=`_reactListening`+Math.random().toString(36).slice(2);function w3(e){if(!e[C3]){e[C3]=!0,vr.forEach(function(t){t!==`selectionchange`&&(b3.has(t)||S3(t,!1,e),S3(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[C3]||(t[C3]=!0,S3(`selectionchange`,!1,t))}}function T3(e,t,n,r){switch(u5(t)){case 2:var i=i5;break;case 8:i=a5;break;default:i=o5}n=i.bind(null,t,n,e),i=void 0,!aa||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function E3(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var c=r.stateNode.containerInfo;if(c===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;c!==null;){if((o=pr(c))===null)return;if((l=o.tag)===5||l===6||l===26||l===27){r=a=o;continue e}c=c.parentNode}}r=r.return}na(function(){var r=a,i=wi(n),o=[];e:{var c=hc.get(e);if(c!==void 0){var l=ga,u=e;switch(e){case`keypress`:if(da(n)===0)break e;case`keydown`:case`keyup`:l=so;break;case`focusin`:u=`focus`,l=Ta;break;case`focusout`:u=`blur`,l=Ta;break;case`beforeblur`:case`afterblur`:l=Ta;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Ca;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=wa;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=uo;break;case cc:case lc:case uc:l=Ea;break;case mc:l=fo;break;case`scroll`:case`scrollend`:l=va;break;case`wheel`:l=po;break;case`copy`:case`cut`:case`paste`:l=eo;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=co;break;case`submit`:l=lo;break;case`toggle`:case`beforetoggle`:l=mo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=ra(m,p))!=null&&d.push(e6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),o.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Ci&&(u=n.relatedTarget||n.fromElement)&&(pr(u)||u[ar]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?pr(l):null)!==null&&(f=s(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Ca,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=co,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:hr(c),h=l==null?u:hr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,pr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?x(c,l,n6):null,c!==null&&r6(o,u,c,d,!1),l!==null&&f!==null&&r6(o,f,l,d,!0)))}e:{if(c=r?hr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=as;else if(Eo(c)){if(os)_=hs;else{_=ps;var v=fs}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&vi(r.elementType)&&(_=as):_=ms;if(_&&=_(e,r)){es(o,_,n,i);break e}v&&v(e,c,r)}switch(v=r?hr(r):window,e){case`focusin`:(Eo(v)||v.contentEditable===`true`)&&(Ts=v,Es=r,ec=null);break;case`focusout`:ec=Es=Ts=null;break;case`mousedown`:tc=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:tc=!1,nc(o,n,i);break;case`selectionchange`:if(ws)break;case`keydown`:case`keyup`:nc(o,n,i)}var y;if(go)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else wo?So(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(yo&&n.locale!==`ko`&&(wo||b!==`onCompositionStart`?b===`onCompositionEnd`&&wo&&(y=ua()):(sa=i,ca=`value`in sa?sa.value:sa.textContent,wo=!0)),v=t6(r,b),0<v.length&&(b=new to(b,e,null,n,i),o.push({event:b,listeners:v}),(y||(y=Co(n))!==null)&&(b.data=y))),(y=vo?function(e,t){switch(e){case`compositionend`:return Co(t);case`keypress`:return t.which===32?(xo=!0,bo):null;case`textInput`:return(e=t.data)===bo&&xo?null:e;default:return null}}(e,n):function(e,t){if(wo)return e===`compositionend`||!go&&So(e,t)?(e=ua(),la=ca=sa=null,wo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return yo&&t.locale!==`ko`?null:t.data;default:return null}}(e,n))&&(b=t6(r,`onBeforeInput`),0<b.length&&(v=new to(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),function(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=g3((i[ir]||null).action),o=r.submitter;o&&(t=(t=o[ir]||null)?g3(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new ga(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(s3!==0){var e=new FormData(i,o);xh(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),xh(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}(o,e,r,n,i)}x3(o,t)})}function e6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function t6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=ra(e,n))!=null&&r.unshift(e6(e,i,a)),(i=ra(e,t))!=null&&r.push(e6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function n6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function r6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=ra(n,a))!=null&&o.unshift(e6(n,l,c)):i||(l=ra(n,a))!=null&&o.push(e6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var i6=/\r\n?/g,a6=/\u0000|\uFFFD/g;function o6(e){return(typeof e==`string`?e:``+e).replace(i6,`
`).replace(a6,``)}function s6(e,t){return t=o6(t),o6(e)===t}function $(e,t,n,r,i,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||mi(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&mi(e,``+r);else return;break;case`className`:ei(e,`class`,r);break;case`tabIndex`:ei(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:ei(e,n,r);break;case`style`:_i(e,r,o);return;case`data`:if(t!==`object`){ei(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xi(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xi(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Si);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=xi(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Er(e,`popover`,r);break;case`xlinkActuate`:ti(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:ti(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:ti(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:ti(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:ti(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:ti(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:ti(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:ti(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:ti(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Er(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=yi.get(n)||n,Er(e,n,r);else return}k=!0}function c6(e,t,n,r,i,o){switch(n){case`style`:_i(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)mi(e,r);else if(typeof r==`number`||typeof r==`bigint`)mi(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Si);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!yr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),o=n.slice(2,i?n.length-7:void 0),t=e[ir]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,i);break e}k=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Er(e,n,r)}return}k=!0}function l6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,o,s,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(a(137,t));break;default:$(e,t,r,d,n,null)}}li(e,o,c,l,u,s,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(i)&&(c=n[i])!=null)switch(i){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&di(e,!!r,n,!0):di(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(a(91));break;default:$(e,t,s,c,n,null)}pi(e,r,i,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<y3.length;r++)Q(y3[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,u,r,n,null)}return;default:if(vi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&c6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var u6={};function d6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(k=!0),o=m;break;case`name`:m!==f&&(k=!0),i=m;break;case`checked`:m!==f&&(k=!0),u=m;break;case`defaultChecked`:m!==f&&(k=!0),d=m;break;case`value`:m!==f&&(k=!0),s=m;break;case`defaultValue`:m!==f&&(k=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(a(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}ci(e,s,c,l,u,d,o,i);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(i in r)if(o=r[i],l=n[i],r.hasOwnProperty(i)&&(o!=null||l!=null))switch(i){case`value`:o!==l&&(k=!0),p=o;break;case`defaultValue`:o!==l&&(k=!0),c=o;break;case`multiple`:o!==l&&(k=!0),s=o;default:o!==l&&$(e,t,i,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?di(e,!!n,n?[]:``,!1):di(e,!!n,t,!0)):di(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(s in r)if(i=r[s],o=n[s],r.hasOwnProperty(s)&&(i!=null||o!=null))switch(s){case`value`:i!==o&&(k=!0),p=i;break;case`defaultValue`:i!==o&&(k=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(a(91));break;default:i!==o&&$(e,t,s,i,r,o)}fi(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(k=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(a(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(vi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&c6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||c6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function f6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}var p6=null,m6=null;function h6(e){return e.nodeType===9?e:e.ownerDocument}function g6(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function _6(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function v6(e,t,n,r){return n=h6(n).createElement(e),n[rr]=r,n[ir]=t,l6(n,e,t),O(n),n}function y6(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var b6=null,x6=typeof setTimeout==`function`?setTimeout:void 0,S6=typeof clearTimeout==`function`?clearTimeout:void 0,C6=typeof Promise==`function`?Promise:void 0,w6=typeof requestAnimationFrame==`function`?requestAnimationFrame:x6,T6=typeof queueMicrotask==`function`?queueMicrotask:C6===void 0?x6:function(e){return C6.resolve(null).then(e).catch(E6)};function E6(e){setTimeout(function(){throw e})}function eb(e){return e===`head`}function tb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),t7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_8(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_8(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[ur]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_8(e.ownerDocument.body)}n=i}while(n);t7(t)}function nb(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function rb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function ib(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function ab(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ob(e){return ab(e.getBoundingClientRect(),getComputedStyle(e),e)}function sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return ab(t,n,e)}function cb(e){return e.documentElement.clientHeight}function lb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function ub(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}function db(e){return{name:e,group:new ub(`group`,e),imagePair:new ub(`image-pair`,e),old:new ub(`old`,e),new:new ub(`new`,e)}}function fb(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}function pb(e,t,n,r){return v(e).addEventListener(t,n,r),!1}function mb(e,t,n,r){return v(e).removeEventListener(t,n,r),!1}function hb(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function gb(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function _b(e,t,n,r){if(e.length===0)return-1;r=gb(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&gb(a.optionsOrUseCapture)===r)return i}return-1}function vb(e,t){return e.tag!==6&&(e=v(e),function(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}(e,t))}function yb(e,t){return t.push(e),!1}function bb(e,t){return e.tag===6?!1:(e=v(e))===t||e.contains(t)?(t.blur(),!0):!1}function xb(e,t){return e.tag===6||(e=v(e),t.observe(e)),!1}ub.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},ub.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},ub.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)},fb.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(_b(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=hb(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),p(this._fragmentFiber.child,!1,pb,e,s,r)}this._eventListeners=a}},fb.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=_b(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=hb(i.optionsOrUseCapture),p(this._fragmentFiber.child,!1,mb,e,n,i),r.splice(t,1),a!==null&&a()}},fb.prototype.dispatchEvent=function(e){var t=m(this._fragmentFiber);if(t===null)return!0;t=v(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},fb.prototype.focus=function(e){p(this._fragmentFiber.child,!0,vb,e,void 0,void 0)},fb.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,yb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!vb(t[n],e);n--);},fb.prototype.blur=function(){var e=m(this._fragmentFiber);e!==null&&(e=v(e),(e=h6(e).activeElement)!==null&&p(this._fragmentFiber.child,!1,bb,e,void 0,void 0))},fb.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,xb,e,void 0,void 0)},fb.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,Sb,e,void 0,void 0);for(var n=t=0;n<Cb.length;n++){var r=Cb[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Cb[t++]=r}Cb.length=t}};function Sb(e,t){return e.tag===6||(e=v(e),t.unobserve(e)),!1}var Cb=[],wb=!1;function Tb(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=v(e),t.push.apply(t,e.getClientRects());return!1}function Eb(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fb.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,Tb,e,void 0,void 0),e},fb.prototype.getRootNode=function(e){var t=m(this._fragmentFiber);return t===null?this:v(t).getRootNode(e)},fb.prototype.compareDocumentPosition=function(e){var t=m(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];p(this._fragmentFiber.child,!1,yb,n,void 0,void 0);var r=v(t);if(n.length===0){if(n=r,h(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=g(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=v(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=v(n[0]),i=v(n[n.length-1]);var a=h(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||function(e,t,n,r,i){var a=pr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=m(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=x(n,a,ne))===null?t=!1:(p(t,!0,ee,a,n),a=y,y=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=x(r,a,ne))===null?t=!1:(p(t,!0,te,a,r),a=y,b=y=null,t=a!==null)),t):!1}(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC},fb.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(a(566));var t=[];p(this._fragmentFiber.child,!1,yb,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=g(this._fragmentFiber);if((r=n?r[1]||r[0]||m(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=v(r),Eb(e,n);return}if((r=v(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=v(i),Eb(i,n)):v(i).scrollIntoView(e),r+=n?-1:1}};function e8(e,t){return e=v(e),t8(e,t),!1}function t8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function n8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<Cb.length;i++){var a=Cb[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Cb[r++]=a)}Cb.length=r,n.observe(e)}),t8(e,t))}function r8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?function(e,t,n){Cb.push({fragmentInstance:e,observer:t,instance:n}),wb||(wb=!0,function(e){w6(function(){w6(function(t){return e(t)})})}(function(){wb=!1;var e=Cb;Cb=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function i8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:i8(n),fr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function a8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[ur])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=d8(e.nextSibling))===null)break}return null}function o8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=d8(e.nextSibling))===null)return null;return e}function s8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=d8(e.nextSibling))===null)return null;return e}function c8(e){return e.data===`$?`||e.data===`$~`}function l8(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function u8(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function d8(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var f8=null;function p8(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return d8(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function m8(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function h8(e,t,n){switch(t=h6(n),e){case`html`:if(!(e=t.documentElement))throw Error(a(452));return e;case`head`:if(!(e=t.head))throw Error(a(453));return e;case`body`:if(!(e=t.body))throw Error(a(454));return e;default:throw Error(a(451))}}function g8(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,u6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Si&&(e.onclick=null),fr(e)}function _8(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);fr(e)}var v8=new Map,y8=new Set;function b8(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var x8=T.d;T.d={f:function(){var e=x8.f(),t=T2();return e||t},r:function(e){var t=mr(e);t!==null&&t.tag===5&&t.type===`form`?Ch(t):x8.r(e)},D:function(e){x8.D(e),C8(`dns-prefetch`,e,null)},C:function(e,t){x8.C(e,t),C8(`preconnect`,e,t)},L:function(e,t,n){x8.L(e,t,n);var r=S8;if(r&&e&&t){var i=`link[rel="preload"][as="`+si(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+si(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+si(n.imageSizes)+`"]`)):i+=`[href="`+si(e)+`"]`;var a=i;switch(t){case`style`:a=T8(e);break;case`script`:a=nx(e)}if(!(v8.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),v8.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(E8(a))||t===`script`&&r.querySelector(rx(a))))){var o=r.createElement(`link`);l6(o,`link`,e),t===`style`&&(o[dr]=!0,o.onload=o.onerror=function(){_r(o)}),O(o),r.head.appendChild(o)}}},m:function(e,t){x8.m(e,t);var n=S8;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+si(r)+`"][href="`+si(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=nx(e)}if(!v8.has(a)&&(e=S({rel:`modulepreload`,href:e},t),v8.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(rx(a)))return}r=n.createElement(`link`),l6(r,`link`,e),O(r),n.head.appendChild(r)}}},X:function(e,t){x8.X(e,t);var n=S8;if(n&&e){var r=gr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=S({src:e,async:!0},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),O(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){x8.S(e,t,n);var r=S8;if(r&&e){var i=gr(r).hoistableStyles,a=T8(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(E8(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=v8.get(a))&&ox(e,n);var c=o=r.createElement(`link`);O(c),l6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,ax(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){x8.M(e,t);var n=S8;if(n&&e){var r=gr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=S({src:e,async:!0,type:`module`},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),O(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var S8=typeof document>`u`?null:document;function C8(e,t,n){var r=S8;if(r&&typeof t==`string`&&t){var i=si(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),y8.has(i)||(y8.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),l6(t,`link`,e),O(t),r.head.appendChild(t)))}}function w8(e,t,n,r){var i=(i=it.current)?b8(i):null;if(!i)throw Error(a(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=T8(n.href),t=gr(i).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=T8(n.href);var o=gr(i).hoistableStyles,s=o.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=i.querySelector(E8(e)))?o._p||(s.instance=o,s.state.loading=5):((o=v8.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},v8.set(e,o)),tx(i,e,o,s.state))),t&&r===null)throw Error(a(528,``));return s}if(t&&r!==null)throw Error(a(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=nx(n),t=gr(i).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(a(444,e))}}function T8(e){return`href="`+si(e)+`"`}function E8(e){return`link[rel="stylesheet"][`+e+`]`}function ex(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function tx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[dr]){r.loading=1;return}}else t=e.createElement(`link`),t[dr]=!0,t.onload=t.onerror=_r.bind(null,t),l6(t,`link`,n),O(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function nx(e){return`[src="`+si(e)+`"]`}function rx(e){return`script[async]`+e}function ix(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+si(n.href)+`"]`);if(r)return t.instance=r,O(r),r;var i=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),O(r),l6(r,`style`,i),ax(r,n.precedence,e),t.instance=r;case`stylesheet`:i=T8(n.href);var o=e.querySelector(E8(i));if(o)return t.state.loading|=4,t.instance=o,O(o),o;r=ex(n),(i=v8.get(i))&&ox(r,i),o=(e.ownerDocument||e).createElement(`link`),O(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),l6(o,`link`,r),t.state.loading|=4,ax(o,n.precedence,e),t.instance=o;case`script`:return o=nx(n.src),(i=e.querySelector(rx(o)))?(t.instance=i,O(i),i):(r=n,(i=v8.get(o))&&(r=S({},n),sx(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),O(i),l6(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(a(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,ax(r,n.precedence,e));return t.instance}function ax(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function ox(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function sx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var cx=null;function lx(e,t,n){if(cx===null){var r=new Map,i=cx=new Map;i.set(n,r)}else i=cx,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[ur]||a[rr]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function ux(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function dx(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function fx(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function px(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function mx(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=px(t),e.suspenseyImages.push(t)),e=yx.bind(e),t.decode().then(e,e))}function hx(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=T8(r.href),a=t.querySelector(E8(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=vx.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,O(a);return}a=t.ownerDocument||t,r=ex(r),(i=v8.get(i))&&ox(r,i),a=a.createElement(`link`),O(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),l6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=vx.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var gx=0;function _x(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)xx(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function vx(){this.count--,_x(this)}function yx(){this.imgCount--,_x(this)}var bx=null;function xx(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bx=new Map,t.forEach(Sx,e),bx=null,vx.call(e))}function Sx(e,t){if(!(t.state.loading&4)){var n=bx.get(e);if(n)var r=n.get(null);else{n=new Map,bx.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=vx.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var Cx={$$typeof:C,Provider:null,Consumer:null,_currentValue:Te,_currentValue2:Te,_threadCount:0};function wx(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bn(0),this.hiddenUpdates=bn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Tx(e,t,n,r,i,a){i=function(e){return e?e=al:al}(i),r.context===null?r.context=i:r.pendingContext=i,r=mf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=hf(e,r,t))!==null&&(b2(n,e,t),gf(n,e,t))}function Ex(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function e5(e,t){Ex(e,t),(e=e.alternate)&&Ex(e,t)}function t5(e){if(e.tag===13||e.tag===31){var t=nl(e,67108864);t!==null&&b2(t,e,67108864),e5(e,67108864)}}function n5(e){if(e.tag===13||e.tag===31){var t=_2();t=Tn(t);var n=nl(e,t);n!==null&&b2(n,e,t),e5(e,t)}}var r5=!0;function i5(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,o5(e,t,n,r)}finally{T.p=a,w.T=i}}function a5(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,o5(e,t,n,r)}finally{T.p=a,w.T=i}}function o5(e,t,n,r){if(r5){var i=s5(r);if(i===null)E3(e,t,r,c5,n),y5(e,r);else if(function(e,t,n,r,i){switch(t){case`focusin`:return f5=b5(f5,e,t,n,r,i),!0;case`dragenter`:return p5=b5(p5,e,t,n,r,i),!0;case`mouseover`:return m5=b5(m5,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return h5.set(a,b5(h5.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,g5.set(a,b5(g5.get(a)||null,e,t,n,r,i)),!0}return!1}(i,e,t,n,r))r.stopPropagation();else if(y5(e,r),t&4&&-1<v5.indexOf(e)){for(;i!==null;){var a=mr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=mn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-cn(o);s.entanglements[1]|=c,o&=~c}c3(a),!(W&6)&&(r2=St()+500,l3(0,!1))}}break;case 31:case 13:(s=nl(a,2))!==null&&b2(s,a,2),T2(),e5(a,2)}if((a=s5(r))===null&&E3(e,t,r,c5,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else E3(e,t,r,null,n)}}function s5(e){return e=wi(e),l5(e)}var c5=null;function l5(e){if(c5=null,(e=pr(e))!==null){var t=s(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=c(t))!==null)return e;e=null}else if(n===31){if((e=l(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return c5=e,null}function u5(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ct()){case wt:return 2;case Tt:return 8;case Et:case en:return 32;case tn:return 268435456;default:return 32}default:return 32}}var d5=!1,f5=null,p5=null,m5=null,h5=new Map,g5=new Map,_5=[],v5=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function y5(e,t){switch(e){case`focusin`:case`focusout`:f5=null;break;case`dragenter`:case`dragleave`:p5=null;break;case`mouseover`:case`mouseout`:m5=null;break;case`pointerover`:case`pointerout`:h5.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:g5.delete(t.pointerId)}}function b5(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=mr(t))!==null&&t5(t)):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i)),e}function x5(e){var t=pr(e.target);if(t!==null){var n=s(t);if(n!==null){if((t=n.tag)===13){if((t=c(n))!==null){e.blockedOn=t,tr(e.priority,function(){n5(n)});return}}else if(t===31){if((t=l(n))!==null){e.blockedOn=t,tr(e.priority,function(){n5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function S5(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=s5(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ci=r,n.target.dispatchEvent(r),Ci=null}else return(t=mr(n))!==null&&t5(t),e.blockedOn=n,!1;t.shift()}return!0}function C5(e,t,n){S5(e)&&n.delete(t)}function w5(){d5=!1,f5!==null&&S5(f5)&&(f5=null),p5!==null&&S5(p5)&&(p5=null),m5!==null&&S5(m5)&&(m5=null),h5.forEach(C5),g5.forEach(C5)}function T5(e,n){e.blockedOn===n&&(e.blockedOn=null,d5||(d5=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,w5)))}var E5=null;function e7(e){E5!==e&&(E5=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){E5===e&&(E5=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(l5(r||n)===null)continue;break}var a=mr(n);a!==null&&(e.splice(t,3),t-=3,xh(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function t7(e){function t(t){return T5(t,e)}f5!==null&&T5(f5,e),p5!==null&&T5(p5,e),m5!==null&&T5(m5,e),h5.forEach(t),g5.forEach(t);for(var n=0;n<_5.length;n++){var r=_5[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<_5.length&&(n=_5[0]).blockedOn===null;)x5(n),n.blockedOn===null&&_5.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[ir]||null;if(typeof a==`function`)o||e7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[ir]||null)s=o.formAction;else if(l5(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),e7(n)}}}function n7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function r7(e){this._internalRoot=e}function i7(e){this._internalRoot=e}i7.prototype.render=r7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(a(409));Tx(t.current,_2(),e,t,null,null)},i7.prototype.unmount=r7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tx(e.current,2,null,e,null,null),T2(),t[ar]=null}},i7.prototype.unstable_scheduleHydration=function(e){if(e){var t=er();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_5.length&&t!==0&&t<_5[n].priority;n++);_5.splice(n,0,e),n===0&&x5(e)}};var a7=n.version;if(a7!==`19.3.1`)throw Error(a(527,a7,`19.3.1`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(a(188)):(e=Object.keys(e).join(`,`),Error(a(268,e)));return e=function(e){var t=e.alternate;if(!t){if((t=s(e))===null)throw Error(a(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if((r=i.return)!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return d(i),e;if(o===r)return d(i),t;o=o.sibling}throw Error(a(188))}if(n.return!==r.return)n=i,r=o;else{for(var c=!1,l=i.child;l;){if(l===n){c=!0,n=i,r=o;break}if(l===r){c=!0,r=i,n=o;break}l=l.sibling}if(!c){for(l=o.child;l;){if(l===n){c=!0,n=o,r=i;break}if(l===r){c=!0,r=o,n=i;break}l=l.sibling}if(!c)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(n.tag!==3)throw Error(a(188));return n.stateNode.current===n?e:t}(t),e=e===null?null:f(e),e=e===null?null:e.stateNode};var o7={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var s7=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!s7.isDisabled&&s7.supportsFiber)try{an=s7.inject(o7),on=s7}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(a(299));var n=!1,r=``,i=_g,o=vg,s=yg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=function(e,t,n,r,i,a,o,s,c,l,u,d){return e=new wx(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=sl(3,null,null,t),e.current=a,a.stateNode=e,t=id(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},ff(a),e}(e,1,!1,null,null,n,r,null,i,o,s,n7),e[ar]=t.current,w3(e),new r7(t)}})),t=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=u(),n=t(),d=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),r=e(((e,t)=>{t.exports=d()})),p=r(),m=({text:e})=>e.split(/(\*\*.+?\*\*|`[^`]+`)/).map((e,t)=>e.startsWith(`**`)?p.jsx(`strong`,{children:e.slice(2,-2)},t):e.length>1&&e.startsWith("`")?p.jsx(`code`,{children:e.slice(1,-1)},t):p.jsx(l.Fragment,{children:e},t)),h=({text:e})=>e.split(`
`).filter(Boolean).map((e,t)=>p.jsx(`p`,{children:p.jsx(m,{text:e})},t)),g=/((?<!\S)#.*|[rfbt]?"""[^]*?"""|[rfbt]?'(?:[^'\\\n]|\\.)*'|[rfbt]?"(?:[^"\\\n]|\\.)*"|(?<!\S)(?:uv|uvx|pip|python)(?= )|\b(?:def|return|if|elif|else|for|in|while|break|continue|pass|class|import|from|as|with|try|except|finally|raise|lambda|yield|async|await|match|case|not|and|or|is|global|nonlocal|assert|del|None|True|False|self)\b|(?<!\S)@[\w.]+|\b\d[\d_.]*\b)/,_=({code:e})=>e.split(g).map((e,t)=>t%2?p.jsx(`span`,{className:e.startsWith(`#`)?`c-note`:/^[rfbt]?['"]/.test(e)?`c-text`:/^\d/.test(e)?`c-num`:/^(@|uv|pip|python)/.test(e)?`c-tag`:`c-word`,children:e},t):e),v=({n:e})=>p.jsx(`span`,{className:`stars`,role:`img`,"aria-label":`${e} of 3 stars`,children:[1,2,3].map(t=>p.jsx(`svg`,{viewBox:`0 0 24 24`,className:t<=e?`on`:``,children:p.jsx(`path`,{d:`m12 2.500 2.900 6.100 6.600.8-4.900 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600L2.500 9.400l6.600-.8Z`})},t))}),y={lock:`M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5Z`,check:`m5 13 4.500 4.500L19 7`,cross:`M6 6l12 12M18 6 6 18`,left:`M15 5l-7 7 7 7`,right:`m9 5 7 7-7 7`,bulb:`M9 18h6M10 21h4M8.500 15a6.500 6.500 0 1 1 7 0c-.7.600-.9 1.200-.9 2H9.400c0-.8-.2-1.400-.9-2Z`,flag:`M6 21V4h12l-3 4 3 4H6`},b=({name:e})=>p.jsx(`svg`,{className:`icon`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:p.jsx(`path`,{d:y[e]})}),ee=({children:e,className:t=``})=>p.jsx(`pre`,{className:`code `+t,children:p.jsx(`code`,{children:e})}),te=()=>({passed:{},code:{},hints:{},played:[],review:{},reviews:0,ticks:{},cards:{},mocks:0,mode:`easy`,unlocked:!1,sound:!0,started:!1});function ne(e){let t=te(),n;try{n=JSON.parse(e??`null`)}catch{return t}if(typeof n!=`object`||!n)return t;for(let e of Object.keys(t)){let r=t[e],i=n[e];typeof r==typeof i&&i!==null&&Array.isArray(r)===Array.isArray(i)&&Object.assign(t,{[e]:i})}[`easy`,`medium`,`hard`].includes(t.mode)||(t.mode=`easy`),t.played=t.played.filter(e=>typeof e==`string`);for(let[e,n]of Object.entries(t.passed))n&&n.stars>=1&&n.stars<=3||delete t.passed[e];for(let[e,n]of Object.entries(t.review))n&&Number.isFinite(n.due)&&Number.isInteger(n.step)||delete t.review[e];for(let e of[`code`,`hints`])for(let[n,r]of Object.entries(t[e]))typeof r!=(e===`code`?`string`:`number`)&&delete t[e][n];return t}var x=864e5,S=[1,3,7,16,40],re=(e,t,n=Date.now())=>{let r=t?Math.min((e?.step??0)+1,S.length-1):0;return{step:r,due:n+S[r]*x}},ie=e=>e>=3?1:e===2?2:3,ae=(e,t)=>(e.boss?200:100)*(1+(t.mode===`medium`?.25:t.mode===`hard`?.5:0))*(t.stars===3?1:t.stars===2?.8:.5),oe=(e,t,n)=>{if(e.unlocked||e.passed[n.id])return!0;let r=t.indexOf(n);return r===0||n.n===0&&n.world===4&&e.passed[`0.boss`]?!0:n.n===0&&n.world===5||n.n===0&&n.world===11?!!e.passed[`3.boss`]:!!e.passed[t[r-1].id]},se=`coil-peak`,ce=new Set,le;try{le=ne(localStorage.getItem(se))}catch{le=te()}var C={get:()=>le,subscribe:e=>(ce.add(e),()=>{ce.delete(e)}),set:e=>{le={...le,...e};try{localStorage.setItem(se,JSON.stringify(le))}catch{}ce.forEach(e=>e())}},ue=()=>l.useSyncExternalStore(C.subscribe,C.get),de=e=>(addEventListener(`hashchange`,e),()=>removeEventListener(`hashchange`,e)),fe=e=>{location.hash=`/`+e},pe;function me(e){if(!C.get().sound)return;(pe??=new AudioContext).resume();let t=pe.currentTime;({right:[659,880],wrong:[262,220],pass:[523,659,784,1047]})[e].forEach((n,r)=>{let i=pe.createOscillator(),a=pe.createGain(),o=t+r*.09;i.type=e===`wrong`?`sine`:`triangle`,i.frequency.value=n,a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(.12,o+.012),a.gain.exponentialRampToValueAtTime(8e-4,o+.32),i.connect(a).connect(pe.destination),i.start(o),i.stop(o+.34)})}var he=e=>{let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},ge={quiz:`Quiz`,predict:`What will happen?`,gap:`Fill the gap`,bug:`Find the wrong line`,order:`Put it in order`};function _e({p:e,onDone:t,last:n}){let[r,i]=l.useState(!1),[a,o]=l.useState(null),[s,c]=l.useState([]),[u,d]=l.useState(null),f=l.useRef(null),h=l.useMemo(()=>`answers`in e?he(e.answers.map((e,t)=>t)):e.kind===`order`?(()=>{let t=he(e.lines.map((e,t)=>t));for(;t.every((e,t)=>e===t);)t=he(t);return t})():[],[e]),g=l.useMemo(()=>e.kind===`bug`?[e.wrong,e.lines.findIndex((t,n)=>n!==e.wrong&&t.trim().length>2&&Math.abs(n-e.wrong)<=3)]:`answers`in e?[0,1+Math.floor(Math.random()*(e.answers.length-1))]:[],[e]);l.useEffect(()=>{u!==null&&f.current?.focus()},[u]);let v=e=>{d(e),me(e?`right`:`wrong`)},y=u!==null,te=(e,t)=>{y||(o(e),v(t))},ne=t=>{if(y)return;let n=[...s,t];c(n),e.kind===`order`&&n.length===e.lines.length&&v(n.every((t,n)=>e.lines[t]===e.lines[n]))},x=()=>{if(e.kind!==`order`)return;let t=0;for(;t<s.length&&e.lines[s[t]]===e.lines[t];)t++;c([...s.slice(0,t),h.find(n=>e.lines[n]===e.lines[t]&&!s.slice(0,t).includes(n))])};return p.jsxs(`div`,{className:`puzzle`,children:[p.jsx(`p`,{className:`kind`,children:ge[e.kind]}),p.jsx(`h2`,{children:p.jsx(m,{text:e.ask})}),`code`in e&&e.code&&p.jsx(ee,{children:p.jsx(_,{code:e.kind===`gap`&&y?e.code.replace(`___`,e.answers[0]):e.code})}),`answers`in e&&p.jsx(`div`,{className:`answers`,children:h.map(t=>p.jsxs(`button`,{disabled:y||r&&!g.includes(t),className:y?t===0?`right`:t===a?`wrong`:``:``,onClick:()=>te(t,t===0),children:[y&&t===0&&p.jsx(b,{name:`check`}),y&&t===a&&t!==0&&p.jsx(b,{name:`cross`}),p.jsx(`span`,{children:e.kind===`quiz`?p.jsx(m,{text:e.answers[t]}):e.answers[t]})]},t))}),e.kind===`bug`&&p.jsx(`div`,{className:`lines`,children:e.lines.map((t,n)=>t.trim()?p.jsxs(`button`,{disabled:y||r&&!g.includes(n),className:y?n===e.wrong?`found`:n===a?`wrong`:``:``,onClick:()=>te(n,n===e.wrong),children:[p.jsx(`i`,{children:n+1}),p.jsx(`code`,{children:p.jsx(_,{code:t})})]},n):p.jsx(`div`,{className:`gap`},n))}),e.kind===`order`&&p.jsxs(p.Fragment,{children:[p.jsxs(`ol`,{className:`lines built`,"aria-label":`Your order`,children:[y&&!u?e.lines.map((e,t)=>p.jsx(`li`,{children:p.jsx(`code`,{children:p.jsx(_,{code:e})})},t)):s.map((t,n)=>p.jsx(`li`,{children:p.jsx(`button`,{disabled:y,onClick:()=>c(s.filter((e,t)=>t!==n)),title:`Take it back`,children:p.jsx(`code`,{children:p.jsx(_,{code:e.lines[t]})})})},t)),!s.length&&p.jsx(`li`,{className:`empty`,children:`Tap the lines below in the right order.`})]}),!y&&p.jsx(`div`,{className:`lines pool`,children:h.filter(e=>!s.includes(e)).map(t=>p.jsx(`button`,{onClick:()=>ne(t),children:p.jsx(`code`,{children:p.jsx(_,{code:e.lines[t].trim()})})},t))})]}),!y&&p.jsxs(`button`,{className:`hint-b`,disabled:r&&e.kind!==`order`,onClick:()=>e.kind===`order`?x():i(!0),children:[p.jsx(b,{name:`bulb`}),e.kind===`order`?`Hint: place the next line`:`Hint: leave only two`]}),p.jsx(`div`,{className:`verdict`,"aria-live":`polite`,children:y&&p.jsxs(`div`,{className:u?`good`:`bad`,children:[p.jsx(`h3`,{children:u?`Right`:`Not quite. The right answer is marked.`}),!u&&`answers`in e&&p.jsxs(`p`,{children:[`Right answer: `,p.jsx(`b`,{children:e.kind===`quiz`?p.jsx(m,{text:e.answers[0]}):p.jsx(`code`,{children:e.answers[0]})})]}),!u&&e.kind===`bug`&&p.jsxs(`p`,{children:[`The problem is in line `,e.wrong+1,`.`]}),!u&&e.kind===`order`&&p.jsx(`p`,{children:`The list above now shows the right order.`}),p.jsx(`p`,{children:p.jsx(m,{text:e.why})}),p.jsx(`button`,{ref:f,className:`main`,onClick:()=>t(u),children:n})]})})]})}function ve({list:e,onAnswer:t,onEnd:n}){let[r,i]=l.useState(()=>e.map(e=>({...e,again:!1}))),[a,o]=l.useState(0),s=r[a];return p.jsxs(p.Fragment,{children:[p.jsxs(`div`,{className:`round`,children:[p.jsx(`progress`,{value:a,max:r.length,"aria-label":`Exercises done`}),p.jsxs(`span`,{children:[a+1,` of `,r.length]})]}),s.again&&p.jsx(`p`,{className:`again`,children:`You had this one wrong. Try it once more.`}),p.jsx(_e,{p:s.p,last:a+1===r.length?`Continue`:`Next`,onDone:e=>{t(s.key,e,s.again);let c=e?r:[...r,{...s,again:!0}];i(c),a+1===c.length?n():o(a+1)}},a)]})}var ye=e=>e.replace(/^\n+|\s+$/g,``);function be(e,t,n){let r=n.split(`
`),i=r.findIndex(e=>e.startsWith(`= `)),a=r.slice(i).join(` `).replace(/^= /,``).trim(),o=r.slice(0,i);if(i<0)throw Error(`No reason for "${t}"`);if(e===`order`)return{kind:e,ask:t,lines:o.filter(e=>e.trim()),why:a};if(e===`bug`){let n=ye(o.join(`
`)).split(`
`),r=n.findIndex(e=>e.startsWith(`>> `));if(r<0)throw Error(`No wrong line in "${t}"`);return{kind:e,ask:t,lines:n.map(e=>e.replace(/^>> /,``)),wrong:r,why:a}}let s=o.filter(e=>e.startsWith(`+ `)).map(e=>e.slice(2)),c=o.filter(e=>e.startsWith(`- `)).map(e=>e.slice(2));if(s.length!==1||!c.length)throw Error(`Answers of "${t}"`);return{kind:e,ask:t,code:ye(o.filter(e=>!/^[+-] /.test(e)).join(`
`)),answers:[...s,...c],why:a}}function xe(e){let t=e=>e.replace(/^[~=] ?/,``),n={easy:e.split(`
`).map(t).join(`
`)+`
`,medium:``,hard:``},r=[],i=!1;for(let t of e.split(`
`))t[0]===r.at(-1)?.[0]?.[0]?r.at(-1).push(t):r.push([t]);for(let e of r){let r=e.map(t);if(e[0][0]!==`~`){n.medium+=r.join(`
`)+`
`,n.hard+=r.join(`
`)+`
`;continue}let a=` `.repeat(Math.min(...r.filter(e=>e.trim()).map(e=>e.search(/\S/)))),o=[],s=a?`${a}pass  # your code here`:`# Your code here`,c=``;for(let e of r){if(!e.startsWith(a)||/\s/.test(e[a.length]??` `))continue;let t=e.slice(a.length),n=/^((?:async )?def .*?\)(?: -> .+?)?:|class .*?:)(?:\s|$)/.exec(t),r=/^(\w+)(?:: [^=]+)? = /.exec(t);t.startsWith(`@`)?c+=e+`
`:(n?o.push(`${c}${a}${n[1]}
${a}    pass  # your code`):r&&o.push(`${a}# ${r[1]}: your code`),c=``)}n.medium+=(o.join(`

`)||s)+`
`,(!i||a)&&(n.hard+=s+`
`),i=!0}return n}var Se=Object.assign({"./worlds/0.md":`#> Foothill Meadow
topic: First steps in Python
color: #3d7a2e

#> Names and values
The snake wakes up at the foot of the mountain. Before it climbs, it writes down what is in its bag.
## learn
A **variable** is a name for a value. You make it with \`=\`: \`apples = 3\`. You need no keyword and no type.
Every value has a type: \`3\` is an \`int\`, \`2.5\` a \`float\`, \`"Kai"\` a \`str\` (text), \`True\` a \`bool\`, and \`None\` means "nothing here". \`type(x)\` tells you which one.
\`print()\` shows values. Commas between them add one space. A line that starts with \`#\` is a note for people, Python skips it.
## demo
apples = 3
weight = 2.5
owner = "Kai"

apples = apples + 1   # the name now points to a new value

print(owner, "has", apples, "apples")
print(type(weight))
## predict What does this print?
x = 5
y = x
x = 7
print(y)
+ 5
- 7
- 12
- x
= y got the value 5. Giving x a new value later does not change y.
## bug Which line stops the program?
name = "Kai"
steps = 10
>> print(Name)
print(steps)
= Python cares about capital letters. name exists, Name does not, so you get a NameError.
## task
Make three variables: \`climber\` with the text \`Mira\`, \`height\` with the number \`1200\`, and \`ready\` with the value \`True\`.
Then print exactly one line with them: \`Mira 1200 True\`.
## start
~ climber = ""
~ height = 0
~ ready = False
~ 
~ print(climber)
## done
climber = "Mira"
height = 1200
ready = True

print(climber, height, ready)
## test the three values are right
eq(climber, "Mira", "climber"); eq(height, 1200, "height"); eq(ready, True, "ready")
## test the program prints Mira 1200 True
eq(shown, "Mira 1200 True")
## hint
Text needs quotes, numbers and \`True\` do not.
## hint
Give print all three names with commas: \`print(climber, height, ready)\`.
## why
Each name points to a value of its own type. print changes every value to text and puts one space between them.

#> Numbers and input
The path has 135 steps, and the snake wants to know how many breaks it needs.
## learn
\`+ - * **\` are plus, minus, times and power. \`/\` always gives a float: \`7 / 2\` is \`3.5\`.
\`//\` divides and rounds down, \`%\` gives the rest: \`7 // 2\` is \`3\` and \`7 % 2\` is \`1\`. They are perfect for groups, minutes and "every third one".
\`input()\` asks the user and always gives back **text**. Turn it into a number with \`int()\` or \`float()\`. In this game, \`input.txt\` holds the answers.
## demo
steps = int(input("How many steps? "))
each = int(input("Steps before a break? "))

print("Breaks:", steps // each)
print("Steps left:", steps % each)
print("Exact:", steps / each)
print("Rounded:", round(steps / each, 2))
## predict What does this print?
print(17 // 5, 17 % 5)
+ 3 2
- 3.4 2
- 2 3
- 3 5
= 5 fits into 17 three times, which makes 15. The rest is 2.
## quiz A user types 5. What is \`input() * 3\`?
+ \`"555"\`, because input() gives text
- \`15\`
- \`"15"\`
- An error
= Text times 3 repeats the text. Use int(input()) to calculate.
## task
Read two whole numbers with \`input()\`: first minutes, then a pace (minutes for one kilometre).
Store the whole hours in \`hours\`, the minutes left over in \`rest\`, and the kilometres (minutes / pace) rounded to 1 digit in \`km\`. Print them in one line: hours, rest, km.
For 135 and 12 it prints \`2 15 11.2\`.
## file input.txt
135
12
## start
~ minutes = int(input())
~ pace = input()
~ 
~ hours = 0
~ rest = 0
~ km = 0
~ 
~ print(hours, rest, km)
## done
minutes = int(input())
pace = int(input())

hours = minutes // 60
rest = minutes % 60
km = round(minutes / pace, 1)

print(hours, rest, km)
## test 135 minutes at pace 12 give 2 15 11.2
eq(shown, "2 15 11.2")
## test it works for other numbers
eq(again(typed="59\\n10").shown, "0 59 5.9"); eq(again(typed="600\\n7").shown, "10 0 85.7")
## hint
Both inputs are text at first. Change both with \`int()\`.
## hint
\`minutes // 60\` gives the hours, \`minutes % 60\` the rest, \`round(minutes / pace, 1)\` the kilometres.
## why
// and % split a number into full groups and a rest. / gives the exact result, and round keeps one digit.

#> Text and slices
On an old signpost the letters are mixed up. The snake has to cut out the right part.
## learn
Text (\`str\`) is a row of characters. \`word[0]\` is the first one, \`word[-1]\` the last one. Counting starts at 0.
A **slice** \`word[a:b]\` takes from a up to, but not including, b. Leave one out to go to the edge: \`word[:3]\`, \`word[3:]\`. \`word[::-1]\` is the text backwards.
Text never changes. Methods give you new text: \`upper()\`, \`lower()\`, \`strip()\`, \`replace(a, b)\`. \`len(word)\` is its length, and \`"a" in word\` asks if it is inside.
## demo
sign = "  Peak Trail 7 "

clean = sign.strip()
print(clean)
print(clean[0], clean[-1])
print(clean[:4])
print(clean[::-1])
print(clean.upper(), len(clean), "Trail" in clean)
## predict What does this print?
word = "python"
print(word[1:4])
+ yth
- pyt
- ytho
- yt
= Position 1 is y. The slice stops before position 4, so you get the characters 1, 2 and 3.
## bug Which line raises an error?
word = "cat"
big = word.upper()
>> word[0] = "b"
print(big)
= Text cannot be changed in place. Build new text instead: "b" + word[1:].
## task
Write code for the variable \`code\`, a text like \`  trail-042-NORTH \`.
Make \`clean\` (without the spaces around it), \`kind\` (the first 5 characters, first letter big: \`Trail\`), \`number\` (the 3 digits as an int) and \`direction\` (everything after the second \`-\`, in small letters).
The parts always have the same length at the front, so slices are enough.
## start
= code = "  trail-042-NORTH "
~ clean = code
~ kind = clean
~ number = 0
~ direction = clean
~ 
= print(kind, number, direction)
## done
code = "  trail-042-NORTH "
clean = code.strip()
kind = clean[:5].capitalize()
number = int(clean[6:9])
direction = clean[10:].lower()
print(kind, number, direction)
## test clean has no spaces around it
eq(clean, "trail-042-NORTH")
## test kind is Trail and number is 42
eq(kind, "Trail", "kind"); eq(number, 42, "number")
## test direction is north
eq(direction, "north")
## test it is worked out from the code
m = again({"main.py": src.replace("trail-042-NORTH", "steps-917-SOUTHWEST")}).me; eq((m.kind, m.number, m.direction), ("Steps", 917, "southwest"), "for steps-917-SOUTHWEST")
## hint
Count from 0: \`trail\` is 0 to 4, the first \`-\` is 5, the digits are 6, 7 and 8.
## hint
\`clean[:5].capitalize()\`, \`int(clean[6:9])\` and \`clean[10:].lower()\`.
## why
Slices cut by position, and each method gives new text that you can store. int("042") ignores the zero in front.

#> f-strings and text methods
The mountain guide wants neat signs, not a chain of plus signs.
## learn
An **f-string** puts values into text: \`f"{name} is {age}"\`. Any expression works inside the braces.
After a colon comes the format: \`{price:.2f}\` shows 2 digits after the point, \`{n:,}\` adds commas to big numbers, \`{part:.0%}\` shows a percentage, \`{name:<10}\` fills up to 10 characters.
\`text.split(",")\` cuts text into a list, and \`", ".join(items)\` puts a list back together.
## demo
name, height, done = "Mira", 4808.7, 0.256

print(f"{name} climbs {height:,.1f} metres")
print(f"{done:.0%} finished")
print(f"[{name:<8}] [{name:>8}] [{name:^8}]")
print(f"{height = }")          # handy while you look for a mistake

words = "rope, map, tea".split(", ")
print(words, " + ".join(words))
## predict What does this print?
price = 3.14159
print(f"{price:.2f}")
+ 3.14
- 3.1
- 3.14159
- {price:.2f}
= .2f means a number with exactly 2 digits after the point.
## gap Put the list together with a dash between the items.
parts = ["2026", "12", "30"]
date = ___(parts)
+ "-".join
- parts.join
- "-".split
- "-" + 
= join belongs to the text that goes between the items. The list goes into the brackets.
## task
Write \`sign\` as one f-string from \`name\`, \`height\` and \`share\`: \`Sun Ridge: 2,345.7 m (68% done)\`.
Then make \`tags\` from \`raw\`: the words of \`raw\` in small letters, joined with \` | \`. For \`Snow,Rock,Wind\` this is \`snow | rock | wind\`.
## start
= name, height, share = "Sun Ridge", 2345.678, 0.6812
= raw = "Snow,Rock,Wind"
~ sign = name + str(height)
~ tags = raw
~ 
= print(sign)
= print(tags)
## done
name, height, share = "Sun Ridge", 2345.678, 0.6812
raw = "Snow,Rock,Wind"
sign = f"{name}: {height:,.1f} m ({share:.0%} done)"
tags = " | ".join(raw.lower().split(","))
print(sign)
print(tags)
## test the sign is right
eq(sign, "Sun Ridge: 2,345.7 m (68% done)")
## test the tags are right
eq(tags, "snow | rock | wind")
## test other values work too
m = again({"main.py": src.replace("2345.678, 0.6812", "912.04, 0.055").replace("Snow,Rock,Wind", "A,B")}).me; eq((m.sign, m.tags), ("Sun Ridge: 912.0 m (6% done)", "a | b"))
## hint
Use \`,.1f\` for the height and \`.0%\` for the share.
## hint
\`raw.lower().split(",")\` gives the list, then \`" | ".join(...)\` puts it together.
## why
The format after the colon does the rounding and the commas. split and join are the usual pair for taking text apart and putting it together.

#> Decisions
Fog, sun or storm? The snake must decide before each part of the climb.
## learn
\`if\`, \`elif\` and \`else\` choose one block. The block is what is **indented** by 4 spaces. Python has no braces, the spaces are the grammar.
Compare with \`==\`, \`!=\`, \`<\`, \`<=\`. Combine with \`and\`, \`or\`, \`not\`. You may chain: \`0 < x < 10\`.
Empty things count as False: \`0\`, \`""\`, \`[]\`, \`{}\` and \`None\`. Everything else counts as True, so \`if name:\` means "if name is not empty".
A short choice fits into one line: \`"warm" if t > 15 else "cold"\`.
## demo
wind = 35
name = ""

if wind > 60:
    print("Stay in the cave")
elif 30 <= wind <= 60:
    print("Climb with care")
else:
    print("Go!")

print("Hello", name or "stranger")
mood = "windy" if wind > 20 else "calm"
print(mood)
## predict What does this print?
items = []
if items:
    print("full")
else:
    print("empty")
+ empty
- full
- []
- Nothing
= An empty list counts as False, so the else block runs.
## bug Which line is wrong?
age = 12
>> if age = 12:
    print("twelve")
else:
    print("other")
= One = gives a value to a name. Comparing needs two: ==. Python reports a SyntaxError.
## task
Write a function \`advice(temp, wind)\`. The line \`def\` is given, you fill the block. It returns:
\`stay\` if the wind is above 60 or the temperature is below -15,
\`coat\` if the temperature is below 5,
\`go\` in all other cases.
## start
= def advice(temp, wind):
~     if wind > 60:
~         return "stay"
~     return "go"
= 
= print(advice(10, 20))
## done
def advice(temp, wind):
    if wind > 60 or temp < -15:
        return "stay"
    elif temp < 5:
        return "coat"
    return "go"

print(advice(10, 20))
## test strong wind or great cold means stay
eq(advice(20, 61), "stay", "20 degrees, wind 61"); eq(advice(-16, 0), "stay", "-16 degrees")
## test below 5 degrees means coat
eq(advice(4, 10), "coat", "4 degrees"); eq(advice(-15, 60), "coat", "-15 degrees, wind 60")
## test everything else means go
eq(advice(5, 60), "go", "5 degrees, wind 60"); eq(advice(30, 0), "go", "30 degrees")
## hint
Test the strictest case first. The first condition that is true wins.
## hint
Start with \`if wind > 60 or temp < -15:\`, then \`elif temp < 5:\`.
## why
Python goes from the top and takes the first true branch, so the order of the questions matters. return ends the function at once.

#> Loops
Step, step, step. Nobody wants to write the same line a hundred times.
## learn
\`for\` goes through any group of things: \`for name in names:\`. \`range(5)\` gives 0 to 4, \`range(1, 6)\` gives 1 to 5, and \`range(10, 0, -2)\` counts down by twos.
\`while\` repeats as long as a condition is true. Make sure something in it changes, or it never ends.
\`break\` leaves the loop, \`continue\` jumps to the next round. An \`else\` after a loop runs only if there was no \`break\`.
## demo
for step in range(1, 4):
    print("Step", step)

energy = 10
while energy > 0:
    energy -= 4
    print("Energy", energy)

for word in ["rock", "tree", "fruit", "rock"]:
    if word == "tree":
        continue
    print(word)
    if word == "fruit":
        break
## predict What does this print?
total = 0
for n in range(1, 5):
    total += n
print(total)
+ 10
- 15
- 4
- 5
= range(1, 5) gives 1, 2, 3 and 4. The end is not included. The sum is 10.
## order Print the numbers from 3 down to 1, then "Go!".
n = 3
while n > 0:
    print(n)
    n -= 1
print("Go!")
= First the start value, then the loop. Inside it, print and then count down. The last line is not indented, so it runs after the loop.
## task
Write a function \`climb(goal, up, back)\`. Each day the snake climbs \`up\` metres and slides \`back\` metres in the night. It returns the number of days until it reaches \`goal\` (it does not slide after it has arrived).
For \`climb(10, 3, 2)\` the answer is 8. If \`up\` is not bigger than \`back\` and one day is not enough, return \`-1\`.
## start
= def climb(goal, up, back):
~     days = 0
~     height = 0
~     while height < goal:
~         days += 1
~         height += up
~     return days
= 
= print(climb(10, 3, 2))
## done
def climb(goal, up, back):
    if up < goal and up <= back:
        return -1
    days = 0
    height = 0
    while True:
        days += 1
        height += up
        if height >= goal:
            return days
        height -= back

print(climb(10, 3, 2))
## test 10 metres, 3 up and 2 back take 8 days
eq(climb(10, 3, 2), 8)
## test one strong day is enough
eq(climb(5, 5, 9), 1); eq(climb(4, 9, 0), 1)
## test an impossible climb gives -1
eq(climb(10, 2, 2), -1); eq(climb(10, 1, 5), -1)
## test longer climbs are right too
eq(climb(100, 7, 3), 25); eq(climb(30, 10, 0), 3)
## hint
Check the impossible case before the loop, otherwise the loop never ends.
## hint
Inside the loop: add \`up\`, return the days if the goal is reached, then subtract \`back\`.
## why
The check in the middle of the loop makes sure that the snake does not slide on the last day. The early return protects against an endless loop.

#> Trail report
The guide at the first hut asks for a report about the whole meadow.
## learn
Now you put the first region together: values, text, decisions and loops.
A good way to work: write the smallest thing that runs, look at the output, then add the next part. Run your code often.
Building text line by line is common: start with an empty list, add lines with \`lines.append(...)\`, and join them with \`"\\n".join(lines)\`. \`\\n\` is a new line.
## demo
lines = []
for hut in range(1, 4):
    mark = "*" * hut
    lines.append(f"Hut {hut}: {mark}")

print("\\n".join(lines))
## quiz What is \`"-" * 5\`?
+ \`"-----"\`
- An error
- \`"-5"\`
- \`-5\`
= Text times a number repeats the text. Handy for lines and simple bars.
## predict What does this print?
for n in range(1, 7):
    if n % 2 == 0 and n % 3 == 0:
        print("both")
    elif n % 2 == 0:
        print(n)
+ 2 4 both
- 2 4 6
- both
- 2 4 6 both
= 2 and 4 are even. 6 can be divided by 2 and by 3, so the first branch wins.
## task
Write a function \`report(name, steps)\`. \`steps\` is a list of whole numbers, one for each day. It returns one text with these lines:
\`Report for Mira\` (the name),
one line for each day: \`Day 1: 4,200 ####\` with one \`#\` for each full 1,000 steps, and \` rest\` instead of the bar if the day has fewer than 1,000 steps,
\`Total: 5,000 (best: day 1)\`. If two days are equally good, the first one wins.
## start
= def report(name, steps):
~     lines = [f"Report for {name}"]
~     total = 0
~     for i in range(len(steps)):
~         total += steps[i]
~         lines.append(f"Day {i + 1}: {steps[i]}")
~     return "\\n".join(lines)
= 
= print(report("Mira", [4200, 800]))
## done
def report(name, steps):
    lines = [f"Report for {name}"]
    total = 0
    best = 0
    for i in range(len(steps)):
        n = steps[i]
        total += n
        bar = "#" * (n // 1000) if n >= 1000 else "rest"
        lines.append(f"Day {i + 1}: {n:,} {bar}")
        if n > steps[best]:
            best = i
    lines.append(f"Total: {total:,} (best: day {best + 1})")
    return "\\n".join(lines)

print(report("Mira", [4200, 800]))
## test the first line has the name
eq(report("Bo", [1000]).split("\\n")[0], "Report for Bo")
## test each day has a bar or the word rest
eq(report("Mira", [4200, 800, 12999]).split("\\n")[1:4], ["Day 1: 4,200 ####", "Day 2: 800 rest", "Day 3: 12,999 ############"])
## test the last line has the total and the best day
eq(report("Mira", [4200, 800]).split("\\n")[-1], "Total: 5,000 (best: day 1)"); eq(report("Mira", [10, 5000, 5000]).split("\\n")[-1], "Total: 10,010 (best: day 2)", "two equal days")
## hint
Keep the position of the best day in a variable and compare inside the loop with \`>\`, so that the first one wins.
## hint
\`"#" * (n // 1000)\` makes the bar, and \`{n:,}\` adds the comma.
## why
One loop does everything: it adds up, builds a line and remembers the best day. Comparing with > and not >= keeps the first of two equal days.
`,"./worlds/1.md":`#> Berry Terraces
topic: Lists, dictionaries and sets
color: #a8324a

#> Lists
Berries of every kind grow here. The snake puts them into a long basket, one after the other.
## learn
A **list** keeps values in order: \`berries = ["red", "blue"]\`. You can change it.
\`append(x)\` adds at the end, \`insert(0, x)\` at a place, \`pop()\` takes the last one out and returns it, \`remove(x)\` deletes the first x.
Slices work as with text: \`berries[1:3]\`. \`len\`, \`sum\`, \`min\`, \`max\` and \`in\` work too.
\`sort()\` changes the list itself and returns \`None\`. \`sorted(list)\` leaves it alone and gives a new list.
## demo
basket = ["red", "blue"]
basket.append("black")
basket.insert(0, "white")
print(basket, len(basket))

last = basket.pop()
print("Ate", last, "and left", basket)

weights = [4, 9, 2]
print(sorted(weights), weights)      # the old list is unchanged
print(sum(weights) / len(weights), max(weights))
print(weights[-2:])
## predict What does this print?
nums = [3, 1, 2]
result = nums.sort()
print(result)
+ None
- [1, 2, 3]
- [3, 1, 2]
- An error
= sort changes the list itself and returns None. Use sorted(nums) if you want a new list.
## bug Which line stops the program?
berries = ["red", "blue"]
berries.append("black")
>> print(berries[3])
print(len(berries))
= Three items have the positions 0, 1 and 2. berries[3] raises an IndexError. The last one is berries[-1].
## task
Write a function \`tidy(basket)\`. It gets a list of numbers (berry sizes) and returns a **new** list: sorted from big to small, without the smallest and the biggest one.
The list you get must stay unchanged. With fewer than 3 berries the result is an empty list.
## start
= def tidy(basket):
~     basket.sort()
~     return basket
= 
= print(tidy([4, 9, 2, 7]))
## done
def tidy(basket):
    if len(basket) < 3:
        return []
    big_first = sorted(basket, reverse=True)
    return big_first[1:-1]

print(tidy([4, 9, 2, 7]))
## test the ends are gone and the big ones come first
eq(tidy([4, 9, 2, 7]), [7, 4]); eq(tidy([5, 5, 5]), [5])
## test the old list is unchanged
l = [4, 9, 2, 7]; tidy(l); eq(l, [4, 9, 2, 7], "the list after the call")
## test small baskets give an empty list
eq(tidy([1, 2]), []); eq(tidy([]), [])
## hint
\`sorted(basket, reverse=True)\` makes a new list, big ones first.
## hint
A slice without the first and the last: \`[1:-1]\`.
## why
sorted builds a new list, so the caller's list is safe. The slice [1:-1] drops both ends in one step.

#> Tuples and unpacking
A map shows huts as pairs of numbers. They belong together and never change.
## learn
A **tuple** is a fixed group: \`point = (3, 7)\`. You cannot change it, so it is safe to share and can be a dictionary key.
**Unpacking** gives each part a name: \`x, y = point\`. A star takes the rest: \`first, *others = [1, 2, 3]\`.
\`a, b = b, a\` swaps two values. A function that returns \`a, b\` returns a tuple.
A tuple with one item needs a comma: \`(5,)\`.
## demo
point = (3, 7)
x, y = point
print(x, y)

x, y = y, x
print("swapped:", x, y)

first, *middle, last = [10, 20, 30, 40]
print(first, middle, last)

for name, height in [("Hut A", 900), ("Hut B", 1400)]:
    print(f"{name} is at {height} m")
## predict What does this print?
a, *b = [1, 2, 3]
print(b)
+ [2, 3]
- (2, 3)
- 2
- 3
= The star collects everything that is left, and always as a list.
## quiz Which of these is a tuple with one item?
+ \`(5,)\`
- \`(5)\`
- \`[5]\`
- \`tuple(5)\`
= The comma makes the tuple. (5) is just the number 5 in brackets.
## task
Write a function \`trip(huts)\`. \`huts\` is a list of tuples \`(name, height)\`, in the order of the hike, with at least two huts.
Return a tuple: the name of the first hut, the name of the last hut, and how many metres you go **up** in total (count only the parts that go up).
## start
= def trip(huts):
~     first = huts[0]
~     last = huts[-1]
~     up = 0
~     return first, last, up
= 
= print(trip([("A", 900), ("B", 1400), ("C", 1100)]))
## done
def trip(huts):
    start, height = huts[0]
    end, _ = huts[-1]
    up = 0
    for _, now in huts[1:]:
        if now > height:
            up += now - height
        height = now
    return start, end, up

print(trip([("A", 900), ("B", 1400), ("C", 1100)]))
## test it gives the two names and the metres
eq(trip([("A", 900), ("B", 1400), ("C", 1100)]), ("A", "C", 500))
## test it adds all parts that go up
eq(trip([("X", 100), ("Y", 50), ("Z", 80), ("Q", 200)]), ("X", "Q", 150)); eq(trip([("X", 5), ("Y", 1)]), ("X", "Y", 0))
## hint
Unpack the first hut: \`start, height = huts[0]\`. Then walk through \`huts[1:]\`.
## hint
In the loop, compare the new height with the old one, add the difference if it is positive, and always remember the new height.
## why
Unpacking gives clear names instead of [0] and [1]. The name _ says: I do not need this part.

#> Dictionaries
Which terrace grows what? The snake needs a book where it can look things up by name.
## learn
A **dictionary** connects keys with values: \`prices = {"red": 3}\`. \`prices["red"]\` reads, \`prices["blue"] = 5\` adds or changes.
A missing key raises a \`KeyError\`. \`prices.get("green", 0)\` gives 0 instead.
Loop with \`for key, value in prices.items():\`. \`in\` looks at the keys, and finding one is fast, however big the dictionary is.
Dictionaries keep the order in which you added things. \`a | b\` joins two, b wins.
## demo
prices = {"red": 3, "blue": 5}
prices["black"] = 8
prices["red"] += 1

for berry, price in prices.items():
    print(f"{berry:<6} {price}")

print("green" in prices, prices.get("green", 0))
print(prices | {"blue": 1, "gold": 99})

# Counting: the most common use
seen = {}
for letter in "berry":
    seen[letter] = seen.get(letter, 0) + 1
print(seen)
## predict What does this print?
d = {"a": 1, "b": 2}
d["a"] = 5
print(len(d))
+ 2
- 3
- 1
- 5
= Each key exists only once. Setting "a" again replaces its value.
## gap Read a key that may be missing, without an error.
stock = {"red": 4}
print(stock.___("gold", 0))
+ get
- find
- read
- key
= get returns the second value if the key does not exist. stock["gold"] would raise a KeyError.
## task
Write a function \`harvest(picks)\`. \`picks\` is a list of tuples \`(berry, amount)\`. The same berry may come several times.
Return a dictionary with the total amount for each berry. Leave out berries with a total of 0.
## start
= def harvest(picks):
~     total = {}
~     for berry, amount in picks:
~         total[berry] = amount
~     return total
= 
= print(harvest([("red", 2), ("blue", 5), ("red", 4)]))
## done
def harvest(picks):
    total = {}
    for berry, amount in picks:
        total[berry] = total.get(berry, 0) + amount
    return {berry: n for berry, n in total.items() if n != 0}

print(harvest([("red", 2), ("blue", 5), ("red", 4)]))
## test equal berries are added up
eq(harvest([("red", 2), ("blue", 5), ("red", 4)]), {"red": 6, "blue": 5})
## test totals of 0 are left out
eq(harvest([("red", 2), ("red", -2), ("gold", 1)]), {"gold": 1}); eq(harvest([]), {})
## hint
Take the old total with \`total.get(berry, 0)\` and add the new amount.
## hint
Do not delete keys while you loop over the same dictionary. Build a new one: \`{b: n for b, n in total.items() if n != 0}\`.
## why
get with 0 solves the first time a berry appears. Changing the size of a dictionary during a loop raises an error, so a new one is made.

#> Sets
Two pickers compare their baskets. What do both have? What does only one have?
## learn
A **set** keeps every value only once and has no order: \`{1, 2, 2}\` is \`{1, 2}\`. \`set(list)\` removes doubles.
\`a & b\` is in both, \`a | b\` in at least one, \`a - b\` only in a, \`a ^ b\` in exactly one.
Asking \`x in my_set\` is very fast, while a list has to be searched item by item.
\`{}\` is an empty dictionary. An empty set is \`set()\`.
## demo
mira = {"red", "blue", "gold"}
bo = {"blue", "black"}

print("both:", mira & bo)
print("all:", sorted(mira | bo))
print("only Mira:", sorted(mira - bo))

mira.add("red")            # already there, nothing happens
print(len(mira))

names = ["Kai", "Mira", "Kai"]
print(sorted(set(names)))
print({"blue"} <= bo)      # is it a part of the other set?
## predict What does this print?
print(len(set("banana")))
+ 3
- 6
- 1
- 5
= The letters are b, a and n. A set keeps each of them once.
## quiz You ask a million times if a name is in a group of 10,000 names. What should the group be?
+ A set
- A list
- A tuple
- A text with commas
= A set jumps to the right place at once. A list or tuple is searched from the start every time.
## task
Write a function \`compare(old, new)\`. Both are lists of names (doubles are possible). Return a dictionary with three **sorted lists**:
\`added\` (only in new), \`gone\` (only in old) and \`kept\` (in both).
## start
= def compare(old, new):
~     added = []
~     gone = []
~     kept = []
~     return {"added": added, "gone": gone, "kept": kept}
= 
= print(compare(["Kai", "Bo"], ["Bo", "Mira", "Mira"]))
## done
def compare(old, new):
    before, now = set(old), set(new)
    return {
        "added": sorted(now - before),
        "gone": sorted(before - now),
        "kept": sorted(before & now),
    }

print(compare(["Kai", "Bo"], ["Bo", "Mira", "Mira"]))
## test it finds added, gone and kept names
eq(compare(["Kai", "Bo"], ["Bo", "Mira", "Mira"]), {"added": ["Mira"], "gone": ["Kai"], "kept": ["Bo"]})
## test the lists are sorted and have no doubles
eq(compare(["c", "a", "c"], ["z", "b", "z", "a"]), {"added": ["b", "z"], "gone": ["c"], "kept": ["a"]}); eq(compare([], []), {"added": [], "gone": [], "kept": []})
## hint
Turn both lists into sets first.
## hint
\`sorted(now - before)\` gives the added names as a sorted list.
## why
Set operations say what you mean in one character and are fast. sorted turns the result back into a list with a fixed order.

#> Comprehensions
The snake is tired of writing the same loop for every new list.
## learn
A **comprehension** builds a list in one line: \`[n * 2 for n in nums]\`. Add a test at the end: \`[n for n in nums if n > 3]\`.
The same works for dictionaries \`{k: v for ...}\` and sets \`{x for ...}\`.
Read it from the middle: "for each n in nums, if n > 3, take n * 2".
Round brackets make a **generator**: it makes the values one by one and saves memory, as in \`sum(n * n for n in nums)\`.
If you need more than one \`for\` and one \`if\`, a normal loop is usually easier to read.
## demo
sizes = [3, 8, 5, 12]

print([s * 10 for s in sizes])
print([s for s in sizes if s % 2 == 0])
print({s: "big" if s > 6 else "small" for s in sizes})
print(sum(s * s for s in sizes))

grid = [[1, 2], [3, 4]]
print([n for row in grid for n in row])   # outer loop first
## predict What does this print?
print([n * n for n in range(5) if n % 2])
+ [1, 9]
- [0, 4, 16]
- [1, 3]
- [1, 9, 25]
= n % 2 is 1 for odd numbers, and 1 counts as True. Below 5 the odd numbers are 1 and 3.
## order Build the same list with a normal loop.
result = []
for word in words:
    if len(word) > 3:
        result.append(word.upper())
= This is [word.upper() for word in words if len(word) > 3], written out step by step.
## task
\`berries\` is a list of dictionaries like \`{"name": "Red", "grams": 40, "ripe": True}\`. Write two functions, each with a comprehension:
\`ripe_names(berries)\`: a list with the names of the ripe berries in small letters.
\`by_name(berries)\`: a dictionary from name to grams, only for berries with at least 10 grams.
## start
~ def ripe_names(berries):
~     return [b["name"] for b in berries]
~ 
~ def by_name(berries):
~     return {}
~ 
= data = [{"name": "Red", "grams": 40, "ripe": True}, {"name": "Blue", "grams": 5, "ripe": False}]
## done
def ripe_names(berries):
    return [b["name"].lower() for b in berries if b["ripe"]]

def by_name(berries):
    return {b["name"]: b["grams"] for b in berries if b["grams"] >= 10}

data = [{"name": "Red", "grams": 40, "ripe": True}, {"name": "Blue", "grams": 5, "ripe": False}]
print(ripe_names(data), by_name(data))
## test ripe_names gives small names of ripe berries
eq(ripe_names([{"name": "Red", "grams": 40, "ripe": True}, {"name": "BLUE", "grams": 5, "ripe": False}, {"name": "Gold", "grams": 1, "ripe": True}]), ["red", "gold"])
## test by_name connects names with grams
eq(by_name([{"name": "Red", "grams": 40, "ripe": True}, {"name": "Blue", "grams": 9, "ripe": False}, {"name": "Gold", "grams": 10, "ripe": True}]), {"Red": 40, "Gold": 10})
## test both use comprehensions
ok(uses("ListComp", "DictComp"), "Use a list comprehension and a dictionary comprehension")
## hint
The test goes to the end: \`[... for b in berries if b["ripe"]]\`.
## hint
For the dictionary: \`{b["name"]: b["grams"] for b in berries if b["grams"] >= 10}\`.
## why
Each comprehension names the result first, then the source, then the test. There is no empty list and no append to forget.

#> Sorting and pairing
The market wants the best berries first, with numbers from 1.
## learn
\`sorted(items, key=...)\` sorts by whatever the key function returns. \`key=len\` sorts by length, \`key=lambda b: b["grams"]\` by a field.
Return a tuple to sort by several things: \`key=lambda b: (-b["grams"], b["name"])\` means big first, then by name.
\`enumerate(items, start=1)\` gives number and item. \`zip(a, b)\` walks through two lists side by side and stops at the shorter one.
\`max\` and \`min\` take a \`key\` too.
## demo
words = ["fig", "banana", "kiwi", "apple"]
print(sorted(words, key=len))
print(max(words, key=len))

names, grams = ["Red", "Blue", "Gold"], [40, 5, 40]
for name, g in zip(names, grams):
    print(name, g)

pairs = sorted(zip(names, grams), key=lambda p: (-p[1], p[0]))
for place, (name, g) in enumerate(pairs, start=1):
    print(f"{place}. {name} ({g} g)")
## predict What does this print?
print(sorted(["bb", "a", "ccc"], key=len, reverse=True)[0])
+ ccc
- a
- bb
- 3
= The key is the length, and reverse puts the longest first. The items themselves stay as they are.
## gap Get number and item together.
for place, name in ___(names, start=1):
    print(place, name)
+ enumerate
- zip
- range
- count
= enumerate gives pairs of number and item, so you do not need range(len(names)).
## task
Write a function \`podium(names, points)\` with two lists of the same length. Return a list with at most three texts like \`1. Mira (90)\`.
More points come first. With equal points, the name decides (A before B).
## start
= def podium(names, points):
~     pairs = list(zip(names, points))
~     pairs.sort()
~     return [name for name, p in pairs]
= 
= print(podium(["Bo", "Mira", "Al", "Kai"], [70, 90, 70, 10]))
## done
def podium(names, points):
    ranked = sorted(zip(names, points), key=lambda pair: (-pair[1], pair[0]))
    return [f"{place}. {name} ({p})" for place, (name, p) in enumerate(ranked[:3], start=1)]

print(podium(["Bo", "Mira", "Al", "Kai"], [70, 90, 70, 10]))
## test the best three come first, equal points by name
eq(podium(["Bo", "Mira", "Al", "Kai"], [70, 90, 70, 10]), ["1. Mira (90)", "2. Al (70)", "3. Bo (70)"])
## test short lists work
eq(podium(["Zoe"], [0]), ["1. Zoe (0)"]); eq(podium([], []), [])
## hint
Sort the pairs with a key that returns a tuple: minus points first, then the name.
## hint
Cut with \`[:3]\`, then \`enumerate(..., start=1)\` gives the places.
## why
The minus turns "big first" around for numbers while the name still sorts from A to Z. A tuple key is compared part by part.

#> Word counter
The terrace keeper found an old diary and asks: which words come up most often?
## learn
Counting, grouping and ranking is one of the most common jobs in Python, and a popular interview task.
Plan: clean the text, split it into words, count with a dictionary, sort, take the top.
\`str.isalpha()\` tells if a text has only letters. \`text.split()\` without an argument cuts at any amount of space.
The standard library has \`collections.Counter\` for this. Build it once by hand first, so that you know what it does.
## demo
from collections import Counter

text = "Rain, rain and wind. Then rain again!"
words = [w.strip(",.!").lower() for w in text.split()]
print(words)

count = Counter(words)
print(count["rain"], count["snow"])
print(count.most_common(2))
## predict What does this print?
print("a  b c".split(), "a  b".split(" "))
+ ['a', 'b', 'c'] ['a', '', 'b']
- ['a', 'b', 'c'] ['a', 'b']
- ['a', '', 'b', 'c'] ['a', '', 'b']
- An error
= Without an argument, split treats any amount of space as one gap. With " " it cuts at each single space.
## bug Which line gives the wrong result?
count = {}
for w in ["a", "b", "a"]:
    if w not in count:
>>         count = {w: 1}
    else:
        count[w] += 1
= This makes a whole new dictionary each time and forgets the rest. It must be count[w] = 1.
## task
Write a function \`top_words(text, n)\`. Small and capital letters are the same. Remove \`.\`, \`,\`, \`!\`, \`?\` and quotes \`"\` from both ends of each word. Ignore words with fewer than 3 letters.
Return a list of tuples \`(word, count)\`: the n most frequent words, equal counts sorted by the word.
## start
= def top_words(text, n):
~     count = {}
~     for word in text.split():
~         count[word] = count.get(word, 0) + 1
~     return list(count.items())
= 
= print(top_words("The snake saw the fox. The fox saw a map!", 3))
## done
def top_words(text, n):
    count = {}
    for raw in text.lower().split():
        word = raw.strip('.,!?"')
        if len(word) >= 3:
            count[word] = count.get(word, 0) + 1
    ranked = sorted(count.items(), key=lambda item: (-item[1], item[0]))
    return ranked[:n]

print(top_words("The snake saw the fox. The fox saw a map!", 3))
## test the most frequent words come first
eq(top_words("The snake saw the fox. The fox saw a map!", 3), [("the", 3), ("fox", 2), ("saw", 2)])
## test signs and short words do not count
eq(top_words('"Go!" go, up up UP. Up?', 5), []); eq(top_words('"Rain," said Rain. Is it rain?', 1), [("rain", 3)])
## test equal counts are sorted by the word
eq(top_words("pear fig kiwi fig apple", 4), [("fig", 2), ("apple", 1), ("kiwi", 1), ("pear", 1)])
## hint
Clean each word first: \`raw.strip('.,!?"')\`. Then check its length.
## hint
Sort \`count.items()\` with the key \`(-item[1], item[0])\` and cut with \`[:n]\`.
## why
Cleaning before counting makes "Fox." and "fox" the same key. The sort key puts the count first and uses the word only for ties.
`,"./worlds/10.md":`#> Signal Station
topic: Web, databases, scripts and safety
color: #a03a24

#> HTTP and APIs
High on the mountain stands a station that talks to the whole world, in short, strict messages.
## learn
Programs on the web talk with **HTTP**. A request has a **method** (\`GET\` read, \`POST\` create, \`PUT\` or \`PATCH\` change, \`DELETE\` remove), a **path**, headers and maybe a body. The answer has a **status code** and a body, mostly JSON.
2xx is good (200 OK, 201 created, 204 no content), 3xx says look elsewhere, **4xx is your mistake** (400 bad data, 401 who are you, 403 not allowed, 404 not found, 422 wrong fields, 429 too many), **5xx is the server's mistake**.
In real programs use \`requests\` or \`httpx\`: \`r = httpx.get(url, params={"q": "wind"}, timeout=10)\`, then \`r.raise_for_status()\` and \`r.json()\`. Always set a timeout.
\`urllib.parse\` builds safe addresses: \`urlencode({"q": "a b"})\`.
This station works without a network: \`get\` is a stand-in that gives you a status and a text.
## demo
import json
from urllib.parse import urlencode, urlsplit, parse_qs

url = "https://api.example.com/wind?" + urlencode({"place": "Echo Cave", "days": 2})
print(url)
parts = urlsplit(url)
print(parts.path, parse_qs(parts.query))

def fake_get(url):
    return 200, '{"wind": [40, 95]}'

status, body = fake_get(url)
if status == 200:
    data = json.loads(body)
    print("strongest:", max(data["wind"]))
## quiz You send a form without an e-mail address. Which status should come back?
+ 422 or 400
- 200
- 404
- 500
= The request itself is wrong, so it is a 4xx. 500 would mean that the server is broken.
## quiz Which requests may a program safely repeat after a timeout?
+ \`GET\`, \`PUT\` and \`DELETE\`
- \`POST\` only
- None
- All
= Doing them twice gives the same result, they are idempotent. A repeated POST could create a second order.
## task
Write \`load_all(get, base)\`. The API gives lists in pages: \`get(url)\` returns \`(status, text)\`. The text is JSON like \`{"items": [1, 2], "next": 2}\`. \`next\` is the number of the next page or \`null\`.
Start with \`base + "?page=1"\` and collect all items in one list.
Status 429 means "too many requests": call the same page again, at most 3 calls for one page. Any other status than 200, or a third 429, raises \`ApiError\` with the text \`HTTP 500 for /reports?page=2\`.
## start
= import json
= 
~ class ApiError(Exception):
~     pass
~ 
~ def load_all(get, base):
~     status, text = get(base + "?page=1")
~     return json.loads(text)["items"]
~ 
= pages = {"/reports?page=1": '{"items": [1, 2], "next": 2}', "/reports?page=2": '{"items": [3], "next": null}'}
= print(load_all(lambda url: (200, pages[url]), "/reports"))
## done
import json

class ApiError(Exception):
    """The API did not give a usable answer."""

def fetch(get, url):
    for _ in range(3):
        status, text = get(url)
        if status == 200:
            return json.loads(text)
        if status != 429:
            break
    raise ApiError(f"HTTP {status} for {url}")

def load_all(get, base):
    items, page = [], 1
    while page:
        data = fetch(get, f"{base}?page={page}")
        items += data["items"]
        page = data["next"]
    return items

pages = {"/reports?page=1": '{"items": [1, 2], "next": 2}', "/reports?page=2": '{"items": [3], "next": null}'}
print(load_all(lambda url: (200, pages[url]), "/reports"))
## test all pages are collected
p = {"/x?page=1": {"items": [1], "next": 2}, "/x?page=2": {"items": [], "next": 7}, "/x?page=7": {"items": [9], "next": None}}; eq(load_all(lambda u: (200, json.dumps(p[u])), "/x"), [1, 9])
## test 429 is tried again
n = []
def g(u): n.append(u); return (429, "") if len(n) < 3 else (200, '{"items": [5], "next": null}')
eq(load_all(g, "/r"), [5]); eq(n, ["/r?page=1"] * 3, "the calls")
## test after three times 429 it gives up
n = []
def g(u): n.append(u); return 429, ""
eq(str(raises(ApiError, load_all, g, "/r")), "HTTP 429 for /r?page=1"); eq(len(n), 3, "the number of calls")
## test other errors stop at once
n = []
def g(u): n.append(u); return (200, '{"items": [1], "next": 2}') if "=1" in u else (500, "oops")
eq(str(raises(ApiError, load_all, g, "/r")), "HTTP 500 for /r?page=2"); eq(len(n), 2, "the number of calls")
## hint
Write a helper that loads **one** page with up to 3 tries, and let \`load_all\` only turn the pages.
## hint
\`while page:\` ends when \`next\` is null, because null becomes None.
## why
Two small functions, two worries: one knows about failures, the other about pages. The error names the address, so somebody can find the problem in the log.

#> Build a web framework
The snake looks behind the curtain: how does \`@app.get("/huts")\` know what to do?
## learn
On the server side, a **framework** connects addresses with your functions. **FastAPI** is popular for APIs, **Django** brings everything for big sites, **Flask** is small.
In FastAPI it looks like this: \`@app.get("/huts/{id}")\` above \`async def read(id: int):\`. It reads your type hints, changes "7" into 7, answers 422 if that is impossible, and writes the documentation for you.
Start it in a uv project with \`uv add "fastapi[standard]"\` and \`uv run fastapi dev main.py\`.
You now build the heart of such a framework in a few lines: a table of **routes**, a decorator that fills it, and a function that finds the right one.
## demo
import re

routes = []

def get(path):
    pattern = re.compile("^" + re.sub(r"{(\\w+)}", r"(?P<\\1>[^/]+)", path) + "$")
    def decorator(func):
        routes.append((pattern, func))
        return func
    return decorator

@get("/huts/{name}")
def hut(name):
    return {"hut": name}

@get("/about")
def about():
    return {"station": 1}

def handle(path):
    for pattern, func in routes:
        if m := pattern.match(path):
            return 200, func(**m.groupdict())
    return 404, {"error": "not found"}

print(handle("/huts/Echo"), handle("/about"), handle("/nothing"))
## quiz Where does FastAPI get the knowledge that \`id\` must be a number?
+ From the type hint \`id: int\`
- From the database
- From the name of the function
- It guesses from the value
= It reads the hints of your function when the program starts. In normal Python hints do nothing, but a library can use them.
## predict What does this print?
import inspect

def read(id: int, full: bool = False): ...

print([p.annotation.__name__ for p in inspect.signature(read).parameters.values()])
+ ['int', 'bool']
- ['id', 'full']
- [int, bool]
- An error
= inspect.signature shows the parameters with their hints. This is how frameworks look into your functions.
## task
Write a class \`App\`:
\`@app.get(path)\` and \`@app.post(path)\` register functions. Paths can have parts in braces: \`/huts/{id}\`.
\`app.handle(method, path, body=None)\` returns \`(status, data)\`: 200 with the result of the function. If no path fits: \`(404, {"error": "not found"})\`. If the path exists, but not with this method: \`(405, {"error": "method not allowed"})\`.
Values from the path are changed to the type of the **type hint** (\`int\`, \`float\` or \`str\`; without a hint they stay text). If that fails: \`(422, {"error": "id must be int"})\`.
For POST, the function also gets \`body=body\`.
## start
= import inspect, re
= 
~ class App:
~     def __init__(self):
~         self.routes = []
~ 
~     def get(self, path):
~         def decorator(func):
~             self.routes.append(("GET", path, func))
~             return func
~         return decorator
~ 
~     def handle(self, method, path, body=None):
~         for m, p, func in self.routes:
~             if p == path:
~                 return 200, func()
~         return 404, {"error": "not found"}
~ 
= app = App()
= 
= @app.get("/huts/{id}")
= def read(id: int):
=     return {"id": id}
= 
= print(app.handle("GET", "/huts/7"))
## done
import inspect, re

class App:
    def __init__(self):
        self.routes = []

    def _add(self, method, path):
        pattern = re.compile("^" + re.sub(r"{(\\w+)}", r"(?P<\\1>[^/]+)", path) + "$")

        def decorator(func):
            self.routes.append((method, pattern, func))
            return func
        return decorator

    def get(self, path):
        return self._add("GET", path)

    def post(self, path):
        return self._add("POST", path)

    def handle(self, method, path, body=None):
        known = False
        for wanted, pattern, func in self.routes:
            match = pattern.match(path)
            if not match:
                continue
            known = True
            if wanted != method:
                continue
            hints = inspect.signature(func).parameters
            values = {}
            for name, text in match.groupdict().items():
                kind = hints[name].annotation
                try:
                    values[name] = text if kind is inspect.Parameter.empty else kind(text)
                except ValueError:
                    return 422, {"error": f"{name} must be {kind.__name__}"}
            if method == "POST":
                values["body"] = body
            return 200, func(**values)
        if known:
            return 405, {"error": "method not allowed"}
        return 404, {"error": "not found"}

app = App()

@app.get("/huts/{id}")
def read(id: int):
    return {"id": id}

print(app.handle("GET", "/huts/7"))
## test paths with values work
a = App()
@a.get("/huts/{id}/beds/{bed}")
def f(id: int, bed): return [id, bed]
@a.get("/")
def g(): return "home"
eq(a.handle("GET", "/huts/7/beds/A"), (200, [7, "A"])); eq(a.handle("GET", "/"), (200, "home"))
## test unknown paths give 404, wrong methods 405
a = App()
@a.get("/x")
def f(): return 1
eq(a.handle("GET", "/y"), (404, {"error": "not found"})); eq(a.handle("GET", "/x/z"), (404, {"error": "not found"})); eq(a.handle("POST", "/x"), (405, {"error": "method not allowed"}))
## test wrong types give 422
a = App()
@a.get("/t/{n}")
def f(n: float): return n
eq(a.handle("GET", "/t/2.5"), (200, 2.5)); eq(a.handle("GET", "/t/hot"), (422, {"error": "n must be float"}))
## test POST hands over the body, also next to a GET with the same path
a = App()
@a.get("/huts")
def l(): return "list"
@a.post("/huts")
def c(body): return {"new": body["name"]}
eq(a.handle("POST", "/huts", {"name": "Echo"}), (200, {"new": "Echo"})); eq(a.handle("GET", "/huts"), (200, "list")); eq(l(), "list", "the function itself")
## hint
Turn the path into a pattern as in the example, and keep \`(method, pattern, func)\` in the list.
## hint
\`inspect.signature(func).parameters[name].annotation\` is the hint. Remember if any path did fit, to tell 405 from 404.
## why
A decorator fills the table and handle searches it. Everything else in a framework, such as documentation, checks and login, hangs on this same table.
## ask quiz What does the decorator \`@app.get("/huts/{id}")\` do?
+ It puts the function with its path into the table of routes
- It calls the function once
- It opens the address in a browser
- It checks the token
= It runs when the program starts. Later, handle searches the table.
## ask predict What does this print at the end?
print(app.handle("GET", "/huts/abc"))
+ (422, {'error': 'id must be int'})
- (404, {'error': 'not found'})
- (200, {'id': 'abc'})
- (500, {'error': 'abc'})
= The path fits, but int("abc") raises a ValueError. The data is wrong, so it is a 422.
## ask quiz What is the variable \`known\` for?
+ To tell "wrong method" (405) from "no such path" (404)
- To remember who is logged in
- To count the requests
- To stop after the first route
= If a path did fit but no method, the address exists. That is a 405.

#> Checking data with Pydantic
Messages come from outside, and not all of them are honest. The station checks every one at the door.
## packages pydantic
## learn
Never trust data from outside: forms, files, other programs. Check it once at the border, and the code inside can rely on it.
**Pydantic** does that with type hints. A class with \`BaseModel\` checks and converts: \`"7"\` becomes 7. Wrong data raises a \`ValidationError\` with a list of **all** problems.
Rules: \`Field(gt=0, max_length=20)\`, own checks with \`@field_validator("name")\`. \`Model.model_validate(data)\` reads a dictionary, \`model_validate_json(text)\` reads JSON, \`m.model_dump()\` gives a dictionary back.
FastAPI uses Pydantic for every request. A dataclass has the same shape, but it does not check anything.
## demo
from pydantic import BaseModel, Field, ValidationError, field_validator

class Report(BaseModel):
    place: str = Field(min_length=2, max_length=20)
    wind: int = Field(ge=0, le=400)
    tags: list[str] = []

    @field_validator("place")
    @classmethod
    def tidy(cls, value):
        return value.strip().title()

r = Report.model_validate({"place": " echo cave ", "wind": "95"})
print(r)
print(r.model_dump())

try:
    Report(place="X", wind=-5)
except ValidationError as e:
    for problem in e.errors():
        print(problem["loc"][0], "-", problem["msg"])
## quiz Where is the best place to check data?
+ Where it enters the program
- In every function that uses it
- Just before it is saved
- Nowhere, users are careful
= Checked once at the border, the rest of the code can trust the types. This is also called "parse, don't validate".
## gap The number of beds must be at least 1.
class Hut(BaseModel):
    name: str
    beds: int = Field(___)
+ ge=1
- min=1
- > 0
- required
= ge means greater or equal, gt greater than, le less or equal, lt less than.
## task
Write the model \`Booking\`:
\`name\`: text, spaces around it are removed, and after that it must not be empty. \`nights\`: a whole number from 1 to 14. \`email\`: text with exactly one \`@\` that is neither the first nor the last character, stored in small letters. \`extras\`: a list of texts, empty by default.
Write \`read(text)\`: takes JSON as text and returns \`(booking, [])\` or \`(None, problems)\`. \`problems\` is a **sorted list of the names of the wrong fields**, each once. For text that is not JSON it returns \`(None, ["json"])\`.
## start
= from pydantic import BaseModel, Field, ValidationError, field_validator
= 
~ class Booking(BaseModel):
~     name: str
~     nights: int
~     email: str
~ 
~ def read(text):
~     return Booking.model_validate_json(text), []
~ 
= print(read('{"name": " Mira ", "nights": 2, "email": "Mira@Example.com"}'))
## done
from pydantic import BaseModel, Field, ValidationError, field_validator

class Booking(BaseModel):
    name: str
    nights: int = Field(ge=1, le=14)
    email: str
    extras: list[str] = []

    @field_validator("name")
    @classmethod
    def name_is_there(cls, value):
        value = value.strip()
        if not value:
            raise ValueError("must not be empty")
        return value

    @field_validator("email")
    @classmethod
    def email_has_two_parts(cls, value):
        if value.count("@") != 1 or value[0] == "@" or value[-1] == "@":
            raise ValueError("is not an address")
        return value.lower()

def read(text):
    try:
        return Booking.model_validate_json(text), []
    except ValidationError as error:
        return None, sorted({str(p["loc"][0]) if p["loc"] else "json" for p in error.errors()})

print(read('{"name": " Mira ", "nights": 2, "email": "Mira@Example.com"}'))
## test good data is read and cleaned
b, p = read('{"name": " Mira ", "nights": "2", "email": "Mira@Example.com"}'); eq(p, []); eq(b.model_dump(), {"name": "Mira", "nights": 2, "email": "mira@example.com", "extras": []})
## test all wrong fields are named
eq(read('{"name": "  ", "nights": 15, "email": "x"}'), (None, ["email", "name", "nights"])); eq(read('{"name": "A", "nights": 0, "email": "a@b"}'), (None, ["nights"])); eq(read('{"nights": 1}'), (None, ["email", "name"]))
## test strange addresses are refused
for bad in ["@b", "a@", "a@@b", "", "a@b@c"]: eq(read(json.dumps({"name": "A", "nights": 1, "email": bad})), (None, ["email"]), repr(bad))
## test text that is not JSON gives json
eq(read("{oops"), (None, ["json"])); eq(read('{"name": "A", "nights": 1, "email": "a@b", "extras": [1, 2]}'), (None, ["extras"]), "wrong extras")
## hint
\`Field(ge=1, le=14)\` for the nights. A validator for name and one for email: return the cleaned value or \`raise ValueError\`.
## hint
\`error.errors()\` is a list. \`p["loc"]\` is a tuple with the field name at the front, and it is empty if the JSON itself is broken.
## why
The rules live in the model, and read only translates the answer. The person who fills in the form sees all mistakes at once, not one after the other.
## ask quiz Where are the rules for a booking written?
+ In the model \`Booking\`
- In the function \`read\`
- In the database
- In the e-mail
= read only translates the answer of Pydantic. All rules are in one place.
## ask predict What does this print at the end?
print(read('{"name": "Bo", "nights": 20, "email": "bo"}'))
+ (None, ['email', 'nights'])
- (None, ['nights'])
- (None, ['nights', 'email'])
- (None, ['json'])
= Pydantic collects all problems, and the names are sorted.
## ask quiz Why does the name go through \`strip()\` before the check for empty text?
+ A name of only spaces would count as filled in
- It makes the text shorter to store
- Pydantic needs it
- To make the letters small
= \`"  "\` is not empty, but it is no name either. Clean first, then check.

#> SQL and databases
The archive of the station has a million cards. Nobody reads them all, you ask for the right ones.
## learn
**SQLite** is a complete database in one file, and it comes with Python: \`import sqlite3\`. For big services people use **PostgreSQL** or MySQL. The language **SQL** is nearly the same.
\`SELECT name, wind FROM reports WHERE wind > 80 ORDER BY wind DESC LIMIT 3\`. Also \`INSERT\`, \`UPDATE ... WHERE\`, \`DELETE ... WHERE\`, \`JOIN ... ON\`, \`GROUP BY\`, \`COUNT(*)\`, \`AVG(...)\`.
**Never** build SQL with an f-string. Someone could type \`x'; DROP TABLE reports; --\`. This is **SQL injection**. Hand over values with \`?\`: \`db.execute("... WHERE name = ?", (name,))\`.
\`with db:\` is a transaction: everything is saved, or nothing if an error comes.
An **index** makes searching fast. An **ORM** such as SQLAlchemy lets you work with classes instead of SQL.
## demo
import sqlite3

db = sqlite3.connect(":memory:")
db.row_factory = sqlite3.Row
db.executescript("""
    CREATE TABLE places (id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL);
    CREATE TABLE reports (place_id INTEGER REFERENCES places(id), wind INTEGER);
    INSERT INTO places (name) VALUES ('Echo'), ('Ridge');
""")
with db:
    db.executemany("INSERT INTO reports VALUES (?, ?)", [(1, 40), (1, 95), (2, 60)])

for row in db.execute("""
    SELECT p.name, COUNT(*) AS n, AVG(r.wind) AS mean
    FROM reports r JOIN places p ON p.id = r.place_id
    GROUP BY p.name ORDER BY mean DESC
"""):
    print(row["name"], row["n"], row["mean"])
## bug Which line opens the door for attackers?
name = input("Place? ")
>> rows = db.execute(f"SELECT * FROM places WHERE name = '{name}'")
for row in rows:
    print(row)
= The text of the user becomes a part of the command. Use a question mark and hand over (name,) as the second argument.
## quiz What does \`DELETE FROM reports\` do without WHERE?
+ It deletes all rows
- Nothing
- It asks first
- It deletes the table
= Without a condition it means every row. Write the WHERE first, or test it as a SELECT.
## task
Write a class \`Archive(path)\` with sqlite3. It makes the table \`reports\` (place, wind, day) if it does not exist.
\`add(place, wind, day)\` saves one report. \`add_many(rows)\` saves a list of tuples, **all or none**: if one wind is \`None\`, nothing is saved and an \`sqlite3.IntegrityError\` is raised (use \`NOT NULL\`).
\`find(place, at_least=0)\`: a list of tuples \`(day, wind)\` for one place, with a wind of at least this much, sorted by day.
\`top(n)\`: a list of tuples \`(place, average)\`, highest average first, rounded to 1 digit in SQL or Python.
The data must be there again when a second Archive opens the same file.
## start
= import sqlite3
= 
~ class Archive:
~     def __init__(self, path):
~         self.db = sqlite3.connect(path)
~         self.db.execute("CREATE TABLE IF NOT EXISTS reports (place TEXT, wind INTEGER, day TEXT)")
~ 
~     def add(self, place, wind, day):
~         self.db.execute(f"INSERT INTO reports VALUES ('{place}', {wind}, '{day}')")
~ 
~     def find(self, place, at_least=0):
~         return self.db.execute("SELECT day, wind FROM reports").fetchall()
~ 
= a = Archive(":memory:")
= a.add("Echo", 95, "2026-12-30")
= print(a.find("Echo"))
## done
import sqlite3

class Archive:
    def __init__(self, path):
        self.db = sqlite3.connect(path)
        with self.db:
            self.db.execute("CREATE TABLE IF NOT EXISTS reports (place TEXT NOT NULL, wind INTEGER NOT NULL, day TEXT NOT NULL)")

    def add(self, place, wind, day):
        self.add_many([(place, wind, day)])

    def add_many(self, rows):
        with self.db:
            self.db.executemany("INSERT INTO reports (place, wind, day) VALUES (?, ?, ?)", rows)

    def find(self, place, at_least=0):
        return self.db.execute(
            "SELECT day, wind FROM reports WHERE place = ? AND wind >= ? ORDER BY day",
            (place, at_least),
        ).fetchall()

    def top(self, n):
        return self.db.execute(
            "SELECT place, ROUND(AVG(wind), 1) AS mean FROM reports GROUP BY place ORDER BY mean DESC LIMIT ?", (n,)
        ).fetchall()

a = Archive(":memory:")
a.add("Echo", 95, "2026-12-30")
print(a.find("Echo"))
## test add and find work, sorted by day
a = Archive(":memory:"); a.add("Echo", 95, "2026-02-02"); a.add("Echo", 20, "2026-01-01"); a.add("Ridge", 50, "2026-01-01"); eq(a.find("Echo"), [("2026-01-01", 20), ("2026-02-02", 95)]); eq(a.find("Echo", at_least=95), [("2026-02-02", 95)]); eq(a.find("Moon"), [])
## test names with quotes are harmless
a = Archive(":memory:"); a.add("O'Neil", 5, "d"); eq(a.find("O'Neil"), [("d", 5)]); eq(a.find("x' OR '1'='1"), [], "an attack")
## test add_many saves all or none
import sqlite3; a = Archive(":memory:"); a.add_many([("A", 1, "d"), ("A", 2, "e")]); raises(sqlite3.IntegrityError, a.add_many, [("A", 3, "f"), ("A", None, "g")]); eq(a.find("A"), [("d", 1), ("e", 2)])
## test top gives the highest averages
a = Archive(":memory:"); a.add_many([("A", 1, "d"), ("A", 2, "d"), ("B", 9, "d"), ("C", 0, "d"), ("A", 2, "d")]); eq(a.top(2), [("B", 9.0), ("A", 1.7)])
## test the data is still there in a second Archive
a = Archive("w.db"); a.add("Echo", 7, "d"); a.db.close(); eq(Archive("w.db").find("Echo"), [("d", 7)])
## hint
Use \`?\` for every value, and \`with self.db:\` around everything that writes.
## hint
\`SELECT place, ROUND(AVG(wind), 1) AS mean FROM reports GROUP BY place ORDER BY mean DESC LIMIT ?\`.
## why
The question marks keep data and command apart, so O'Neil is a name and an attack is just a strange name. The with block takes everything back if one row fails.
## ask quiz What is typed in as \`x' OR '1'='1\` finds nothing. Why?
+ The \`?\` hands it over as a plain value, not as a part of the command
- SQLite blocks the word OR
- The text is too long
- \`fetchall\` removes it
= Data and command travel apart. The attack is just a strange name.
## ask quiz \`add_many\` gets three rows, and the third has no wind. What is saved?
+ Nothing
- The first two
- All three
- Only the third
= \`with self.db\` is a transaction. An error takes everything back.
## ask gap Which word limits the groups to the best ones?
SELECT place, AVG(wind) AS mean
FROM reports GROUP BY place
ORDER BY mean DESC ___ 3
+ LIMIT
- WHERE
- TOP
- MAX
= First group, then sort, then take the first 3 rows.

#> Command line tools
At the station there is no mouse, only a line where you type.
## learn
Small scripts that do boring work are what many people love Python for: rename files, make reports, check websites.
\`sys.argv\` has the raw words. **argparse** does more: it checks, converts, and writes the \`--help\` text for you.
\`parser.add_argument("folder")\` must be given, \`add_argument("--days", type=int, default=7)\` is optional, \`action="store_true"\` makes a switch.
Good tools end with an **exit code**: 0 means fine, anything else means trouble. \`raise SystemExit("text")\` prints the text and ends with 1. Errors go to \`sys.stderr\`.
\`subprocess.run(["git", "status"], check=True)\` starts other programs. Hand over a list, not one text with \`shell=True\`.
Nice helpers: **Typer** and **Click** for bigger tools, **Rich** for colours. In pyproject.toml, \`[project.scripts]\` turns a function into a command.
## demo
import argparse

def main(argv=None):
    parser = argparse.ArgumentParser(prog="storm", description="Shows storm reports.")
    parser.add_argument("place")
    parser.add_argument("--days", type=int, default=7, help="how many days back")
    parser.add_argument("-v", "--verbose", action="store_true")
    args = parser.parse_args(argv)
    print(args.place, args.days, args.verbose)
    return 0

main(["Echo"])
main(["Echo", "--days", "3", "-v"])
try:
    main(["--help"])
except SystemExit as e:
    print("exit code", e.code)
## quiz Why does \`main(argv=None)\` take a parameter?
+ So that tests can call it with their own words
- argparse needs it
- It is faster
- So that it can run twice
= With None, argparse takes the words from sys.argv. A test hands over a list instead.
## gap Make a switch that is off by default.
parser.add_argument("--dry-run", ___)
+ action="store_true"
- type=bool
- default=True
- switch=True
= type=bool is a trap: bool("False") is True, because the text is not empty.
## task
Write \`main(argv=None)\` for a tool that sorts files: \`tidy FOLDER [--dry-run] [--only EXT]\`.
Every file directly in FOLDER moves into a sub-folder with the name of its ending: \`a.txt\` goes to \`txt/a.txt\`. Endings are used in small letters, files without an ending go to \`other\`. Folders stay as they are.
For each file it prints \`a.txt -> txt/a.txt\`, sorted by name. With \`--dry-run\` it only prints. With \`--only txt\` it only touches files with this ending.
At the end it prints \`2 files\` and returns 0. If FOLDER is not a folder, it prints \`Not a folder: x\` to **stderr** and returns 2.
## file box/b.TXT
two
## file box/a.txt
one
## file box/pic.png
(a picture)
## file box/README
read me
## file box/old/keep.txt
stay here
## start
= import argparse, sys
= from pathlib import Path
= 
~ def main(argv=None):
~     parser = argparse.ArgumentParser(prog="tidy")
~     parser.add_argument("folder")
~     args = parser.parse_args(argv)
~     for path in Path(args.folder).iterdir():
~         print(path.name)
~     return 0
~ 
= if __name__ == "__main__":
=     main(["box", "--dry-run"])
## done
import argparse, sys
from pathlib import Path

def main(argv=None):
    parser = argparse.ArgumentParser(prog="tidy", description="Sorts files into folders by their ending.")
    parser.add_argument("folder", type=Path)
    parser.add_argument("--dry-run", action="store_true", help="only show what would happen")
    parser.add_argument("--only", metavar="EXT", help="only files with this ending")
    args = parser.parse_args(argv)

    if not args.folder.is_dir():
        print(f"Not a folder: {args.folder}", file=sys.stderr)
        return 2

    count = 0
    for path in sorted(p for p in args.folder.iterdir() if p.is_file()):
        kind = path.suffix[1:].lower() or "other"
        if args.only and kind != args.only.lower():
            continue
        print(f"{path.name} -> {kind}/{path.name}")
        if not args.dry_run:
            target = args.folder / kind
            target.mkdir(exist_ok=True)
            path.rename(target / path.name)
        count += 1
    print(f"{count} files")
    return 0

if __name__ == "__main__":
    main(["box", "--dry-run"])
## test files move into folders
eq(printed(lambda: eq(main(["box"]), 0, "the exit code")).split("\\n"), ["README -> other/README", "a.txt -> txt/a.txt", "b.TXT -> txt/b.TXT", "pic.png -> png/pic.png", "4 files"]); eq((text("box/txt/a.txt"), text("box/txt/b.TXT"), text("box/other/README"), text("box/old/keep.txt")), ("one", "two", "read me", "stay here")); ok(not os.path.exists("box/a.txt"), "a.txt is still in the old place")
## test --dry-run only prints
o = printed(main, ["box", "--dry-run"]); ok("a.txt -> txt/a.txt" in o and "4 files" in o, "It should print the same lines"); eq(sorted(os.listdir("box")), ["README", "a.txt", "b.TXT", "old", "pic.png"], "the folder")
## test --only takes one ending
eq(printed(main, ["box", "--only", "png"]).split("\\n"), ["pic.png -> png/pic.png", "1 files"]); ok(os.path.exists("box/a.txt"), "a.txt should stay")
## test a wrong folder gives exit code 2
import io, contextlib; e = io.StringIO()
with contextlib.redirect_stderr(e): code = main(["nowhere"])
eq(code, 2); eq(e.getvalue().strip(), "Not a folder: nowhere")
## hint
\`path.suffix\` is \`.TXT\`. Cut off the dot, make it small, and use \`or "other"\` for the empty one.
## hint
\`--dry-run\` becomes \`args.dry_run\`. Do the printing always, and the moving only \`if not args.dry_run\`.
## why
A dry run lets people trust a tool that moves their files. The exit code tells other programs if it worked, and stderr keeps errors apart from normal output.
## ask quiz What does \`--dry-run\` do in this program?
+ It prints everything but moves nothing
- It deletes the files
- It runs twice
- It asks before each file
= The print is outside the if, and the moving is inside \`if not args.dry_run\`.
## ask quiz Where does a file \`NOTES\` without an ending go?
+ Into the folder \`other\`
- It stays where it is
- Into the folder \`notes\`
- It raises an error
= The suffix is an empty text, which counts as False, so \`or "other"\` steps in.
## ask quiz Why does a wrong folder give the code 2 and a text on stderr?
+ Other programs can see that it failed, and normal output stays clean
- 2 means that there are two errors
- Python always ends with 2
- So that the text is red
= 0 means all is well, anything else means trouble. stderr is the channel for errors.

#> Secrets and safety
The radio of the station has a secret code. Yesterday somebody wrote it on the door.
## learn
Passwords, tokens and keys never go into code or git. Read them from **environment variables**: \`os.environ["API_KEY"]\`. Locally they are often in a file \`.env\`, which is listed in \`.gitignore\`. \`uv run --env-file .env main.py\` loads it.
Never store passwords, only a **hash** made with a slow function and a random **salt**: use \`argon2-cffi\`, \`bcrypt\`, or \`hashlib.scrypt\`. Compare with \`hmac.compare_digest\`.
Random things that must be secret come from \`secrets\`, not from \`random\`: \`secrets.token_urlsafe(32)\`.
Never run text from outside: no \`eval\`, no \`exec\`, no \`pickle.loads\` on foreign data, no \`shell=True\`. Watch out for paths such as \`../../etc/passwd\`.
Check your packages for known holes, for example with \`uvx pip-audit\`, and look twice at package names: typing mistakes are used for attacks (**typosquatting**).
## demo
import hashlib, hmac, os, secrets

print(os.environ.get("API_KEY", "no key set"))
print(len(secrets.token_urlsafe(32)), "random characters")

data = b"send 5 coins to Mira"
key = secrets.token_bytes(32)
signature = hmac.new(key, data, hashlib.sha256).hexdigest()
print(hmac.compare_digest(signature, hmac.new(key, data, hashlib.sha256).hexdigest()))
print(hashlib.sha256(b"a").hexdigest()[:16], hashlib.sha256(b"b").hexdigest()[:16])
## bug Which line runs anything that a stranger types?
import json
text = input("Settings: ")
>> settings = eval(text)
print(settings["name"])
= eval runs the text as Python, for example a command that deletes files. json.loads only reads data.
## quiz You have pushed an API key to a public repository. What is the first step?
+ Make the key invalid and create a new one
- Delete the line and push again
- Make the repository private
- Hope that nobody saw it
= Bots find such keys within minutes, and the old commit still has it. Only a new key helps.
## task
Write these functions:
\`load_config(env)\`: \`env\` is a dictionary such as \`os.environ\`. Return \`{"key": ..., "port": ...}\` from \`API_KEY\` and \`PORT\` (a whole number, default 8000). If the key is missing or empty, raise \`RuntimeError\` with \`API_KEY is not set\`.
\`mask(secret)\`: for logs, shows only the last 4 characters: \`********cdef\`, always with 8 stars. Secrets with 8 characters or fewer become only the 8 stars.
\`safe_path(root, name)\`: returns the full \`Path\` of a file inside the folder \`root\`. If the name would lead **out of** the folder (\`../x\`, \`/etc/passwd\`), raise \`ValueError\`.
\`make_token()\`: a secret text with at least 32 characters, different each time.
## start
= import os, secrets
= from pathlib import Path
= 
~ def load_config(env):
~     return {"key": env["API_KEY"], "port": env.get("PORT", 8000)}
~ 
~ def mask(secret):
~     return "********" + secret[-4:]
~ 
~ def safe_path(root, name):
~     return Path(root) / name
~ 
~ def make_token():
~     return "token"
~ 
= print(mask("sk-0123456789abcdef"))
## done
import os, secrets
from pathlib import Path

def load_config(env):
    key = env.get("API_KEY")
    if not key:
        raise RuntimeError("API_KEY is not set")
    return {"key": key, "port": int(env.get("PORT", 8000))}

def mask(secret):
    return "********" + (secret[-4:] if len(secret) > 8 else "")

def safe_path(root, name):
    root = Path(root).resolve()
    path = (root / name).resolve()
    if not path.is_relative_to(root):
        raise ValueError(f"{name} is outside of the folder")
    return path

def make_token():
    return secrets.token_urlsafe(32)

print(mask("sk-0123456789abcdef"))
## test load_config reads and checks
eq(load_config({"API_KEY": "k", "PORT": "9000"}), {"key": "k", "port": 9000}); eq(load_config({"API_KEY": "k"})["port"], 8000); eq(str(raises(RuntimeError, load_config, {})), "API_KEY is not set"); raises(RuntimeError, load_config, {"API_KEY": ""})
## test mask hides enough
eq(mask("sk-0123456789abcdef"), "********cdef"); eq((mask("12345678"), mask("abc"), mask("")), ("********",) * 3, "short secrets")
## test safe_path stays inside
from pathlib import Path as P; eq(str(safe_path("data", "a/b.txt")), str(P("data").resolve() / "a/b.txt")); eq(str(safe_path("data", "a/../b.txt")), str(P("data").resolve() / "b.txt"))
for bad in ["../x", "/etc/passwd", "a/../../data2/x", "../data2"]: raises(ValueError, safe_path, "data", bad)
## test tokens are long and different
t = {make_token() for _ in range(50)}; eq(len(t), 50, "different tokens"); ok(min(map(len, t)) >= 32, "At least 32 characters"); ok("random." not in src.replace("secrets.", ""), "Use secrets, not random")
## hint
\`(root / name).resolve()\` works out all \`..\`. Then ask \`path.is_relative_to(root)\`.
## hint
For the token: \`secrets.token_urlsafe(32)\`. Use \`env.get("API_KEY")\` and check for empty text as well.
## why
Fail at the start if a secret is missing, not in the middle of the night. resolve shows where a path really leads, and only then does the comparison make sense.

#> The report service
Everything comes together now: requests, checks, a database and safety. The station goes on air.
## learn
A usual web service has **layers**: the route takes the request, the service has the rules, the storage talks to the database. Each layer knows only the next one.
**REST** habits: names in the plural (\`/reports\`), the method says what to do, 201 after creating, 404 for missing things.
**Login**: the client sends a token in the header \`Authorization: Bearer ...\`. 401 means "I do not know you", 403 "I know you, but no".
To put it online: write a \`Dockerfile\` with uv (\`uv sync --locked --no-dev\`), run it with \`uvicorn\` or \`gunicorn\`, use HTTPS, and look at logs and errors.
A first version that works and has tests is worth more than a big plan.
## demo
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE reports (id INTEGER PRIMARY KEY, place TEXT, wind INTEGER)")
new = db.execute("INSERT INTO reports (place, wind) VALUES (?, ?)", ("Echo", 95))
print("new id", new.lastrowid)
gone = db.execute("DELETE FROM reports WHERE id = ?", (99,))
print("deleted", gone.rowcount)
print(db.execute("SELECT * FROM reports WHERE id = ?", (1,)).fetchone())
## quiz A user asks for a report that belongs to somebody else. The token is right. Which status fits?
+ 403
- 401
- 200
- 500
= 401 is for "not logged in". 403 says that this user may not see it. Some services answer 404 to hide that it exists.
## order What happens to a request on its way in?
check the token
check the data
apply the rules
save to the database
send the answer
= Who are you, what do you want, is it allowed, do it, tell the result. Stop at the first step that fails.
## task
Write a class \`Service(token)\` with a database in memory. \`service.handle(method, path, body=None, token=None)\` returns \`(status, data)\`:
\`GET /reports\`: 200 and a list of all reports as \`{"id": 1, "place": "Echo", "wind": 95}\`, in the order of the ids. \`GET /reports/1\`: 200 and one report, or 404.
\`POST /reports\` with \`{"place": "Echo", "wind": 95}\`: 201 and the new report. \`place\` must be a text that is not empty, \`wind\` a whole number from 0 to 400 (\`True\` is not a number here). Otherwise 422.
\`DELETE /reports/1\`: 204 and \`None\`, or 404.
POST and DELETE need the right token, otherwise 401 (before everything else is checked). Unknown paths give 404. For all errors, \`data\` is \`{"error": ...}\` with a text of your own.
## start
= import hmac, sqlite3
= 
~ class Service:
~     def __init__(self, token):
~         self.token = token
~         self.db = sqlite3.connect(":memory:")
~         self.db.execute("CREATE TABLE reports (id INTEGER PRIMARY KEY, place TEXT, wind INTEGER)")
~ 
~     def handle(self, method, path, body=None, token=None):
~         if path == "/reports" and method == "GET":
~             return 200, self.db.execute("SELECT * FROM reports").fetchall()
~         return 404, {"error": "not found"}
~ 
= s = Service("secret")
= print(s.handle("POST", "/reports", {"place": "Echo", "wind": 95}, token="secret"))
= print(s.handle("GET", "/reports"))
## done
import hmac, sqlite3

class Service:
    def __init__(self, token):
        self.token = token
        self.db = sqlite3.connect(":memory:")
        self.db.row_factory = sqlite3.Row
        self.db.execute("CREATE TABLE reports (id INTEGER PRIMARY KEY, place TEXT NOT NULL, wind INTEGER NOT NULL)")

    def handle(self, method, path, body=None, token=None):
        if method in ("POST", "DELETE") and not hmac.compare_digest(token or "", self.token):
            return 401, {"error": "wrong or missing token"}
        match path.strip("/").split("/"):
            case ["reports"] if method == "GET":
                return 200, [dict(r) for r in self.db.execute("SELECT * FROM reports ORDER BY id")]
            case ["reports"] if method == "POST":
                return self.create(body)
            case ["reports", id] if method == "GET" and id.isdecimal():
                report = self.find(id)
                return (200, report) if report else self.missing()
            case ["reports", id] if method == "DELETE" and id.isdecimal():
                with self.db:
                    gone = self.db.execute("DELETE FROM reports WHERE id = ?", (id,)).rowcount
                return (204, None) if gone else self.missing()
        return self.missing()

    def missing(self):
        return 404, {"error": "not found"}

    def find(self, id):
        row = self.db.execute("SELECT * FROM reports WHERE id = ?", (id,)).fetchone()
        return dict(row) if row else None

    def create(self, body):
        match body:
            case {"place": str(place), "wind": int(wind)} if place.strip() and type(wind) is int and 0 <= wind <= 400:
                with self.db:
                    new = self.db.execute("INSERT INTO reports (place, wind) VALUES (?, ?)", (place.strip(), wind))
                return 201, self.find(new.lastrowid)
        return 422, {"error": "needs a place and a wind from 0 to 400"}

s = Service("secret")
print(s.handle("POST", "/reports", {"place": "Echo", "wind": 95}, token="secret"))
print(s.handle("GET", "/reports"))
## test reports can be created and read
s = Service("t"); eq(s.handle("GET", "/reports"), (200, [])); eq(s.handle("POST", "/reports", {"place": "Echo", "wind": 95}, token="t"), (201, {"id": 1, "place": "Echo", "wind": 95})); s.handle("POST", "/reports", {"place": "O'Neil", "wind": 0}, token="t"); eq(s.handle("GET", "/reports/2"), (200, {"id": 2, "place": "O'Neil", "wind": 0})); eq([r["id"] for r in s.handle("GET", "/reports")[1]], [1, 2])
## test missing things give 404
s = Service("t"); eq([s.handle("GET", p)[0] for p in ("/reports/9", "/huts", "/reports/x", "/")], [404] * 4); eq(s.handle("DELETE", "/reports/9", token="t")[0], 404)
## test bad data gives 422
s = Service("t")
for b in [None, {}, {"place": "A"}, {"place": " ", "wind": 5}, {"place": "A", "wind": 401}, {"place": "A", "wind": -1}, {"place": "A", "wind": "5"}, {"place": "A", "wind": True}, {"place": 7, "wind": 5}]: eq(s.handle("POST", "/reports", b, token="t")[0], 422, f"the status for {b}")
eq(s.handle("GET", "/reports")[1], [], "saved reports")
## test writing needs the token
s = Service("t"); eq([s.handle("POST", "/reports", {}, token=x)[0] for x in (None, "", "T")], [401] * 3); eq(s.handle("DELETE", "/reports/1")[0], 401); ok("error" in s.handle("DELETE", "/reports/1")[1], "Errors need the key error")
## test reports can be deleted
s = Service("t"); s.handle("POST", "/reports", {"place": "A", "wind": 1}, token="t"); eq(s.handle("DELETE", "/reports/1", token="t"), (204, None)); eq(s.handle("GET", "/reports/1")[0], 404)
## hint
Check the token first. Then split the path: \`path.strip("/").split("/")\` gives \`["reports", "1"]\`.
## hint
\`db.row_factory = sqlite3.Row\` makes \`dict(row)\` possible. \`type(wind) is int\` keeps True out, because bool is a kind of int.
## why
The order of the checks is the design: who, where, what, and only then the database. Every small method has one job, so you could replace SQLite by PostgreSQL without touching the rules.
## ask quiz A request has a wrong token **and** bad data. Which status comes back?
+ 401
- 422
- 404
- 400
= The token is checked first. A stranger learns nothing about the rules for the data.
## ask quiz Why does the pattern ask \`type(wind) is int\`?
+ \`True\` is a kind of int and must not pass
- Floats would crash the database
- It is faster than \`isinstance\`
- To allow numbers as text
= bool is a subclass of int, so \`int(wind)\` in a pattern also fits True.
## ask quiz How does DELETE know if the report existed?
+ \`rowcount\` says how many rows were deleted
- It reads all reports before
- SQLite raises an error
- It counts the ids
= 0 rows means there was no such report, so the answer is 404.
`,"./worlds/11.md":`#> The Summit
topic: Interview tasks and how Python works inside
color: #35558f

#> How fast is it?
The last ascent. A wrong path here does not cost minutes, it costs days.
## learn
**Big O** says how the work grows with the size n. \`O(1)\` stays the same, \`O(log n)\` grows very slowly (binary search), \`O(n)\` once through, \`O(n log n)\` sorting, \`O(n²)\` a loop in a loop.
Learn these: looking into a list with \`in\` is O(n), into a **set or dict O(1)**. \`list.append\` and \`pop()\` are O(1), \`insert(0, x)\` and \`pop(0)\` are O(n). A slice copies, so it is O(n).
In an interview: repeat the question, ask about special cases, say the simple solution first with its Big O, then make it better, test it aloud with a small example.
The classic trade: use more **memory** (a dictionary) to save **time**.
## demo
def slow(nums, target):               # O(n²)
    steps = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            steps += 1
            if nums[i] + nums[j] == target:
                return (i, j), steps

def fast(nums, target):               # O(n)
    seen, steps = {}, 0
    for i, n in enumerate(nums):
        steps += 1
        if target - n in seen:
            return (seen[target - n], i), steps
        seen[n] = i

nums = list(range(1000))
print(slow(nums, 1997))
print(fast(nums, 1997))
## quiz What is the Big O of \`[x for x in a if x in b]\` if a and b are lists with n items?
+ O(n²)
- O(n)
- O(n log n)
- O(1)
= For each of the n items of a, Python walks through b. With set(b) it becomes O(n).
## quiz Which is the fastest for big n?
+ O(log n)
- O(n)
- O(n log n)
- O(n²)
= With a million items, log n is about 20 steps. O(n²) would be a million million.
## task
Three classics, all in **O(n)**:
\`two_sum(nums, target)\`: the positions \`(i, j)\` with i < j of two numbers that add up to the target. There is at most one pair. Return \`None\` if there is none.
\`first_unique(text)\`: the first character that appears only once, or \`None\`.
\`best_trade(prices)\`: buy once and sell later once. Return the biggest possible profit, 0 if there is none.
The tests use long lists, and slow solutions fail.
## start
~ def two_sum(nums, target):
~     for i in range(len(nums)):
~         for j in range(i + 1, len(nums)):
~             if nums[i] + nums[j] == target:
~                 return i, j
~ 
~ def first_unique(text):
~     return None
~ 
~ def best_trade(prices):
~     return 0
~ 
= print(two_sum([2, 7, 11, 15], 9))
## done
from collections import Counter

def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return seen[target - n], i
        seen[n] = i
    return None

def first_unique(text):
    count = Counter(text)
    return next((c for c in text if count[c] == 1), None)

def best_trade(prices):
    lowest, best = float("inf"), 0
    for p in prices:
        lowest = min(lowest, p)
        best = max(best, p - lowest)
    return best

print(two_sum([2, 7, 11, 15], 9))
## test two_sum finds the pair
eq(two_sum([2, 7, 11, 15], 9), (0, 1)); eq(two_sum([3, 3], 6), (0, 1)); eq(two_sum([5, 1], 10), None, "one 5 is not enough"); eq(two_sum([], 1), None)
## test first_unique finds the character
eq(first_unique("swiss"), "w"); eq(first_unique("aabb"), None); eq(first_unique(""), None)
## test best_trade finds the profit
eq(best_trade([7, 1, 5, 3, 6, 4]), 5); eq(best_trade([9, 5, 1]), 0); eq(best_trade([]), 0)
## test all three work in one pass
class L(list):
    reads = 0
    def __getitem__(self, i): L.reads += 1; return super().__getitem__(i)
    def __iter__(self):
        for x in super().__iter__(): L.reads += 1; yield x
n = 2000; two_sum(L(range(n)), 2 * n - 3); ok(L.reads <= 5 * n, f"two_sum reads {L.reads:,} numbers for {n:,}. Remember what you have seen"); L.reads = 0; best_trade(L(range(n, 0, -1))); ok(L.reads <= 5 * n, f"best_trade reads {L.reads:,} numbers for {n:,}. Remember the lowest price")
## hint
For each number, the partner is \`target - n\`. Have you seen it before? A dictionary knows.
## hint
For the trade, remember the lowest price so far and compare \`p - lowest\` with the best profit.
## why
All three remember something from the way: numbers with positions, counts, the lowest price. That memory replaces the second loop.

#> Stacks and brackets
On the ridge you put pegs into the rock. The last one in must be the first one out.
## learn
A **stack** works at one end: last in, first out. In Python it is a list with \`append\` and \`pop\`.
It fits everything that is nested or must be undone: brackets, HTML tags, undo, the call stack of functions.
A sign for a stack in an interview: "the most recent one that is still open".
A **monotonic stack** keeps only values that can still matter. It finds "the next bigger one" in O(n).
## demo
stack = []
for c in "(a(b)c)":
    if c == "(":
        stack.append(c)
    elif c == ")":
        stack.pop()
    print(c, "".join(stack))

# How many days until it gets warmer?
temps, wait, open_days = [13, 12, 15, 11, 16], [0] * 5, []
for day, t in enumerate(temps):
    while open_days and temps[open_days[-1]] < t:
        old = open_days.pop()
        wait[old] = day - old
    open_days.append(day)
print(wait)
## predict What does this print?
s = [1, 2]
s.append(3)
s.pop()
s.append(4)
print(s)
+ [1, 2, 4]
- [1, 2, 3, 4]
- [2, 3, 4]
- [4, 1, 2]
= pop takes the 3 away again, then 4 goes on top.
## bug \`is_balanced("((")\` gives True. Which line is wrong?
def is_balanced(text):
    depth = 0
    for c in text:
        depth += (c == "(") - (c == ")")
        if depth < 0:
            return False
>>     return True
= At the end, brackets may still be open. It must be return depth == 0.
## task
\`balanced(text)\`: True if all brackets \`()\`, \`[]\` and \`{}\` are closed in the right order. Other characters do not matter.
\`calc(text)\`: works out **reverse Polish notation**: \`"3 4 + 2 *"\` is 14. Operators are \`+ - * /\`, results can be floats. Wrong input (too few or too many numbers) raises \`ValueError\`.
\`next_bigger(nums)\`: for each number the next bigger one to its right, or -1: \`[2, 1, 5, 3]\` gives \`[5, 5, -1, -1]\`. In O(n).
## start
~ def balanced(text):
~     return text.count("(") == text.count(")")
~ 
~ def calc(text):
~     return 0
~ 
~ def next_bigger(nums):
~     return [-1 for n in nums]
~ 
= print(balanced("{[()]}"), calc("3 4 + 2 *"))
## done
import operator

def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in text:
        if c in pairs.values():
            stack.append(c)
        elif c in pairs and (not stack or stack.pop() != pairs[c]):
            return False
    return not stack

OPERATORS = {"+": operator.add, "-": operator.sub, "*": operator.mul, "/": operator.truediv}

def calc(text):
    stack = []
    for word in text.split():
        if word in OPERATORS:
            if len(stack) < 2:
                raise ValueError("too few numbers")
            b, a = stack.pop(), stack.pop()
            stack.append(OPERATORS[word](a, b))
        else:
            stack.append(float(word))
    if len(stack) != 1:
        raise ValueError("needs exactly one result")
    return stack[0]

def next_bigger(nums):
    result, waiting = [-1] * len(nums), []
    for i, n in enumerate(nums):
        while waiting and nums[waiting[-1]] < n:
            result[waiting.pop()] = n
        waiting.append(i)
    return result

print(balanced("{[()]}"), calc("3 4 + 2 *"))
## test balanced checks the order
eq([balanced(t) for t in ("{[()]}", "", "a(b)c", "([)]", "((", "())", "]", "(]")], [True, True, True, False, False, False, False, False])
## test calc works
near(calc("3 4 + 2 *"), 14); near(calc("10 4 -"), 6); near(calc("1 4 /"), .25); near(calc("7"), 7)
## test wrong input raises ValueError
for bad in ["+", "1 +", "1 2", "", "1 x +"]: raises(ValueError, calc, bad)
## test next_bigger is right and fast
eq(next_bigger([2, 1, 5, 3]), [5, 5, -1, -1]); eq(next_bigger([5, 5]), [-1, -1]); eq(next_bigger([]), [])
class L(list):
    reads = 0
    def __getitem__(self, i): L.reads += 1; return super().__getitem__(i)
    def __iter__(self):
        for x in super().__iter__(): L.reads += 1; yield x
next_bigger(L(range(1000, 0, -1))); ok(L.reads < 6000, f"It reads {L.reads:,} numbers for 1,000. Use a stack of the ones that wait")
## hint
For brackets, a dictionary from closing to opening bracket helps. A closing one must fit to the top of the stack.
## hint
The first \`pop\` is the **second** number: \`b, a = stack.pop(), stack.pop()\`. For next_bigger, keep the positions that still wait.
## why
The stack always shows the innermost open thing. In next_bigger each position goes on once and comes off once, which makes it O(n), although there is a loop in a loop.
## ask predict What does this print at the end?
print(calc("8 2 - 3 *"))
+ 18.0
- 2.0
- -18.0
- An error
= 8 - 2 is 6, and 6 * 3 is 18. The numbers are floats here.
## ask quiz Why does \`calc\` say \`b, a = stack.pop(), stack.pop()\` and not \`a, b\`?
+ The number on top is the second one of the calculation
- The order never matters
- \`pop\` gives the oldest number first
- b must be bigger than a
= For "8 2 -", the 2 lies on top. The order matters for minus and divided by.
## ask quiz \`next_bigger\` has a \`while\` inside a \`for\`. Why is it still O(n)?
+ Each position goes on the stack once and comes off once
- The while never runs
- Python makes it faster
- The list is sorted
= Count the total work, not the loops: at most n times on and n times off.

#> Windows and pointers
Through a narrow window in the ice you see only a part of the valley. Push it along, and you see everything.
## learn
A **sliding window** is a part of a list or text that moves. The right end goes forward, and the left end follows when the window breaks a rule. Instead of O(n²) parts you look at each item at most twice: O(n).
A sign for it: "the longest", "the shortest" or "the biggest" **connected** part.
**Two pointers** walk from both ends to the middle, or at different speeds. They often need a sorted list.
**Binary search** halves a sorted list in each step: O(log n). Python has it ready: \`bisect.bisect_left(a, x)\`.
## demo
from bisect import bisect_left

def biggest_window(nums, k):
    total = best = sum(nums[:k])
    for i in range(k, len(nums)):
        total += nums[i] - nums[i - k]     # one in, one out
        best = max(best, total)
    return best

print(biggest_window([1, 9, 2, 8, 3], 2))

def is_palindrome(text):
    left, right = 0, len(text) - 1
    while left < right:
        if text[left] != text[right]:
            return False
        left, right = left + 1, right - 1
    return True

print(is_palindrome("racecar"), bisect_left([1, 3, 5, 7], 5))
## quiz A task asks for "the longest connected part with at most 2 different letters". Which idea fits?
+ Sliding window
- Binary search
- Sorting
- Recursion
= Longest and connected: make the window bigger on the right, and smaller on the left when there are 3 letters.
## order Binary search in a sorted list.
low, high = 0, len(nums) - 1
while low <= high:
    middle = (low + high) // 2
    if nums[middle] == wanted: return middle
    if nums[middle] < wanted: low = middle + 1
    else: high = middle - 1
return -1
= Look at the middle and throw away the half that cannot have it. Without + 1 and - 1 it could loop for ever.
## task
\`longest_unique(text)\`: the length of the longest connected part without a repeated character. \`"abcabcbb"\` gives 3.
\`merge(a, b)\`: joins two **sorted** lists into one sorted list in O(n), without \`sorted\` or \`sort\`.
\`search(nums, wanted)\`: binary search written by yourself. The position in a sorted list, or -1.
\`merge_ranges(ranges)\`: joins ranges that touch or overlap: \`[(1, 3), (8, 9), (2, 6)]\` gives \`[(1, 6), (8, 9)]\`.
## start
~ def longest_unique(text):
~     return len(set(text))
~ 
~ def merge(a, b):
~     return a + b
~ 
~ def search(nums, wanted):
~     return -1
~ 
~ def merge_ranges(ranges):
~     return sorted(ranges)
~ 
= print(longest_unique("abcabcbb"), merge([1, 4], [2, 3]))
## done
def longest_unique(text):
    last, left, best = {}, 0, 0
    for right, c in enumerate(text):
        if last.get(c, -1) >= left:
            left = last[c] + 1
        last[c] = right
        best = max(best, right - left + 1)
    return best

def merge(a, b):
    result, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    return result + a[i:] + b[j:]

def search(nums, wanted):
    low, high = 0, len(nums) - 1
    while low <= high:
        middle = (low + high) // 2
        if nums[middle] == wanted:
            return middle
        if nums[middle] < wanted:
            low = middle + 1
        else:
            high = middle - 1
    return -1

def merge_ranges(ranges):
    result = []
    for start, end in sorted(ranges):
        if result and start <= result[-1][1]:
            result[-1] = (result[-1][0], max(result[-1][1], end))
        else:
            result.append((start, end))
    return result

print(longest_unique("abcabcbb"), merge([1, 4], [2, 3]))
## test longest_unique finds the length
eq([longest_unique(t) for t in ("abcabcbb", "bbbb", "pwwkew", "", "abba", "dvdf")], [3, 1, 3, 0, 2, 3])
## test merge joins two sorted lists
eq(merge([1, 4], [2, 3, 9]), [1, 2, 3, 4, 9]); eq(merge([], [1]), [1]); eq(merge([1, 1], [1]), [1, 1, 1]); ok(not uses("sort()") and "sorted(" not in src.split("def merge_ranges")[0], "Join them without sorting")
## test search halves the list
eq([search([1, 3, 5, 7, 9], x) for x in (1, 9, 5, 4, 0, 10)], [0, 4, 2, -1, -1, -1]); eq(search([], 1), -1)
class L(list):
    reads = 0
    def __getitem__(self, i): L.reads += 1; return super().__getitem__(i)
    def __iter__(self): L.reads += len(self); return super().__iter__()
    def index(self, x): L.reads += len(self); return super().index(x)
eq(search(L(range(100000)), 77777), 77777); ok(L.reads < 80, f"It reads {L.reads:,} numbers of 100,000. Halve the list in each step")
## test merge_ranges joins overlaps
eq(merge_ranges([(1, 3), (8, 9), (2, 6)]), [(1, 6), (8, 9)]); eq(merge_ranges([(1, 9), (2, 3)]), [(1, 9)], "one inside the other"); eq(merge_ranges([(1, 2), (2, 3)]), [(1, 3)], "touching"); eq(merge_ranges([]), [])
## hint
For the window, remember the last position of each character. Seeing it again **inside** the window moves the left end behind it.
## hint
For the ranges, sort by the start. Then each range either belongs to the last one in the result or begins a new one.
## why
Sorted or connected data lets you throw away work: each pointer only moves forward, and binary search drops half of the list with one look.
## ask quiz In \`longest_unique\`, what does \`last\` remember?
+ The last position of each character
- The longest text so far
- The left end of the window
- How often each character appears
= If a character comes again inside the window, the left end jumps behind its last position.
## ask predict What does this print at the end?
print(merge_ranges([(5, 7), (1, 2), (6, 9)]))
+ [(1, 2), (5, 9)]
- [(1, 9)]
- [(5, 9), (1, 2)]
- [(1, 2), (5, 7), (6, 9)]
= After sorting by the start, (6, 9) overlaps with (5, 7), and (1, 2) stands alone.
## ask quiz How many looks does \`search\` need for a million sorted numbers, at most?
+ About 20
- About 1,000
- 500,000
- A million
= Each look halves the list, and 2 to the power of 20 is about a million.

#> Build an LRU cache
In the bag there is room for three things. What you have not used for the longest time goes out.
## learn
An **LRU cache** (least recently used) is one of the most common design tasks. \`get\` and \`put\` must both be O(1).
You need fast finding (a dictionary) **and** an order. The classic answer is a dictionary plus a **doubly linked list**. Python's \`OrderedDict\` has both: \`move_to_end(key)\` and \`popitem(last=False)\`.
A normal dictionary also keeps the order in which keys were added. Taking a key out and putting it in again moves it to the end.
In daily work you write \`@functools.lru_cache(maxsize=128)\`. In the interview they want to see that you know how it works.
A **linked list** is a chain of nodes: each knows the next one. Inserting is O(1), finding is O(n).
## demo
from collections import OrderedDict
from functools import lru_cache

d = OrderedDict(a=1, b=2, c=3)
d.move_to_end("a")
print(list(d), d.popitem(last=False), list(d))

@lru_cache(maxsize=2)
def square(n):
    print("working on", n)
    return n * n

square(2), square(3), square(2), square(4), square(3)
print(square.cache_info())

class Node:
    def __init__(self, value, next=None):
        self.value, self.next = value, next

def reverse(head):
    before = None
    while head:
        head.next, before, head = before, head, head.next
    return before

n = reverse(Node(1, Node(2, Node(3))))
print(n.value, n.next.value, n.next.next.value)
## quiz Why is a dictionary alone (without order) not enough for an LRU cache?
+ You could not find the oldest key without looking at all of them
- It cannot store values
- Looking up is slow
- Its keys can be doubled
= Finding is O(1), but "which one was not used for the longest time" would be O(n). The order solves that.
## predict What does this print?
d = {"a": 1, "b": 2}
d["a"] = d.pop("a")
print(list(d))
+ ['b', 'a']
- ['a', 'b']
- ['b']
- An error
= pop takes the key out, and the assignment puts it in again at the end.
## task
Write a class \`LRU(size)\`:
\`get(key, default=None)\` gives the value and makes the key the newest. \`put(key, value)\` stores it and makes it the newest. If there are more than \`size\` keys, the one that was not used for the longest time is dropped.
\`len(cache)\` is the number of keys, \`key in cache\` tells if it is there **without** making it newer. \`cache.hits\` and \`cache.misses\` count the calls of \`get\`.
A stored value of \`None\` is a hit. A size below 1 raises \`ValueError\`. Do not use \`lru_cache\`.
## start
~ class LRU:
~     def __init__(self, size):
~         self.size = size
~         self.data = {}
~         self.hits = self.misses = 0
~ 
~     def get(self, key, default=None):
~         return self.data.get(key, default)
~ 
~     def put(self, key, value):
~         self.data[key] = value
~ 
= c = LRU(2)
= c.put("a", 1)
= print(c.get("a"), c.get("b"))
## done
class LRU:
    def __init__(self, size):
        if size < 1:
            raise ValueError("size must be at least 1")
        self.size = size
        self.data = {}
        self.hits = self.misses = 0

    def __len__(self):
        return len(self.data)

    def __contains__(self, key):
        return key in self.data

    def get(self, key, default=None):
        if key not in self.data:
            self.misses += 1
            return default
        self.hits += 1
        self.data[key] = self.data.pop(key)     # out and in again: now the newest
        return self.data[key]

    def put(self, key, value):
        self.data.pop(key, None)
        self.data[key] = value
        if len(self.data) > self.size:
            del self.data[next(iter(self.data))]

c = LRU(2)
c.put("a", 1)
print(c.get("a"), c.get("b"))
## test the least recently used key goes out
c = LRU(2); c.put("a", 1); c.put("b", 2); c.get("a"); c.put("c", 3); eq([c.get(k) for k in "abc"], [1, None, 3]); eq(len(c), 2)
## test put on an old key makes it new
c = LRU(2); c.put("a", 1); c.put("b", 2); c.put("a", 9); c.put("c", 3); eq([k in c for k in "abc"], [True, False, True]); eq(c.get("a"), 9)
## test "in" does not change the order
c = LRU(2); c.put("a", 1); c.put("b", 2); "a" in c; c.put("c", 3); eq("a" in c, False)
## test hits and misses are counted, also for None
c = LRU(2); c.put("n", None); eq((c.get("n", 5), c.get("x", 5)), (None, 5)); eq((c.hits, c.misses), (1, 1)); raises(ValueError, LRU, 0)
## test it is fast and does not use lru_cache
ok("lru_cache" not in src, "Build it yourself"); c = LRU(20000)
for i in range(60000): c.put(i, i); c.get(i - 5)
eq(len(c), 20000)
## hint
In \`get\` and \`put\`, take the key out with \`pop\` and put it in again. That makes it the newest.
## hint
\`next(iter(self.data))\` is the oldest key. For None as a value, ask \`key not in self.data\` instead of looking at the value.
## why
A Python dictionary keeps order, so it does the job of the linked list. All steps are O(1): find, take out, put in, drop the first.
## ask predict What does this print at the end?
c = LRU(2)
c.put("a", 1)
c.put("b", 2)
c.get("a")
c.put("c", 3)
print(list(c.data))
+ ['a', 'c']
- ['b', 'c']
- ['a', 'b', 'c']
- ['c', 'a']
= get makes a the newest, so b is the oldest and goes out.
## ask quiz What does \`self.data[key] = self.data.pop(key)\` do?
+ It moves the key to the end, so it is the newest
- It deletes the key
- It copies the value
- It sorts the dictionary
= A dictionary keeps the order in which keys were put in. Out and in again means last.
## ask quiz Why does \`get\` ask \`key not in self.data\` and not \`value is None\`?
+ \`None\` can be a stored value
- It is shorter
- \`None\` cannot be compared
- Dictionaries have no \`None\`
= A stored None is a hit. Only a missing key is a miss.

#> Trees and graphs
From the summit you see all paths at once: forks, circles, dead ends. Which one is the shortest?
## learn
A **graph** is points with connections. In Python: \`{"A": ["B", "C"], "B": ["D"]}\`. A **tree** is a graph without circles and with one root.
**BFS** (breadth first) goes in rings with a queue (\`deque\`). It finds the **shortest** way if all steps cost the same. **DFS** (depth first) goes deep first, with recursion or a stack.
Remember where you have been in a **set**, otherwise you walk in circles for ever.
Different costs for each step? **Dijkstra** uses a heap: \`heapq.heappush(heap, (cost, place))\`.
In a **binary search tree**, everything smaller is on the left and everything bigger is on the right.
## demo
from collections import deque

paths = {"hut": ["lake", "cave"], "lake": ["top"], "cave": ["lake"], "top": []}

def rings(start):
    seen, queue = {start}, deque([(start, 0)])
    while queue:
        place, far = queue.popleft()
        print("  " * far + place)
        for n in paths[place]:
            if n not in seen:
                seen.add(n)
                queue.append((n, far + 1))

rings("hut")

tree = (5, (3, None, None), (8, None, (9, None, None)))   # value, left, right

def in_order(node):
    if node:
        value, left, right = node
        yield from in_order(left)
        yield value
        yield from in_order(right)

print(list(in_order(tree)))
## quiz You want the way with the fewest steps through a maze. Which search do you take?
+ BFS
- DFS
- Binary search
- Any of them
= BFS reaches all fields that are 1 step away first, then 2 steps, and so on. The first time it reaches the goal is the shortest way.
## bug This search never ends on a map with a circle. Which line is missing something?
def walk(graph, place, seen):
    seen.add(place)
    for n in graph[place]:
>>         walk(graph, n, seen)
= It must ask first: if n not in seen. Otherwise A goes to B, B to A, and so on.
## task
\`shortest(graph, start, goal)\`: the list of places on the shortest way, including both ends. \`None\` if there is no way. From a place to itself it is \`[start]\`.
\`islands(grid)\`: \`grid\` is a list of texts with \`#\` (land) and \`.\` (water). Count the islands. Fields are connected up, down, left and right.
\`order(needs)\`: \`needs\` is a dictionary from task to the list of tasks that must be done before it. Return an order in which everything works, or raise \`ValueError\` if there is a circle. (This is what \`uv\` does with packages. It is called topological sort.)
## start
= from collections import deque
= 
~ def shortest(graph, start, goal):
~     return [start, goal]
~ 
~ def islands(grid):
~     return 0
~ 
~ def order(needs):
~     return list(needs)
~ 
= print(shortest({"a": ["b"], "b": ["c"], "c": []}, "a", "c"))
## done
from collections import deque

def shortest(graph, start, goal):
    came_from, queue = {start: None}, deque([start])
    while queue:
        place = queue.popleft()
        if place == goal:
            way = []
            while place is not None:
                way.append(place)
                place = came_from[place]
            return way[::-1]
        for n in graph.get(place, []):
            if n not in came_from:
                came_from[n] = place
                queue.append(n)
    return None

def islands(grid):
    land = {(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x == "#"}
    count = 0
    while land:
        count += 1
        stack = [land.pop()]
        while stack:
            r, c = stack.pop()
            for n in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if n in land:
                    land.remove(n)
                    stack.append(n)
    return count

def order(needs):
    done, active, result = set(), set(), []

    def visit(task):
        if task in done:
            return
        if task in active:
            raise ValueError(f"circle at {task}")
        active.add(task)
        for before in needs.get(task, []):
            visit(before)
        done.add(task)
        result.append(task)

    for task in needs:
        visit(task)
    return result

print(shortest({"a": ["b"], "b": ["c"], "c": []}, "a", "c"))
## test shortest finds the shortest way
g = {"a": ["b", "c"], "b": ["d"], "c": ["e"], "d": ["f"], "e": ["f", "a"], "f": ["g"], "g": []}; w = shortest(g, "a", "g"); eq(len(w), 5, "the number of places"); ok(w[0] == "a" and w[-1] == "g" and all(y in g[x] for x, y in zip(w, w[1:])), "The way uses connections that do not exist"); eq(shortest({"a": ["d", "b"], "b": ["c"], "d": ["x"], "x": ["c"]}, "a", "c"), ["a", "b", "c"])
## test no way gives None, and circles are no problem
eq(shortest({"a": ["b"], "b": ["a"]}, "a", "z"), None); eq(shortest({"a": []}, "a", "a"), ["a"])
## test islands are counted
eq(islands(["##..", "#..#", "...#", "#..."]), 3); eq(islands(["#.#", "###"]), 1); eq((islands([]), islands(["..."])), (0, 0)); eq(islands(["#" * 60] * 60), 1, "one big island")
## test order puts every task after its needs
n = {"run": ["build", "test"], "test": ["build"], "build": ["get"]}; o = order(n); eq(sorted(o), ["build", "get", "run", "test"], "the tasks"); ok(all(o.index(b) < o.index(t) for t, l in n.items() for b in l), f"This order does not work: {o}")
## test a circle raises ValueError
raises(ValueError, order, {"a": ["b"], "b": ["a"]}); raises(ValueError, order, {"a": ["a"]}); eq(order({}), [])
## hint
In BFS, remember for each place where you came from. From the goal you can walk back to the start.
## hint
For \`order\`, use DFS with two sets: finished tasks, and tasks that are being visited right now. Meeting an active one again means a circle.
## why
came_from is both the memory of visited places and the way back. A stack instead of recursion for the islands is safe for big maps, where recursion would be too deep.
## ask quiz What two jobs does \`came_from\` do in \`shortest\`?
+ It remembers visited places and shows the way back
- It counts steps and sorts places
- It stores the queue and the goal
- It finds circles and deletes them
= A place in the dictionary has been visited, and its value is the place before it.
## ask quiz What would change if \`popleft()\` became \`pop()\`?
+ It would go deep first, and the way might not be the shortest
- Nothing
- It would never end
- It would find all ways
= The queue would become a stack: DFS in the place of BFS.
## ask predict What does this print at the end?
print(order({"summit": ["camp"], "camp": ["packing"], "packing": []}))
+ ['packing', 'camp', 'summit']
- ['summit', 'camp', 'packing']
- ['camp', 'packing', 'summit']
- An error
= Each task comes after everything it needs.

#> Under the hood
At the top the snake looks into itself: how does Python really work?
## learn
Python first compiles your code into **bytecode** (\`.pyc\` in \`__pycache__\`), and the interpreter runs that. \`dis.dis(f)\` shows it. The usual interpreter is **CPython**, written in C.
Everything is an object with a counter: how many names point to me? At 0 it is removed at once (**reference counting**). A **garbage collector** finds circles of objects that point to each other.
\`is\` asks "the same object?", \`==\` asks "equal content?". Use \`is\` only for \`None\`, \`True\`, \`False\` and Enums. Small numbers are shared, so \`is\` sometimes seems to work with them, which is a trap.
Only **hashable** things can be dictionary keys: they never change their hash, like str, int and tuples of these.
\`__slots__\` saves memory in classes with millions of objects. Attribute lookup goes: object, class, parents, then \`__getattr__\`. A **metaclass** is the class of a class (\`type\`). You rarely need one.
## demo
import dis, sys

def add(a, b):
    return a + b

dis.dis(add)

x = [1, 2]
y = x
print(sys.getrefcount(x))              # a little more than you think
print(x == [1, 2], x is [1, 2], x is y)

try:
    {[1]: "list"}
except TypeError as e:
    print(e)

class Lazy:
    def __getattr__(self, name):       # only called if nothing was found
        return f"no {name} here"

print(Lazy().tea)
print(type(5), type(int), type(type))
## quiz Why can a list not be a dictionary key?
+ It can change, so its hash would change too
- Lists are too big
- Lists have no length
- It can
= A dictionary finds keys by their hash. A key that changes could never be found again. Use a tuple.
## predict What does this print?
funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])
+ [2, 2, 2]
- [0, 1, 2]
- [3, 3, 3]
- An error
= All three look up i when they are called, and by then it is 2. A default keeps the value: lambda i=i: i. This is called late binding.
## task
Build small versions of things that Python gives you:
\`my_property\`: a class for a decorator that works like \`@property\` (only reading). It needs \`__init__(self, func)\` and \`__get__(self, obj, owner)\`. This is called a **descriptor**. Read from the class (\`obj\` is None), it returns itself.
\`Record\`: a base class. Subclasses have hints such as \`name: str\` and \`age: int\`. \`Person(name="A", age=5)\` stores the values, a missing or unknown name raises \`TypeError\`, and a value of the wrong type raises \`TypeError\` too. \`repr\` gives \`Person(name='A', age=5)\`.
\`same(a, b)\`: \`"identical"\` if it is the same object, \`"equal"\` if only the content is equal, otherwise \`"different"\`.
## start
~ class my_property:
~     def __init__(self, func):
~         self.func = func
~ 
~ class Record:
~     def __init__(self, **values):
~         self.__dict__.update(values)
~ 
~ def same(a, b):
~     return "equal" if a == b else "different"
~ 
= class Person(Record):
=     name: str
=     age: int
= 
= print(Person(name="A", age=5))
## done
from typing import get_type_hints

class my_property:
    def __init__(self, func):
        self.func = func

    def __get__(self, obj, owner=None):
        return self if obj is None else self.func(obj)

class Record:
    def __init__(self, **values):
        fields = get_type_hints(type(self))
        if values.keys() != fields.keys():
            raise TypeError(f"needs exactly: {', '.join(fields)}")
        for name, kind in fields.items():
            if not isinstance(values[name], kind):
                raise TypeError(f"{name} must be {kind.__name__}")
            setattr(self, name, values[name])

    def __repr__(self):
        inside = ", ".join(f"{name}={getattr(self, name)!r}" for name in get_type_hints(type(self)))
        return f"{type(self).__name__}({inside})"

def same(a, b):
    if a is b:
        return "identical"
    return "equal" if a == b else "different"

class Person(Record):
    name: str
    age: int

print(Person(name="A", age=5))
## test my_property works like property
class Box:
    def __init__(self, w): self.w = w
    @my_property
    def area(self): return self.w ** 2
b = Box(3); eq(b.area, 9); b.w = 4; eq(b.area, 16, "after a change"); ok(isinstance(Box.area, my_property), "Read from the class, it should return itself")
## test Record stores and shows values
class P(Record):
    name: str
    age: int
p = P(age=5, name="A"); eq((p.name, p.age), ("A", 5)); eq(repr(p), "P(name='A', age=5)")
## test Record checks names and types
class P(Record):
    name: str
    age: int
raises(TypeError, P, name="A"); raises(TypeError, P, name="A", age=5, x=1); raises(TypeError, P, name="A", age="5")
## test same tells identical from equal
a = [1]; eq((same(a, a), same(a, [1]), same(a, [2])), ("identical", "equal", "different")); eq(same(float("nan"), 1), "different")
## hint
\`__get__(self, obj, owner)\`: with an object, call the stored function with it: \`return self.func(obj)\`.
## hint
\`typing.get_type_hints(type(self))\` gives a dictionary from name to type. Compare its keys with \`values.keys()\`.
## why
property, methods and dataclasses are no magic. They use descriptors and type hints, and you have now written both. Whoever understands this can read any library.
## ask predict What does this print at the end?
a = [1, 2]
b = a
print(same(a, b), same(a, [1, 2]))
+ identical equal
- equal equal
- identical different
- equal identical
= b is a second name for the same list. The other list only has the same content.
## ask quiz How does \`my_property\` make \`box.area\` work without brackets?
+ Python finds the object with \`__get__\` in the class and calls \`__get__\`
- It changes the code of the class
- It stores the result once
- It is a special word of the language
= Objects with \`__get__\` in a class are descriptors. The real property works in the same way.
## ask quiz Where does \`Record\` get the names of the fields from?
+ From the type hints of the subclass
- From the arguments
- From a list in \`Record\`
- From the database
= \`get_type_hints(type(self))\` reads the hints of the class. Dataclasses do something similar.

#> The final interview
One last task separates the snake from the top. The interviewer smiles: "Design a small task scheduler."
## learn
Design tasks have no single right answer. They want to see how you think. Say it aloud: what goes in, what comes out, what can go wrong, how big can it get?
Name your choice and the price: "A heap gives me the next job in O(log n). A sorted list would need O(n) to insert."
Start with the simplest thing that works, then improve. Test the edges yourself, before they ask.
At the end: what would you do with more time? (Save to disk, several workers, monitoring.)
You have climbed from \`print\` to here. Whatever comes next, you know how to learn it: one small step, run it, read the error, go on.
## demo
import heapq, itertools

heap, number = [], itertools.count()
for when, name in [(5, "tea"), (1, "wake up"), (5, "read")]:
    heapq.heappush(heap, (when, next(number), name))   # the number keeps equal times in order

while heap:
    when, _, name = heapq.heappop(heap)
    print(when, name)
## quiz Why does the heap entry have a running number in the middle?
+ Equal times stay in order, and the jobs are never compared
- Heaps need three values
- It counts the jobs
- It makes the heap faster
= With equal times, Python compares the next value. Functions cannot be compared, so without the number you would get a TypeError.
## quiz The interviewer asks a question and you do not know the answer. What is best?
+ Say so, and explain how you would find out
- Guess with confidence
- Change the topic
- Say nothing
= Nobody knows everything. They look for people who are honest and can solve unknown problems.
## task
Write a class \`Scheduler\` with its own clock that starts at 0:
\`every(seconds, func)\` runs a function again and again, the first time after \`seconds\`. \`after(seconds, func)\` runs it once. Both return an id. \`cancel(id)\` stops a job and returns True, or False if there is no such job (any more).
\`run(until)\` moves the clock to \`until\` and runs all jobs that are due up to and including this time, in the order of time, and for equal times in the order in which they were added to the plan. \`scheduler.now\` is the time of the job while it runs, and \`until\` afterwards.
A job that raises an exception must not stop the others: collect \`(time, exception)\` in \`scheduler.errors\`. Jobs may add or cancel jobs while running. \`seconds\` must be greater than 0, otherwise \`ValueError\`.
## start
= import heapq, itertools
= 
~ class Scheduler:
~     def __init__(self):
~         self.now = 0
~         self.errors = []
~         self.jobs = []
~ 
~     def after(self, seconds, func):
~         self.jobs.append((seconds, func))
~ 
~     def run(self, until):
~         for seconds, func in self.jobs:
~             func()
~ 
= s = Scheduler()
= s.after(2, lambda: print("two"))
= s.after(1, lambda: print("one"))
= s.run(5)
## done
import heapq, itertools

class Scheduler:
    def __init__(self):
        self.now = 0
        self.errors = []
        self._jobs = {}                    # id -> (func, repeat every or None)
        self._heap = []                    # (time, running number, id)
        self._ids, self._numbers = itertools.count(1), itertools.count()

    def _add(self, seconds, func, repeat):
        if seconds <= 0:
            raise ValueError("seconds must be greater than 0")
        id = next(self._ids)
        self._jobs[id] = (func, repeat)
        self._plan(id, self.now + seconds)
        return id

    def _plan(self, id, when):
        heapq.heappush(self._heap, (when, next(self._numbers), id))

    def after(self, seconds, func):
        return self._add(seconds, func, None)

    def every(self, seconds, func):
        return self._add(seconds, func, seconds)

    def cancel(self, id):
        return self._jobs.pop(id, None) is not None

    def run(self, until):
        while self._heap and self._heap[0][0] <= until:
            when, _, id = heapq.heappop(self._heap)
            if id not in self._jobs:       # cancelled
                continue
            func, repeat = self._jobs[id]
            if repeat is None:
                del self._jobs[id]
            else:
                self._plan(id, when + repeat)
            self.now = when
            try:
                func()
            except Exception as error:
                self.errors.append((when, error))
        self.now = until

s = Scheduler()
s.after(2, lambda: print("two"))
s.after(1, lambda: print("one"))
s.run(5)
## test jobs run in the order of time
s, log = Scheduler(), []; s.after(3, lambda: log.append("c")); s.after(1, lambda: log.append("a")); s.after(3, lambda: log.append("d")); s.after(9, lambda: log.append("late")); s.run(3); eq(log, ["a", "c", "d"]); eq(s.now, 3); s.run(9); eq(log[-1], "late")
## test every repeats, and now is the time of the job
s, log = Scheduler(), []; s.every(2, lambda: log.append(s.now)); s.run(5); s.run(6); eq(log, [2, 4, 6]); eq(s.now, 6)
## test jobs can be cancelled
s, log = Scheduler(), []; a = s.every(1, lambda: log.append(1)); s.run(2); eq((s.cancel(a), s.cancel(a), s.cancel(99)), (True, False, False)); s.run(9); eq(log, [1, 1]); b = s.after(1, lambda: None); s.run(20); eq(s.cancel(b), False, "cancel after it has run")
## test an error does not stop the others
s, log = Scheduler(), []; s.every(1, lambda: 1 / 0); s.after(2, lambda: log.append("ok")); s.run(2); eq(log, ["ok"]); eq([(t, type(e).__name__) for t, e in s.errors], [(1, "ZeroDivisionError"), (2, "ZeroDivisionError")])
## test jobs can add and cancel jobs
s, log = Scheduler(), []; s.after(1, lambda: s.after(1, lambda: log.append(s.now))); s.run(5); eq(log, [2], "a job that was added by a job"); s = Scheduler(); n = []
def once(): n.append(1); s.cancel(i)
i = s.every(1, once); s.run(9); eq(len(n), 1, "a job that cancels itself")
## test seconds must be greater than 0
raises(ValueError, Scheduler().every, 0, print); raises(ValueError, Scheduler().after, -1, print)
## hint
A heap with \`(time, running number, id)\` gives the next job. Keep the functions in a dictionary by id, so cancelling only deletes the entry there.
## hint
In \`run\`: \`while heap and heap[0][0] <= until\`. Take the job, plan its next time if it repeats, set \`now\`, call it inside \`try\`.
## why
Cancelled jobs stay in the heap and are simply skipped, which keeps cancel at O(1). Planning the next time before the call lets a job cancel itself. You are at the top. Well climbed!
## ask quiz Why does \`cancel\` not search the heap?
+ It only removes the job from the dictionary, and \`run\` skips it later
- A heap cannot be searched
- Cancelled jobs run once more
- The heap is empty at that time
= Searching would be O(n). Skipping later keeps cancel at O(1).
## ask order What does \`run\` do with a job that repeats?
take the next job from the heap
plan its next time
set now to its time
call the function inside try
= Because the next time is planned before the call, the job can cancel itself while it runs.
## ask quiz A job raises an exception. What happens to the other jobs?
+ They run as planned, and the error is in \`errors\`
- They are all cancelled
- They wait for a new start
- The clock stops
= The try is around one call, so one broken job cannot stop the rest.
`,"./worlds/2.md":`#> Waterfall Steps
topic: Functions
color: #1a6a93

#> Parameters and defaults
The water falls down the steps, and each step does one small job. Good programs are built in the same way.
## learn
A function does one job and has a name that says which: \`def area(width, height=1):\`. \`height\` has a **default**, so you may leave it out.
Call by position, \`area(3, 2)\`, or by name, \`area(height=2, width=3)\`. Names make long calls readable.
After a \`*\`, parameters can only be given by name: \`def pack(items, *, dry=False)\`. That protects against \`pack(x, True)\`, which nobody understands.
Without \`return\`, a function gives back \`None\`. The text in triple quotes under \`def\` is the **docstring**: it explains the function.
## demo
def splash(height, width=2, *, icy=False):
    """Describes a waterfall in one line."""
    kind = "Icy" if icy else "Wild"
    return f"{kind} fall, {height} x {width} m"

print(splash(10))
print(splash(10, 4))
print(splash(width=5, height=20, icy=True))
print(splash.__doc__)
## predict What does this print?
def add(a, b=10):
    a + b

print(add(1))
+ None
- 11
- 1
- An error
= The function calculates a + b but does not return it. Without return the result is None.
## bug Which line is not allowed?
def one(a, b=2):
    return a + b
>> def two(a=1, b):
    return a + b
= Parameters without a default must come first. Otherwise Python could not know which value belongs where.
## task
Write a function \`ticket(name, age, *, nights=1, member=False)\` that returns a price as a number.
One night costs 20, or 10 for people under 18. Members get 25% off the total. If \`nights\` is 0 or less, return 0.
Give it a docstring.
## start
~ def ticket(name, age, nights=1, member=False):
~     price = 20
~     return price
~ 
= print(ticket("Mira", 30, nights=2, member=True))
## done
def ticket(name, age, *, nights=1, member=False):
    """Returns the price for a hut stay."""
    if nights <= 0:
        return 0
    price = (10 if age < 18 else 20) * nights
    return price * 0.75 if member else price

print(ticket("Mira", 30, nights=2, member=True))
## test one night costs 20, or 10 for young people
eq(ticket("A", 18), 20); eq(ticket("A", 17), 10)
## test nights and members count
near(ticket("A", 30, nights=2, member=True), 30); near(ticket("A", 5, nights=3), 30); eq(ticket("A", 30, nights=0, member=True), 0)
## test nights and member can only be given by name
raises(TypeError, ticket, "A", 30, 2)
## test there is a docstring
ok(ticket.__doc__, "Write a short text in triple quotes as the first line of the function")
## hint
Put a \`*\` alone between \`age\` and \`nights\`.
## hint
Take care of \`nights <= 0\` first, then calculate the price for one night, then multiply.
## why
The star makes calls readable: ticket("A", 30, nights=2). Handling the special case first keeps the rest simple.

#> Any number of arguments
Sometimes two streams meet, sometimes ten. The function must take them all.
## learn
\`*args\` collects extra positional arguments in a tuple. \`**kwargs\` collects extra named ones in a dictionary.
In a call, the stars do the opposite: \`f(*my_list)\` hands over the items one by one, \`f(**my_dict)\` hands over key by key as names.
You see this everywhere in libraries: a function passes everything on to another function without knowing the details.
The names args and kwargs are only a habit. The stars do the work.
## demo
def join_streams(*flows, unit="l/s", **notes):
    print(flows, notes)
    return f"{sum(flows)} {unit}"

print(join_streams(3, 4))
print(join_streams(1, 2, 3, unit="gal", colour="blue"))

numbers = [10, 20]
print(join_streams(*numbers))

options = {"unit": "m3", "cold": True}
print(join_streams(5, **options))
## predict What does this print?
def f(*args):
    return len(args)

print(f([1, 2, 3]))
+ 1
- 3
- 0
- An error
= The whole list is one argument. f(*[1, 2, 3]) would give 3.
## gap Hand over the dictionary as named arguments.
size = {"width": 3, "height": 2}
print(area(___size))
+ **
- *
- &
- =
= Two stars turn each key into the name of an argument: area(width=3, height=2).
## task
Write \`tag(name, *content, **attrs)\`, which builds HTML text:
\`tag("p", "Hi ", "you")\` gives \`<p>Hi you</p>\`.
\`tag("a", "Go", href="/top", id="x")\` gives \`<a href="/top" id="x">Go</a>\`.
Without content it gives \`<br>\`, with only the opening tag.
## start
~ def tag(name, *content, **attrs):
~     return f"<{name}>{content}</{name}>"
~ 
= print(tag("a", "Go", href="/top"))
= print(tag("br"))
## done
def tag(name, *content, **attrs):
    extra = "".join(f' {key}="{value}"' for key, value in attrs.items())
    if not content:
        return f"<{name}{extra}>"
    return f"<{name}{extra}>{''.join(content)}</{name}>"

print(tag("a", "Go", href="/top"))
print(tag("br"))
## test all the content goes inside
eq(tag("p", "Hi ", "you"), "<p>Hi you</p>"); eq(tag("b", "x"), "<b>x</b>")
## test named arguments become attributes
eq(tag("a", "Go", href="/top", id="x"), '<a href="/top" id="x">Go</a>')
## test without content there is only the opening tag
eq(tag("br"), "<br>"); eq(tag("img", src="a.png"), '<img src="a.png">')
## hint
\`content\` is a tuple of texts: join it with \`"".join(content)\`.
## hint
For the attributes: \`"".join(f' {key}="{value}"' for key, value in attrs.items())\`, with a space at the front of each.
## why
The stars let the caller write a natural call with as many parts as needed. An empty tuple counts as False, which finds the case without content.

#> Scope and closures
Behind the waterfall is a hidden pool. Only one small function knows the way to it.
## learn
Names made inside a function are **local**: nobody outside sees them. Python looks for a name in this order: local, enclosing function, global, built-in (**LEGB**).
Reading a name from outside works. Giving it a new value makes a new local name, unless you write \`nonlocal\` (enclosing function) or \`global\` (file).
A **closure** is a function that remembers the names around it, even after the outer function has ended. It is a small object with private memory.
## demo
def make_counter(start=0):
    count = start

    def step(by=1):
        nonlocal count
        count += by
        return count

    return step

a = make_counter()
b = make_counter(100)
print(a(), a(), a(5))
print(b())            # its own memory
## predict What does this print?
x = 1

def change():
    x = 2

change()
print(x)
+ 1
- 2
- None
- An error
= x = 2 makes a new local name inside change. The global x is another name.
## bug Which line raises an error when it runs?
total = 0

def add(n):
>>     total += n
    return total
= total += n gives total a value, so Python treats it as local. But the local one has no value yet: UnboundLocalError. Better: take it as a parameter and return the result.
## task
Write \`make_wallet(money)\`. It returns a function \`pay(amount)\`.
\`pay\` takes the amount away and returns the money that is left. If there is not enough, it changes nothing and returns \`None\`.
Every wallet has its own money.
## start
~ def make_wallet(money):
~     def pay(amount):
~         return money - amount
~     return pay
~ 
= wallet = make_wallet(50)
= print(wallet(20), wallet(100), wallet(30))
## done
def make_wallet(money):
    def pay(amount):
        nonlocal money
        if amount > money:
            return None
        money -= amount
        return money

    return pay

wallet = make_wallet(50)
print(wallet(20), wallet(100), wallet(30))
## test paying takes the money away
w = make_wallet(50); eq([w(20), w(10)], [30, 20])
## test too much changes nothing
w = make_wallet(50); eq([w(60), w(50)], [None, 0])
## test two wallets do not share money
a, b = make_wallet(10), make_wallet(99); a(10); eq(b(9), 90)
## hint
Without \`nonlocal money\`, the inner function cannot change the money of the outer one.
## hint
Check \`if amount > money: return None\` first, then \`money -= amount\`.
## why
Each call of make_wallet makes a new money, and pay keeps hold of it. nonlocal says: change that one, do not make a new name.

#> Functions as values
A function can be put into a pocket, given away and used later, like any other value.
## learn
\`f\` is the function itself, \`f()\` calls it. You can store functions in lists and dictionaries, and pass them to other functions.
A **lambda** is a small function without a name: \`lambda x: x * 2\`. It is good as a \`key\`. For anything longer, write a \`def\`.
\`map(f, items)\` and \`filter(f, items)\` exist, but a comprehension is usually easier to read.
A dictionary of functions often replaces a long chain of \`if\` and \`elif\`.
## demo
def shout(text):
    return text.upper() + "!"

def twice(f, value):
    return f(f(value))

print(twice(shout, "hey"))
print(twice(lambda n: n * 3, 2))

actions = {"up": lambda h: h + 10, "down": lambda h: h - 5}
height = 0
for word in ["up", "up", "down"]:
    height = actions[word](height)
print(height)
print(list(map(len, ["a", "bbb"])), [len(w) for w in ["a", "bbb"]])
## predict What does this print?
def hi():
    return "hi"

f = hi
print(f())
+ hi
- None
- An error
- f
= f = hi without brackets gives the function a second name. f() calls it.
## quiz What is wrong with \`button.on_click(save())\` if save should run on each click?
+ It calls save at once and passes its result
- Nothing
- save needs a parameter
- It must be a lambda
= Brackets call the function now. Hand over the function itself: button.on_click(save).
## task
Write \`pipeline(*steps)\`. It takes any number of functions and returns one new function. That function sends a value through all steps, from left to right.
\`pipeline(str.strip, str.lower)("  HEY ")\` is \`"hey"\`. Without steps the value comes back unchanged.
## start
~ def pipeline(*steps):
~     def run(value):
~         return value
~     return run
~ 
= clean = pipeline(str.strip, str.lower, lambda t: t.replace(" ", "-"))
= print(clean("  Sun Ridge "))
## done
def pipeline(*steps):
    def run(value):
        for step in steps:
            value = step(value)
        return value

    return run

clean = pipeline(str.strip, str.lower, lambda t: t.replace(" ", "-"))
print(clean("  Sun Ridge "))
## test the steps run from left to right
eq(pipeline(lambda n: n + 1, lambda n: n * 10)(1), 20); eq(pipeline(str.strip, str.lower)("  HEY "), "hey")
## test no steps change nothing
eq(pipeline()(7), 7)
## test the new function can be used again
p = pipeline(lambda n: n + 1); eq([p(1), p(5)], [2, 6])
## hint
\`steps\` is a tuple of functions. Loop over it inside \`run\`.
## hint
Give the value its new form in each round: \`value = step(value)\`.
## why
run is a closure that remembers the steps. Each step gets what the last one returned, which is how data pipelines work.

#> Shared values and copies
Two snakes write into the same diary. One of them is surprised.
## learn
A name is a label on a value. \`b = a\` puts a second label on the **same** list. Change it through one name and both see it.
Numbers, text and tuples cannot change, so this only matters for lists, dictionaries, sets and your own objects.
Copy with \`a.copy()\` or \`a[:]\` (one level), or \`copy.deepcopy(a)\` (everything inside too).
The famous trap: \`def f(x, items=[])\`. The default is made **once**, when the function is defined, and all calls share it. Use \`None\` and make the list inside.
## demo
import copy

a = [1, [2, 3]]
b = a
c = a.copy()
d = copy.deepcopy(a)

a.append(4)
a[1].append(99)
print("same list :", b)
print("copy      :", c)      # the inner list is still shared
print("deep copy :", d)

def remember(x, items=[]):
    items.append(x)
    return items

print(remember(1), remember(2))   # one list for both calls!
## predict What does this print?
a = [1, 2]
b = a
b.append(3)
print(a == b, a is b, len(a))
+ True True 3
- False False 2
- True False 3
- True True 2
= b is the same list as a. == compares the content, is asks if it is the very same object.
## gap Fix the shared default.
def add(x, items=None):
    if items is ___:
        items = []
    items.append(x)
    return items
+ None
- []
- False
- empty
= None marks "nothing given". The new list is then made in each call.
## task
Write two functions:
\`add_note(note, notes=None)\` returns a list with the note at the end. If a list is given, it must **not** change. Return a new one.
\`reset(team)\` gets a dictionary like \`{"name": "A", "scores": [3, 4]}\` and returns a copy with an empty \`scores\` list. The old dictionary and its list stay as they are.
## start
~ def add_note(note, notes=[]):
~     notes.append(note)
~     return notes
~ 
~ def reset(team):
~     team["scores"].clear()
~     return team
~ 
= print(add_note("rain"), add_note("sun"))
## done
def add_note(note, notes=None):
    return [*(notes or []), note]

def reset(team):
    return {**team, "scores": []}

print(add_note("rain"), add_note("sun"))
## test two calls do not share a list
add_note("a"); eq(add_note("b"), ["b"])
## test the given list is unchanged
old = ["x"]; eq(add_note("y", old), ["x", "y"]); eq(old, ["x"], "the old list")
## test reset gives a new dictionary with empty scores
t = {"name": "A", "scores": [3, 4]}; eq(reset(t), {"name": "A", "scores": []}); eq(t, {"name": "A", "scores": [3, 4]}, "the old dictionary")
## hint
A new list from an old one: \`[*old, note]\` or \`old + [note]\`.
## hint
\`{**team, "scores": []}\` copies all keys and then replaces one.
## why
Both functions build something new instead of changing what they were given. That makes surprises at the other end of the program impossible.

#> Recursion and caching
Behind every waterfall is a smaller waterfall, and behind that one an even smaller one.
## learn
A **recursive** function calls itself with a smaller problem. It needs a **base case**, where it stops.
It fits things that contain themselves: folders in folders, comments with answers, family trees.
Python stops after about 1,000 nested calls with a \`RecursionError\`. For long, simple repetition use a loop.
If the same calls come again and again, \`@cache\` from \`functools\` remembers the results.
## demo
from functools import cache

def countdown(n):
    if n == 0:              # base case
        return ["Go!"]
    return [n] + countdown(n - 1)

print(countdown(3))

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))              # without the cache this would take years
print(fib.cache_info())
## predict What does this print?
def f(n):
    if n <= 1:
        return 1
    return n * f(n - 1)

print(f(4))
+ 24
- 10
- 4
- 1
= 4 * 3 * 2 * 1 is 24. Each call waits for the smaller one.
## bug This function never stops. Which line is the reason?
def total(n):
    if n == 0:
        return 0
>>     return n + total(n)
= The call uses the same n again, so it never gets smaller. It must be total(n - 1).
## task
A folder is a dictionary. The value is a number (size of a file) or another dictionary (a folder inside).
Write \`size(folder)\`: the sum of all file sizes, also in the folders inside.
Write \`biggest(folder)\`: the size of the biggest single file, or 0 if there is none.
## start
= tree = {"map.txt": 5, "photos": {"a.png": 40, "old": {"b.png": 30}}, "empty": {}}
= 
~ def size(folder):
~     return sum(folder.values())
~ 
~ def biggest(folder):
~     return 0
~ 
= print(size({"a": 1, "b": 2}))
## done
tree = {"map.txt": 5, "photos": {"a.png": 40, "old": {"b.png": 30}}, "empty": {}}

def size(folder):
    return sum(size(x) if isinstance(x, dict) else x for x in folder.values())

def biggest(folder):
    return max((biggest(x) if isinstance(x, dict) else x for x in folder.values()), default=0)

print(size(tree), biggest(tree))
## test size adds up all levels
eq(size(tree), 75); eq(size({}), 0); eq(size({"a": {"b": {"c": {"d": 7}}}, "e": 1}), 8)
## test biggest finds the biggest file anywhere
eq(biggest(tree), 40); eq(biggest({"x": {}}), 0); eq(biggest({"a": 3, "b": {"c": 9}}), 9)
## hint
For each value ask: \`isinstance(x, dict)\`. If yes, call the function for x. If no, x is the size.
## hint
\`max(..., default=0)\` gives 0 for an empty folder.
## why
The function handles one folder and trusts itself for the folders inside. A folder without folders is the base case, because then it does not call itself.

#> Text machine
The miller at the last step has a machine that follows written commands. It is broken, and only the plan is left.
## learn
A small **interpreter** reads commands and does them. It joins everything from this region: a dictionary of functions, \`*args\`, and small functions that each do one job.
\`command, *args = line.split()\` takes the first word and puts the rest into a list.
A **stack** is a list where you only work at the end: \`append\` puts on top, \`pop\` takes from the top.
## demo
def add(stack):
    b, a = stack.pop(), stack.pop()
    stack.append(a + b)

commands = {"add": add}

stack = []
for word in "2 3 add 10 add".split():
    if word in commands:
        commands[word](stack)
    else:
        stack.append(int(word))
    print(word, "->", stack)
## predict What does this print?
word, *rest = "push 5 7".split()
print(rest)
+ ['5', '7']
- [5, 7]
- 5 7
- ['push', '5', '7']
= split gives texts. The star takes everything after the first word, still as text.
## quiz What is the main advantage of a dictionary of functions over a long if/elif chain?
+ A new command is one new entry, and the loop stays the same
- It uses no memory
- It is the only way
- Functions run faster in a dictionary
= The table and the loop are separate. You can add commands without touching code that works.
## task
Write \`run(program)\`. \`program\` is text with one command per line. It works on a stack that starts empty and returns the stack at the end.
\`push 4 5\` puts all its numbers (ints) on the stack. \`add\` and \`mul\` take two numbers off and put the result on. \`dup\` doubles the top one. \`drop\` removes it.
Empty lines and lines that start with \`#\` are skipped. An unknown command raises \`ValueError\` with the text \`Unknown command: jump\`.
## start
~ def run(program):
~     stack = []
~     for line in program.split("\\n"):
~         command, *args = line.split()
~         if command == "push":
~             stack.append(args)
~     return stack
~ 
= print(run("push 2 3\\nadd\\ndup\\nmul"))
## done
def push(stack, *numbers):
    stack.extend(int(n) for n in numbers)

def add(stack):
    stack.append(stack.pop() + stack.pop())

def mul(stack):
    stack.append(stack.pop() * stack.pop())

def dup(stack):
    stack.append(stack[-1])

def drop(stack):
    stack.pop()

COMMANDS = {"push": push, "add": add, "mul": mul, "dup": dup, "drop": drop}

def run(program):
    stack = []
    for line in program.split("\\n"):
        if not line.strip() or line.strip().startswith("#"):
            continue
        command, *args = line.split()
        if command not in COMMANDS:
            raise ValueError(f"Unknown command: {command}")
        COMMANDS[command](stack, *args)
    return stack

print(run("push 2 3\\nadd\\ndup\\nmul"))
## test push, add and mul work
eq(run("push 2 3\\nadd"), [5]); eq(run("push 1 2 3\\nmul"), [1, 6])
## test dup and drop work
eq(run("push 4\\ndup\\nmul"), [16]); eq(run("push 4 5\\ndrop"), [4])
## test empty lines and notes are skipped
eq(run("# start\\n\\npush 7\\n   \\n# end"), [7]); eq(run(""), [])
## test an unknown command raises ValueError
e = raises(ValueError, run, "push 1\\njump 3"); eq(str(e), "Unknown command: jump")
## hint
Give each command its own small function that gets the stack, and put them into a dictionary.
## hint
\`COMMANDS[command](stack, *args)\` calls the right one. Check \`if command not in COMMANDS\` before, and \`raise ValueError(...)\`.
## why
Every command is a tiny function, the dictionary finds it, and the loop only reads lines. That is the structure of real interpreters and chat bots.
## ask quiz What is \`COMMANDS\`?
+ A dictionary from a command name to the function that does it
- A list of the lines in the program
- The stack with the numbers
- The result of the last command
= Functions are values, so they can sit in a dictionary. \`COMMANDS["add"]\` is the function add.
## ask predict What does this print at the end?
print(run("push 2 3 4\\nadd\\nmul"))
+ [14]
- [9]
- [20]
- [2, 7]
= add takes 4 and 3 and puts 7 on the stack. mul takes 7 and 2, which makes 14.
## ask quiz You want a new command \`sub\`. What do you have to change?
+ Write one small function and add one entry to \`COMMANDS\`
- Add a new \`if\` to the loop in \`run\`
- Change every other command
- Write a second version of \`run\`
= The loop only looks names up. New commands arrive as new entries, and tested code stays as it is.
`,"./worlds/3.md":`#> Echo Caves
topic: Errors, files and modules
color: #6b5a2e

#> Catching errors
In the cave a stone falls. A good climber expects that and does not fall with it.
## learn
When something goes wrong, Python raises an **exception**. If nobody catches it, the program stops with a **traceback**. Read it from the bottom: the last line says what happened, the lines above say where.
\`try:\` holds the risky lines, \`except ValueError:\` catches one kind. \`else:\` runs if nothing went wrong, \`finally:\` runs always.
Catch only what you expect. A bare \`except:\` hides real mistakes, even a typing error in your own code.
In Python it is normal to try first and handle the failure. This is called **EAFP**: easier to ask forgiveness than permission.
## demo
def read_height(text):
    try:
        value = float(text)
    except ValueError as error:
        print("Problem:", error)
        return None
    else:
        return value
    finally:
        print("checked", repr(text))

print(read_height("1200.5"))
print(read_height("high"))
## predict What does this print?
try:
    x = int("7")
    print("a")
    y = int("seven")
    print("b")
except ValueError:
    print("c")
+ a c
- a b
- c
- a b c
= The second int fails. Python jumps to except at once, so "b" is never printed.
## bug Which line hides mistakes?
def load(text):
    try:
        return int(text)
>>     except:
        return 0
= It catches everything, even a wrong variable name or Ctrl+C. Write except ValueError.
## task
Write \`average(texts)\`. \`texts\` is a list of texts that should be numbers. Return a tuple: the average of the good ones, and a list of the texts that are not numbers.
If there is no good number at all, the average is \`None\`.
## start
= def average(texts):
~     numbers = []
~     bad = []
~     for t in texts:
~         numbers.append(float(t))
~     return sum(numbers) / len(numbers), bad
= 
= print(average(["4", "2.5"]))
## done
def average(texts):
    numbers = []
    bad = []
    for t in texts:
        try:
            numbers.append(float(t))
        except ValueError:
            bad.append(t)
    if not numbers:
        return None, bad
    return sum(numbers) / len(numbers), bad

print(average(["4", "x", "2.5"]))
## test bad texts are collected
eq(average(["4", "x", "2", ""]), (3.0, ["x", ""]))
## test good lists give the average
eq(average(["1", "2", "6"]), (3.0, []))
## test no good number gives None
eq(average(["a"]), (None, ["a"])); eq(average([]), (None, []))
## test it catches ValueError only
ok(not re.search(r"except\\s*(Exception|BaseException)?\\s*:", src), "Name the error: except ValueError")
## hint
Put the \`try\` inside the loop, so that one bad text does not end the whole loop.
## hint
Before dividing, ask \`if not numbers\`. Otherwise you get a ZeroDivisionError.
## why
A small try around the one risky line keeps the rest of the loop alive. The empty case is known in advance, so a plain if is enough.

#> Raising your own errors
The cave door must say clearly why it does not open.
## learn
\`raise ValueError("height must be positive")\` stops the function and tells the caller what is wrong. Fail early with a clear message, before bad data goes further.
Make your own kinds with a class: \`class CaveError(Exception): pass\`. Then callers can catch exactly your problems.
\`raise CaveError("...") from error\` keeps the first reason in the traceback.
Common kinds: \`ValueError\` (right type, bad value), \`TypeError\` (wrong type), \`KeyError\`, \`IndexError\`, \`FileNotFoundError\`.
## demo
class DoorError(Exception):
    """Something is wrong with a cave door."""

class WrongKey(DoorError):
    def __init__(self, key):
        super().__init__(f"The key {key!r} does not fit")
        self.key = key

def open_door(key):
    if key != "crystal":
        raise WrongKey(key)
    return "open"

try:
    open_door("spoon")
except DoorError as error:      # catches WrongKey too
    print(type(error).__name__, "-", error)
    print(error.key)
## quiz A function needs a positive number and gets -5. What should it raise?
+ \`ValueError\`
- \`TypeError\`
- \`KeyError\`
- Nothing, it should return False
= The type is right, the value is not. That is what ValueError is for.
## order Turn a low-level error into your own.
try:
    settings = json.loads(text)
except json.JSONDecodeError as error:
    raise SettingsError("The settings are not valid JSON") from error
= The caller only has to know SettingsError. "from error" keeps the original reason for the person who has to find the mistake.
## task
Write a class \`StockError(Exception)\` and a function \`take(stock, item, amount)\`. \`stock\` is a dictionary from item to number.
If \`amount\` is not positive, raise \`ValueError\`.
If the item does not exist, raise \`StockError\` with \`No lamp in stock\`. If there are too few, raise \`StockError\` with \`Only 2 lamp left\`.
Otherwise reduce the stock and return the number that is left. If it raises, the stock must not change.
## start
~ class StockError(Exception):
~     pass
~ 
~ def take(stock, item, amount):
~     stock[item] -= amount
~     return stock[item]
~ 
= print(take({"lamp": 5}, "lamp", 2))
## done
class StockError(Exception):
    """The storage cannot give what was asked for."""

def take(stock, item, amount):
    if amount <= 0:
        raise ValueError("amount must be positive")
    if item not in stock:
        raise StockError(f"No {item} in stock")
    if stock[item] < amount:
        raise StockError(f"Only {stock[item]} {item} left")
    stock[item] -= amount
    return stock[item]

print(take({"lamp": 5}, "lamp", 2))
## test taking works
s = {"lamp": 5}; eq(take(s, "lamp", 5), 0); eq(s, {"lamp": 0})
## test missing items raise StockError
eq(str(raises(StockError, take, {}, "lamp", 1)), "No lamp in stock")
## test too few raise StockError and change nothing
s = {"lamp": 2}; eq(str(raises(StockError, take, s, "lamp", 3)), "Only 2 lamp left"); eq(s, {"lamp": 2}, "the stock")
## test a bad amount raises ValueError
raises(ValueError, take, {"lamp": 2}, "lamp", 0); raises(ValueError, take, {"lamp": 2}, "lamp", -1)
## hint
Do all checks first. Change the stock only in the last lines.
## hint
\`raise StockError(f"Only {stock[item]} {item} left")\` when \`stock[item] < amount\`.
## why
All checks come before the change, so an error leaves everything as it was. The special class lets callers tell your problem from a programming mistake.

#> Files and paths
The cave walls are full of writing. The snake copies it into a file, and closes the book properly.
## learn
\`with open("log.txt", encoding="utf-8") as f:\` opens a file and closes it for sure, even after an error. Modes: \`"r"\` read, \`"w"\` write (deletes the old content!), \`"a"\` add at the end.
Loop over \`f\` to read line by line. This works for files that are bigger than your memory.
\`pathlib.Path\` is the modern way to work with files: \`Path("data") / "log.txt"\`, \`.read_text()\`, \`.write_text()\`, \`.exists()\`, \`.suffix\`, \`.stem\`, \`.glob("*.txt")\`.
In this game your files live in a small folder that is made new for each run.
## demo
from pathlib import Path

folder = Path("notes")
folder.mkdir(exist_ok=True)
(folder / "day1.txt").write_text("rain\\nwind\\n", encoding="utf-8")
(folder / "day2.txt").write_text("sun\\n", encoding="utf-8")

with open(folder / "day1.txt", "a", encoding="utf-8") as f:
    f.write("fog\\n")

for path in sorted(folder.glob("*.txt")):
    with path.open(encoding="utf-8") as f:
        for number, line in enumerate(f, start=1):
            print(path.stem, number, line.strip())
## quiz What does \`open("log.txt", "w")\` do if the file exists already?
+ It empties the file
- It raises an error
- It adds at the end
- It opens a copy
= "w" starts with an empty file. Use "a" to add, or "x" to fail if the file exists.
## gap Close the file for sure, even after an error.
___ open("map.txt", encoding="utf-8") as f:
    text = f.read()
+ with
- try
- for
- using
= with calls the cleanup of the file when the block ends, in whatever way it ends.
## task
The folder \`logs\` has files that end with \`.log\`. Write \`collect(folder, target)\`: it goes through all \`.log\` files in the folder in the order of their names and writes every line that contains \`ERROR\` into the file \`target\`.
In front of each line comes the file name without \`.log\`: \`cave: ERROR no light\`. Return the number of lines written. A folder without such lines makes an empty file.
## file logs/cave.log
INFO start
ERROR no light
INFO lamp on
## file logs/bridge.log
ERROR rope loose
ERROR wind
## file logs/readme.txt
ERROR is a word in this text, but this is not a log file.
## start
= from pathlib import Path
= 
= def collect(folder, target):
~     count = 0
~     for path in Path(folder).glob("*"):
~         print(path.name)
~     return count
= 
= print(collect("logs", "errors.txt"))
## done
from pathlib import Path

def collect(folder, target):
    count = 0
    with open(target, "w", encoding="utf-8") as out:
        for path in sorted(Path(folder).glob("*.log")):
            with path.open(encoding="utf-8") as f:
                for line in f:
                    if "ERROR" in line:
                        out.write(f"{path.stem}: {line.strip()}\\n")
                        count += 1
    return count

print(collect("logs", "errors.txt"))
print(Path("errors.txt").read_text(encoding="utf-8"))
## test it finds 3 lines
eq(collect("logs", "out.txt"), 3)
## test the lines have the file name in front and the right order
collect("logs", "out.txt"); eq(text("out.txt").splitlines(), ["bridge: ERROR rope loose", "bridge: ERROR wind", "cave: ERROR no light"])
## test an empty folder makes an empty file
os.mkdir("none"); eq(collect("none", "e.txt"), 0); eq(text("e.txt"), "")
## test running twice does not double the lines
collect("logs", "o.txt"); collect("logs", "o.txt"); eq(len(text("o.txt").splitlines()), 3)
## hint
\`sorted(Path(folder).glob("*.log"))\` gives only the log files, in order.
## hint
Open the target once with \`"w"\` around the loops, and write \`f"{path.stem}: {line.strip()}\\n"\`.
## why
Both files are closed by with. Reading line by line needs little memory, and sorted makes the result the same on every computer.

#> JSON and CSV
Messages from other caves arrive in two languages: JSON and CSV.
## learn
**JSON** is text for dictionaries, lists, numbers, texts, true, false and null. \`json.loads(text)\` reads text, \`json.dumps(data, indent=2)\` writes it. Without the s, \`load\` and \`dump\` work with files.
**CSV** is a table as text: one row per line, commas between the cells. Use the \`csv\` module, not \`split(",")\`, because cells can contain commas in quotes.
\`csv.DictReader(f)\` gives one dictionary for each row. Every value is text, so change numbers yourself.
## file old.csv
name,depth,note
Echo,120,"dark, wet"
Glow,45,crystals
## demo
import csv, json

with open("old.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
print(rows[0])

for row in rows:
    row["depth"] = int(row["depth"])

text = json.dumps(rows, indent=2)
print(text)
print(json.loads('{"ok": true, "tags": null}'))
## predict What does this print?
import json
print(json.loads('{"a": [1, 2]}')["a"][1])
+ 2
- 1
- a
- [1, 2]
= The JSON becomes a dictionary with a list inside. Position 1 is the second item.
## quiz A CSV cell says \`45\`. What is \`row["depth"] + 5\`?
+ An error, because the cell is text
- \`50\`
- \`"455"\`
- \`None\`
= CSV knows no types. Text plus number is a TypeError. Use int(row["depth"]).
## task
Write \`convert(csv_path, json_path)\`. The CSV has the columns \`name\`, \`depth\` and \`open\` (\`yes\` or \`no\`).
Write a JSON file with a dictionary: the name is the key, the value is \`{"depth": 120, "open": true}\` (a real number and a real true or false).
Skip rows whose depth is not a whole number, and return the names of the skipped rows as a list.
## file caves.csv
name,depth,open
"Echo, big",120,yes
Glow,45,no
Lost,unknown,yes
## start
= import csv, json
= 
= def convert(csv_path, json_path):
~     caves = {}
~     skipped = []
~     with open(csv_path, newline="", encoding="utf-8") as f:
~         for row in csv.DictReader(f):
~             caves[row["name"]] = row
~     return skipped
= 
= print(convert("caves.csv", "caves.json"))
## done
import csv, json

def convert(csv_path, json_path):
    caves = {}
    skipped = []
    with open(csv_path, newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            try:
                depth = int(row["depth"])
            except ValueError:
                skipped.append(row["name"])
                continue
            caves[row["name"]] = {"depth": depth, "open": row["open"] == "yes"}
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(caves, f, indent=2)
    return skipped

print(convert("caves.csv", "caves.json"))
## test the JSON has numbers and true or false
convert("caves.csv", "x.json"); eq(json.loads(text("x.json")), {"Echo, big": {"depth": 120, "open": True}, "Glow": {"depth": 45, "open": False}})
## test bad rows are skipped and reported
eq(convert("caves.csv", "x.json"), ["Lost"])
## hint
Try \`int(row["depth"])\`. In \`except ValueError\`, remember the name and \`continue\`.
## hint
\`row["open"] == "yes"\` is already True or False. Write with \`json.dump(caves, f, indent=2)\`.
## why
csv handles the comma inside the quotes, int checks the number, and the comparison makes a real bool, which JSON writes as true or false.

#> Modules and packages
One huge scroll helps nobody. The cave library has many small ones, each with a title.
## learn
Every \`.py\` file is a **module**. \`import tools\` runs it once and gives you its names: \`tools.fix()\`. \`from tools import fix\` takes one name out.
A folder with modules is a **package**. \`__init__.py\` runs on import and can offer a simple front door.
\`if __name__ == "__main__":\` is true only if the file is started directly, not when it is imported. Put your start code there.
Python looks for modules in your folder first. Never name a file \`random.py\` or \`json.py\`, or you hide the real one.
The **standard library** has hundreds of modules: \`math\`, \`random\`, \`datetime\`, \`pathlib\`, \`re\`, \`json\`, \`collections\` and more.
## file caves/__init__.py
from .sizes import volume
## file caves/sizes.py
def volume(width, height, length):
    return width * height * length

if __name__ == "__main__":
    print("only when started directly")
## demo
import math
import caves
from caves.sizes import volume as vol

print(caves.volume(2, 3, 4), vol(1, 1, 5))
print(math.ceil(7 / 2), math.pi)
print(__name__, "|", caves.sizes.__name__)
## quiz You import a file twice in the same program. How often does its code run?
+ Once
- Twice
- Never
- Once for each function
= Python keeps loaded modules in sys.modules. The second import only gives you the name again.
## bug Your program is in the file random.py. Which line fails?
# file: random.py
import math
>> import random
print(math.sqrt(16))
print(random.randint(1, 6))
= Python can find your own random.py instead of the real module, and then randint is missing. Do not use names of the standard library for your files.
## task
The package \`trail\` is ready in the tabs. Write \`main.py\`: take \`distance\` from \`trail.maps\` and \`level\` from \`trail\`, and write a function \`describe(points)\` that returns text like \`12.0 km, hard\`.
Print \`describe([(0, 0), (3, 4), (3, 11)])\` only if the file is started directly.
## file trail/__init__.py
"""Tools for hikers."""
def level(km):
    return "easy" if km < 5 else "medium" if km < 10 else "hard"
## file trail/maps.py
import math

def distance(points):
    """The length of the way through all points."""
    return sum(math.dist(a, b) for a, b in zip(points, points[1:]))
## start
~ import trail
~ 
~ def describe(points):
~     return ""
~ 
~ print(describe([(0, 0), (3, 4), (3, 11)]))
## done
from trail import level
from trail.maps import distance

def describe(points):
    km = distance(points)
    return f"{km:.1f} km, {level(km)}"

if __name__ == "__main__":
    print(describe([(0, 0), (3, 4), (3, 11)]))
## test describe gives length and level
eq(describe([(0, 0), (3, 4), (3, 11)]), "12.0 km, hard"); eq(describe([(0, 0), (0, 2)]), "2.0 km, easy")
## test it uses the package
import trail; old = trail.maps.distance; ok(distance is old or me.__dict__.get("trail") is trail, "Import distance from trail.maps"); ok("math" not in src, "The package does the calculation already")
## test started directly it prints one line
eq(shown, "12.0 km, hard")
## test imported it prints nothing
eq(printed(lambda: __import__("main")), "", "the output of an import")
## hint
\`from trail import level\` and \`from trail.maps import distance\`.
## hint
The last lines: \`if __name__ == "__main__":\` and below it, indented, the print.
## why
The calculation stays in the package and main.py only puts it together. The __name__ check lets tests import describe without starting the program.

#> Dates and patterns
Old marks in the cave: dates, codes, half a phone number. The snake looks for a pattern.
## learn
\`datetime.date(2026, 12, 30)\` is a day. Subtract two dates to get a \`timedelta\` with \`.days\`. \`date.fromisoformat("2026-12-30")\` reads text, \`d.strftime("%d.%m.%Y")\` writes it.
For moments in time, keep a time zone: \`datetime.now(timezone.utc)\`.
A **regular expression** describes a pattern: \`\\d\` a digit, \`\\w\` a letter, digit or _, \`+\` one or more, \`*\` any number, \`?\` maybe, \`{4}\` exactly four, \`[abc]\` one of these, \`^\` and \`$\` the ends.
\`re.findall\` gives all matches, \`re.search\` the first one, \`re.sub\` replaces. Round brackets make groups. Write patterns as raw text: \`r"\\d+"\`.
## demo
import re
from datetime import date, timedelta

start = date(2026, 12, 30)
print(start + timedelta(days=7), start.strftime("%d.%m.%Y"))
print((date(2027, 3, 1) - start).days, "days")

text = "Cave A12 on 2026-12-30, cave B7 on 2027-01-15"
print(re.findall(r"[A-Z]\\d+", text))
m = re.search(r"(\\d{4})-(\\d\\d)-(\\d\\d)", text)
print(m.group(), m.groups())
print(re.sub(r"\\d", "#", "code 4711"))
## predict What does this print?
import re
print(re.findall(r"\\d+", "a1b22c333"))
+ ['1', '22', '333']
- ['1', '2', '2', '3', '3', '3']
- [1, 22, 333]
- 122333
= The plus takes as many digits as it can. The results are texts.
## quiz Why do people write \`r"\\d+"\` with an r?
+ So that Python leaves the backslashes alone
- r means regular expression
- It makes the search faster
- It ignores capital letters
= r stands for raw. Without it, "\\b" for example would become a control character.
## task
Write \`visits(text)\`. The text contains entries like \`Kai 2026-03-05\`. A name is a capital letter followed by small letters, then one space and a date.
Return a list of tuples \`(name, date)\` with real \`date\` objects, sorted by date. Skip dates that do not exist, such as \`2026-02-30\`.
Write \`days_between(visits)\`: the number of days from the first to the last visit, or 0 if there are fewer than two.
## start
= import re
= from datetime import date
= 
~ def visits(text):
~     found = re.findall(r"\\d+", text)
~     return found
~ 
~ def days_between(visits):
~     return 0
~ 
= print(visits("Kai 2026-03-05, Mira 2026-02-27!"))
## done
import re
from datetime import date

def visits(text):
    result = []
    for name, day in re.findall(r"([A-Z][a-z]+) (\\d{4}-\\d\\d-\\d\\d)", text):
        try:
            result.append((name, date.fromisoformat(day)))
        except ValueError:
            continue
    return sorted(result, key=lambda v: v[1])

def days_between(visits):
    return (visits[-1][1] - visits[0][1]).days if visits else 0

print(visits("Kai 2026-03-05, Mira 2026-02-27!"))
## test it finds names and dates, sorted
from datetime import date as D; eq(visits("Kai 2026-03-05, Mira 2026-02-27! x 2026-01-01"), [("Mira", D(2026, 2, 27)), ("Kai", D(2026, 3, 5))])
## test dates that do not exist are skipped
from datetime import date as D; eq(visits("Bo 2026-02-30 Al 2024-02-29"), [("Al", D(2024, 2, 29))]); eq(visits("Bo 2026-13-01"), [])
## test days_between counts the days
from datetime import date as D; eq(days_between([("Mira", D(2026, 2, 27)), ("Kai", D(2026, 3, 5))]), 6); eq(days_between([]), 0); eq(days_between([("A", D(2026, 1, 1))]), 0)
## hint
Two groups in the pattern give tuples: \`r"([A-Z][a-z]+) (\\d{4}-\\d\\d-\\d\\d)"\`.
## hint
\`date.fromisoformat(day)\` raises a ValueError if the day does not exist. Subtracting two dates gives an object with \`.days\`.
## why
The pattern checks the shape, the date class checks the meaning. Leave each job to the tool that knows it.

#> Log detective
Something happened in the caves last night. Only the log knows what.
## learn
Real programs write **logs**. Reading them is a daily job for developers, and a very common first automation in Python.
Join what you know: read line by line, take each line apart with a pattern, skip broken lines, count, and write a report as JSON.
\`collections.Counter\` counts, \`collections.defaultdict(list)\` makes an empty list for each new key.
## demo
from collections import Counter, defaultdict

events = [("lamp", "on"), ("door", "open"), ("lamp", "off")]

by_place = defaultdict(list)
for place, what in events:
    by_place[place].append(what)
print(dict(by_place))

print(Counter(place for place, _ in events).most_common(1))
## predict What does this print?
from collections import defaultdict
d = defaultdict(int)
d["a"] += 2
print(d["a"], d["b"])
+ 2 0
- 2 None
- An error
- 2 2
= defaultdict(int) starts every new key with int(), which is 0.
## gap Read a file line by line, without loading all of it.
with open("big.log", encoding="utf-8") as f:
    for line in ___:
        check(line)
+ f
- f.read()
- open(f)
- list(f)
= The file object gives one line after the other. f.read() would load everything into memory.
## task
\`cave.log\` has lines like \`2026-12-30 23:15:02 ERROR door: hinge broken\`. Some lines are broken and must be skipped.
Write \`analyse(path)\`. It returns a dictionary:
\`"levels"\`: how often each level (INFO, WARN, ERROR) appears, \`"places"\`: for each place with errors, the list of its error messages, \`"first_error"\`: the time \`23:15:02\` of the first ERROR in the file, or \`None\`, \`"skipped"\`: the number of broken lines (empty lines do not count).
## file cave.log
2026-12-30 23:10:00 INFO lamp: switched on
2026-12-30 23:15:02 ERROR door: hinge broken
what is this line

2026-12-30 23:16:40 WARN bridge: wind 60
2026-12-30 23:18:11 ERROR door: does not close: stuck
2026-12-30 23:18 ERROR lamp: no seconds
2026-12-30 23:20:59 ERROR lamp: out
## start
= import re
= from collections import Counter, defaultdict
= 
= def analyse(path):
~     levels = Counter()
~     places = defaultdict(list)
~     first_error = None
~     skipped = 0
~     with open(path, encoding="utf-8") as f:
~         for line in f:
~             print(line.split())
~     return {"levels": dict(levels), "places": dict(places), "first_error": first_error, "skipped": skipped}
= 
= print(analyse("cave.log"))
## done
import re
from collections import Counter, defaultdict

LINE = re.compile(r"^\\d{4}-\\d\\d-\\d\\d (\\d\\d:\\d\\d:\\d\\d) (INFO|WARN|ERROR) (\\w+): (.+)$")

def analyse(path):
    levels = Counter()
    places = defaultdict(list)
    first_error = None
    skipped = 0
    with open(path, encoding="utf-8") as f:
        for line in f:
            if not line.strip():
                continue
            match = LINE.match(line.strip())
            if not match:
                skipped += 1
                continue
            time, level, place, message = match.groups()
            levels[level] += 1
            if level == "ERROR":
                places[place].append(message)
                first_error = first_error or time
    return {"levels": dict(levels), "places": dict(places), "first_error": first_error, "skipped": skipped}

print(analyse("cave.log"))
## test the levels are counted
eq(analyse("cave.log")["levels"], {"INFO": 1, "ERROR": 3, "WARN": 1})
## test errors are grouped by place
eq(analyse("cave.log")["places"], {"door": ["hinge broken", "does not close: stuck"], "lamp": ["out"]})
## test the time of the first error is found
eq(analyse("cave.log")["first_error"], "23:15:02")
## test broken lines are counted, empty ones are not
eq(analyse("cave.log")["skipped"], 2)
## test a quiet night works too
open("quiet.log", "w").write("2026-01-01 00:00:00 INFO lamp: on\\n"); eq(analyse("quiet.log"), {"levels": {"INFO": 1}, "places": {}, "first_error": None, "skipped": 0})
## hint
One pattern with four groups takes the line apart: time, level, place, message.
## hint
\`r"^\\d{4}-\\d\\d-\\d\\d (\\d\\d:\\d\\d:\\d\\d) (INFO|WARN|ERROR) (\\w+): (.+)$"\`. If \`match\` is None, the line is broken.
## why
The pattern is both the check and the knife: a line that does not fit gives None. Counter and defaultdict save you the "is the key there yet" question.
## ask quiz What does \`LINE.match(...)\` give for a line that does not fit the pattern?
+ \`None\`
- An empty text
- \`False\`
- An exception
= That is why the program asks \`if not match\` and counts the line as skipped.
## ask quiz Why is \`places\` a \`defaultdict(list)\`?
+ A new place gets an empty list by itself, so \`append\` always works
- It sorts the places by name
- It removes messages that appear twice
- It is needed for \`with open\`
= With a normal dictionary, the first message of a new place would raise a KeyError.
## ask quiz What does \`first_error = first_error or time\` do?
+ It sets the time once and then never changes it
- It always keeps the latest time
- It compares two times
- It counts the errors
= None counts as False, so the first time is taken. After that, first_error is a text that is not empty, and \`or\` keeps it.
`,"./worlds/4.md":`#> Supply Camp
topic: pip, virtual environments and uv
color: #8a5312

#> Why pip?
The snake does not weave its own rope. In the camp there is a huge store of finished gear.
## main terminal.sh
## learn
Other people have solved many problems already. They share their code as **packages** on **PyPI**, the Python Package Index, with more than half a million projects.
**pip** is the installer that comes with Python. \`pip install requests\` downloads the package **and everything it needs itself** (its dependencies).
On many systems pip refuses to install into the Python of the system (\`externally-managed-environment\`), because it could break tools of your computer. So each project gets its own place, a **virtual environment**. In this level one is ready: \`source .venv/bin/activate\` steps into it.
\`pip list\` shows what is there, \`pip show name\` tells you about one package, \`pip uninstall name\` removes it.
This is a practice terminal. It answers like the real one, but installs nothing.
## file setup.json
{"envs": {".venv": {"packages": {}}}}
## file weather.py
import requests

answer = requests.get("https://example.com/weather")
print("Status", answer.status_code)
## demo
pip install rich
source .venv/bin/activate
pip install rich
pip list
pip show rich
## quiz You install one package and pip installs five. Why?
+ The package needs the other four itself
- pip installs popular packages as a gift
- Something went wrong
- One package has five versions
= Packages build on other packages. pip follows these dependencies and installs them too.
## quiz What is PyPI?
+ The public store where pip finds packages
- A tool that runs Python
- The text editor of Python
- A part of the standard library
= pip is the installer, PyPI (pypi.org) is the store. Everybody can publish there, so check the name before you install.
## task
The program \`weather.py\` needs a package that is missing. Step into the environment \`.venv\`, run the program once to see the error, install the missing package, and run the program again.
Then look at the list of installed packages.
## start
~ python weather.py
~ pip install
## done
source .venv/bin/activate
python weather.py
pip install requests
python weather.py
pip list
## test requests is installed in .venv
ok("requests" in sh.packages(), "requests is not in .venv yet")
## test the program runs
ok("Status 200" in shown, "weather.py has not run without an error yet")
## test you looked at the list
ok(sh.ran(r"pip3? (list|freeze)"), "Show the installed packages")
## hint
The last line of the error names the missing module. In this case the package has the same name.
## hint
The order: \`source .venv/bin/activate\`, then \`pip install requests\`, \`python weather.py\` and \`pip list\`.
## why
Inside the environment, pip and python both work with the packages of this project only. The error message told you the name to install.

#> Virtual environments
Two tents, two sets of gear. If everybody used one big pile, nobody would find the right rope.
## main terminal.sh
## learn
Project A needs version 2 of a package, project B needs version 3. One shared place cannot hold both. A **virtual environment** is a folder with its own Python and its own packages.
Make one: \`python -m venv .venv\`. Step in: \`source .venv/bin/activate\` (Windows: \`.venv\\Scripts\\activate\`). Step out: \`deactivate\`. \`which python\` shows which Python you are using.
Never edit or share this folder, and keep it out of git with a line in \`.gitignore\`. If it breaks, delete it and make it again.
What you share is a **list**: \`pip freeze > requirements.txt\` writes all exact versions, and \`pip install -r requirements.txt\` installs them.
## demo
which python
python -m venv .venv
source .venv/bin/activate
which python
pip install six
pip freeze
deactivate
which python
## order Give a friend the same packages.
python -m venv .venv
source .venv/bin/activate
pip install requests
pip freeze > requirements.txt
= First the environment, then step in, install, and write the list at the end. Your friend runs pip install -r requirements.txt.
## quiz Should the folder \`.venv\` go into git?
+ No, it can be made again from the list
- Yes, so that everybody has the same files
- Only on Windows
- Yes, but only once
= It is big, it only fits your computer, and requirements.txt or uv.lock is enough to build it again.
## task
Set up the project: make an environment \`.venv\`, step into it, and install \`flask\` and \`requests\` (for requests, a version **below 2.33**, so write \`"requests<2.33"\` with quotes).
Write all exact versions into \`requirements.txt\`. Add the line \`.venv/\` to a file \`.gitignore\`. At the end step out of the environment.
## start
~ python -m venv .venv
~ pip install flask requests
## done
python -m venv .venv
source .venv/bin/activate
pip install flask "requests<2.33"
pip freeze > requirements.txt
echo ".venv/" >> .gitignore
deactivate
## test .venv has flask and requests below 2.33
p = sh.packages() or {}; ok("flask" in p and "requests" in p, "Install both packages into .venv"); eq(p["requests"], "2.32.3", "requests")
## test requirements.txt has all exact versions
t = sh.file("requirements.txt") or ""; ok("flask==" in t and "requests==2.32.3" in t and "urllib3==" in t, "Use pip freeze > requirements.txt inside the environment")
## test git leaves .venv out
ok(".venv" in (sh.file(".gitignore") or ""), "Write .venv/ into .gitignore")
## test you stepped out at the end
ok(sh.active is None and sh.ran("deactivate"), "Step out with deactivate")
## hint
Without \`source .venv/bin/activate\`, pip talks to the Python of the system and refuses.
## hint
\`echo ".venv/" >> .gitignore\` adds a line to a file. \`>\` replaces the file, \`>>\` adds to it.
## why
The environment keeps the packages apart, the list makes them repeatable, and .gitignore keeps the big folder out of the shared code. uv does all of this for you, as you will see next.

#> uv: one tool for everything
A new helper arrives in the camp. It carries the tent, the ropes and the list all at once, and it is very fast.
## main terminal.sh
## learn
**uv** does the jobs of pip, venv, pip-tools, pipx and pyenv in one program, and it is 10 to 100 times faster than pip.
\`uv init climb\` makes a project. The heart is \`pyproject.toml\`: name, version, and the packages **you** asked for.
\`uv add rich\` puts a package on that list, writes the exact versions into \`uv.lock\`, makes \`.venv\` if needed, and installs. \`uv remove rich\` does the opposite. You never have to activate anything.
\`uv run main.py\` first makes sure that the environment is right, then runs your program in it.
Why still learn pip? It is everywhere: in old projects, in Docker files, in most tutorials. The ideas are the same.
## demo
uv init climb
cd climb
ls -A
uv add rich
cat pyproject.toml
uv run main.py
uv tree
## quiz What is the difference between \`uv add rich\` and \`uv pip install rich\`?
+ \`uv add\` also writes rich into pyproject.toml and uv.lock
- There is none
- \`uv pip install\` is newer
- \`uv add\` only downloads the package
= uv pip install only changes the environment, like pip. In a project use uv add, so that everybody gets the package.
## gap Run the program inside the project's environment, without activating it.
uv ___ main.py
+ run
- start
- python
- exec
= uv run checks the lock file and the environment first, then starts the program.
## task
Make a new project called \`trail\` and go into its folder. Add the packages \`rich\` and \`requests\`. Then you notice that you do not need requests: remove it again with uv.
Show the tree of packages, and run \`main.py\` with uv.
## start
~ uv init trail
~ pip install rich
## done
uv init trail
cd trail
uv add rich requests
uv remove requests
uv tree
uv run main.py
## test the project trail exists
ok(sh.project("/home/you/work/trail"), "Make the project with uv init trail")
## test only rich is in pyproject.toml
eq([d.split(">")[0] for d in sh.project("/home/you/work/trail")["project"]["dependencies"]], ["rich"], "the dependencies"); ok(sh.ran("uv add .*requests") and sh.ran("uv remove requests"), "Add requests and remove it again")
## test the environment fits
p = sh.packages("/home/you/work/trail/.venv") or {}; ok("rich" in p and "requests" not in p, "Use uv add and uv remove inside the folder trail")
## test you saw the tree and ran main.py
ok("── rich v15.0.0" in shown, "Show the tree with uv tree"); ok("Hello from trail!" in shown, "Run main.py with uv run")
## hint
After \`uv init trail\` you are still outside. Go in with \`cd trail\`.
## hint
\`uv add rich requests\`, \`uv remove requests\`, \`uv tree\`, \`uv run main.py\`.
## why
One tool kept three things in step: the list in pyproject.toml, the exact versions in uv.lock and the installed packages. Removing requests also removed the four packages that only requests needed.

#> uv lock and uv sync
A friend joins the climb and needs exactly the same gear, down to the last carabiner.
## main terminal.sh
## learn
\`pyproject.toml\` says what you **want**: \`requests>=2.31\`. \`uv.lock\` says what you **got**: every package with its exact version. uv writes the lock file, you never edit it. Put **both into git**.
\`uv lock\` works out the versions and writes \`uv.lock\`. It installs nothing.
\`uv sync\` makes \`.venv\` match the lock file **exactly**: it installs what is missing and removes what does not belong there. If the lock file is out of date, it updates that first.
So after \`git clone\` or \`git pull\` you need one command: \`uv sync\`. And \`uv run\` does the sync for you each time.
New versions do not come by themselves. \`uv lock --upgrade\` updates all, \`uv lock --upgrade-package requests\` only one.
## file pyproject.toml
[project]
name = "expedition"
version = "0.1.0"
requires-python = ">=3.12"
dependencies = [
    "requests>=2.31",
]
## file uv.lock
version = 1
revision = 3
requires-python = ">=3.12"

[[package]]
name = "expedition"
version = "0.1.0"
source = { virtual = "." }

[package.metadata]
requires-dist = [{ name = "requests", specifier = ">=2.31" }]

[[package]]
name = "certifi"
version = "2025.8.3"
source = { registry = "https://pypi.org/simple" }

[[package]]
name = "charset-normalizer"
version = "3.4.3"
source = { registry = "https://pypi.org/simple" }

[[package]]
name = "idna"
version = "3.10"
source = { registry = "https://pypi.org/simple" }

[[package]]
name = "requests"
version = "2.31.0"
source = { registry = "https://pypi.org/simple" }

[[package]]
name = "urllib3"
version = "2.5.0"
source = { registry = "https://pypi.org/simple" }
## demo
uv sync
uv pip install six
uv pip list
uv sync
uv lock --upgrade-package requests
uv sync
## quiz \`pyproject.toml\` says \`requests>=2.31\` and the lock file says 2.31.0. Version 2.34 exists. What does \`uv sync\` install?
+ 2.31.0, as the lock file says
- 2.34, the newest
- Both
- Nothing, it asks you
= The lock file wins, so everybody has the same versions. Upgrading is a separate step that you decide on.
## order You want a newer requests for the whole team.
uv lock --upgrade-package requests
uv sync
uv run pytest
git commit -am "Upgrade requests"
= Change the lock file, bring your environment in line, test, and share the new lock file with git.
## task
You have just cloned \`expedition\`. Set up the environment exactly as the lock file says.
Somebody has put \`six\` into the environment by hand (do that with \`uv pip install six\`). Make the environment clean again with one command.
Then upgrade **only** \`urllib3\` in the lock file and bring the environment in line.
## start
~ uv sync
~ uv pip install six
## done
uv sync
uv pip install six
uv sync
uv lock --upgrade-package urllib3
uv sync
## test the environment matches the lock file
ok(sh.packages(), "Make the environment with uv sync"); eq(sh.packages(), sh.lock(), "the environment")
## test six was installed by hand and is gone again
ok(sh.ran("uv pip install six"), "Install six with uv pip install six first"); ok("six" not in sh.packages(), "six is still there")
## test only urllib3 is new
l = sh.lock(); eq(l["urllib3"], "2.6.2", "urllib3"); eq((l["requests"], l["idna"], l["certifi"]), ("2.31.0", "3.10", "2025.8.3"), "the other packages")
## hint
\`uv sync\` is the one command that installs, removes and updates until everything fits.
## hint
\`uv lock --upgrade-package urllib3\` changes the lock file only. After it you need \`uv sync\` once more.
## why
The lock file is the truth and sync makes the environment follow it. six was not on the list, so sync removed it. That is why people say: with uv sync everybody has the same environment.

#> Groups, checks and Python versions
Test ropes stay in the camp. Only the climbing gear goes up to the summit.
## main terminal.sh
## learn
Some packages are only for developers: pytest, ruff, mypy. \`uv add --dev pytest\` puts them into the **group** \`dev\`. \`uv sync\` includes them, \`uv sync --no-dev\` leaves them out, for example on the server.
On a test server (CI) use \`uv sync --locked\`: it **stops with an error** if \`uv.lock\` does not fit to \`pyproject.toml\`, instead of quietly changing it. \`uv lock --check\` only checks. \`--frozen\` uses the lock file without looking.
uv also manages Python itself: \`uv python install 3.14\` gets a version, \`uv python pin 3.14\` writes it into \`.python-version\`, and the next sync uses it.
\`requires-python\` in pyproject.toml says which versions your project supports.
## file pyproject.toml
[project]
name = "basecamp"
version = "0.1.0"
requires-python = ">=3.12"
dependencies = [
    "flask>=3.0",
]
## demo
uv sync
uv add --dev pytest ruff
cat pyproject.toml
uv run ruff check
uv sync --no-dev
uv lock --check
uv python pin 3.14
uv run python --version
## quiz Your CI runs \`uv sync --locked\` and fails. What happened most likely?
+ Somebody changed pyproject.toml and did not share the new uv.lock
- The internet is slow
- Python is too new
- The tests are wrong
= --locked refuses to work with an old lock file. Run uv lock (or uv sync) on your computer and commit uv.lock.
## gap Install only what the finished program needs.
uv sync ___
+ --no-dev
- --dev
- --upgrade
- --all-groups
= The group dev is installed by default. On a server you do not need test tools.
## task
Prepare \`basecamp\`: pin Python \`3.13\`, add \`pytest\` and \`ruff\` as developer packages, and check the code with ruff through \`uv run\`.
Add the group \`docs\` with the package \`rich\` (\`--group docs\`).
Then do what a server does: sync with \`--locked\` and without the developer packages.
## start
~ uv add pytest ruff
~ uv sync
## done
uv python pin 3.13
uv add --dev pytest ruff
uv run ruff check
uv add --group docs rich
uv sync --locked --no-dev
## test Python 3.13 is pinned
eq((sh.file(".python-version") or "").strip(), "3.13", ".python-version")
## test pytest and ruff are in the group dev, rich is in docs
g = sh.project().get("dependency-groups", {}); eq(sorted(d.split(">")[0] for d in g.get("dev", [])), ["pytest", "ruff"], "dev"); eq([d.split(">")[0] for d in g.get("docs", [])], ["rich"], "docs"); eq(len(sh.project()["project"]["dependencies"]), 1, "the number of normal dependencies")
## test ruff checked the code
ok(sh.ran("uv run ruff check") and "All checks passed!" in shown, "Run ruff with uv run")
## test the last sync used --locked and left the tools out
ok(sh.ran("uv sync .*--locked"), "Sync with --locked"); p = sh.packages(); ok("flask" in p and "pytest" not in p and "ruff" not in p, "The developer packages are still installed")
## hint
\`uv add --dev pytest ruff\` writes both into the group dev.
## hint
The last command has two options: \`uv sync --locked --no-dev\`.
## why
Groups keep developer tools away from the server, --locked makes the server refuse surprises, and .python-version gives everybody the same Python.

#> Tools, scripts and old projects
A traveller needs a hammer for one nail. Must they build a whole workshop?
## main terminal.sh
## learn
\`uvx ruff check\` (short for \`uv tool run\`) runs a tool once in a hidden environment of its own. \`uv tool install ruff\` keeps it for all projects.
A single script can carry its own list. \`uv add --script plot.py rich\` writes a block of comments at the top (\`# /// script\`), and \`uv run plot.py\` reads it, installs and runs. Perfect for small helpers that you send to a friend.
Moving an old project to uv: \`uv init\`, then \`uv add -r requirements.txt\`. The other way, for tools that only know pip: \`uv export --no-dev -o requirements.txt\`.
If two packages want different versions of a third one, uv tells you before it changes anything.
## file report.py
from rich import print

print("[bold]Report[/bold] is ready")
## file requirements.txt
flask==3.0.3
requests==2.31.0
## demo
uvx cowsay -t "Hello from the camp"
uv run report.py
uv add --script report.py rich
cat report.py
uv run report.py
uv init
uv add oldmap newmap
## quiz You want to try the tool \`ruff\` once, without changing your project. What do you type?
+ \`uvx ruff check\`
- \`uv add ruff\`
- \`pip install ruff\`
- \`uv sync ruff\`
= uvx makes a separate environment, runs the tool and leaves your project alone.
## gap Take over the list of an old project.
uv init
uv add ___ requirements.txt
+ -r
- --file
- <
- --old
= -r means "read the requirements from this file", the same as in pip.
## task
This folder holds an old pip project and the script \`report.py\`.
1. Give \`report.py\` its own dependency on \`rich\` and run it with uv.
2. Turn the folder into a uv project and take over all packages from \`requirements.txt\`.
3. Write a list for a server that only knows pip into \`server.txt\` with \`uv export\` (without developer packages).
## start
~ uv run report.py
~ uv init
## done
uv add --script report.py rich
uv run report.py
uv init
uv add -r requirements.txt
uv export --no-dev -o server.txt
## test report.py carries its own list and runs
ok("# /// script" in sh.file("report.py") and '"rich"' in sh.file("report.py"), "Use uv add --script report.py rich"); ok("Report is ready" in shown, "Run report.py with uv run")
## test the project has the old packages in their old versions
c = sh.project(); ok(c, "Make the project with uv init"); eq(sorted(c["project"]["dependencies"]), ["flask==3.0.3", "requests==2.31.0"]); eq(sh.lock()["requests"], "2.31.0", "requests in uv.lock")
## test rich is not a part of the project
ok("rich" not in sh.lock(), "rich belongs to the script only")
## test server.txt has all exact versions
t = sh.file("server.txt") or ""; ok("requests==2.31.0" in t and "werkzeug==" in t, "Use uv export with -o server.txt")
## hint
The script comes first: \`uv add --script report.py rich\`, then \`uv run report.py\`.
## hint
\`uv add -r requirements.txt\` reads the old list, \`uv export --no-dev -o server.txt\` writes the new one.
## why
Scripts and projects have separate lists, so rich does not end up in the project. The old exact versions moved over unchanged, and you can upgrade them later one by one.

#> Rescue the project
Help! A teammate left, the project does not start, and tomorrow everything must run on the server.
## main terminal.sh
## learn
Look before you act: \`ls -A\` shows all files, \`cat\` shows what is in them, and error messages tell you the next step.
Typical damage: a package that was only installed by hand and never written down, a test tool among the normal packages, an environment that was copied from another computer.
The good news: an environment is never precious. \`rm -rf .venv\` and \`uv sync\` give you a fresh one.
To share your own work as a package: \`uv version --bump minor\` raises the version, \`uv build\` makes the files in \`dist/\`, \`uv publish\` sends them to PyPI.
Versions are read as **major.minor.patch**: patch for fixes, minor for new features, major if old code may break.
## file app.py
import flask
import rich

print("App works with flask", flask.__version__)
## file test_app.py
def test_app():
    assert True
## file pyproject.toml
[project]
name = "rescue"
version = "1.4.2"
requires-python = ">=3.12"
dependencies = [
    "flask>=3.0",
    "pytest>=8.0",
]
## file setup.json
{"envs": {".venv": {"python": "3.11", "packages": {"flask": "3.0.3", "rich": "13.9.4", "cowsay": "6.1"}, "pip": true}}}
## demo
ls -A
cat pyproject.toml
uv run app.py
uv version --bump patch
uv build
ls dist
## quiz The version is 1.4.2 and you add a new feature that breaks nothing. What is next?
+ 1.5.0
- 1.4.3
- 2.0.0
- 1.4.2.1
= A new feature raises the middle number, and the last one starts at 0 again.
## quiz It works on your computer, but the server says \`No module named 'rich'\`. Why?
+ rich was installed by hand and is missing in pyproject.toml
- The server is too slow
- rich does not work on servers
- Python has forgotten it
= Only what is in pyproject.toml and uv.lock reaches other computers. That is why you use uv add and not pip install.
## task
Repair \`rescue\`:
1. Delete the old environment \`.venv\`.
2. \`pytest\` is a developer tool. Move it from the normal packages to the group \`dev\`.
3. Add the package that \`app.py\` needs and that is missing in the list.
4. Run \`app.py\` and the tests with uv.
5. Raise the version for a new feature (minor) and build the package.
## start
~ rm -rf .venv
~ uv run app.py
## done
rm -rf .venv
uv remove pytest
uv add --dev pytest
uv add rich
uv run app.py
uv run pytest
uv version --bump minor
uv build
## test the environment is new
ok(sh.ran(r"rm -rf? .*\\.venv"), "Delete the old .venv first"); ok("cowsay" not in (sh.packages() or {"cowsay": 1}), "The old environment is still in use")
## test pytest is a developer tool now
c = sh.project(); ok(not any(d.startswith("pytest") for d in c["project"]["dependencies"]), "pytest is still a normal package"); ok(any(d.startswith("pytest") for d in c.get("dependency-groups", {}).get("dev", [])), "pytest is not in the group dev")
## test rich is on the list
ok(any(d.startswith("rich") for d in sh.project()["project"]["dependencies"]), "app.py needs a package that is not in the list")
## test the app and the tests run
ok("App works with flask" in shown, "Run app.py with uv run"); ok("1 passed" in shown, "Run the tests with uv run pytest")
## test version 1.5.0 is built
eq(sh.project()["project"]["version"], "1.5.0", "the version"); ok(sh.file("dist/rescue-1.5.0-py3-none-any.whl"), "Build the package with uv build")
## hint
Moving means two commands: \`uv remove pytest\`, then \`uv add --dev pytest\`.
## hint
\`app.py\` imports \`rich\`. For the last step: \`uv version --bump minor\` and \`uv build\`.
## why
Everything the project needs is written down again, so any computer can build it with uv sync. The broken environment was simply thrown away, because it can always be made again.
`,"./worlds/5.md":`#> Stone Village
topic: Classes and objects
color: #7c4f2c

#> Classes and objects
The stone figures of the village look alike, but each has its own name and its own story.
## learn
A **class** is a plan, an **object** is one thing made from it. \`class Statue:\` holds the plan, \`Statue("Ada")\` makes an object.
\`__init__\` runs when an object is made. \`self\` is the object itself, and \`self.name = name\` stores a value on it.
A function inside a class is a **method**. In a call you do not write self: \`ada.greet()\`.
Values on \`self\` belong to one object. A name directly in the class body is a **class attribute** and is shared by all.
## demo
class Statue:
    material = "stone"             # shared by all

    def __init__(self, name, height=2):
        self.name = name           # belongs to this one
        self.height = height

    def grow(self, by):
        self.height += by
        return self

ada = Statue("Ada")
bo = Statue("Bo", height=5)
ada.grow(1).grow(1)
print(ada.name, ada.height, bo.height)
print(ada.material, bo.material)
print(isinstance(ada, Statue), ada.__dict__)
## bug Which line makes all statues share one list?
class Statue:
>>     visitors = []
    def __init__(self, name):
        self.name = name
    def visit(self, who):
        self.visitors.append(who)
= A list in the class body exists only once. Make it in __init__ with self.visitors = [], so every object has its own.
## predict What does this print?
class Door:
    def __init__(self):
        self.open = False
    def push(self):
        self.open = not self.open

d = Door()
d.push()
d.push()
print(d.open)
+ False
- True
- None
- An error
= The first push makes it True, the second makes it False again.
## task
Write a class \`Bag(limit)\` for a hiker. It starts empty.
\`add(name, weight)\` puts something in and returns \`True\`. If the total would be above the limit, it changes nothing and returns \`False\`.
\`weight()\` returns the total weight, and \`heaviest()\` the name of the heaviest thing, or \`None\` if the bag is empty.
## start
~ class Bag:
~     def __init__(self, limit):
~         self.limit = limit
~ 
~     def add(self, name, weight):
~         return True
~ 
= bag = Bag(10)
= print(bag.add("tent", 6), bag.add("rope", 5), bag.add("lamp", 1))
## done
class Bag:
    def __init__(self, limit):
        self.limit = limit
        self.things = {}

    def weight(self):
        return sum(self.things.values())

    def add(self, name, weight):
        if self.weight() + weight > self.limit:
            return False
        self.things[name] = self.things.get(name, 0) + weight
        return True

    def heaviest(self):
        return max(self.things, key=self.things.get, default=None)

bag = Bag(10)
print(bag.add("tent", 6), bag.add("rope", 5), bag.add("lamp", 1))
## test things go in up to the limit
b = Bag(10); eq([b.add("tent", 6), b.add("rope", 5), b.add("lamp", 4)], [True, False, True]); eq(b.weight(), 10, "the weight")
## test heaviest gives the name
b = Bag(99); eq(b.heaviest(), None, "an empty bag"); b.add("a", 1); b.add("b", 7); b.add("c", 3); eq(b.heaviest(), "b")
## test two bags are separate
a, b = Bag(9), Bag(9); a.add("x", 5); eq((a.weight(), b.weight()), (5, 0))
## hint
Make a dictionary or a list in \`__init__\`: \`self.things = {}\`.
## hint
In \`add\`, compare \`self.weight() + weight\` with the limit before you change anything.
## why
The bag keeps its own data and its own rule. Nobody outside has to remember the limit, because every change goes through add.

#> Special methods
A stone that can say who it is, that can be compared and even added. The village calls it magic.
## learn
Methods with two underscores on each side let your objects work with normal Python: \`print(x)\` calls \`__str__\`, \`len(x)\` calls \`__len__\`, \`a == b\` calls \`__eq__\`, \`a + b\` calls \`__add__\`, \`x[0]\` calls \`__getitem__\`, \`a < b\` calls \`__lt__\`.
\`__repr__\` is the text for developers. A good one looks like the code that makes the object. If there is no \`__str__\`, print uses it.
Without \`__eq__\`, two objects are only equal if they are the same object.
If you define \`__eq__\`, also define \`__hash__\` when objects should go into sets or be dictionary keys.
If you cannot handle the other type, return \`NotImplemented\`, not False.
## demo
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __eq__(self, other):
        if not isinstance(other, Vector):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)

    def __bool__(self):
        return bool(self.x or self.y)

print(Vector(1, 2) + Vector(3, 3))
print(Vector(1, 2) == Vector(1, 2), Vector(0, 0) == 5)
print("moves" if Vector(0, 0) else "stands")
## quiz A list prints \`[<__main__.Box object at 0x7f...>]\`. What is missing?
+ \`__repr__\` in the class Box
- \`__init__\` in the class Box
- \`print\` in the class Box
- \`__list__\` in the class Box
= Inside a list, Python shows objects with __repr__. Without it you only see the type and the address.
## predict What does this print?
class Deck:
    def __init__(self, cards):
        self.cards = cards
    def __len__(self):
        return len(self.cards)

print(bool(Deck([])), len(Deck([1, 2])))
+ False 2
- True 2
- True 0
- An error
= If there is no __bool__, Python asks __len__. A length of 0 counts as False.
## task
Write a class \`Money(cents)\` that stores whole cents.
\`str(Money(1250))\` is \`12.50\`, \`repr\` is \`Money(1250)\`.
\`+\` adds two Money objects. \`==\` and \`<\` compare them, and they work in a set (equal amounts are one entry). \`sum([...], Money(0))\` and \`sorted\` then work by themselves.
Adding something that is not Money must raise a \`TypeError\`.
## start
~ class Money:
~     def __init__(self, cents):
~         self.cents = cents
~ 
~     def __str__(self):
~         return str(self.cents / 100)
~ 
= print(Money(1250))
## done
class Money:
    def __init__(self, cents):
        self.cents = cents

    def __str__(self):
        return f"{self.cents // 100}.{self.cents % 100:02}"

    def __repr__(self):
        return f"Money({self.cents})"

    def __add__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return Money(self.cents + other.cents)

    def __eq__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return self.cents == other.cents

    def __lt__(self, other):
        return self.cents < other.cents

    def __hash__(self):
        return hash(self.cents)

print(Money(1250), [Money(5)], Money(5) + Money(20))
## test str and repr look right
eq((str(Money(1250)), str(Money(5)), repr(Money(1250))), ("12.50", "0.05", "Money(1250)"))
## test adding works, also with sum
eq((Money(5) + Money(20)).cents, 25); eq(sum([Money(1), Money(2)], Money(0)).cents, 3)
## test comparing, sorting and sets work
ok(Money(5) == Money(5) and Money(5) != Money(6), "== compares the cents"); eq([m.cents for m in sorted([Money(9), Money(1)])], [1, 9]); eq(len({Money(5), Money(5)}), 1, "the set"); eq(Money(5) == 5, False, "Money(5) == 5")
## test adding a number raises TypeError
raises(TypeError, lambda: Money(5) + 5)
## hint
\`f"{self.cents // 100}.{self.cents % 100:02}"\` gives two digits after the point.
## hint
For other types, \`return NotImplemented\` in \`__add__\` and \`__eq__\`. Python then raises the TypeError for you. \`__hash__\` returns \`hash(self.cents)\`.
## why
Cents as whole numbers avoid rounding errors (0.1 + 0.2 is not exactly 0.3). The special methods let sum, sorted and set work without any extra code.

#> Inheritance
Every guard in the village is a statue first, and a guard on top of it.
## learn
\`class Guard(Statue):\` makes a **subclass**: it has everything a Statue has, and can add or replace methods.
\`super().__init__(name)\` lets the parent do its part. Do not copy its code.
Calling the same method on different kinds of objects is **polymorphism**: \`for s in statues: s.speak()\`. No chain of if and elif is needed.
With several parents, Python looks through them in a fixed order, the **MRO** (\`Guard.__mro__\`).
Use inheritance only for "is a". For "has a", give the object another object (**composition**): a car has an engine, it is not one.
## demo
class Animal:
    def __init__(self, name):
        self.name = name

    def sound(self):
        return "..."

    def speak(self):
        return f"{self.name}: {self.sound()}"

class Goat(Animal):
    def sound(self):
        return "Meh"

class LoudGoat(Goat):
    def sound(self):
        return super().sound().upper() + "!"

for a in [Animal("Stone"), Goat("Ida"), LoudGoat("Max")]:
    print(a.speak())
print([c.__name__ for c in LoudGoat.__mro__])
## predict What does this print?
class A:
    def who(self):
        return "A"
    def show(self):
        return self.who()

class B(A):
    def who(self):
        return "B"

print(B().show())
+ B
- A
- An error
- None
= show comes from A, but self is a B object. So self.who() finds the method of B first.
## quiz A \`Library\` stores many \`Book\` objects. What fits?
+ Library has a list of books (composition)
- Library inherits from Book
- Book inherits from Library
- Both are the same class
= A library is not a book. It has books. Inheritance would give it methods that make no sense.
## task
\`Tour\` is given. Write two subclasses:
\`NightTour(name, people)\`: costs 5 more for each person than a normal tour.
\`GroupTour(name, people)\`: from 10 people on, the whole tour is 20% cheaper.
Use \`super().price()\` in both. \`describe()\` must work without any change in the subclasses.
Then write \`income(tours)\`: the sum of all prices.
## start
= class Tour:
=     per_person = 20
= 
=     def __init__(self, name, people):
=         self.name, self.people = name, people
= 
=     def price(self):
=         return self.per_person * self.people
= 
=     def describe(self):
=         return f"{self.name}: {self.price():.0f}"
= 
~ class NightTour(Tour):
~     pass
~ 
~ class GroupTour(Tour):
~     pass
~ 
~ def income(tours):
~     return 0
~ 
= print(Tour("Caves", 2).describe())
## done
class Tour:
    per_person = 20

    def __init__(self, name, people):
        self.name, self.people = name, people

    def price(self):
        return self.per_person * self.people

    def describe(self):
        return f"{self.name}: {self.price():.0f}"

class NightTour(Tour):
    def price(self):
        return super().price() + 5 * self.people

class GroupTour(Tour):
    def price(self):
        full = super().price()
        return full * 0.8 if self.people >= 10 else full

def income(tours):
    return sum(t.price() for t in tours)

print(Tour("Caves", 2).describe(), NightTour("Stars", 2).describe())
## test a night tour costs 5 more for each person
eq(NightTour("Stars", 4).price(), 100)
## test groups of 10 and more pay less
near(GroupTour("Big", 10).price(), 160); near(GroupTour("Small", 9).price(), 180)
## test both use the parent
Tour.per_person = 100; near(NightTour("x", 1).price(), 105, "with a new price for each person"); near(GroupTour("x", 10).price(), 800, "with a new price for each person")
## test describe and income work for all kinds
eq(NightTour("Stars", 2).describe(), "Stars: 50"); near(income([Tour("a", 1), NightTour("b", 1), GroupTour("c", 10)]), 205); eq(income([]), 0)
## hint
Only replace \`price\`. \`super().price()\` gives the normal price.
## hint
\`return super().price() + 5 * self.people\` for the night tour.
## why
Each subclass only says what is different. If the basic price changes, both follow, because they ask the parent instead of repeating its formula.

#> Properties and class methods
Some doors in the village look like a simple handle, but behind them somebody checks what you do.
## learn
\`@property\` makes a method look like a value: \`box.area\`, without brackets. Good for values that are worked out from others.
\`@area.setter\` runs when somebody writes \`box.area = 5\`, and can check the value.
So start with plain attributes. If you need a check later, turn them into a property. The callers do not change. Python needs no getX and setX.
\`@classmethod\` gets the class as \`cls\`. It is often a second way to make an object: \`Point.from_text("3,4")\`. \`@staticmethod\` is a plain function that lives in the class.
A name with one underscore, \`_temp\`, means "internal, please do not touch".
## demo
class Tank:
    def __init__(self, litres):
        self.litres = litres          # goes through the setter

    @property
    def litres(self):
        return self._litres

    @litres.setter
    def litres(self, value):
        if value < 0:
            raise ValueError("A tank cannot hold less than nothing")
        self._litres = value

    @property
    def full(self):
        return self._litres >= 100

    @classmethod
    def from_buckets(cls, n):
        return cls(n * 10)

t = Tank.from_buckets(12)
print(t.litres, t.full)
t.litres = 5
print(t.full)
try:
    t.litres = -1
except ValueError as e:
    print(e)
## quiz \`area\` is a property. How do you read it?
+ \`box.area\`
- \`box.area()\`
- \`Box.area(box)\`
- \`box["area"]\`
= A property is read like a normal attribute. With brackets you would try to call the number.
## bug This class calls itself for ever. Which line is the reason?
class Box:
    @property
    def size(self):
        return self._size
    @size.setter
    def size(self, value):
>>         self.size = value
= Inside the setter, self.size = ... calls the setter again: RecursionError. Store it under another name, self._size.
## task
Write a class \`Temperature(celsius)\`.
\`t.celsius\` can be read and changed, but a value below -273.15 raises \`ValueError\` (also when the object is made).
\`t.fahrenheit\` is worked out: \`celsius * 9 / 5 + 32\`. It can also be **set**, and then changes the Celsius value.
\`Temperature.parse("20C")\` and \`Temperature.parse("68F")\` make objects from text.
## start
~ class Temperature:
~     def __init__(self, celsius):
~         self.celsius = celsius
~ 
~     def fahrenheit(self):
~         return self.celsius * 9 / 5 + 32
~ 
= print(Temperature(20).fahrenheit)
## done
class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("Below absolute zero")
        self._celsius = value

    @property
    def fahrenheit(self):
        return self.celsius * 9 / 5 + 32

    @fahrenheit.setter
    def fahrenheit(self, value):
        self.celsius = (value - 32) * 5 / 9

    @classmethod
    def parse(cls, text):
        number, unit = float(text[:-1]), text[-1]
        t = cls(0)
        if unit == "F":
            t.fahrenheit = number
        else:
            t.celsius = number
        return t

print(Temperature(20).fahrenheit)
## test fahrenheit is worked out
near(Temperature(20).fahrenheit, 68); t = Temperature(0); t.celsius = 100; near(t.fahrenheit, 212)
## test setting fahrenheit changes celsius
t = Temperature(0); t.fahrenheit = 212; near(t.celsius, 100)
## test values that are too cold raise ValueError
raises(ValueError, Temperature, -300); t = Temperature(5)
def cold(): t.celsius = -274
raises(ValueError, cold); near(t.celsius, 5, "the old value")
## test parse reads both units
near(Temperature.parse("20C").celsius, 20); near(Temperature.parse("68F").celsius, 20); near(Temperature.parse("-4.5C").celsius, -4.5)
class Hot(Temperature): pass
ok(type(Hot.parse("1C")) is Hot, "Use cls in parse, so that subclasses work")
## hint
Store the number under \`self._celsius\`. \`self.celsius = celsius\` in \`__init__\` then goes through the check.
## hint
The setter for fahrenheit turns the value around: \`self.celsius = (value - 32) * 5 / 9\`. parse is a \`@classmethod\` that uses \`cls\`.
## why
There is only one stored value, so Celsius and Fahrenheit can never disagree. Every way in goes through the same check.
## ask quiz \`Temperature(-300)\` raises a ValueError, although \`__init__\` has no check. Why?
+ \`self.celsius = celsius\` goes through the setter, and the check is there
- Python knows the lowest temperature
- \`@classmethod\` checks it
- \`parse\` checks it
= The assignment to a property calls its setter. So one check covers making and changing the object.
## ask predict What does this print at the end?
t = Temperature.parse("50F")
print(t.celsius)
+ 10.0
- 50.0
- 122.0
- 28.0
= parse sets fahrenheit to 50, and the setter works out (50 - 32) * 5 / 9.
## ask quiz Why does the class store only \`_celsius\` and no Fahrenheit value?
+ Two stored values could disagree after a change
- Python allows only one attribute
- Fahrenheit is less exact
- It makes the class shorter to import
= Keep one source of truth, and work out the rest from it.

#> Dataclasses and enums
A mason who carves the same lines on every stone soon asks for a stamp.
## learn
\`@dataclass\` writes \`__init__\`, \`__repr__\` and \`__eq__\` for you, from the fields with their types.
\`frozen=True\` makes objects that cannot change, so they can go into sets. \`order=True\` adds \`<\` and the others.
For lists as defaults use \`field(default_factory=list)\`. Python refuses \`= []\`, to save you from the shared list.
\`__post_init__\` runs after \`__init__\`, good for checks. \`replace(obj, x=5)\` makes a changed copy.
An **Enum** is a fixed set of names: \`class Size(Enum): SMALL = 1\`. Better than loose texts, because a typing mistake raises an error at once.
## demo
from dataclasses import dataclass, field, replace, asdict
from enum import Enum

class Mood(Enum):
    CALM = "calm"
    WILD = "wild"

@dataclass(frozen=True, order=True)
class Stone:
    weight: float
    name: str = "stone"
    mood: Mood = field(default=Mood.CALM, compare=False)

a = Stone(3.5, "Ada")
print(a, a == Stone(3.5, "Ada"))
print(replace(a, weight=9))
print(sorted([Stone(5), Stone(2)])[0].weight)
print(Mood("wild"), Mood.WILD.value, [m.name for m in Mood])
print(asdict(a)["name"])
## quiz What does \`@dataclass\` NOT make by default?
+ \`__lt__\` for sorting
- \`__init__\`
- \`__repr__\`
- \`__eq__\`
= Sorting needs @dataclass(order=True). The other three come by default.
## gap Give every hut its own empty list.
@dataclass
class Hut:
    name: str
    guests: list[str] = field(___)
+ default_factory=list
- default=[]
- list
- factory=[]
= default_factory is called for each new object. A plain [] would be shared, so dataclass forbids it.
## task
Write an Enum \`Status\` with \`OPEN = "open"\` and \`DONE = "done"\`.
Write a dataclass \`Task\` with \`title\` (str), \`hours\` (float, default 1.0), \`status\` (default \`Status.OPEN\`) and \`tags\` (list, default empty). An empty title or negative hours raises \`ValueError\`.
Write \`finish(task)\`: it returns a changed **copy** with the status DONE and leaves the old one alone.
Write \`open_hours(tasks)\`: the sum of the hours of all open tasks.
## start
= from dataclasses import dataclass, field, replace
= from enum import Enum
= 
~ class Status(Enum):
~     OPEN = "open"
~ 
~ @dataclass
~ class Task:
~     title: str
~     hours: float = 1.0
~ 
~ def finish(task):
~     return task
~ 
= print(Task("Carve"))
## done
from dataclasses import dataclass, field, replace
from enum import Enum

class Status(Enum):
    OPEN = "open"
    DONE = "done"

@dataclass
class Task:
    title: str
    hours: float = 1.0
    status: Status = Status.OPEN
    tags: list[str] = field(default_factory=list)

    def __post_init__(self):
        if not self.title or self.hours < 0:
            raise ValueError("A task needs a title and hours of 0 or more")

def finish(task):
    return replace(task, status=Status.DONE)

def open_hours(tasks):
    return sum(t.hours for t in tasks if t.status is Status.OPEN)

print(Task("Carve"), open_hours([Task("a", 2), finish(Task("b", 5))]))
## test Task has the right defaults
t = Task("Carve"); eq((t.title, t.hours, t.status, t.tags), ("Carve", 1.0, Status.OPEN, [])); eq(Task("a", 2), Task("a", 2))
## test two tasks do not share tags
a, b = Task("a"), Task("b"); a.tags.append("x"); eq(b.tags, [])
## test bad values raise ValueError
raises(ValueError, Task, ""); raises(ValueError, Task, "a", -1)
## test finish makes a copy
t = Task("a", 3); d = finish(t); eq((d.status, d.hours, t.status), (Status.DONE, 3, Status.OPEN)); eq(Status("done"), Status.DONE)
## test open_hours counts open tasks only
near(open_hours([Task("a", 2), Task("b", 0.5), finish(Task("c", 9))]), 2.5); eq(open_hours([]), 0)
## hint
\`tags: list[str] = field(default_factory=list)\`, and the checks go into \`__post_init__\`.
## hint
\`replace(task, status=Status.DONE)\` makes the copy.
## why
The dataclass writes the boring code, __post_init__ guards the rules, and the Enum allows only the two states that exist.

#> Interfaces: ABC and Protocol
The bridge does not care who crosses it, as long as they can walk.
## learn
Python cares about what an object can **do**, not what it is called. That is **duck typing**: if it walks like a duck and quacks like a duck, it is good enough.
An **abstract class** (\`ABC\` with \`@abstractmethod\`) is a promise with a check: you cannot make an object as long as a method is missing.
A \`Protocol\` describes only the shape. A class fits if it has the methods, without inheriting anything. Type checkers use it.
**Dependency injection** is a big word for a simple idea: hand an object the helpers it needs, instead of making them inside. Then you can put a fake one in for tests.
## demo
from abc import ABC, abstractmethod
from typing import Protocol

class Shape(ABC):
    @abstractmethod
    def area(self) -> float: ...

    def describe(self):
        return f"{type(self).__name__} with area {self.area():.1f}"

class Square(Shape):
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side ** 2

print(Square(3).describe())
try:
    Shape()
except TypeError as e:
    print(e)

class Speaker(Protocol):
    def speak(self) -> str: ...

class Parrot:                      # inherits nothing
    def speak(self):
        return "Hello"

def greet(s: Speaker):
    return s.speak()

print(greet(Parrot()))
## quiz What is the difference between an ABC and a Protocol?
+ With an ABC you inherit, with a Protocol it is enough to have the methods
- A Protocol is faster
- An ABC cannot have normal methods
- There is none
= The ABC is a family you join. The Protocol only describes what is needed.
## predict What does this print?
class Duck:
    def move(self):
        return "swim"
class Goat:
    def move(self):
        return "climb"

print([x.move() for x in (Duck(), Goat())])
+ ['swim', 'climb']
- An error
- ['climb', 'swim']
- [None, None]
= The classes are not related, but both have move(). That is all Python asks for.
## task
Write an abstract class \`Sender\` with the abstract method \`send(self, to, text)\`.
Write \`ListSender(Sender)\`: \`send\` adds the tuple \`(to, text)\` to its list \`sent\`.
Write a class \`Alarm(sender, people)\`. \`ring(text)\` sends \`ALARM: ...\` to all people through its sender and returns the number of messages. If one person raises an exception in the sender, the others still get theirs, and the failed one is not counted.
## start
= from abc import ABC, abstractmethod
= 
~ class Sender:
~     def send(self, to, text):
~         pass
~ 
~ class ListSender(Sender):
~     pass
~ 
~ class Alarm:
~     def __init__(self, sender, people):
~         self.sender = sender
~ 
~     def ring(self, text):
~         return 0
## done
from abc import ABC, abstractmethod

class Sender(ABC):
    @abstractmethod
    def send(self, to, text): ...

class ListSender(Sender):
    def __init__(self):
        self.sent = []

    def send(self, to, text):
        self.sent.append((to, text))

class Alarm:
    def __init__(self, sender, people):
        self.sender = sender
        self.people = people

    def ring(self, text):
        count = 0
        for person in self.people:
            try:
                self.sender.send(person, f"ALARM: {text}")
                count += 1
            except Exception as error:
                print(f"{person} was not reached: {error}")
        return count

box = ListSender()
print(Alarm(box, ["Mira", "Bo"]).ring("storm"), box.sent)
## test Sender cannot be made directly
raises(TypeError, Sender)
## test ListSender remembers the messages
s = ListSender(); s.send("a", "b"); eq(s.sent, [("a", "b")]); ok(isinstance(s, Sender), "ListSender is a Sender"); eq(ListSender().sent, [], "a new one")
## test the alarm reaches everybody
s = ListSender(); eq(Alarm(s, ["Mira", "Bo"]).ring("storm"), 2); eq(s.sent, [("Mira", "ALARM: storm"), ("Bo", "ALARM: storm")])
## test one failure does not stop the rest
class Bad:
    got = []
    def send(self, to, text):
        if to == "x": raise OSError("no signal")
        self.got.append(to)
eq(Alarm(Bad(), ["a", "x", "b"]).ring("t"), 2); eq(Bad.got, ["a", "b"])
## hint
\`class Sender(ABC):\` with \`@abstractmethod\` above \`send\`.
## hint
Put \`try\` and \`except\` inside the loop, around one send. Count after the send.
## why
Alarm does not know how messages travel. Tests give it a list, the real program gives it an e-mail sender, and Alarm stays the same.
## ask quiz What is good about giving \`Alarm\` its sender from outside?
+ A test can use a list, and the real program can use e-mail
- The alarm rings faster
- Then \`Alarm\` does not need \`__init__\`
- It saves memory
= Alarm only needs something with a send method. This is dependency injection.
## ask bug In this version one person without signal stops the alarm for all after them. Which line is in the wrong place?
def ring(self, text):
    count = 0
>>     try:
        for person in self.people:
            self.sender.send(person, text)
            count += 1
    except Exception as error:
        print(error)
    return count
= The try is around the whole loop, so the first error ends the loop. It belongs inside, around one send.
## ask quiz What happens with \`Sender()\`?
+ A TypeError, because \`send\` is abstract
- You get an empty sender
- It returns \`None\`
- It calls \`ListSender\`
= A class with an abstract method cannot make objects. Only subclasses that write the method can.

#> The village shop
The village opens a shop. Prices, discounts, stock and receipts must work together without chaos.
## learn
Good design means small classes with one job each, and a clear direction of who knows whom.
**SOLID** in short: one reason to change for each class; add new behaviour with new classes instead of new ifs; subclasses must work wherever the parent works; small interfaces; depend on what something can do, not on one special class.
A **strategy** is a piece of behaviour that you can swap. In Python this is often just a function.
Write the simplest thing first. Patterns are answers to problems, not decoration.
## demo
from dataclasses import dataclass

@dataclass(frozen=True)
class Item:
    name: str
    cents: int

def no_discount(total):
    return total

def ten_percent(total):
    return total * 90 // 100

def checkout(items, discount=no_discount):    # the strategy is a function
    return discount(sum(i.cents for i in items))

basket = [Item("rope", 2000), Item("lamp", 500)]
print(checkout(basket), checkout(basket, ten_percent))
## quiz The shop gets a new kind of discount every month. What is the best design?
+ Each discount is a function or small class that is handed to the shop
- One function with a new elif every month
- A copy of the shop class for every discount
- The discount is typed in by hand
= New behaviour arrives as a new piece, and tested code stays untouched. This is the open/closed idea in SOLID.
## order Build a safe purchase.
check that all items are in stock
work out the price with the discount
take the items out of the stock
return the receipt
= All checks come before the first change. If something is missing, nothing has happened yet.
## task
Write a dataclass \`Item(name, cents)\` that cannot change, an exception \`OutOfStock\`, and a class \`Shop(stock)\`. \`stock\` is a dictionary from \`Item\` to number.
\`shop.buy(wanted, discount=None)\`: \`wanted\` is a dictionary from item **name** to number. It returns a dictionary \`{"lines": [("rope", 2, 4000)], "total": 4000}\`. Lines are in the order of \`wanted\`, and the total goes through \`discount(total)\` if one is given.
If a name is unknown or there are too few, raise \`OutOfStock\` with the name in the message and change **nothing**. Otherwise reduce the stock.
\`shop.left(name)\` gives the number in stock, 0 for unknown names.
## start
= from dataclasses import dataclass
= 
~ @dataclass
~ class Item:
~     name: str
~     cents: int
~ 
~ class OutOfStock(Exception):
~     pass
~ 
~ class Shop:
~     def __init__(self, stock):
~         self.stock = stock
~ 
~     def left(self, name):
~         return 0
~ 
~     def buy(self, wanted, discount=None):
~         return {"lines": [], "total": 0}
## done
from dataclasses import dataclass

@dataclass(frozen=True)
class Item:
    name: str
    cents: int

class OutOfStock(Exception):
    """The shop does not have enough of an item."""

class Shop:
    def __init__(self, stock):
        self._items = {item.name: item for item in stock}
        self._left = {item.name: n for item, n in stock.items()}

    def left(self, name):
        return self._left.get(name, 0)

    def buy(self, wanted, discount=None):
        for name, n in wanted.items():
            if self.left(name) < n:
                raise OutOfStock(f"Not enough {name}: {self.left(name)} left")
        lines = [(name, n, self._items[name].cents * n) for name, n in wanted.items()]
        total = sum(cents for _, _, cents in lines)
        for name, n in wanted.items():
            self._left[name] -= n
        return {"lines": lines, "total": discount(total) if discount else total}

shop = Shop({Item("rope", 2000): 3, Item("lamp", 500): 1})
print(shop.buy({"rope": 2, "lamp": 1}), shop.left("rope"))
## test buying gives lines and total
s = Shop({Item("rope", 2000): 3, Item("lamp", 500): 1}); eq(s.buy({"lamp": 1, "rope": 2}), {"lines": [("lamp", 1, 500), ("rope", 2, 4000)], "total": 4500}); eq((s.left("rope"), s.left("lamp"), s.left("x")), (1, 0, 0), "what is left")
## test a discount changes the total
s = Shop({Item("rope", 2000): 3}); eq(s.buy({"rope": 1}, lambda t: t // 2)["total"], 1000)
## test if one item is missing, nothing changes
s = Shop({Item("rope", 2000): 3, Item("lamp", 500): 1}); e = raises(OutOfStock, s.buy, {"rope": 2, "lamp": 2}); ok("lamp" in str(e), "The message should name the item"); eq((s.left("rope"), s.left("lamp")), (3, 1), "the stock"); raises(OutOfStock, s.buy, {"boat": 1})
## test items cannot change
def change(): Item("a", 1).cents = 0
raises(Exception, change)
## hint
Go through \`wanted\` twice: first only check, then change.
## hint
Two dictionaries by name help: one with the items, one with the numbers.
## why
The check loop runs completely before the change loop, so a purchase happens fully or not at all. The discount is a function from outside, and the shop never has to know which one.
## ask quiz Why does \`buy\` go through \`wanted\` first only to check?
+ If one item is missing, nothing has been changed yet
- To sort the items
- To make the code faster
- Dictionaries must be read twice
= All or nothing: the stock is only touched when every check has passed.
## ask predict What does this print at the end?
s = Shop({Item("rope", 2000): 3})
print(s.buy({"rope": 1}, lambda t: t - 500)["total"], s.left("rope"))
+ 1500 2
- 2000 2
- 1500 3
- 500 2
= The discount is a function that gets the total of 2000. One rope is gone from the stock.
## ask quiz Why can an \`Item\` be a key in the dictionary \`stock\`?
+ It is a frozen dataclass, so it can be hashed
- Every object can be changed into a key
- It has a name
- Its price is a whole number
= A normal dataclass with == is not hashable, because its content could change. \`frozen=True\` makes it safe.
`,"./worlds/6.md":`#> Windmill Ridge
topic: Iterators, generators and decorators
color: #7a5d00

#> Iterators
The sails turn, and with every turn exactly one sack comes out. Never all at once.
## learn
Anything you can put into a \`for\` loop is **iterable**. Behind the scenes, \`iter(x)\` gives an **iterator**, and \`next(it)\` gives the next item until \`StopIteration\` says "no more".
An iterator can be used **once**. A list gives a new iterator each time, but \`zip\`, \`map\`, \`enumerate\` and open files are iterators already.
Your own class becomes iterable with \`__iter__\` that returns an iterator. An iterator has \`__next__\`, and \`__iter__\` that returns itself.
\`next(it, None)\` gives None instead of an error at the end.
## demo
sacks = ["wheat", "rye"]
it = iter(sacks)
print(next(it), next(it), next(it, "empty"))

class Countdown:
    def __init__(self, start):
        self.now = start
    def __iter__(self):
        return self
    def __next__(self):
        if self.now <= 0:
            raise StopIteration
        self.now -= 1
        return self.now + 1

print(list(Countdown(3)))

pairs = zip("ab", [1, 2])
print(list(pairs), list(pairs))      # empty the second time
## predict What does this print?
m = map(str, [1, 2, 3])
print(len(list(m)), len(list(m)))
+ 3 0
- 3 3
- 6 6
- An error
= The first list uses the iterator up. The second one gets nothing.
## quiz What does a \`for\` loop do when \`next\` raises StopIteration?
+ It ends quietly
- It shows the error
- It starts again
- It waits
= StopIteration is the normal sign for the end. The loop catches it for you.
## task
Write a class \`Pages(items, size)\`. A loop over it gives lists with up to \`size\` items: \`list(Pages([1, 2, 3, 4, 5], 2))\` is \`[[1, 2], [3, 4], [5]]\`.
It must be possible to loop over the same object several times, even nested. \`len(pages)\` is the number of pages.
## start
~ class Pages:
~     def __init__(self, items, size):
~         self.items, self.size = items, size
~ 
~     def __iter__(self):
~         return iter(self.items)
~ 
= print(list(Pages([1, 2, 3, 4, 5], 2)))
## done
class Pages:
    def __init__(self, items, size):
        self.items, self.size = items, size

    def __len__(self):
        return -(-len(self.items) // self.size)

    def __iter__(self):
        for start in range(0, len(self.items), self.size):
            yield self.items[start:start + self.size]

print(list(Pages([1, 2, 3, 4, 5], 2)))
## test it gives pages
eq(list(Pages([1, 2, 3, 4, 5], 2)), [[1, 2], [3, 4], [5]]); eq(list(Pages([], 3)), [])
## test it can be used again, also nested
p = Pages([1, 2, 3], 2); eq(list(p), list(p)); eq([(a, b) for a in p for b in p], [([1, 2], [1, 2]), ([1, 2], [3]), ([3], [1, 2]), ([3], [3])])
## test len counts the pages
eq([len(Pages(list(range(n)), 3)) for n in (0, 1, 3, 4)], [0, 1, 1, 2])
## hint
\`__iter__\` must give a **new** iterator each time. Keep no position in \`self\`.
## hint
\`range(0, len(items), size)\` gives the start of each page. In \`__iter__\` you can \`yield self.items[start:start + self.size]\`.
## why
Every call of __iter__ starts fresh, so two loops cannot disturb each other. -(-a // b) divides and rounds up.

#> Generators
The mill grinds only when somebody holds a sack under it.
## learn
A function with \`yield\` is a **generator**. Calling it runs nothing yet. Each \`next\` runs it to the next \`yield\`, gives the value and pauses there, with all local names kept.
So you can work with endless rows or giant files while only one item is in memory. This is called **lazy**.
\`yield from other\` passes on everything from another iterable.
Generators can be put in a chain like a pipeline: read, then filter, then change. Nothing runs until somebody asks for a result.
\`itertools.islice(gen, 5)\` takes the first five.
## demo
from itertools import islice

def numbers():
    n = 1
    while True:              # endless, and that is fine
        print("  making", n)
        yield n
        n += 1

def squares(source):
    for x in source:
        yield x * x

lazy = squares(numbers())
print("nothing has run yet")
print(list(islice(lazy, 3)))
## predict What does this print?
def g():
    yield 1
    yield 2
    return 3

print(list(g()))
+ [1, 2]
- [1, 2, 3]
- [3]
- 3
= Only yield gives items. return ends the generator, and its value is not a part of the list.
## bug Which line loads the whole file into memory?
def errors(path):
    with open(path) as f:
>>         for line in f.readlines():
            if "ERROR" in line:
                yield line
= readlines makes a list with all lines. for line in f takes one line at a time.
## task
Write three generators:
\`read(lines)\`: gives each line without spaces at the ends and skips empty ones.
\`running_mean(numbers)\`: after each number, gives the average of all numbers so far.
\`until(items, stop)\`: gives the items until one is equal to \`stop\`. That one and all after it are left out, and nothing after it may be asked for.
## start
~ def read(lines):
~     return [line.strip() for line in lines]
~ 
~ def running_mean(numbers):
~     yield 0
~ 
~ def until(items, stop):
~     yield from items
~ 
= print(list(read([" 4 ", "", "8"])))
## done
def read(lines):
    for line in lines:
        line = line.strip()
        if line:
            yield line

def running_mean(numbers):
    total = 0
    for count, n in enumerate(numbers, start=1):
        total += n
        yield total / count

def until(items, stop):
    for item in items:
        if item == stop:
            return
        yield item

print(list(read([" 4 ", "", "8"])))
print(list(running_mean([4, 8, 0])))
## test read cleans the lines
eq(list(read([" 4 ", "", "8\\n", "  "])), ["4", "8"])
## test running_mean gives the average so far
eq(list(running_mean([4, 8, 0])), [4, 6, 4]); eq(list(running_mean([])), [])
## test until stops at the right place
eq(list(until("abcabc", "c")), ["a", "b"]); src_it = iter([1, 2, 9, 3]); list(until(src_it, 9)); eq(next(src_it), 3, "the next item that is left")
## test all three are lazy
def endless():
    for n in range(1, 1000): yield n
    raise AssertionError("This generator asks for everything at once. It should take one item at a time")
eq([next(running_mean(endless())), next(until(endless(), 5)), next(read(str(x) for x in endless()))], [1, 1, "1"])
## hint
Use \`yield\` inside a \`for\` loop. A list or \`sum\` would try to use up everything.
## hint
For the mean, keep \`total\` and count along with \`enumerate(numbers, start=1)\`.
## why
Each generator holds only one item (or one sum) at a time. That is why all of them work with endless data.

#> itertools and collections
The miller's cupboard is full of tools. Whoever knows it does not have to carve them again.
## learn
\`collections\`: \`Counter\` counts, \`defaultdict\` makes missing values, \`deque\` is fast at **both** ends (a list is slow at the front), \`namedtuple\` gives names to tuple places.
\`itertools\`: \`chain(a, b)\` puts rows after each other, \`groupby\` groups **neighbours** (sort first!), \`product\` all combinations, \`permutations\`, \`combinations\`, \`accumulate\` running sums, \`pairwise\` neighbours in pairs, \`batched(x, n)\` packs of n.
\`heapq.nlargest(3, items)\` finds the top three without sorting everything. \`bisect\` finds a place in a sorted list.
Look here before you write a complicated loop.
## demo
from collections import Counter, deque
from itertools import groupby, pairwise, combinations, accumulate, batched
import heapq

last = deque(maxlen=3)
for n in range(6):
    last.append(n)
print(last)

words = sorted(["ant", "bee", "asp", "bat", "cow"])
for letter, group in groupby(words, key=lambda w: w[0]):
    print(letter, list(group))

print(list(pairwise([1, 4, 9])), list(accumulate([1, 2, 3])))
print(list(combinations("ABC", 2)))
print(list(batched("abcde", 2)), heapq.nlargest(2, [5, 1, 9, 7]))
print(Counter("aab") - Counter("ab"))
## quiz A queue has a million entries, and you always take from the front. Which one is right?
+ \`deque\` with \`popleft()\`
- \`list\` with \`pop(0)\`
- \`set\`
- \`tuple\`
= pop(0) moves all other items one place each time. A deque takes from the front at once.
## predict What does this print?
from itertools import groupby
print([k for k, g in groupby("aabba")])
+ ['a', 'b', 'a']
- ['a', 'b']
- ['aa', 'bb', 'a']
- ['a', 'a', 'b', 'b', 'a']
= groupby only joins neighbours. The last a starts a new group. Sort first if you want one group for each letter.
## task
Write these three functions with tools from the standard library:
\`squeeze(text)\`: packs repeated letters: \`"aaabcc"\` becomes \`[("a", 3), ("b", 1), ("c", 2)]\`.
\`biggest_jump(heights)\`: the biggest difference (always positive) between two neighbours, 0 if there are fewer than two.
\`moving_sum(numbers, n)\`: a list with the sum of the last \`n\` numbers at each place from the n-th on: \`moving_sum([1, 2, 3, 4], 2)\` is \`[3, 5, 7]\`.
## start
= from collections import deque
= from itertools import groupby, pairwise
= 
~ def squeeze(text):
~     return []
~ 
~ def biggest_jump(heights):
~     return 0
~ 
~ def moving_sum(numbers, n):
~     return [sum(numbers)]
~ 
= print(moving_sum([1, 2, 3, 4], 2))
## done
from collections import deque
from itertools import groupby, pairwise

def squeeze(text):
    return [(letter, len(list(group))) for letter, group in groupby(text)]

def biggest_jump(heights):
    return max((abs(b - a) for a, b in pairwise(heights)), default=0)

def moving_sum(numbers, n):
    window = deque(maxlen=n)
    result = []
    for x in numbers:
        window.append(x)
        if len(window) == n:
            result.append(sum(window))
    return result

print(squeeze("aaabcc"), biggest_jump([5, 9, 1]), moving_sum([1, 2, 3, 4], 2))
## test squeeze counts neighbours
eq(squeeze("aaabcc"), [("a", 3), ("b", 1), ("c", 2)]); eq(squeeze("aba"), [("a", 1), ("b", 1), ("a", 1)]); eq(squeeze(""), [])
## test biggest_jump finds the biggest step
eq(biggest_jump([5, 9, 1]), 8); eq(biggest_jump([7]), 0)
## test moving_sum adds a window
eq(moving_sum([1, 2, 3, 4], 2), [3, 5, 7]); eq(moving_sum([1, 2], 3), []); eq(moving_sum(iter([5, 5, 5]), 3), [15])
## hint
A group from \`groupby\` is an iterator. \`len(list(group))\` counts it.
## hint
\`deque(maxlen=n)\` throws the oldest number out by itself. Add up when it is full.
## why
groupby, pairwise and deque each take over the part of the loop where mistakes like to hide: the edges.

#> Decorators
The miller hangs a bell on every door. The doors stay the same, but now they ring.
## learn
A **decorator** is a function that takes a function and returns a new one with something extra. \`@timer\` above \`def work\` means \`work = timer(work)\`.
Inside, a \`wrapper(*args, **kwargs)\` does something before and after, and passes the result on. Do not forget \`return\`.
\`@functools.wraps(func)\` keeps the name and the docstring of the old function.
A decorator with a setting, \`@retry(times=3)\`, needs one more level: a function that returns the decorator.
You know some already: \`@property\`, \`@dataclass\`, \`@cache\`. Web frameworks use them for addresses: \`@app.get("/huts")\`.
## demo
import functools, time

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.perf_counter() - start:.1f} s")
        return result
    return wrapper

@timer
def grind(sacks):
    """Grinds some sacks."""
    time.sleep(sacks * 0.5)
    return sacks * 40

print(grind(3))
print(grind.__name__, "-", grind.__doc__)
## predict What does this print?
def loud(f):
    def wrapper():
        return f().upper()
    return wrapper

@loud
def hi():
    return "hi"

print(hi())
+ HI
- hi
- None
- An error
= hi is now the wrapper. It calls the old function and makes the result big.
## bug Which line makes every decorated function return None?
def log(func):
    def wrapper(*args, **kwargs):
        print("calling", func.__name__)
>>         func(*args, **kwargs)
    return wrapper
= The result is thrown away. It must be return func(*args, **kwargs).
## task
Write a decorator \`retry(times, on=Exception)\`. A decorated function is tried again if it raises an exception of the kind \`on\`, up to \`times\` tries in total. After the last try, the exception goes through. Other kinds of exceptions go through at once.
Between two tries wait with \`time.sleep\`: 1 second, then 2, then 4, and so on. Do not wait after the last try.
Name and docstring must stay.
## start
= import functools, time
= 
~ def retry(times, on=Exception):
~     def decorator(func):
~         def wrapper(*args, **kwargs):
~             return func(*args, **kwargs)
~         return wrapper
~     return decorator
~ 
= @retry(3)
= def fetch():
=     """Gets the weather."""
=     return "sunny"
= 
= print(fetch())
## done
import functools, time

def retry(times, on=Exception):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except on:
                    if attempt == times:
                        raise
                    time.sleep(2 ** (attempt - 1))
        return wrapper
    return decorator

@retry(3)
def fetch():
    """Gets the weather."""
    return "sunny"

print(fetch())
## test it tries again until it works
n = []
@retry(3)
def shaky(x, y=0):
    n.append(1)
    if len(n) < 3: raise OSError("no")
    return x + y
eq(shaky(1, y=2), 3); eq(len(n), 3, "the number of tries")
## test after the last try the error goes through
n2 = []
@retry(2)
def broken(): n2.append(1); raise ValueError("still bad")
eq(str(raises(ValueError, broken)), "still bad"); eq(len(n2), 2, "the number of tries")
## test other errors go through at once
n3 = []
@retry(5, on=OSError)
def wrong(): n3.append(1); raise KeyError("x")
raises(KeyError, wrong); eq(len(n3), 1, "the number of tries")
## test it waits 1, 2, 4 seconds and not at the end
@retry(4)
def never(): raise OSError()
def go():
    try: never()
    except OSError: pass
near(took(go), 7, "the waiting time", by=.01)
## test the name and the docstring stay
eq((fetch.__name__, fetch.__doc__), ("fetch", "Gets the weather."))
## hint
Three levels: \`retry\` gets the settings, \`decorator\` gets the function, \`wrapper\` gets the call. Put \`@functools.wraps(func)\` above the wrapper.
## hint
In \`except on:\`, use a bare \`raise\` if it was the last try, otherwise \`time.sleep(2 ** (attempt - 1))\`.
## why
return inside the loop ends it on success. A bare raise passes on the original error with its traceback. Doubling the wait is called exponential backoff and is kind to busy servers.

#> Context managers
Whoever opens the mill in the morning must close it in the evening, even if it burns in between.
## learn
\`with\` guarantees that the cleanup runs. You know it from files. It also fits database transactions, locks, timers and temporary settings.
A class needs \`__enter__\` (its result goes to the name after \`as\`) and \`__exit__(self, kind, error, trace)\`. If \`__exit__\` returns True, the exception is swallowed. Usually it should not.
Shorter: \`@contextmanager\` from \`contextlib\` on a generator. Everything before \`yield\` is the start, everything after is the end. Put the \`yield\` into \`try\` and \`finally\`.
\`contextlib.suppress(FileNotFoundError)\` ignores one kind of error on purpose.
## demo
from contextlib import contextmanager, suppress
import time

@contextmanager
def timer(name):
    start = time.perf_counter()
    try:
        yield
    finally:
        print(f"{name}: {time.perf_counter() - start:.1f} s")

with timer("grind"):
    time.sleep(2)

class Door:
    def __enter__(self):
        print("open")
        return self
    def __exit__(self, kind, error, trace):
        print("closed", kind.__name__ if kind else "")

with suppress(ValueError):
    with Door():
        raise ValueError("fire")
## order Write a context manager with a generator.
@contextmanager
def borrowed(tool):
    tool.take()
    try:
        yield tool
    finally:
        tool.give_back()
= Take first, then yield inside try. finally runs even if the block raises an error.
## quiz What happens after \`with open("a.txt") as f:\` if an error is raised in the block?
+ The file is closed and the error goes on
- The file stays open
- The error disappears
- The block runs again
= __exit__ of the file closes it and returns nothing, so the exception continues.
## task
Write two context managers with \`@contextmanager\`:
\`changed(settings, **new)\`: changes a dictionary for the block and afterwards puts everything back as it was, also after an error. Keys that were new must be gone again.
\`transaction(items)\`: \`items\` is a list. The block may change it freely. If an exception is raised, the list gets its old content back and the exception goes on. Without an error, the changes stay.
Both must work with the same dictionary or list object, not with a copy.
## start
= from contextlib import contextmanager
= 
~ @contextmanager
~ def changed(settings, **new):
~     settings.update(new)
~     yield settings
~ 
~ @contextmanager
~ def transaction(items):
~     yield items
## done
from contextlib import contextmanager

@contextmanager
def changed(settings, **new):
    old = dict(settings)
    settings.update(new)
    try:
        yield settings
    finally:
        settings.clear()
        settings.update(old)

@contextmanager
def transaction(items):
    old = list(items)
    try:
        yield items
    except BaseException:
        items[:] = old
        raise

s = {"speed": 1}
with changed(s, speed=9, light=True):
    print(s)
print(s)
## test settings change and come back
s = {"speed": 1}
with changed(s, speed=9, light=True) as inner: eq(s, {"speed": 9, "light": True}, "inside"); ok(inner is s, "yield the same dictionary")
eq(s, {"speed": 1}, "afterwards")
## test settings come back after an error too
s = {"a": 1}
def bad():
    with changed(s, a=2, b=3): raise RuntimeError("x")
raises(RuntimeError, bad); eq(s, {"a": 1})
## test a transaction keeps the changes
l = [1, 2]
with transaction(l) as t: t.append(3)
eq(l, [1, 2, 3])
## test a failed transaction brings the old list back
l = [1, 2]; same = l
def fail():
    with transaction(l) as t: t.clear(); t.append(9); raise ValueError("x")
raises(ValueError, fail); eq(l, [1, 2]); ok(same is l, "It must be the same list")
## hint
Remember the old content first with \`dict(settings)\` or \`list(items)\`.
## hint
\`items[:] = old\` changes the content of the same list. For the settings use \`finally\`, for the transaction \`except\` with a bare \`raise\`.
## why
finally always runs, except only after an error. That is the whole difference between "always put back" and "only put back if it failed".
## ask quiz Why does \`changed\` use \`finally\`?
+ The settings must come back with and without an error
- It is faster than \`except\`
- \`yield\` is only allowed there
- It hides the error
= finally always runs. The error itself still goes on to the caller.
## ask bug This version brings back a list, but the caller does not see it. Which line is the reason?
old = list(items)
try:
    yield items
except BaseException:
>>     items = old
    raise
= This only gives the local name a new list. \`items[:] = old\` changes the content of the list that the caller has.
## ask quiz What would be different if \`transaction\` had \`finally\` in the place of \`except\`?
+ The changes would be lost even if all went well
- Nothing
- Errors would disappear
- The list would be copied twice
= A transaction only goes back after an error. finally would go back every time.

#> Matching and modern Python
New sails on an old mill: some words of the language are young and save a lot of work.
## learn
\`match value:\` compares with patterns: fixed values, lists \`[first, *rest]\`, dictionaries \`{"type": "move", "to": place}\`, classes \`Point(x=0)\`. It takes the value apart at the same time. \`case _:\` is the rest, \`case x if x > 5:\` adds a condition, \`"a" | "b"\` means either.
The **walrus** \`:=\` gives a name inside an expression: \`if (m := re.search(...)):\`.
\`a, *b = items\`, \`{**a, **b}\`, \`print(f"{x = }")\`, and \`/\` and \`*\` in parameter lists are worth knowing too.
Python 3.14 has **t-strings**: \`t"Hello {name}"\` keeps text and values apart, so that a library can make the values safe.
## demo
def act(command):
    match command.split():
        case ["go", ("north" | "south") as way]:
            return f"walking {way}"
        case ["take", item, *more]:
            return f"taking {item} and {len(more)} more"
        case []:
            return "say something"
        case _:
            return "what?"

for text in ["go north", "go up", "take rope lamp map", ""]:
    print(act(text))

event = {"type": "click", "pos": (3, 4), "extra": 1}
match event:
    case {"type": "click", "pos": (x, y)} if x < 10:
        print("left side at", x, y)

if (n := len("windmill")) > 5:
    print(n, "letters")
## predict What does this print?
def f(x):
    match x:
        case 0:
            return "zero"
        case int():
            return "number"
        case [a, b]:
            return "pair"
        case _:
            return "other"

print(f(7), f([1, 2]), f([1]))
+ number pair other
- number pair pair
- zero pair other
- other pair other
= 7 is an int. [1, 2] has exactly two items. [1] fits nothing before _.
## gap Look up and test in one line.
if (user := users.get("mira")) ___:
    print(user["name"])
+ is not None
- := None
- == True
- exists
= The walrus stores the result, and the comparison then checks it.
## task
Write \`area(shape)\` with \`match\`. A shape is a dictionary:
\`{"kind": "circle", "r": 2}\` gives 3.14159... times r squared (\`math.pi\`), \`{"kind": "rect", "w": 2, "h": 3}\` gives w times h, \`{"kind": "rect", "side": 4}\` is a square, \`{"kind": "group", "parts": [...]}\` is the sum of its parts.
Anything else, also negative sizes, raises \`ValueError\`. Extra keys do not matter.
## start
= import math
= 
~ def area(shape):
~     match shape:
~         case {"kind": "circle", "r": r}:
~             return 0
~         case _:
~             return None
~ 
= print(area({"kind": "circle", "r": 2}))
## done
import math

def area(shape):
    match shape:
        case {"kind": "circle", "r": r} if r >= 0:
            return math.pi * r ** 2
        case {"kind": "rect", "w": w, "h": h} if w >= 0 and h >= 0:
            return w * h
        case {"kind": "rect", "side": side} if side >= 0:
            return side ** 2
        case {"kind": "group", "parts": [*parts]}:
            return sum(area(p) for p in parts)
        case _:
            raise ValueError(f"Unknown shape: {shape}")

print(area({"kind": "circle", "r": 2}))
## test circles and rectangles work
near(area({"kind": "circle", "r": 2}), 12.566370614); eq(area({"kind": "rect", "w": 2, "h": 3, "colour": "red"}), 6); eq(area({"kind": "rect", "side": 4}), 16)
## test groups add up their parts
eq(area({"kind": "group", "parts": [{"kind": "rect", "side": 2}, {"kind": "group", "parts": [{"kind": "rect", "w": 1, "h": 5}]}]}), 9); eq(area({"kind": "group", "parts": []}), 0)
## test anything else raises ValueError
for bad in [{"kind": "star"}, {"kind": "circle", "r": -1}, {"kind": "rect", "w": 2, "h": -2}, {}, "circle"]: raises(ValueError, area, bad)
## test it uses match
ok(uses("Match"), "Solve it with match and case")
## hint
A condition goes behind the pattern: \`case {"kind": "circle", "r": r} if r >= 0:\`.
## hint
The group calls \`area\` for each part. The last \`case _:\` raises the error.
## why
Each case shows the shape of the data it handles and gives names to the parts in the same line. Dictionary patterns ignore extra keys.

#> The data mill
Tons of grain, one small mill. Only a chain of small steps can do it.
## learn
A **pipeline** of generators is how Python handles data that does not fit into memory. Each step takes an iterable and gives one.
Every step does one thing, so you can test it alone and put the steps in a new order.
Decorators can collect functions, too: a **registry**. \`@step\` puts the function into a list, and the program later runs them all. pytest and web frameworks work like this.
## demo
steps = []

def step(func):
    steps.append(func)
    return func            # the function itself stays as it is

@step
def clean(rows):
    return (r.strip() for r in rows)

@step
def numbers(rows):
    return (int(r) for r in rows if r.isdigit())

data = [" 4", "x", "8 "]
for s in steps:
    data = s(data)
print([s.__name__ for s in steps], list(data))
## quiz A 50 GB file goes through \`read\`, \`parse\` and \`total\`, all generators. How much memory is needed?
+ About one line at a time
- 50 GB
- 150 GB
- It depends on the number of steps
= Each step holds only the item it is working on. The rows flow through one by one.
## predict What does this print?
gen = (n * n for n in range(4))
print(sum(gen), sum(gen))
+ 14 0
- 14 14
- 30 0
- An error
= 0 + 1 + 4 + 9 is 14. After that the generator is used up and the second sum is 0.
## task
Write a class \`Pipeline\`. \`@pipe.step\` as a decorator adds a generator function, and the function itself stays usable. \`pipe.run(source)\` sends the source through all steps in order and gives a lazy result. \`pipe.names\` is the list of step names.
Then make \`mill = Pipeline()\` with these three steps in this order:
\`parse\`: turns lines like \`wheat;40\` into tuples \`("wheat", 40)\`, and skips lines that do not fit (wrong number of parts, or no whole number).
\`heavy\`: lets only sacks of 20 and more through.
\`total\`: gives after each sack \`(name, sum so far)\`.
## start
~ class Pipeline:
~     def __init__(self):
~         self.steps = []
~ 
~     def step(self, func):
~         return func
~ 
~     def run(self, source):
~         return source
~ 
= mill = Pipeline()
= 
~ @mill.step
~ def parse(lines):
~     for line in lines:
~         yield tuple(line.split(";"))
~ 
= print(list(mill.run(["wheat;40", "bad", "rye;5", "oat;20"])))
## done
class Pipeline:
    def __init__(self):
        self.steps = []

    @property
    def names(self):
        return [s.__name__ for s in self.steps]

    def step(self, func):
        self.steps.append(func)
        return func

    def run(self, source):
        for s in self.steps:
            source = s(source)
        return source

mill = Pipeline()

@mill.step
def parse(lines):
    for line in lines:
        try:
            name, weight = line.strip().split(";")
            yield name, int(weight)
        except ValueError:
            continue

@mill.step
def heavy(sacks):
    return (s for s in sacks if s[1] >= 20)

@mill.step
def total(sacks):
    so_far = 0
    for name, weight in sacks:
        so_far += weight
        yield name, so_far

print(list(mill.run(["wheat;40", "bad", "rye;5", "oat;20"])))
## test the mill gives names with running sums
eq(list(mill.run(["wheat;40", "bad", "rye;5", "oat;20"])), [("wheat", 40), ("oat", 60)]); eq(mill.names, ["parse", "heavy", "total"])
## test lines that do not fit are skipped
eq(list(parse(["a;1;2", "b;x", "", "c;7"])), [("c", 7)])
## test steps can be used alone
eq(list(heavy([("a", 19), ("b", 20)])), [("b", 20)])
## test the result is lazy
def endless():
    for _ in range(1000): yield "wheat;25"
    raise AssertionError("A step asks for everything at once. It should take one item at a time")
r = iter(mill.run(endless())); eq([next(r), next(r)], [("wheat", 25), ("wheat", 50)])
## test pipelines are separate and empty ones change nothing
p = Pipeline(); eq(p.names, []); eq(list(p.run([1, 2])), [1, 2])
## hint
\`step\` puts the function into \`self.steps\` and returns it. \`run\` loops: \`source = s(source)\`.
## hint
\`name, weight = line.split(";")\` raises a ValueError if there are not exactly two parts, and so does \`int("x")\`. One \`except ValueError\` handles both.
## why
run only connects the steps, and nothing is calculated until somebody asks for a result. Unpacking and int raise the same kind of error, so one except covers all broken lines.
## ask quiz When does \`parse\` read the first line?
+ When somebody asks the result for its first item
- When \`mill\` is made
- As soon as \`run\` is called
- When \`@mill.step\` runs
= All steps are generators. \`run\` only connects them.
## ask predict What does this print at the end?
print(list(mill.run(["a;30", "b;10", "c;x", "d;20"])))
+ [('a', 30), ('d', 50)]
- [('a', 30), ('b', 40), ('d', 60)]
- [('a', 30), ('d', 20)]
- An error
= b is too light and c is broken. The sum goes on with d: 30 + 20.
## ask quiz Why does \`step\` return \`func\` at the end?
+ Without it the name \`parse\` would be \`None\` afterwards
- It starts the function
- The list needs it
- It makes the function lazy
= \`@mill.step\` means \`parse = mill.step(parse)\`. What step returns is what the name gets.
`,"./worlds/7.md":`#> Lantern Watch
topic: Types, tests and clean code
color: #8a4b1f

#> Type hints
The watch writes a label on every lantern: what goes in, and what comes out.
## learn
\`def light(name: str, hours: float = 1.0) -> bool:\` tells readers and tools which types you mean. Python itself does **not** check them while running.
Tools do: your editor, \`mypy\`, \`pyright\` or \`ty\` find mistakes before the program runs.
Common ones: \`list[int]\`, \`dict[str, float]\`, \`tuple[int, int]\`, \`str | None\` (may be None), \`Callable[[int], str]\` (a function), \`Iterable[str]\`, \`Any\` (no check).
Be generous with what you take (\`Iterable\`), and exact with what you return (\`list\`).
## demo
from collections.abc import Callable, Iterable

def longest(names: Iterable[str]) -> str | None:
    return max(names, key=len, default=None)

def apply(f: Callable[[int], int], n: int) -> int:
    return f(n)

print(longest(["Bo", "Mira"]), longest([]))
print(apply(lambda x: x + 1, 4))

def double(n: int) -> int:
    return n * 2

print(double("ha"))            # Python does not stop you, mypy would
print(double.__annotations__)
## quiz What happens if you call \`def f(n: int)\` with a text?
+ Python runs it anyway, a type checker complains
- Python raises a TypeError at once
- The text becomes a number
- The function returns None
= Hints are information. They cost nothing at run time, and tools like mypy check them.
## gap The function may find nothing.
def find(name: str) -> User ___:
    return users.get(name)
+ | None
- or None
- ?
- & None
= User | None means: a User or None. The checker then forces callers to handle None.
## task
Add type hints to all three functions. Do not change what they do.
\`average\`: takes a list of floats, returns a float, or None if the list is empty.
\`group\`: takes any iterable of texts, returns a dictionary from text to a list of texts.
\`twice\`: takes a function from int to int, and returns such a function.
## start
= from collections.abc import Callable, Iterable
= 
~ def average(numbers):
~     return sum(numbers) / len(numbers) if numbers else None
~ 
~ def group(words):
~     result = {}
~     for w in words:
~         result.setdefault(w[0], []).append(w)
~     return result
~ 
~ def twice(f):
~     return lambda n: f(f(n))
~ 
= print(average([1.0, 2.0]), group(["ab", "ac", "b"]))
## done
from collections.abc import Callable, Iterable

def average(numbers: list[float]) -> float | None:
    return sum(numbers) / len(numbers) if numbers else None

def group(words: Iterable[str]) -> dict[str, list[str]]:
    result: dict[str, list[str]] = {}
    for w in words:
        result.setdefault(w[0], []).append(w)
    return result

def twice(f: Callable[[int], int]) -> Callable[[int], int]:
    return lambda n: f(f(n))

print(average([1.0, 2.0]), group(["ab", "ac", "b"]))
## test average has the right hints
import typing; h = typing.get_type_hints(average); eq(h.get("numbers"), list[float], "numbers"); eq(h.get("return"), float | None, "the result")
## test group has the right hints
import typing; h = typing.get_type_hints(group); eq(h.get("words"), Iterable[str], "words"); eq(h.get("return"), dict[str, list[str]], "the result")
## test twice has the right hints
import typing; from collections.abc import Callable as C; h = typing.get_type_hints(twice); eq(h.get("f"), C[[int], int], "f"); eq(h.get("return"), C[[int], int], "the result")
## test the functions still work
eq((average([]), average([1.0, 3.0]), group(["ab", "b"]), twice(lambda n: n + 3)(1)), (None, 2.0, {"a": ["ab"], "b": ["b"]}, 7))
## hint
After a parameter comes \`: type\`, after the brackets \`-> type\`.
## hint
\`Callable[[int], int]\`: first a list of what goes in, then what comes out.
## why
The hints say what the names cannot: average may give None, group takes any iterable. A checker can now warn everybody who forgets the None.

#> Generics and shapes of data
One box for lanterns, one for oil. The plan of the box is the same, only the label differs.
## learn
A **generic** function keeps the type of what you put in: \`def first[T](items: list[T]) -> T | None:\`. A list of str gives a str.
Classes can do it too: \`class Box[T]:\`. Before Python 3.12 this was written with \`TypeVar\`.
\`TypedDict\` describes dictionaries with fixed keys, \`Literal["on", "off"]\` allows only these values, \`type Id = int | str\` gives a type a name, \`Final\` marks constants.
For data that comes from outside (forms, JSON), hints are not enough. **Pydantic** checks and converts it while the program runs. You meet it on the Signal Station.
## demo
from typing import Literal, TypedDict

class Lantern(TypedDict):
    name: str
    oil: float

type Mode = Literal["on", "off"]

def switch(l: Lantern, mode: Mode) -> str:
    return f"{l['name']} is {mode}"

print(switch({"name": "North", "oil": 0.5}, "on"))

class Box[T]:
    def __init__(self) -> None:
        self.items: list[T] = []
    def put(self, item: T) -> None:
        self.items.append(item)
    def last(self) -> T | None:
        return self.items[-1] if self.items else None

box = Box[int]()
box.put(5)
print(box.last(), Mode.__value__)
## quiz Why is \`def first[T](items: list[T]) -> T\` better than \`def first(items: list[Any]) -> Any\`?
+ The checker knows the type of the result
- It runs faster
- It accepts more lists
- Any is forbidden
= With Any, the checker gives up. With T it knows: a list of str gives a str.
## predict What does this print?
def first[T](items: list[T]) -> T | None:
    return items[0] if items else None

print(first([]), first("abc"))
+ None a
- None abc
- An error
- [] a
= Hints are not checked while running. "abc"[0] is a, and only a type checker would complain.
## task
Write a generic class \`Cache[K, V](limit)\` with type hints:
\`get(key)\` returns the value or None. \`put(key, value)\` stores it. If there are more than \`limit\` entries, the **oldest** one is dropped (the one that was put in first; putting an existing key again changes the value but not its place).
Write the TypedDict \`Entry\` with \`key: str\`, \`value: int\`, and a function \`entries(cache: Cache[str, int]) -> list[Entry]\` that gives all entries, oldest first.
## start
= from typing import TypedDict
= 
~ class Cache:
~     def __init__(self, limit):
~         self.limit = limit
~         self.data = {}
~ 
~     def get(self, key):
~         return self.data[key]
~ 
~     def put(self, key, value):
~         self.data[key] = value
## done
from typing import TypedDict

class Cache[K, V]:
    def __init__(self, limit: int) -> None:
        self.limit = limit
        self.data: dict[K, V] = {}

    def get(self, key: K) -> V | None:
        return self.data.get(key)

    def put(self, key: K, value: V) -> None:
        self.data[key] = value
        if len(self.data) > self.limit:
            oldest = next(iter(self.data))
            del self.data[oldest]

class Entry(TypedDict):
    key: str
    value: int

def entries(cache: Cache[str, int]) -> list[Entry]:
    return [{"key": k, "value": v} for k, v in cache.data.items()]

c = Cache[str, int](2)
c.put("a", 1)
print(c.get("a"), entries(c))
## test get and put work
c = Cache(2); c.put("a", 1); eq((c.get("a"), c.get("x")), (1, None))
## test the oldest entry is dropped
c = Cache(2); c.put("a", 1); c.put("b", 2); c.put("a", 9); c.put("c", 3); eq([c.get(k) for k in "abc"], [None, 2, 3])
## test Cache is generic with two types
eq(len(Cache.__type_params__), 2, "the number of type parameters"); Cache[str, int](1)
## test Entry and entries fit together
eq(Entry.__annotations__ if not hasattr(__import__("typing"), "get_type_hints") else __import__("typing").get_type_hints(Entry), {"key": str, "value": int}); c = Cache(5); c.put("x", 1); c.put("y", 2); eq(entries(c), [{"key": "x", "value": 1}, {"key": "y", "value": 2}])
## test the methods have hints
ok("return" in Cache.get.__annotations__ and "key" in Cache.put.__annotations__, "Add hints to get and put")
## hint
\`class Cache[K, V]:\` and then \`key: K\`, \`-> V | None\`.
## hint
Dictionaries keep their order, so \`next(iter(self.data))\` is the oldest key.
## why
K and V connect the methods: what you put in under a K comes out as a V. The dictionary order does the bookkeeping for the age.

#> Tests with pytest
At night nobody can see if a lantern works. So the watch tests each one in the evening.
## main test_lantern.py
## learn
A **test** is code that checks code. **pytest** finds files named \`test_*.py\` and runs all functions named \`test_*\`. You only need \`assert\`.
Good tests have three parts: prepare, do, check. Each test checks one thing, and its name says what.
Think of the edges: empty, zero, exactly on the limit, one more, wrong type. Mistakes live there.
\`with pytest.raises(ValueError):\` checks that an error comes. \`pytest.approx(0.3)\` compares floats.
**TDD** means: write the failing test first, then the code, then tidy up.
In a uv project: \`uv add --dev pytest\`, then \`uv run pytest\`.
## file lantern.py
def burn_time(oil, per_hour=2):
    """Hours of light. Raises ValueError for a negative amount of oil. At most 24 hours."""
    if oil < 0:
        raise ValueError("oil must not be negative")
    return min(oil / per_hour, 24)
## demo
import pytest
from lantern import burn_time

def test_more_oil_burns_longer():
    assert burn_time(10) == 5

def test_this_one_is_wrong():
    # This one fails on purpose. Read the output below.
    assert burn_time(10) == 6

def test_floats():
    assert burn_time(0.2, per_hour=1) + 0.1 == pytest.approx(0.3)
## quiz Which test is the most useful for "at most 24 hours"?
+ One with exactly 48 and one with 49 litres of oil
- One with 2 litres of oil
- One with 1,000,000 litres of oil
- None, the code is too simple
= The limit is reached at 48. Tests exactly at the edge and just above find a wrong < or <=.
## gap Check that an error is raised.
def test_negative():
    with pytest.___(ValueError):
        burn_time(-1)
+ raises
- error
- expect
- catch
= The test passes only if the block raises a ValueError.
## task
\`burn_time\` in \`lantern.py\` is right. Write tests that prove it. We then put in **four broken versions**, and your tests must find every one of them.
Test: the normal calculation, another \`per_hour\`, no oil at all (0 hours, no error), the limit of 24 hours, and the ValueError for negative oil.
## start
= import pytest
= from lantern import burn_time
= 
~ def test_normal():
~     assert burn_time(10) == 5
## done
import pytest
from lantern import burn_time

def test_normal():
    assert burn_time(10) == 5

def test_other_speed():
    assert burn_time(10, per_hour=5) == 2

def test_no_oil():
    assert burn_time(0) == 0

def test_limit_is_24_hours():
    assert burn_time(48) == 24
    assert burn_time(50) == 24

def test_negative_oil():
    with pytest.raises(ValueError):
        burn_time(-1)
## test your tests pass with the right code
r = suite(); ok(r, "pytest found no tests. Their names must start with test_"); eq([k for k, v in r.items() if v != "passed"], [], "the failing tests")
## test they find a broken limit
r = suite(lantern="def burn_time(oil, per_hour=2):\\n    if oil < 0: raise ValueError('x')\\n    return oil / per_hour\\n"); ok("failed" in r.values(), "A version without the limit of 24 hours passes all your tests")
## test they find a missing error
r = suite(lantern="def burn_time(oil, per_hour=2):\\n    return max(0, min(oil / per_hour, 24))\\n"); ok("failed" in r.values(), "A version that never raises an error passes all your tests")
## test they find an ignored per_hour
r = suite(lantern="def burn_time(oil, per_hour=2):\\n    if oil < 0: raise ValueError('x')\\n    return min(oil / 2, 24)\\n"); ok("failed" in r.values(), "A version that ignores per_hour passes all your tests")
## test they find a wrong check for zero
r = suite(lantern="def burn_time(oil, per_hour=2):\\n    if oil <= 0: raise ValueError('x')\\n    return min(oil / per_hour, 24)\\n"); ok("failed" in r.values(), "A version that raises an error for 0 litres passes all your tests")
## hint
One small function for each point in the task. Each name starts with \`test_\`.
## hint
For the limit: \`assert burn_time(50) == 24\`. For the error: \`with pytest.raises(ValueError): burn_time(-1)\`.
## why
A test is only worth something if it can fail. Breaking the code on purpose and watching the tests is called mutation testing.

#> Fixtures and many cases
Before every round the watch fills the same bucket of oil. Nobody wants to describe that each time.
## main test_store.py
## learn
A **fixture** prepares something for tests. Mark a function with \`@pytest.fixture\`, and every test that has a parameter with this name gets the result. Each test gets a fresh one.
With \`yield\` in a fixture, the code after it cleans up.
\`@pytest.mark.parametrize("text, want", [("a", 1), ("bb", 2)])\` runs one test with many cases, and reports each on its own.
Ready-made fixtures: \`tmp_path\` (an empty folder), \`monkeypatch\` (change something for one test), \`capsys\` (read what was printed).
Shared fixtures go into a file \`conftest.py\`.
## file store.py
import json
from pathlib import Path

class Store:
    """Keeps numbers under names in a JSON file."""
    def __init__(self, path):
        self.path = Path(path)
        self.data = json.loads(self.path.read_text()) if self.path.exists() else {}

    def add(self, name, n=1):
        name = name.strip().lower()
        if not name:
            raise ValueError("empty name")
        self.data[name] = self.data.get(name, 0) + n
        self.path.write_text(json.dumps(self.data))
        return self.data[name]
## demo
import pytest
from store import Store

@pytest.fixture
def store(tmp_path):
    return Store(tmp_path / "s.json")

def test_first_add(store):
    assert store.add("oil") == 1

def test_each_test_gets_a_new_store(store):
    assert store.data == {}

@pytest.mark.parametrize("name", ["Oil", " oil ", "OIL"])
def test_names_are_cleaned(store, name):
    store.add(name)
    assert store.data == {"oil": 1}

def test_print(capsys):
    print("hello")
    assert capsys.readouterr().out == "hello\\n"
## quiz Why should every test get a fresh store?
+ So that the order of the tests does not matter
- It is faster
- pytest forbids sharing
- To save memory
= If tests share data, one can break the other, and the reason is hard to find.
## order Write a fixture that cleans up.
@pytest.fixture
def lamp():
    l = Lamp()
    l.on()
    yield l
    l.off()
= Everything before yield prepares. The test runs at yield. Everything after it cleans up, even if the test fails.
## task
Write tests for \`Store\` in \`store.py\`:
a fixture \`store\` that uses \`tmp_path\`,
one parametrized test with at least 3 names that must all end up as \`oil\`,
a test that adding twice adds up, also with \`n=5\`,
a test that a **second** Store with the same path sees the saved data,
a test that an empty name (also only spaces) raises \`ValueError\`.
Again we try broken versions.
## start
= import pytest
= from store import Store
= 
~ @pytest.fixture
~ def store(tmp_path):
~     return Store(tmp_path / "s.json")
~ 
~ def test_add(store):
~     assert store.add("oil") == 1
## done
import pytest
from store import Store

@pytest.fixture
def store(tmp_path):
    return Store(tmp_path / "s.json")

@pytest.mark.parametrize("name", ["Oil", " oil ", "OIL"])
def test_names_are_cleaned(store, name):
    store.add(name)
    assert store.data == {"oil": 1}

def test_adds_up(store):
    store.add("oil")
    assert store.add("oil", n=5) == 6

def test_data_is_saved(store):
    store.add("oil", 3)
    assert Store(store.path).data == {"oil": 3}

@pytest.mark.parametrize("name", ["", "   "])
def test_empty_name(store, name):
    with pytest.raises(ValueError):
        store.add(name)
## test your tests pass with the right code
r = suite(); ok(len(r) >= 6, f"pytest ran {len(r)} cases, there should be at least 6"); eq([k for k, v in r.items() if v != "passed"], [], "the failing tests")
## test you use a fixture and parametrize
ok("@pytest.fixture" in src and "parametrize" in src and "tmp_path" in src, "Use @pytest.fixture, tmp_path and parametrize")
## test they find a store that does not save
r = suite(store=job_store.replace("self.path.write_text(json.dumps(self.data))", "pass") if (job_store := text("store.py")) else ""); ok("failed" in r.values(), "A store that never saves passes all your tests")
## test they find names that are not cleaned
t = text("store.py"); a = suite(store=t.replace(".lower()", "")); b = suite(store=t.replace(".strip().lower()", ".lower()")); ok("failed" in a.values(), "A store that keeps capital letters passes all your tests"); ok("failed" in b.values(), "A store that keeps spaces passes all your tests")
## test they find a wrong sum and a missing error
t = text("store.py"); a = suite(store=t.replace("self.data.get(name, 0) + n", "n")); b = suite(store=t.replace('raise ValueError("empty name")', "return 0")); ok("failed" in a.values(), "A store that forgets the old number passes all your tests"); ok("failed" in b.values(), "A store without the error for empty names passes all your tests")
## hint
The fixture is given in the easy version. Every test takes \`store\` as a parameter.
## hint
For the saved data, open the same path again: \`Store(store.path).data\`.
## why
The fixture gives each test its own folder and store, parametrize turns three nearly equal tests into one, and the broken versions prove that your tests look at the right things.

#> Mocks and time
To test the alarm, the watch does not set the village on fire.
## learn
Tests should be fast and always give the same result. So replace what is slow, costs money or changes by itself: network, clock, chance.
The best way is to hand these helpers over: \`def report(fetch, today)\`. A test gives a simple fake.
If the code does not allow it, \`unittest.mock\` helps: \`Mock(return_value=5)\` answers and remembers its calls, \`mock.assert_called_once_with(...)\` checks them, \`side_effect\` raises errors or gives several answers, and \`patch("weather.fetch")\` swaps a name for a while.
Patch the name **where it is used**, not where it was made.
Do not mock everything. A test that only checks mocks proves nothing.
## demo
from unittest.mock import Mock, patch

fetch = Mock(return_value={"temp": 21})
print(fetch("Echo"), fetch.call_count)
fetch.assert_called_once_with("Echo")

shaky = Mock(side_effect=[OSError("no signal"), "ok"])
for _ in range(2):
    try:
        print(shaky())
    except OSError as e:
        print("failed:", e)

import random
with patch("random.randint", return_value=6):
    print("dice:", random.randint(1, 6))
## quiz \`app.py\` says \`from weather import fetch\`. What do you patch for a test of app?
+ \`app.fetch\`
- \`weather.fetch\`
- \`fetch\`
- \`weather\`
= app has its own name for the function already. Changing it in weather would come too late.
## predict What does this print?
from unittest.mock import Mock
m = Mock(side_effect=[1, 2])
print(m(), m(), m.call_count)
+ 1 2 2
- 1 1 2
- 1 2 3
- [1, 2] [1, 2] 2
= A list as side_effect gives one answer for each call.
## task
Write \`warn(fetch, send, clock)\`:
It calls \`fetch()\`, which returns a wind speed. Above 80 it calls \`send(text)\` **once** with \`Storm: 95 km/h at 22:15\` (the time comes from \`clock()\`, a \`datetime\`) and returns True. Otherwise it sends nothing and returns False.
If \`fetch\` raises an \`OSError\`, it tries **once** more. If that fails too, it sends \`No wind data\` and returns False.
All three helpers come as parameters, so the tests can use fakes.
## start
= from datetime import datetime
= 
~ def warn(fetch, send, clock=datetime.now):
~     speed = fetch()
~     if speed > 80:
~         send(f"Storm: {speed} km/h")
~     return True
~ 
= warn(lambda: 95, print, lambda: datetime(2026, 12, 30, 22, 15))
## done
from datetime import datetime

def warn(fetch, send, clock=datetime.now):
    for _ in range(2):
        try:
            speed = fetch()
            break
        except OSError:
            continue
    else:
        send("No wind data")
        return False
    if speed <= 80:
        return False
    send(f"Storm: {speed} km/h at {clock():%H:%M}")
    return True

warn(lambda: 95, print, lambda: datetime(2026, 12, 30, 22, 15))
## test strong wind sends one message
from unittest.mock import Mock; from datetime import datetime as D; s = Mock(); eq(warn(Mock(return_value=95), s, lambda: D(2026, 1, 1, 22, 15)), True); eq([c.args for c in s.call_args_list], [("Storm: 95 km/h at 22:15",)])
## test calm wind sends nothing
from unittest.mock import Mock; s = Mock(); eq(warn(Mock(return_value=80), s, Mock()), False); eq(s.call_count, 0, "the number of messages")
## test one failure is tried again
from unittest.mock import Mock; from datetime import datetime as D; s = Mock(); f = Mock(side_effect=[OSError(), 100]); eq(warn(f, s, lambda: D(2026, 1, 1, 6, 5)), True); eq(s.call_args.args[0], "Storm: 100 km/h at 06:05")
## test two failures send No wind data
from unittest.mock import Mock; s = Mock(); f = Mock(side_effect=OSError()); eq(warn(f, s, Mock()), False); eq((f.call_count, [c.args for c in s.call_args_list]), (2, [("No wind data",)]))
## hint
A loop with two rounds and \`break\` on success. The \`else\` of the loop runs if there was no break.
## hint
\`f"{clock():%H:%M}"\` formats a datetime directly in the f-string.
## why
Because the clock and the network are handed over, the test decides what time it is and when the network fails. No waiting, no luck.

#> Debugging and logging
A lantern goes out for no reason. The watch does not guess, it looks.
## learn
Read the **traceback** from the bottom: the error first, then the last line of your own code above it.
Then make the mistake small: which input is enough to show it? Look at values with \`print(f"{x = }")\`, or stop with \`breakpoint()\` and go step by step (\`n\` next, \`s\` into, \`p x\` show, \`c\` continue).
In real programs use \`logging\` instead of print. It has levels (\`DEBUG\`, \`INFO\`, \`WARNING\`, \`ERROR\`), can be switched off, and adds the time.
\`log = logging.getLogger(__name__)\`, and in the start file \`logging.basicConfig(level=logging.INFO)\`. \`log.exception("...")\` inside \`except\` adds the traceback.
Tools find much by themselves: **ruff** checks style and typical mistakes and formats your code (\`uvx ruff check\`, \`uvx ruff format\`), **mypy** checks types.
## demo
import logging, sys
logging.basicConfig(level=logging.INFO, stream=sys.stdout, format="%(levelname)s %(name)s: %(message)s")
log = logging.getLogger("watch")

log.debug("not shown, the level is INFO")
log.info("round started")

def oil_left(lamps, name):
    x = lamps[name]
    print(f"{x = }")
    return x["oil"] / x["hours"]

try:
    oil_left({"north": {"oil": 5, "hours": 0}}, "north")
except ZeroDivisionError:
    log.error("north has no hours")
## quiz Where do you start to read a long traceback?
+ At the bottom
- At the top
- In the middle
- At the first line with "import"
= The last line names the error. The lines above lead back to the place in your code.
## bug The average is wrong for some lists. Which line is it?
def average(numbers):
    total = 0
>>     for i in range(1, len(numbers)):
        total += numbers[i]
    return total / len(numbers)
= range(1, ...) skips the first number. Better: for n in numbers.
## task
\`rounds\` has **three mistakes**. Read the description, run it, read the error, and repair it.
It gets a list of dictionaries \`{"lamp": "north", "ok": True}\`. It returns a dictionary: for each lamp the share of good rounds, from 0 to 1, rounded to 2 digits. An entry without the key \`ok\` counts as not good.
Also log a **warning** with the logger \`watch\` for each lamp with a share below 0.5. The text is \`north is weak\`.
## start
= import logging
= 
= log = logging.getLogger("watch")
= 
~ def rounds(entries):
~     good, count = {}, {}
~     for e in entries:
~         name = e["lamp"]
~         good[name] = good.get(name, 1) + e["ok"]
~         count[name] = count.get(name, 0) + 1
~     return {name: round(good[name] / len(entries), 2) for name in count}
~ 
= print(rounds([{"lamp": "north", "ok": True}, {"lamp": "north"}, {"lamp": "south", "ok": False}]))
## done
import logging

log = logging.getLogger("watch")

def rounds(entries):
    good, count = {}, {}
    for e in entries:
        name = e["lamp"]
        good[name] = good.get(name, 0) + e.get("ok", False)
        count[name] = count.get(name, 0) + 1
    shares = {name: round(good[name] / count[name], 2) for name in count}
    for name, share in shares.items():
        if share < 0.5:
            log.warning("%s is weak", name)
    return shares

print(rounds([{"lamp": "north", "ok": True}, {"lamp": "north"}, {"lamp": "south", "ok": False}]))
## test the shares are right
eq(rounds([{"lamp": "n", "ok": True}, {"lamp": "n", "ok": True}, {"lamp": "n", "ok": False}, {"lamp": "s", "ok": True}]), {"n": 0.67, "s": 1.0})
## test a missing ok counts as not good
eq(rounds([{"lamp": "n"}, {"lamp": "n", "ok": True}]), {"n": 0.5}); eq(rounds([]), {})
## test weak lamps are logged as warnings
import logging as L; got = []; h = L.Handler(); h.emit = lambda r: got.append((r.levelname, r.getMessage())); L.getLogger("watch").addHandler(h); rounds([{"lamp": "n"}, {"lamp": "s", "ok": True}, {"lamp": "m", "ok": True}, {"lamp": "m"}]); eq(got, [("WARNING", "n is weak")])
## hint
Look at three places: the start value of good, the missing key, and the number you divide by.
## hint
\`good.get(name, 0)\`, \`e.get("ok", False)\` and \`count[name]\`. For the log: \`log.warning("%s is weak", name)\`.
## why
Each mistake shows itself with a tiny example: one lamp, one round. The logger lets the program that uses this function decide where warnings go.

#> The night shift
One night alone on duty: write the code, test it, and leave it so that others can go on with it.
## main test_shift.py
## learn
In real work you often get a description with gaps, and the tests decide if you understood it.
Order of work: read, write the first test, make it pass, next test. Small steps, always green.
Clean code: names that explain, functions with one job, no copied lines, no comments that only repeat the code.
On a server, **CI** runs on every push: \`uv sync --locked\`, \`uv run ruff check\`, \`uv run mypy .\`, \`uv run pytest\`. If one fails, the change does not go in.
**Coverage** (\`pytest --cov\`) shows which lines no test has touched. 100% does not mean "no mistakes".
## demo
import pytest

def shift_hours(start, end):
    """Hours between two full hours. A shift may go past midnight."""
    return (end - start) % 24

@pytest.mark.parametrize("start, end, want", [
    (8, 17, 9),
    (22, 6, 8),       # past midnight
    (0, 0, 0),
])
def test_shift_hours(start, end, want):
    assert shift_hours(start, end) == want
## quiz The coverage is 100%. What do you know for sure?
+ Every line ran at least once during the tests
- There are no mistakes
- All tests are good
- The code is fast
= A line can run and still do the wrong thing. Coverage finds what is not tested at all, not what is tested badly.
## order What should a CI server do?
uv sync --locked
uv run ruff check
uv run mypy .
uv run pytest
= First the exact environment, then the fast checks, and the tests at the end. The first failure stops the run.
## task
In one file: write the function \`plan(names, nights)\` **and** its tests.
\`plan\` shares the nights: a list with one name for each night, always in turn, starting with the first name: \`plan(["A", "B"], 3)\` is \`["A", "B", "A"]\`. Without names it raises \`ValueError\`, with 0 nights the list is empty, and a negative number raises \`ValueError\`. The list \`names\` must not change.
Write at least 5 tests (cases of a parametrized test count). Our own tests check your function, and broken versions check your tests.
## start
= import pytest
= 
~ def plan(names, nights):
~     return names[:nights]
~ 
~ def test_two_names():
~     assert plan(["A", "B"], 3) == ["A", "B", "A"]
## done
import pytest

def plan(names, nights):
    """One name for each night, always in turn."""
    if not names or nights < 0:
        raise ValueError("needs at least one name and no negative nights")
    return [names[i % len(names)] for i in range(nights)]

@pytest.mark.parametrize("names, nights, want", [
    (["A", "B"], 3, ["A", "B", "A"]),
    (["A"], 2, ["A", "A"]),
    (["A", "B", "C"], 1, ["A"]),
    (["A"], 0, []),
])
def test_plan(names, nights, want):
    assert plan(names, nights) == want

@pytest.mark.parametrize("names, nights", [([], 3), (["A"], -1)])
def test_bad_input(names, nights):
    with pytest.raises(ValueError):
        plan(names, nights)

def test_names_stay_the_same():
    names = ["A", "B"]
    plan(names, 5)
    assert names == ["A", "B"]
## test your function is right
ns = {"__name__": "x"}; exec(src, ns); plan = ns["plan"]; eq(plan(["A", "B"], 3), ["A", "B", "A"]); eq(plan(["A"], 0), []); eq(plan(["A", "B", "C"], 7), list("ABCABCA")); raises(ValueError, plan, [], 1); raises(ValueError, plan, ["A"], -1); n = ["A", "B"]; plan(n, 5); eq(n, ["A", "B"], "the names after the call")
## test you have at least 5 passing cases
r = suite(); eq([k for k, v in r.items() if v != "passed"], [], "the failing tests"); ok(len(r) >= 5, f"pytest ran {len(r)} cases, there should be at least 5")
## test your tests find broken versions
bad = {"stops after one round": "return list(names[:nights])", "forgets the errors": "return [names[i % len(names)] for i in range(nights)] if names else []", "changes the list of names": "\\n    if not names or nights < 0: raise ValueError()\\n    out = []\\n    for _ in range(nights): out.append(names[0]); names.append(names.pop(0))\\n    return out", "raises an error for 0 nights": "\\n    if not names or nights <= 0: raise ValueError()\\n    return [names[i % len(names)] for i in range(nights)]"}
for what, body in bad.items(): r = suite(test_shift=src + "\\n\\ndef plan(names, nights): " + body + "\\n"); ok("failed" in r.values(), f"A version that {what} passes all your tests")
## hint
\`names[i % len(names)]\` starts again at the front when the names are used up.
## hint
Do not forget tests for: 0 nights, no names, negative nights, and the unchanged list.
## why
% makes the turn without a counter that you have to reset. The tests describe the function so well that a wrong version cannot hide.
## ask quiz What does \`plan(["A", "B", "C"], 5)\` return?
+ \`['A', 'B', 'C', 'A', 'B']\`
- \`['A', 'B', 'C']\`
- \`['A', 'A', 'B', 'B', 'C']\`
- An error
= The remainder of i divided by 3 goes 0, 1, 2, 0, 1.
## ask quiz Which broken version does \`test_names_stay_the_same\` find?
+ One that moves names around in the list it was given
- One that forgets the ValueError
- One that returns too few nights
- One that is slow
= Changing the caller's list is a side effect. The result can be right and the function still does harm.
## ask quiz How many cases does pytest report for \`test_plan\`?
+ 4
- 1
- 3
- 7
= parametrize makes one case out of each entry in the list, and each is reported on its own.
`,"./worlds/8.md":`#> Storm Pass
topic: Threads, processes and async
color: #4a5a78

#> Doing things at the same time
Three messengers cross the pass. If each one waits for the one before, the last one arrives at night.
## learn
Programs are slow for two reasons. **Waiting** (network, disk, database) is called I/O-bound. **Calculating** is called CPU-bound.
While one task waits, another can go on. **Threads** are good for that: \`ThreadPoolExecutor(max_workers=5)\` and \`pool.map(work, items)\`.
The normal Python has the **GIL**, a lock that lets only one thread at a time run Python code. So threads do not make calculations faster. For those take **processes** (\`ProcessPoolExecutor\`), or a library like NumPy.
There is also a **free-threaded** build of Python without the GIL (officially supported since 3.14), but the normal one is still the default.
In this game, waiting is imitated: \`time.sleep\` moves the clock forward, and threads share the time as they would on a real computer.
## demo
import time
from concurrent.futures import ThreadPoolExecutor

def fetch(place):
    time.sleep(2)                 # stands for a slow website
    return f"{place}: wind"

places = ["north", "south", "east"]

start = time.perf_counter()
print([fetch(p) for p in places])
print(f"one by one: {time.perf_counter() - start:.0f} s")

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=3) as pool:
    print(list(pool.map(fetch, places)))
print(f"with threads: {time.perf_counter() - start:.0f} s")
## quiz You resize 10,000 photos in pure Python. What makes it faster?
+ Processes, because it is calculation
- Threads, because there are many photos
- async, because it is modern
- Nothing
= Calculating keeps the GIL busy, so threads wait for each other. Separate processes each have their own Python.
## quiz You ask 50 websites for data. What makes it faster?
+ Threads or async, because most of the time is waiting
- Processes only
- A faster processor
- A bigger list
= While one answer is on its way, the others can be asked. No calculation is needed.
## task
Write \`fetch_all(fetch, places, workers=5)\`. It calls \`fetch(place)\` for all places with a thread pool and returns a dictionary from place to result, in the order of \`places\`.
If a call raises an exception, the value is the text \`error: ...\` with the message, and the others are not affected.
## start
= import time
= from concurrent.futures import ThreadPoolExecutor
= 
~ def fetch_all(fetch, places, workers=5):
~     result = {}
~     for p in places:
~         result[p] = fetch(p)
~     return result
~ 
= def slow(place):
=     time.sleep(1)
=     return place.upper()
= 
= print(fetch_all(slow, ["north", "south"]))
## done
import time
from concurrent.futures import ThreadPoolExecutor

def fetch_all(fetch, places, workers=5):
    def safe(place):
        try:
            return fetch(place)
        except Exception as error:
            return f"error: {error}"

    with ThreadPoolExecutor(max_workers=workers) as pool:
        return dict(zip(places, pool.map(safe, places)))

def slow(place):
    time.sleep(1)
    return place.upper()

print(fetch_all(slow, ["north", "south"]))
## test all results come back in order
eq(list(fetch_all(str.upper, ["b", "a"]).items()), [("b", "B"), ("a", "A")]); eq(fetch_all(str.upper, []), {})
## test the waiting is shared
near(took(fetch_all, lambda p: time.sleep(2), list("abcde")), 2, "seconds for 5 places", by=.1)
## test it uses the given number of workers
near(took(fetch_all, lambda p: time.sleep(2), list("abcd"), workers=2), 4, "seconds for 4 places with 2 workers", by=.1)
## test one error does not stop the others
def f(p):
    if p == "x": raise OSError("no signal")
    return 1
eq(fetch_all(f, ["a", "x", "b"]), {"a": 1, "x": "error: no signal", "b": 1})
## hint
Write a small inner function that calls \`fetch\` inside \`try\` and returns the error text.
## hint
\`pool.map(safe, places)\` keeps the order, so \`dict(zip(places, ...))\` fits.
## why
map gives the results in the order of the input, no matter who finishes first. The try sits inside the thread, so each call handles its own trouble.

#> async and await
One messenger, many letters. While one answer is on its way, they write the next letter.
## learn
\`async def\` makes a **coroutine**. Calling it does nothing yet. \`await\` runs it and gives control back while waiting, so that others can go on.
\`asyncio.run(main())\` starts the **event loop**, the manager of all tasks. Call it once, at the start of the program.
\`await asyncio.gather(a(), b())\` runs several at the same time and gives all results in order.
Two awaits one after the other are **not** parallel. And never call \`time.sleep\` or other slow normal code in a coroutine: it stops everybody. Use \`await asyncio.sleep(1)\`.
Async fits many thousands of connections, because a waiting task costs much less than a thread.
## demo
import asyncio, time

async def letter(to, seconds):
    print("write to", to)
    await asyncio.sleep(seconds)
    print("answer from", to)
    return len(to)

async def main():
    start = time.perf_counter()
    await letter("Mira", 2)
    await letter("Bo", 1)
    print(f"one by one: {time.perf_counter() - start:.0f} s")

    start = time.perf_counter()
    print(await asyncio.gather(letter("Mira", 2), letter("Bo", 1)))
    print(f"together: {time.perf_counter() - start:.0f} s")

asyncio.run(main())
## bug Which line does not do what the writer wanted?
async def main():
    print("start")
>>     save_file()
    await send_mail()
    print("done")
= save_file is a coroutine, and without await it never runs. Python warns: coroutine was never awaited.
## quiz What does \`time.sleep(5)\` do inside a coroutine?
+ It stops all tasks for 5 seconds
- It stops only this coroutine
- It raises an error
- Nothing
= The event loop is one single thread. If one coroutine does not give control back, nobody else can run.
## task
Write these coroutines:
\`check(ping, host)\`: awaits \`ping(host)\`, which returns milliseconds. Return the text \`north: 40 ms\`.
\`check_all(ping, hosts)\`: checks all hosts **at the same time** and returns a list of the texts in the order of the hosts.
\`fastest(ping, hosts)\`: also at the same time, returns the host with the smallest number.
## start
= import asyncio
= 
~ async def check(ping, host):
~     return f"{host}: {ping(host)} ms"
~ 
~ async def check_all(ping, hosts):
~     return [await check(ping, h) for h in hosts]
~ 
~ async def fastest(ping, hosts):
~     return hosts[0]
~ 
= async def fake_ping(host):
=     await asyncio.sleep(1)
=     return len(host) * 10
= 
= print(asyncio.run(check_all(fake_ping, ["north", "me"])))
## done
import asyncio

async def check(ping, host):
    ms = await ping(host)
    return f"{host}: {ms} ms"

async def check_all(ping, hosts):
    return await asyncio.gather(*(check(ping, h) for h in hosts))

async def fastest(ping, hosts):
    times = await asyncio.gather(*(ping(h) for h in hosts))
    return min(zip(times, hosts))[1]

async def fake_ping(host):
    await asyncio.sleep(1)
    return len(host) * 10

print(asyncio.run(check_all(fake_ping, ["north", "me"])))
## test check gives the text
async def p(h): await asyncio.sleep(1); return 40
eq(arun(check(p, "north")), "north: 40 ms")
## test check_all keeps the order
async def p(h): await asyncio.sleep(3 - int(h)); return int(h)
eq(list(arun(check_all(p, ["0", "1", "2"]))), ["0: 0 ms", "1: 1 ms", "2: 2 ms"])
## test all hosts are asked at the same time
async def p(h): await asyncio.sleep(2); return 1
near(took(lambda: arun(check_all(p, list("abcdef")))), 2, "seconds for 6 hosts", by=.1); near(took(lambda: arun(fastest(p, list("abc")))), 2, "seconds for fastest", by=.1)
## test fastest finds the host
async def p(h): await asyncio.sleep(1); return {"a": 30, "b": 5, "c": 9}[h]
eq(arun(fastest(p, ["a", "b", "c"])), "b")
## hint
\`ping\` is a coroutine function, so it needs \`await ping(host)\`.
## hint
Hand over all calls with a star: \`await asyncio.gather(*(check(ping, h) for h in hosts))\`.
## why
gather starts all coroutines before it waits. The total time is the longest single wait, not the sum. The order of the results is the order of the calls.

#> Tasks and task groups
The leader sends climbers ahead and wants to know at once if one of them falls.
## learn
\`task = asyncio.create_task(work())\` starts a coroutine in the background right away. \`await task\` waits for its result. Keep a name for it, otherwise Python may throw it away.
\`async with asyncio.TaskGroup() as group:\` is the safe way: at the end of the block all tasks are finished. If one fails, the others are **cancelled**, and you get an \`ExceptionGroup\`.
Catch it with \`except* ValueError as group:\`.
\`gather(..., return_exceptions=True)\` is the other style: everybody finishes, and errors are in the result list.
\`asyncio.as_completed\` gives results in the order in which they get ready.
## demo
import asyncio

async def climb(name, seconds):
    await asyncio.sleep(seconds)
    if name == "Bo":
        raise ValueError("Bo slipped")
    print(name, "is up")
    return name

async def main():
    async with asyncio.TaskGroup() as group:
        a = group.create_task(climb("Mira", 1))
        b = group.create_task(climb("Kai", 2))
    print(a.result(), b.result())

    try:
        async with asyncio.TaskGroup() as group:
            group.create_task(climb("Bo", 1))
            group.create_task(climb("Ada", 5))    # is cancelled
    except* ValueError as errors:
        print("caught:", [str(e) for e in errors.exceptions])

    print(await asyncio.gather(climb("Bo", 1), climb("Al", 1), return_exceptions=True))

asyncio.run(main())
## quiz Five uploads run in a TaskGroup, and one fails. What happens to the others?
+ They are cancelled
- They finish normally
- They start again
- They fail with the same error
= A TaskGroup is all or nothing. Use gather with return_exceptions=True if the others should finish.
## predict What does this print?
import asyncio

async def say(x):
    print(x)

async def main():
    t = asyncio.create_task(say("b"))
    print("a")
    await t
    print("c")

asyncio.run(main())
+ a b c
- b a c
- a c b
- b c a
= create_task only puts the task on the list. It gets its turn when main gives control back at await.
## task
Write two coroutines:
\`all_or_nothing(jobs)\`: \`jobs\` is a list of coroutine functions without parameters. Run all at the same time and return the list of results in order. If one fails, the others must be cancelled, and a \`RuntimeError\` with the text \`failed: \` plus the message of the first error is raised.
\`best_effort(jobs)\`: runs all, lets all finish, and returns a tuple: the list of good results, and the list of error messages (as text), both in order.
## start
= import asyncio
= 
~ async def all_or_nothing(jobs):
~     return [await job() for job in jobs]
~ 
~ async def best_effort(jobs):
~     return [], []
~ 
= async def ok_job():
=     await asyncio.sleep(1)
=     return "ok"
= 
= print(asyncio.run(all_or_nothing([ok_job, ok_job])))
## done
import asyncio

async def all_or_nothing(jobs):
    try:
        async with asyncio.TaskGroup() as group:
            tasks = [group.create_task(job()) for job in jobs]
    except ExceptionGroup as errors:
        raise RuntimeError(f"failed: {errors.exceptions[0]}") from errors
    return [t.result() for t in tasks]

async def best_effort(jobs):
    results = await asyncio.gather(*(job() for job in jobs), return_exceptions=True)
    good = [r for r in results if not isinstance(r, Exception)]
    bad = [str(r) for r in results if isinstance(r, Exception)]
    return good, bad

async def ok_job():
    await asyncio.sleep(1)
    return "ok"

print(asyncio.run(all_or_nothing([ok_job, ok_job])))
## test all_or_nothing gives the results in order, at the same time
def job(n, s):
    async def j(): await asyncio.sleep(s); return n
    return j
near(took(lambda: eq(arun(all_or_nothing([job("a", 3), job("b", 1)])), ["a", "b"])), 3, "seconds", by=.1)
## test a failure cancels the others
seen = []
async def slow(): await asyncio.sleep(5); seen.append(1)
async def bad(): await asyncio.sleep(1); raise ValueError("ice")
eq(str(raises(RuntimeError, lambda: arun(all_or_nothing([slow, bad])))), "failed: ice"); eq(seen, [], "jobs that went on")
## test best_effort lets all finish
def job(n, s):
    async def j():
        await asyncio.sleep(s)
        if s == 2: raise OSError(n)
        return n
    return j
eq(arun(best_effort([job("a", 3), job("b", 2), job("c", 1)])), (["a", "c"], ["b"])); eq(arun(best_effort([])), ([], []))
## hint
Keep the tasks of the group in a list. After the block, \`t.result()\` gives each result.
## hint
\`except ExceptionGroup as errors:\` catches the whole group, and \`errors.exceptions[0]\` is the first error. For best_effort: \`gather(..., return_exceptions=True)\`.
## why
The group takes care of cancelling. A normal except is right here, because an error raised inside \`except*\` would be packed into a group again. gather with return_exceptions treats errors as results. Choose by the question: is half a result useful?

#> Timeouts and limits
The storm gives you ten minutes. And the rope bridge holds three people, not thirty.
## learn
Never wait for ever: \`async with asyncio.timeout(5):\` raises a \`TimeoutError\` after 5 seconds and cancels what is inside.
Do not overrun others: \`limit = asyncio.Semaphore(3)\` and \`async with limit:\` let only 3 tasks in at a time. Many websites block you if you send 500 requests at once.
A **race condition** appears when two tasks read a value, wait, and both write it. \`asyncio.Lock()\` lets one in at a time. The same problem exists with threads (\`threading.Lock\`).
Cancelling raises \`CancelledError\` at the await. Clean up with \`finally\`, and never swallow it.
## demo
import asyncio, time

async def main():
    try:
        async with asyncio.timeout(2):
            await asyncio.sleep(60)
    except TimeoutError:
        print("gave up after 2 s")

    limit = asyncio.Semaphore(2)

    async def cross(n):
        async with limit:
            await asyncio.sleep(1)
            return n

    start = time.perf_counter()
    print(await asyncio.gather(*(cross(n) for n in range(6))))
    print(f"6 people, 2 at a time: {time.perf_counter() - start:.0f} s")

asyncio.run(main())
## bug Two tasks run this at the same time, and money gets lost. Which line is the reason?
async def pay(amount):
    old = account["money"]
>>     await asyncio.sleep(0.1)
    account["money"] = old - amount
= While this task waits, the other one reads the same old value. Put reading, waiting and writing into one lock.
## gap Allow at most 5 downloads at the same time.
limit = asyncio.___(5)

async def load(url):
    async with limit:
        return await get(url)
+ Semaphore
- Lock
- Queue
- Event
= A semaphore counts free places. A lock is a semaphore with only one place.
## task
Write \`crawl(get, urls, limit=3, seconds=5)\`: it calls the coroutine \`get(url)\` for all urls, at most \`limit\` at the same time.
A single call may take at most \`seconds\`. If it takes longer, its result is \`None\`.
Return a dictionary from url to result in the order of \`urls\`. The waiting for a free place does **not** count as time of the call.
## start
= import asyncio
= 
~ async def crawl(get, urls, limit=3, seconds=5):
~     results = await asyncio.gather(*(get(u) for u in urls))
~     return dict(zip(urls, results))
~ 
= async def fake_get(url):
=     await asyncio.sleep(1)
=     return f"page {url}"
= 
= print(asyncio.run(crawl(fake_get, ["a", "b"])))
## done
import asyncio

async def crawl(get, urls, limit=3, seconds=5):
    places = asyncio.Semaphore(limit)

    async def one(url):
        async with places:
            try:
                async with asyncio.timeout(seconds):
                    return await get(url)
            except TimeoutError:
                return None

    results = await asyncio.gather(*(one(u) for u in urls))
    return dict(zip(urls, results))

async def fake_get(url):
    await asyncio.sleep(1)
    return f"page {url}"

print(asyncio.run(crawl(fake_get, ["a", "b"])))
## test all pages come back in order
async def g(u): await asyncio.sleep(1); return u * 2
eq(list(arun(crawl(g, ["b", "a"])).items()), [("b", "bb"), ("a", "aa")])
## test never more than the limit at the same time
now = top = 0
async def g(u):
    global now, top
    now += 1; top = max(top, now); await asyncio.sleep(1); now -= 1
t = took(lambda: arun(crawl(g, list("abcdefg"), limit=3))); eq(top, 3, "the most at the same time"); near(t, 3, "seconds for 7 pages", by=.1)
## test slow pages give None
async def g(u): await asyncio.sleep(100 if u == "slow" else 1); return u
eq(arun(crawl(g, ["a", "slow"], seconds=5)), {"a": "a", "slow": None})
## test waiting for a place does not count
async def g(u): await asyncio.sleep(4); return u
eq(arun(crawl(g, list("abc"), limit=1, seconds=5)), {"a": "a", "b": "b", "c": "c"})
## hint
Write an inner coroutine \`one(url)\` and hand all of them to gather.
## hint
The order of the blocks matters: first \`async with places:\`, inside it \`async with asyncio.timeout(seconds):\`.
## why
The clock only starts once the task has a place, because the timeout is inside the semaphore. One slow page costs its place for 5 seconds, not for ever.

#> Queues and workers
Letters fall into a basket. Three runners take one each, bring it away, and come back.
## learn
A **queue** connects those who make work (**producers**) with those who do it (**consumers**). Neither has to know the other.
\`queue = asyncio.Queue(maxsize=10)\`, \`await queue.put(x)\`, \`await queue.get()\`. With a maxsize, producers wait when the queue is full. This is called **backpressure**.
After each item a worker calls \`queue.task_done()\`, and \`await queue.join()\` waits until everything is done.
Workers usually loop for ever and are cancelled at the end.
Between programs, services such as Redis, RabbitMQ or Celery do the same job.
## demo
import asyncio

async def worker(name, queue):
    while True:
        letter = await queue.get()
        try:
            await asyncio.sleep(1)
            print(name, "brought", letter)
        finally:
            queue.task_done()

async def main():
    queue = asyncio.Queue()
    for n in range(1, 6):
        queue.put_nowait(f"letter {n}")
    workers = [asyncio.create_task(worker(w, queue)) for w in ("Mira", "Bo")]
    await queue.join()
    for w in workers:
        w.cancel()
    print("all done")

asyncio.run(main())
## quiz What is \`maxsize\` of a queue good for?
+ Fast producers must wait, so memory does not fill up
- The queue gets faster
- It limits the number of workers
- Old items are thrown away
= If work comes in faster than it is done, an endless queue grows until memory is full.
## order Write a worker that never blocks join.
while True:
    job = await queue.get()
    try:
        await do(job)
    finally:
        queue.task_done()
= task_done must run even if the job fails. Otherwise join waits for ever.
## task
Write \`process(items, handle, workers=3)\`: puts all items into a queue and starts \`workers\` workers that call the coroutine \`handle(item)\`.
If \`handle\` fails, the item is tried **once more** later (put it back into the queue). If it fails again, it goes into the list of failed items.
Return a tuple: the results as a dictionary from item to result, and the list of failed items. At the end, no worker may be left running.
## start
= import asyncio
= 
~ async def process(items, handle, workers=3):
~     results, failed = {}, []
~     for item in items:
~         results[item] = await handle(item)
~     return results, failed
~ 
= async def double(n):
=     await asyncio.sleep(1)
=     return n * 2
= 
= print(asyncio.run(process([1, 2, 3], double)))
## done
import asyncio

async def process(items, handle, workers=3):
    results, failed = {}, []
    queue = asyncio.Queue()
    for item in items:
        queue.put_nowait((item, 1))

    async def work():
        while True:
            item, attempt = await queue.get()
            try:
                results[item] = await handle(item)
            except Exception:
                if attempt == 1:
                    queue.put_nowait((item, 2))
                else:
                    failed.append(item)
            finally:
                queue.task_done()

    tasks = [asyncio.create_task(work()) for _ in range(workers)]
    await queue.join()
    for t in tasks:
        t.cancel()
    await asyncio.gather(*tasks, return_exceptions=True)
    return results, failed

async def double(n):
    await asyncio.sleep(1)
    return n * 2

print(asyncio.run(process([1, 2, 3], double)))
## test all items are done
async def h(n): await asyncio.sleep(1); return n * 2
eq(arun(process([1, 2, 3, 4], h)), ({1: 2, 2: 4, 3: 6, 4: 8}, [])); eq(arun(process([], h)), ({}, []))
## test the workers share the work
async def h(n): await asyncio.sleep(1)
near(took(lambda: arun(process(range(6), h, workers=3))), 2, "seconds for 6 items with 3 workers", by=.1)
## test a failed item gets one more try
n = {}
async def h(x):
    n[x] = n.get(x, 0) + 1
    if x == "shaky" and n[x] == 1 or x == "bad": raise OSError("no")
    return x
r, f = arun(process(["a", "shaky", "bad"], h)); eq(r, {"a": "a", "shaky": "shaky"}); eq(f, ["bad"], "the failed items"); eq(n["bad"], 2, "tries for the bad item")
## test no worker is left
async def h(x): return x
async def main():
    await process([1, 2], h); await asyncio.sleep(0); return len(asyncio.all_tasks())
eq(arun(main()), 1, "running tasks at the end")
## hint
Put pairs into the queue: the item and the number of the try.
## hint
Put the item back **before** \`task_done()\`, so that \`join\` does not think everything is finished. After \`join\`, cancel all workers.
## why
finally runs after except, so a second try is already in the queue when the first one is reported as done. join counts correctly, and cancelled workers end at their await.
## ask quiz What would happen without \`task_done()\`?
+ \`queue.join()\` would wait for ever
- The workers would stop
- The results would be lost
- Items would be done twice
= join waits until each item that was put in has been reported as done.
## ask order What happens to an item that fails once?
a worker takes it with try number 1
handle raises an exception
it goes back into the queue with number 2
task_done reports the first try
a worker takes it again
= It goes back before task_done is called. So join never sees an empty count too early.
## ask quiz Why are the workers cancelled at the end?
+ They loop for ever and would still wait for new items
- They have made mistakes
- To get their results
- \`asyncio\` needs an exception at the end
= \`while True\` never ends by itself. After join there is no work left, so they can go.

#> Choosing the right tool
Rope, ladder or bridge? In a storm the best climber is the one who chooses well.
## learn
**async**: very many slow connections, and libraries that support it (httpx, asyncpg). **Threads**: some slow calls with normal libraries (requests, files). **Processes**: heavy calculation. **None of them**: if it is fast enough. Simple code wins.
Measure first: \`time.perf_counter()\`, \`timeit\` for small pieces, \`python -m cProfile app.py\` for whole programs. The slow part is rarely where you think.
A better algorithm often beats all of this: a set instead of a list, a cache, one database question instead of a hundred.
Mixing: \`await asyncio.to_thread(func, x)\` runs normal, slow code in a thread, so that the event loop stays free.
## demo
import asyncio, time, timeit

def old_library(x):
    time.sleep(2)
    return x * 2

async def ticker():
    for _ in range(3):
        await asyncio.sleep(0.5)
        print("still alive")

async def main():
    result, _ = await asyncio.gather(asyncio.to_thread(old_library, 21), ticker())
    print(result)

asyncio.run(main())

numbers = list(range(5000))
as_set = set(numbers)
a = timeit.timeit(lambda: 4999 in numbers, number=200)
b = timeit.timeit(lambda: 4999 in as_set, number=200)
print(f"the set is about {a / b:.0f} times faster")
## quiz A program is slow. What do you do first?
+ Measure where the time goes
- Add threads
- Rewrite it in C
- Buy a faster computer
= Without measuring you improve the wrong place. A profiler shows the slow function in a minute.
## quiz Your async server becomes slow while one user makes a big PDF. Why?
+ The calculation blocks the event loop for everybody
- Async cannot handle files
- There is too little memory
- The PDF is sent too often
= One thread runs all coroutines. Give the PDF to a process or a separate worker.
## task
\`load(id)\` is slow, normal code. The program asks for the same ids again and again.
Write a class \`Loader(load)\` with the coroutine \`get(id)\`:
It runs \`load\` in a thread with \`asyncio.to_thread\`, so that the loop stays free.
Every id is loaded only **once**, also if many tasks ask for it **at the same time** while it is still loading.
If loading fails, everybody who waits gets the error, and the next \`get\` tries again.
## start
= import asyncio, time
= 
~ class Loader:
~     def __init__(self, load):
~         self.load = load
~         self.done = {}
~ 
~     async def get(self, id):
~         if id not in self.done:
~             self.done[id] = self.load(id)
~         return self.done[id]
~ 
= def load(id):
=     time.sleep(1)
=     return f"user {id}"
= 
= async def main():
=     loader = Loader(load)
=     print(await asyncio.gather(loader.get(1), loader.get(1), loader.get(2)))
= 
= asyncio.run(main())
## done
import asyncio, time

class Loader:
    def __init__(self, load):
        self.load = load
        self.tasks = {}

    async def get(self, id):
        if id not in self.tasks:
            self.tasks[id] = asyncio.create_task(asyncio.to_thread(self.load, id))
        task = self.tasks[id]
        try:
            return await task
        except Exception:
            if self.tasks.get(id) is task:
                del self.tasks[id]
            raise

def load(id):
    time.sleep(1)
    return f"user {id}"

async def main():
    loader = Loader(load)
    print(await asyncio.gather(loader.get(1), loader.get(1), loader.get(2)))

asyncio.run(main())
## test every id is loaded once, also at the same time
calls = []
def ld(i): calls.append(i); time.sleep(1); return i * 2
async def m():
    l = Loader(ld); a = await asyncio.gather(l.get(1), l.get(1), l.get(2), l.get(1)); return a, await l.get(2)
eq(arun(m()), ([2, 2, 4, 2], 4)); eq(sorted(calls), [1, 2], "the calls of load")
## test the loop stays free
def ld(i): time.sleep(3); return i
async def m():
    l = Loader(ld); await asyncio.gather(*(l.get(i) for i in range(5)))
near(took(lambda: arun(m())), 3, "seconds for 5 different ids", by=.1)
## test after an error it tries again
n = []
def ld(i):
    n.append(1); time.sleep(1)
    if len(n) == 1: raise OSError("no signal")
    return "ok"
async def m():
    l = Loader(ld); first = await asyncio.gather(l.get(1), l.get(1), return_exceptions=True); return [type(e).__name__ for e in first], await l.get(1)
eq(arun(m()), (["OSError", "OSError"], "ok"))
## hint
Do not store the result, store the **task**: \`asyncio.create_task(asyncio.to_thread(self.load, id))\`.
## hint
Everybody awaits the same task. In \`except\`, delete the task from the dictionary and \`raise\`.
## why
A task can be awaited by many. The first caller creates it, and the others find it in the dictionary, even before it is finished. This pattern is known as request coalescing or single flight.
## ask quiz What is stored in \`self.tasks\`?
+ The running or finished task for each id
- The text of each user
- A thread pool
- The ids that failed
= A task can be awaited by many callers, even before it is finished.
## ask quiz 100 tasks call \`get(7)\` at the same moment. How often does \`load\` run?
+ 1 time
- 100 times
- 7 times
- Never
= The first call puts a task into the dictionary. The other 99 find it there and wait for the same one.
## ask quiz Why is a failed task deleted from the dictionary?
+ So that the next \`get\` tries again
- To save memory
- Python needs it
- So that nobody sees the error
= Otherwise the old error would be kept for ever, even when the network is back.

#> The storm station
The weather station on the pass gets reports from everywhere. Tonight it must not go down.
## learn
A **service** that runs for a long time needs: limits, timeouts, new tries with pauses, and a clean end.
**Async generators** give values over time: \`async def\` with \`yield\`, used with \`async for\`.
**Graceful shutdown** means: take no new work, finish what is started, then stop. \`asyncio.Event\` is a simple signal: \`await stop.wait()\` and \`stop.set()\`.
The whole pass was preparation for this. Build it from the small pieces that you know.
## demo
import asyncio

async def reports():
    for wind in (20, 95, 60):
        await asyncio.sleep(1)
        yield wind

async def main():
    async for wind in reports():
        print("STORM" if wind > 80 else "ok", wind)

    stop = asyncio.Event()

    async def guard():
        await stop.wait()
        print("closing down")

    g = asyncio.create_task(guard())
    await asyncio.sleep(1)
    stop.set()
    await g

asyncio.run(main())
## quiz What is a graceful shutdown?
+ No new work, finish what is running, then stop
- Stop at once
- Start again after an error
- Shut down at night
= If you simply kill the program, half-finished work is lost, such as a payment that was charged but never saved.
## predict What does this print?
import asyncio

async def gen():
    yield 1
    yield 2

async def main():
    print([x async for x in gen()])

asyncio.run(main())
+ [1, 2]
- 1 2
- An error
- []
= A comprehension can use async for inside a coroutine.
## task
Write \`station(sources, limit=2, seconds=3)\`. \`sources\` is a dictionary from name to a coroutine function that returns a wind speed. It is an **async generator**: it gives tuples \`(name, wind)\` **in the order in which they get ready**.
At most \`limit\` sources are asked at the same time. An answer may take at most \`seconds\`. An error or a timeout gives one more try after a pause of 1 second. If that fails too, it gives \`(name, None)\`.
Then write the coroutine \`strongest(sources)\`: it uses \`station\` and returns the name with the strongest wind, or \`None\` if no source has an answer.
## start
= import asyncio
= 
~ async def station(sources, limit=2, seconds=3):
~     for name, ask in sources.items():
~         yield name, await ask()
~ 
~ async def strongest(sources):
~     return None
~ 
= async def north():
=     await asyncio.sleep(1)
=     return 95
= 
= print(asyncio.run(strongest({"north": north})))
## done
import asyncio

async def station(sources, limit=2, seconds=3):
    places = asyncio.Semaphore(limit)

    async def one(name, ask):
        async with places:
            for attempt in (1, 2):
                try:
                    async with asyncio.timeout(seconds):
                        return name, await ask()
                except Exception:
                    if attempt == 1:
                        await asyncio.sleep(1)
            return name, None

    jobs = [asyncio.create_task(one(name, ask)) for name, ask in sources.items()]
    for ready in asyncio.as_completed(jobs):
        yield await ready

async def strongest(sources):
    best = None
    async for name, wind in station(sources):
        if wind is not None and (best is None or wind > best[1]):
            best = (name, wind)
    return best[0] if best else None

async def north():
    await asyncio.sleep(1)
    return 95

print(asyncio.run(strongest({"north": north})))
## test answers come in the order in which they are ready
def s(sec, w):
    async def f(): await asyncio.sleep(sec); return w
    return f
async def m(src, **k): return [x async for x in station(src, **k)]
eq(arun(m({"a": s(2, 1), "b": s(1, 2)})), [("b", 2), ("a", 1)])
## test at most two sources at the same time
def s(sec, w):
    async def f(): await asyncio.sleep(sec); return w
    return f
async def m(src, **k): return [x async for x in station(src, **k)]
near(took(lambda: arun(m({str(i): s(2, i) for i in range(6)}))), 6, "seconds for 6 sources", by=.1); near(took(lambda: arun(m({str(i): s(2, i) for i in range(6)}, limit=6))), 2, "seconds with limit=6", by=.1)
## test an error gets one more try after 1 second
n = []
async def shaky():
    n.append(1); await asyncio.sleep(1)
    if len(n) == 1: raise OSError()
    return 50
async def bad(): raise OSError()
async def m(src): return [x async for x in station(src)]
near(took(lambda: eq(arun(m({"s": shaky})), [("s", 50)])), 3, "seconds", by=.1); eq(arun(m({"b": bad})), [("b", None)])
## test slow answers are stopped
async def slow(): await asyncio.sleep(100)
async def m(src): return [x async for x in station(src)]
near(took(lambda: eq(arun(m({"x": slow})), [("x", None)])), 7, "seconds for two tries of 3 and a pause", by=.1)
## test strongest finds the name
def s(w):
    async def f():
        if w is None: raise OSError()
        return w
    return f
eq(arun(strongest({"a": s(5), "b": s(80), "c": s(None)})), "b"); eq(arun(strongest({"c": s(None)})), None); eq(arun(strongest({"a": s(0)})), "a", "a wind of 0")
## hint
An inner coroutine \`one(name, ask)\` does everything for one source and returns a tuple. Start one task for each source.
## hint
\`for ready in asyncio.as_completed(jobs): yield await ready\` gives the results as they come.
## why
Limit, timeout and new try are all inside one, so the part that collects the answers stays short. A wind of 0 is a real answer, which is why the code asks "is not None".
## ask quiz Why is the timeout **inside** \`async with places\`?
+ Waiting for a free place should not use up the time
- Python only allows this order
- It makes the limit bigger
- Then the timeout applies to all sources together
= The clock starts when the source is really asked.
## ask quiz In which order does \`station\` give its results?
+ In the order in which the answers are ready
- In the order of the dictionary
- Sorted by wind
- Sorted by name
= \`asyncio.as_completed\` hands out each result as soon as it is there.
## ask bug This version loses a source with a wind of 0. Which line is the reason?
best = None
async for name, wind in station(sources):
>>     if wind and (best is None or wind > best[1]):
        best = (name, wind)
= 0 counts as False. Ask \`wind is not None\` when 0 is a real value.
`,"./worlds/9.md":`#> Crystal Lake
topic: Data, NumPy, pandas and machine learning
color: #10697f

#> NumPy arrays
Under the ice lie millions of crystals. Counting them one by one would take all winter.
## packages numpy
## learn
**NumPy** is the base of nearly all number work in Python. An **array** holds many values of **one** type in one block of memory.
Calculations work on the whole array at once: \`a * 2\`, \`a + b\`, \`np.sqrt(a)\`. This is called **vectorised**, runs in fast C code, and is often 50 times faster than a loop.
Make arrays with \`np.array([1, 2])\`, \`np.arange(0, 10, 2)\`, \`np.linspace(0, 1, 5)\`, \`np.zeros((2, 3))\`. \`a.shape\` is the size, \`a.dtype\` the type.
\`a.mean()\`, \`a.sum()\`, \`a.max()\`, \`a.std()\` sum it up. With 2 dimensions, \`axis=0\` goes down the columns and \`axis=1\` along the rows.
The habit is \`import numpy as np\`.
## demo
import numpy as np

depth = np.array([12.0, 30.5, 7.2, 18.0])
print(depth * 2)
print(depth - depth.mean())
print(depth.max(), depth.argmax(), depth.dtype)

grid = np.arange(6).reshape(2, 3)
print(grid, grid.shape)
print(grid.sum(axis=0), grid.sum(axis=1))
print([1, 2] * 2, np.array([1, 2]) * 2)     # list and array are different!
## predict What does this print?
import numpy as np
a = np.array([1, 2, 3])
b = np.array([10, 20, 30])
print(a + b)
+ [11 22 33]
- [ 1 2 3 10 20 30]
- 66
- An error
= Arrays add place by place. Two lists with + would be put one after the other.
## quiz \`m\` has the shape (100, 3): 100 people with 3 values each. What does \`m.mean(axis=0)\` give?
+ 3 numbers, the average of each column
- 100 numbers, the average of each person
- One number
- An error
= axis=0 is the direction that disappears. The 100 rows are squeezed into one.
## task
Write these functions without a \`for\` loop:
\`normalise(a)\`: moves an array to the range 0 to 1: minus the smallest value, divided by (biggest minus smallest). If all values are equal, return zeros.
\`best_day(grid)\`: \`grid\` has one row for each lake and one column for each day. Return the number of the day (from 0) with the biggest **sum** over all lakes.
\`distances(points, centre)\`: \`points\` has the shape (n, 2), \`centre\` is (x, y). Return the n distances to the centre.
## start
= import numpy as np
= 
~ def normalise(a):
~     return a / a.max()
~ 
~ def best_day(grid):
~     return 0
~ 
~ def distances(points, centre):
~     return points - centre
~ 
= print(normalise(np.array([2.0, 4.0, 6.0])))
## done
import numpy as np

def normalise(a):
    span = a.max() - a.min()
    if span == 0:
        return np.zeros_like(a, dtype=float)
    return (a - a.min()) / span

def best_day(grid):
    return int(grid.sum(axis=0).argmax())

def distances(points, centre):
    return np.sqrt(((points - centre) ** 2).sum(axis=1))

print(normalise(np.array([2.0, 4.0, 6.0])))
## test normalise goes from 0 to 1
import numpy as np; eq(normalise(np.array([2.0, 4.0, 6.0])).tolist(), [0, .5, 1]); eq(normalise(np.array([5, 5])).tolist(), [0, 0], "equal values")
## test best_day finds the column
import numpy as np; eq(best_day(np.array([[1, 9, 2], [1, 0, 9]])), 2); eq(best_day(np.array([[5, 1]])), 0)
## test distances works for all points at once
import numpy as np; eq(distances(np.array([[3, 4], [0, 0], [6, 8]]), np.array([0, 0])).tolist(), [5, 0, 10]); eq(distances(np.array([[1, 1]]), (1, 3)).tolist(), [2])
## test there is no loop
ok(not uses("For") and not uses("ListComp") and not uses("While"), "Calculate with whole arrays, without a loop")
## hint
\`grid.sum(axis=0)\` adds up each column, and \`argmax()\` gives the place of the biggest.
## hint
Distance: \`((points - centre) ** 2).sum(axis=1)\`, then the square root with \`np.sqrt\`.
## why
Every line works on all values at once. points - centre works although the shapes differ, because NumPy repeats the centre for each row.

#> Masks and broadcasting
The snake wants only the blue crystals, and it wants them all with one grip.
## packages numpy
## learn
A comparison gives an array of True and False, a **mask**: \`a > 5\`. \`a[a > 5]\` takes only these values, and \`a[a > 5] = 0\` changes them. \`mask.sum()\` counts, because True is 1.
Combine masks with \`&\`, \`|\`, \`~\` and use brackets: \`(a > 2) & (a < 9)\`. The words \`and\` and \`or\` do not work here.
\`np.where(mask, x, y)\` chooses place by place.
**Broadcasting** fits shapes together: a (3, 1) and a (4,) array make (3, 4). From the right, each size must be equal or 1.
A slice of an array is a **view**: change it, and the original changes. Use \`.copy()\` if you do not want that.
## demo
import numpy as np

size = np.array([3, 12, 7, 25, 1])
print(size > 5, (size > 5).sum())
print(size[(size > 2) & (size < 20)])
print(np.where(size > 10, "big", "small"))

rows = np.array([[1], [2], [3]])
cols = np.array([10, 20])
print(rows * cols)

part = size[:2]
part[0] = 99
print(size)              # the original has changed!
## bug Which line raises an error?
import numpy as np
a = np.array([1, 5, 9])
small = a < 6
>> both = (a > 2) and (a < 6)
print(a[small])
= "and" wants one single truth, but here are three. Use & with brackets.
## predict What does this print?
import numpy as np
a = np.array([4, 8, 6])
print(a[a != 8].sum())
+ 10
- 18
- 2
- [4 6]
= The mask keeps 4 and 6, and the sum is 10.
## task
\`temps\` has the shape (lakes, days). A value of \`-999\` means that the sensor was broken.
\`clean(temps)\`: returns a **new** float array in which every -999 is replaced by the average of the good values of the **same lake** (the row). The old array stays unchanged. Every lake has at least one good value.
\`warm_days(temps, limit)\`: how many days have a temperature above \`limit\` in **all** lakes?
\`table(n)\`: the multiplication table from 1 to n as an array of the shape (n, n), with broadcasting.
## start
= import numpy as np
= 
~ def clean(temps):
~     temps[temps == -999] = 0
~     return temps
~ 
~ def warm_days(temps, limit):
~     return (temps > limit).sum()
~ 
~ def table(n):
~     return np.zeros((n, n))
~ 
= print(clean(np.array([[4, -999, 8], [1, 1, 1]])))
## done
import numpy as np

def clean(temps):
    bad = temps == -999
    good_sum = np.where(bad, 0, temps).sum(axis=1, keepdims=True)
    good_count = (~bad).sum(axis=1, keepdims=True)
    return np.where(bad, good_sum / good_count, temps)

def warm_days(temps, limit):
    return int((temps > limit).all(axis=0).sum())

def table(n):
    k = np.arange(1, n + 1)
    return k[:, None] * k

print(clean(np.array([[4, -999, 8], [1, 1, 1]])))
## test clean fills with the average of the row
import numpy as np; eq(clean(np.array([[4, -999, 8], [1, 1, 1], [-999, -999, 5]])).tolist(), [[4, 6, 8], [1, 1, 1], [5, 5, 5]])
## test the old array stays the same
import numpy as np; a = np.array([[4, -999]]); clean(a); eq(a.tolist(), [[4, -999]])
## test warm_days counts days that are warm everywhere
import numpy as np; eq(warm_days(np.array([[5, 9, 9], [9, 9, 2]]), 4), 2); eq(warm_days(np.array([[1]]), 4), 0)
## test table is right
import numpy as np; eq(table(3).tolist(), [[1, 2, 3], [2, 4, 6], [3, 6, 9]]); eq(table(12)[11, 11], 144)
## test there is no loop
ok(not uses("For") and not uses("ListComp") and not uses("While"), "Calculate with whole arrays, without a loop")
## hint
\`(temps > limit).all(axis=0)\` is True for each day that is warm in all lakes.
## hint
\`keepdims=True\` keeps the shape (lakes, 1), so the average fits to each row. \`k[:, None]\` makes a column out of a row.
## why
Masks replace the if, axis replaces the inner loop, and broadcasting spreads one average over the whole row. where builds a new array, so the old one is safe.

#> pandas: tables
A fisher keeps a big book: day, lake, catch. The snake wants to ask it questions.
## packages pandas
## learn
**pandas** works with tables. A \`DataFrame\` is a table, and each column is a \`Series\`. The habit is \`import pandas as pd\`.
Read data with \`pd.read_csv("catch.csv")\`. First look at it: \`df.head()\`, \`df.shape\`, \`df.dtypes\`, \`df.describe()\`.
\`df["fish"]\` is one column, \`df[["lake", "fish"]]\` are two. \`df[df["fish"] > 5]\` keeps rows. \`df.loc[rows, "column"]\` picks by name, \`df.iloc[0]\` by position.
A new column: \`df["kg"] = df["fish"] * 0.4\`. Sort with \`df.sort_values("fish", ascending=False)\`.
As with NumPy, combine conditions with \`&\` and \`|\` and use brackets.
## file catch.csv
day,lake,fish,price
2026-06-01,Blue,12,3.5
2026-06-01,Deep,4,8.0
2026-06-02,Blue,7,3.5
2026-06-02,Deep,9,7.5
2026-06-03,Moon,1,20.0
## demo
import pandas as pd

df = pd.read_csv("catch.csv")
print(df.head(3))
print(df.shape, list(df.columns))
print(df["fish"].mean(), df["lake"].unique())

df["money"] = df["fish"] * df["price"]
print(df[(df["fish"] > 5) & (df["lake"] == "Blue")])
print(df.sort_values("money", ascending=False).iloc[0]["lake"])
## gap Keep only the rows from the lake Moon.
moon = df[___ == "Moon"]
+ df["lake"]
- "lake"
- lake
- df.rows
= The comparison makes one True or False for each row, and df[...] keeps the True ones.
## quiz What is the difference between \`df["fish"]\` and \`df[["fish"]]\`?
+ The first is a Series, the second a table with one column
- There is none
- The second is a copy
- The first is faster
= One name gives a column, a list of names gives a DataFrame.
## task
Write two functions with a path to a CSV like \`catch.csv\`:
\`top_catches(path, n)\`: the \`n\` rows with the most **money** (\`fish * price\`), biggest first. Return a list of tuples \`(day, lake, money)\`.
\`summary(path, lake)\`: for one lake, a dictionary with \`days\` (number of rows), \`fish\` (sum) and \`best_day\` (the day with the most fish). For a lake that does not exist: \`{"days": 0, "fish": 0, "best_day": None}\`.
## start
= import pandas as pd
= 
~ def top_catches(path, n):
~     df = pd.read_csv(path)
~     return df.head(n)
~ 
~ def summary(path, lake):
~     df = pd.read_csv(path)
~     return {"days": len(df), "fish": 0, "best_day": None}
~ 
= print(top_catches("catch.csv", 2))
= print(summary("catch.csv", "Blue"))
## done
import pandas as pd

def top_catches(path, n):
    df = pd.read_csv(path)
    df["money"] = df["fish"] * df["price"]
    best = df.sort_values("money", ascending=False).head(n)
    return list(zip(best["day"], best["lake"], best["money"].tolist()))

def summary(path, lake):
    df = pd.read_csv(path)
    rows = df[df["lake"] == lake]
    if rows.empty:
        return {"days": 0, "fish": 0, "best_day": None}
    best = rows.loc[rows["fish"].idxmax(), "day"]
    return {"days": len(rows), "fish": int(rows["fish"].sum()), "best_day": best}

print(top_catches("catch.csv", 2))
print(summary("catch.csv", "Blue"))
## test top_catches gives the best rows
eq(top_catches("catch.csv", 2), [("2026-06-02", "Deep", 67.5), ("2026-06-01", "Blue", 42.0)]); eq(len(top_catches("catch.csv", 99)), 5)
## test summary adds up one lake
eq(summary("catch.csv", "Blue"), {"days": 2, "fish": 19, "best_day": "2026-06-01"}); eq(summary("catch.csv", "Deep"), {"days": 2, "fish": 13, "best_day": "2026-06-02"})
## test a lake that does not exist gives zeros
eq(summary("catch.csv", "Lava"), {"days": 0, "fish": 0, "best_day": None})
## hint
Make the column \`money\` first, then \`sort_values("money", ascending=False).head(n)\`.
## hint
\`rows["fish"].idxmax()\` gives the label of the row with the most fish, and \`rows.loc[label, "day"]\` the day.
## why
A table is asked in steps: calculate, filter, sort, take. rows.empty catches the case in which idxmax would raise an error.

#> Cleaning data
Real books have coffee stains, missing pages and three ways to write the same name.
## packages pandas
## learn
Most of the time in data work goes into **cleaning**. Missing values are \`NaN\`. Find them with \`df.isna().sum()\`, drop them with \`dropna(subset=["fish"])\`, or fill them with \`fillna(0)\`.
Whether you drop or fill is a decision about meaning: "not measured" is not the same as 0.
Numbers that came as text: \`pd.to_numeric(col, errors="coerce")\` turns the impossible ones into NaN. Dates: \`pd.to_datetime(col, errors="coerce")\`.
Text in a whole column: \`df["lake"].str.strip().str.lower()\`. Doubles: \`df.drop_duplicates()\`.
Write cleaning as a function, not by hand. Next month you get the same mess again.
## file raw.csv
day,lake,fish
2026-06-01, Blue ,12
2026-06-01,DEEP,four
2026-06-01, Blue ,12
2026-06-02,deep,
not a day,blue,3
2026-06-03,Blue,8
## demo
import pandas as pd

df = pd.read_csv("raw.csv")
print(df.isna().sum())

df["lake"] = df["lake"].str.strip().str.title()
df["fish"] = pd.to_numeric(df["fish"], errors="coerce")
df["day"] = pd.to_datetime(df["day"], errors="coerce")
print(df)
print(df.drop_duplicates().dropna())
## quiz A sensor was off for two days. What do you do with the missing temperatures?
+ It depends, but not simply 0
- Always fill in 0
- Always delete the whole table
- Nothing can be missing
= 0 degrees would be a wrong measurement. Drop the rows, fill with a sensible value, or keep NaN, and write down what you did.
## predict What does this print?
import pandas as pd
s = pd.to_numeric(pd.Series(["4", "x", "6"]), errors="coerce")
print(s.isna().sum(), s.sum())
+ 1 10.0
- 0 10
- 1 nan
- An error
= "x" becomes NaN, and pandas leaves NaN out of sums.
## task
Write \`tidy(path)\` for files like \`raw.csv\`. Return a clean DataFrame:
lake names without spaces around them and with a big first letter (\`Blue\`), \`day\` as real dates, rows **without a valid date** removed.
\`fish\` as numbers. Missing or impossible values are filled with the **median** of the same lake. If a lake has no good number at all, remove its rows.
Remove doubles (after cleaning the names), sort by day and then lake, and number the rows from 0 (\`reset_index(drop=True)\`). \`fish\` is a float column.
## start
= import pandas as pd
= 
~ def tidy(path):
~     df = pd.read_csv(path)
~     df = df.dropna()
~     return df
~ 
= print(tidy("raw.csv"))
## done
import pandas as pd

def tidy(path):
    df = pd.read_csv(path)
    df["lake"] = df["lake"].str.strip().str.capitalize()
    df["day"] = pd.to_datetime(df["day"], errors="coerce")
    df["fish"] = pd.to_numeric(df["fish"], errors="coerce").astype(float)
    df = df.dropna(subset=["day"]).drop_duplicates()
    middle = df.groupby("lake")["fish"].transform("median")
    df["fish"] = df["fish"].fillna(middle)
    df = df.dropna(subset=["fish"])
    return df.sort_values(["day", "lake"]).reset_index(drop=True)

print(tidy("raw.csv"))
## test names, dates and doubles are clean
d = tidy("raw.csv"); eq(d["lake"].tolist(), ["Blue", "Blue"], "the lakes"); eq(d["day"].dt.strftime("%m-%d").tolist(), ["06-01", "06-03"], "the days"); eq(d.index.tolist(), [0, 1], "the row numbers")
## test missing numbers get the median of the lake
open("b.csv", "w").write("day,lake,fish\\n2026-01-03,moon,\\n2026-01-01, Moon,2\\n2026-01-02,MOON,10\\n2026-01-04,moon,4\\n2026-01-01,Ash,x\\n2026-01-02,ash,5\\n"); d = tidy("b.csv"); eq(list(zip(d["lake"], d["fish"].tolist())), [("Ash", 5), ("Moon", 2), ("Ash", 5), ("Moon", 10), ("Moon", 4), ("Moon", 4)])
## test a lake without any good number disappears
open("c.csv", "w").write("day,lake,fish\\n2026-01-03,moon,\\n2026-01-01,ash,1\\n"); d = tidy("c.csv"); eq(d["lake"].tolist(), ["Ash"]); eq(str(d["fish"].dtype), "float64", "the type of fish")
## hint
The order: clean the names and types, remove bad dates and doubles, fill, remove the rest, sort.
## hint
\`df.groupby("lake")["fish"].transform("median")\` gives the median of its lake for each row, and \`fillna\` takes it.
## why
transform gives back a column as long as the table, so it fits into fillna. Cleaning the names first is important, otherwise "Blue" and " Blue " would be two lakes.

#> Groups and joins
Which lake is the best? For that, all pages of one lake must come together on one pile.
## packages pandas
## learn
\`df.groupby("lake")["fish"].sum()\` makes one pile for each lake and adds up. Think of it as **split, apply, combine**.
Several results at once: \`df.groupby("lake").agg(total=("fish", "sum"), days=("day", "count"))\`. \`as_index=False\` keeps the group as a normal column.
\`left.merge(right, on="lake", how="left")\` joins two tables. \`inner\` keeps only matches, \`left\` keeps all rows of the left table and puts NaN where nothing fits.
\`pivot_table(index=..., columns=..., values=..., aggfunc="sum")\` makes a cross table.
Big data? **Polars** and **DuckDB** do the same much faster. The ideas stay.
For charts: \`df.plot()\`, matplotlib, seaborn or plotly.
## file catch.csv
lake,person,fish
Blue,Mira,5
Blue,Bo,7
Deep,Mira,2
Moon,Kai,9
Deep,Bo,1
## file lakes.csv
lake,area
Blue,4
Deep,10
Ice,3
## demo
import pandas as pd

catch = pd.read_csv("catch.csv")
lakes = pd.read_csv("lakes.csv")

print(catch.groupby("lake")["fish"].sum())
print(catch.groupby("lake", as_index=False).agg(total=("fish", "sum"), people=("person", "nunique")))
print(catch.merge(lakes, on="lake", how="left"))
print(catch.pivot_table(index="person", columns="lake", values="fish", aggfunc="sum", fill_value=0))
## quiz \`catch\` has the lake Moon, \`lakes\` does not. What does an inner merge do with it?
+ The rows for Moon disappear
- Moon gets NaN
- It raises an error
- Moon gets 0
= inner keeps only what is in both tables. This is a common reason for rows that vanish. Use how="left" to keep them.
## order Find the lake with the most fish.
per_lake = df.groupby("lake")["fish"].sum()
ranked = per_lake.sort_values(ascending=False)
print(ranked.index[0])
= Group and add up, sort, take the first label. per_lake.idxmax() would do the last two steps at once.
## task
Write two functions with the two paths:
\`report(catch_path, lakes_path)\`: a DataFrame with the columns \`lake\`, \`fish\` (sum), \`people\` (number of different persons), \`area\`, and \`per_km\` (fish divided by area, rounded to 2 digits). **All** lakes that appear in the catch are in it, also without an area (then \`area\` and \`per_km\` are NaN). Sorted by \`fish\`, biggest first, rows numbered from 0.
\`champion(catch_path)\`: a dictionary from lake to the person with the most fish there.
## start
= import pandas as pd
= 
~ def report(catch_path, lakes_path):
~     catch = pd.read_csv(catch_path)
~     return catch.groupby("lake", as_index=False)["fish"].sum()
~ 
~ def champion(catch_path):
~     return {}
~ 
= print(report("catch.csv", "lakes.csv"))
= print(champion("catch.csv"))
## done
import pandas as pd

def report(catch_path, lakes_path):
    catch, lakes = pd.read_csv(catch_path), pd.read_csv(lakes_path)
    result = catch.groupby("lake", as_index=False).agg(fish=("fish", "sum"), people=("person", "nunique"))
    result = result.merge(lakes, on="lake", how="left")
    result["per_km"] = (result["fish"] / result["area"]).round(2)
    return result.sort_values("fish", ascending=False).reset_index(drop=True)

def champion(catch_path):
    catch = pd.read_csv(catch_path)
    totals = catch.groupby(["lake", "person"], as_index=False)["fish"].sum()
    best = totals.loc[totals.groupby("lake")["fish"].idxmax()]
    return dict(zip(best["lake"], best["person"]))

print(report("catch.csv", "lakes.csv"))
print(champion("catch.csv"))
## test report has the right columns and order
r = report("catch.csv", "lakes.csv"); eq(list(r.columns), ["lake", "fish", "people", "area", "per_km"]); eq(list(zip(r["lake"], r["fish"].tolist(), r["people"].tolist())), [("Blue", 12, 2), ("Moon", 9, 1), ("Deep", 3, 2)])
## test per_km is worked out, and lakes without area stay
r = report("catch.csv", "lakes.csv").set_index("lake"); near(r.loc["Blue", "per_km"], 3.0); near(r.loc["Deep", "per_km"], .3); ok(r.loc["Moon", ["area", "per_km"]].isna().all(), "Moon has no area, so both values must be NaN")
## test champion adds up all catches of a person
open("d.csv", "w").write("lake,person,fish\\nA,x,5\\nA,y,3\\nA,y,3\\nB,x,1\\n"); eq(champion("d.csv"), {"A": "y", "B": "x"}); eq(champion("catch.csv"), {"Blue": "Bo", "Deep": "Mira", "Moon": "Kai"})
## hint
\`agg(fish=("fish", "sum"), people=("person", "nunique"))\` gives both columns, then merge with \`how="left"\`.
## hint
For the champion, first group by \`["lake", "person"]\` and add up. Then \`idxmax\` for each lake gives the row label.
## why
Two steps of grouping answer a question with two levels: first the sum for each person, then the best for each lake. The left join makes sure that no lake is lost.

#> A model that learns
Deep under the ice, a pattern: the deeper the water, the bigger the fish. Can the snake predict the next one?
## packages numpy
## learn
**Machine learning** finds a rule in examples. Here the rule is a line: \`y = w * x + b\`. **Training** means finding good numbers w and b.
The **loss** says how wrong the model is, for example the average of the squared errors. **Gradient descent** changes w and b a little in the direction in which the loss gets smaller, again and again.
Test on data that the model has **not** seen. If it is great on the training data and bad on new data, it has learned by heart: **overfitting**.
In practice you use libraries: **scikit-learn** for tables, **PyTorch** for neural networks, **Hugging Face** for ready models, and an API for large language models. They all do this same loop: predict, measure, correct.
## demo
import numpy as np

rng = np.random.default_rng(1)
depth = rng.uniform(0, 10, 50)
size = 3 * depth + 5 + rng.normal(0, 1, 50)     # the hidden rule, with noise

w, b = 0.0, 0.0
for step in range(2001):
    error = w * depth + b - size
    w -= 0.01 * 2 * (error * depth).mean()
    b -= 0.01 * 2 * error.mean()
    if step % 500 == 0:
        print(f"step {step}: loss {(error ** 2).mean():.2f}, w {w:.2f}, b {b:.2f}")

print(f"a fish at depth 7: about {w * 7 + b:.1f}")
## quiz A model is right for 99% of the training data and 60% of the new data. What is this?
+ Overfitting
- A perfect model
- Underfitting
- A mistake in Python
= It has learned the examples by heart instead of the rule. More data, a simpler model or regularisation help.
## order One round of training.
prediction = w * x + b
error = prediction - y
gradient = 2 * (error * x).mean()
w = w - rate * gradient
= Predict, measure, find the direction, take a small step against it.
## task
Write a class \`Line\` like the models in scikit-learn:
\`fit(x, y, rate=0.01, steps=5000)\`: finds \`self.w\` and \`self.b\` with gradient descent, starting from 0, and returns \`self\`.
\`predict(x)\`: gives the predictions for an array.
\`score(x, y)\`: the mean absolute error (average of the absolute differences).
Then write \`split(x, y, share=0.8, seed=0)\`: mixes the rows with \`np.random.default_rng(seed).permutation(len(x))\` and returns \`x_train, x_test, y_train, y_test\`. The first \`share\` of the mixed rows (rounded down with \`int\`) is for training.
## start
= import numpy as np
= 
~ class Line:
~     def fit(self, x, y, rate=0.01, steps=5000):
~         self.w, self.b = 0.0, 0.0
~         return self
~ 
~     def predict(self, x):
~         return self.w * x + self.b
~ 
~     def score(self, x, y):
~         return 0
~ 
~ def split(x, y, share=0.8, seed=0):
~     n = int(len(x) * share)
~     return x[:n], x[n:], y[:n], y[n:]
~ 
= x = np.arange(10.0)
= print(Line().fit(x, 2 * x + 1).predict(np.array([20.0])))
## done
import numpy as np

class Line:
    def fit(self, x, y, rate=0.01, steps=5000):
        self.w, self.b = 0.0, 0.0
        for _ in range(steps):
            error = self.predict(x) - y
            self.w -= rate * 2 * (error * x).mean()
            self.b -= rate * 2 * error.mean()
        return self

    def predict(self, x):
        return self.w * x + self.b

    def score(self, x, y):
        return np.abs(self.predict(x) - y).mean()

def split(x, y, share=0.8, seed=0):
    order = np.random.default_rng(seed).permutation(len(x))
    n = int(len(x) * share)
    train, test = order[:n], order[n:]
    return x[train], x[test], y[train], y[test]

x = np.arange(10.0)
print(Line().fit(x, 2 * x + 1).predict(np.array([20.0])))
## test the line finds the rule
import numpy as np; x = np.arange(10.0); m = Line().fit(x, 2 * x + 1); near(m.w, 2, "w", by=.01); near(m.b, 1, "b", by=.05); m = Line().fit(x, -3 * x + 4); near(m.predict(np.array([2.0]))[0], -2, "the prediction", by=.05)
## test score is the mean absolute error
import numpy as np; m = Line(); m.w, m.b = 1.0, 0.0; near(m.score(np.array([1.0, 2.0]), np.array([2.0, 0.0])), 1.5)
## test split mixes and keeps pairs together
import numpy as np; x = np.arange(10.0); a, b, c, d = split(x, x * 2); eq((len(a), len(b)), (8, 2), "the sizes"); ok((a * 2 == c).all() and (b * 2 == d).all(), "x and y no longer fit together"); eq(sorted([*a, *b]), x.tolist(), "all rows"); ok(a.tolist() != sorted(a.tolist()), "The rows must be mixed")
## test the same seed gives the same split
import numpy as np; x = np.arange(20.0); eq(split(x, x, seed=3)[0].tolist(), split(x, x, seed=3)[0].tolist()); ok(split(x, x, seed=3)[0].tolist() != split(x, x, seed=4)[0].tolist(), "Another seed should give another split")
## hint
One step: \`error = self.predict(x) - y\`, then \`self.w -= rate * 2 * (error * x).mean()\` and the same for b without x.
## hint
An array can be indexed with an array of positions: \`x[order[:n]]\`. Use the same order for x and y.
## why
Each step goes a little downhill on the loss. Mixing with a fixed seed makes the test fair and repeatable. fit returns self, so calls can be chained, as in scikit-learn.

#> The lake report
The village council wants numbers it can trust, by tomorrow morning.
## packages pandas
## learn
A data project has steps: get the data, look at it, clean it, ask questions, check the answers, tell the story.
**Notebooks** (Jupyter, Marimo) are good for exploring. Move code that you need again into normal functions with tests.
Check your own result: do the parts add up to the total? How many rows did you lose on the way? A number without a check is a guess.
Name the limits: missing days, broken sensors, small groups. That is a part of the answer.
Useful for dates: \`df["day"].dt.month\`, \`df.resample("W", on="day")["fish"].sum()\`, \`df["fish"].rolling(3).mean()\`, \`df["fish"].pct_change()\`.
## file fish.csv
day,lake,fish
2026-05-30,Blue,10
2026-05-31,blue,20
2026-06-01,Blue,30
2026-06-02,Blue,-5
2026-06-02,Deep,4
2026-06-03,Deep,8
2026-06-04,Deep,?
## demo
import pandas as pd

df = pd.DataFrame({"day": pd.date_range("2026-06-01", periods=6), "fish": [2, 4, 6, 8, 1, 3]})
df["mean3"] = df["fish"].rolling(3).mean()
df["month"] = df["day"].dt.month
print(df)
print(df.resample("W", on="day")["fish"].sum())
## quiz Your table had 1,000 rows before a merge and 1,340 after it. What happened?
+ Some keys exist more than once in the other table
- pandas made an error
- Rows with NaN were added
- That is normal and harmless
= Each match makes a row, so doubles in the key multiply rows and make sums wrong. Compare len before and after.
## predict What does this print?
import pandas as pd
s = pd.Series([10, 15, 30])
print(s.pct_change().tolist()[2])
+ 1.0
- 2.0
- 0.5
- 15.0
= From 15 to 30 is plus 100%, written as 1.0.
## task
Write \`lake_report(path)\`. It returns a dictionary:
\`"rows_dropped"\`: the number of rows with a value for \`fish\` that is not a number or is negative. They are ignored in everything else.
\`"by_month"\`: a dictionary from \`"2026-05"\` to the sum of fish as an int.
\`"best"\`: a tuple of the lake with the highest **average** for one row, and this average rounded to 1 digit. Lake names are written in different ways (\`blue\`, \`Blue\`).
\`"record"\`: the day \`2026-06-01\` with the most fish of all lakes together, as text.
\`"ok"\`: True if the months add up to the total of all good rows.
## start
= import pandas as pd
= 
~ def lake_report(path):
~     df = pd.read_csv(path)
~     return {"rows_dropped": 0, "by_month": {}, "best": None, "record": None, "ok": False}
~ 
= print(lake_report("fish.csv"))
## done
import pandas as pd

def lake_report(path):
    df = pd.read_csv(path, parse_dates=["day"])
    df["fish"] = pd.to_numeric(df["fish"], errors="coerce")
    df["lake"] = df["lake"].str.strip().str.capitalize()
    good = df[df["fish"] >= 0]

    by_month = good.groupby(good["day"].dt.strftime("%Y-%m"))["fish"].sum()
    averages = good.groupby("lake")["fish"].mean()
    per_day = good.groupby("day")["fish"].sum()
    return {
        "rows_dropped": len(df) - len(good),
        "by_month": {month: int(n) for month, n in by_month.items()},
        "best": (averages.idxmax(), round(float(averages.max()), 1)),
        "record": per_day.idxmax().strftime("%Y-%m-%d"),
        "ok": bool(by_month.sum() == good["fish"].sum()),
    }

print(lake_report("fish.csv"))
## test bad rows are counted and ignored
r = lake_report("fish.csv"); eq(r["rows_dropped"], 2); eq(r["by_month"], {"2026-05": 30, "2026-06": 42})
## test the best lake has the highest average
eq(lake_report("fish.csv")["best"], ("Blue", 20.0))
## test the record adds up all lakes of a day
open("x.csv", "w").write("day,lake,fish\\n2026-01-01,A,9\\n2026-02-02,A,5\\n2026-02-02,b,6\\n2026-02-03,B ,0\\n"); r = lake_report("x.csv"); eq(r["record"], "2026-02-02"); eq(r["best"], ("A", 7.0)); eq(r["rows_dropped"], 0)
## test the check is there
eq(lake_report("fish.csv")["ok"], True)
## hint
\`df["fish"] >= 0\` is False for NaN too, so one mask removes both kinds of bad rows.
## hint
Group by a month text: \`good.groupby(good["day"].dt.strftime("%Y-%m"))["fish"].sum()\`.
## why
All questions use the same clean table, so their answers fit together. Counting the dropped rows and comparing the sums tells the reader how far to trust the report.
`}),Ce=Object.keys(Se).map((e,t)=>function(e,t){let[n,...r]=t.split(/^#> /m).slice(1),[i,...a]=n.split(`
`),o=e=>a.find(t=>t.startsWith(e+`: `)).slice(e.length+2);return{n:e,name:i.trim(),topic:o(`topic`),color:o(`color`),levels:r.map((t,n)=>{let[i,...a]=t.split(/^## /m),[o,...s]=i.split(`
`),c=n===r.length-1,l=`${e}.${c?`boss`:n+1}`,u={id:l,world:e,n,boss:c,title:o.trim(),story:s.join(` `).trim(),learn:``,demo:``,puzzles:[],task:``,start:{easy:``,medium:``,hard:``},done:``,why:``,tests:[],hints:[],files:{},main:`main.py`,packages:[],asks:[]};for(let e of a){let t=e.indexOf(`
`),[n,...r]=e.slice(0,t).trim().split(` `),i=r.join(` `),a=ye(e.slice(t+1));if(n===`start`)u.start=xe(a);else if(n===`learn`||n===`demo`||n===`task`||n===`done`||n===`why`)u[n]=a;else if(n===`test`)u.tests.push({name:i,code:a});else if(n===`main`)u.main=i;else if(n===`packages`)u.packages=r;else if(n===`hint`)u.hints.push(a);else if(n===`file`)u.files[i]=a;else if(n===`ask`)u.asks.push(be(r[0],r.slice(1).join(` `),a));else if([`quiz`,`predict`,`gap`,`order`,`bug`].includes(n))u.puzzles.push(be(n,i,a));else throw Error(`${l}: unknown part "${n}"`)}return u})}}(t,Se[`./worlds/${t}.md`])),we=Ce.flatMap(e=>e.levels),w=e=>we.find(t=>t.id===e),T='# Python basics\n## What kind of language is Python?\nIt is a high-level language that is interpreted, dynamically typed (names have no fixed type, values do) and strongly typed (`"1" + 1` is an error). It supports functions, classes and functional style.\n## What is the difference between a list and a tuple?\nA list can change, a tuple cannot. A tuple of hashable values can be a dictionary key. Use lists for many things of the same kind, tuples for one thing with fixed parts.\n## When do you use a set?\nTo remove doubles, to test quickly if something is there (O(1) on average), and for "in both" or "only in one" (`&`, `-`). Its items must be hashable, and it has no order.\n## What is the difference between `is` and `==`?\n`==` asks if the content is equal, `is` asks if it is the same object. Use `is` only for `None`, True, False and Enums.\n## Which values count as False?\n`False`, `None`, `0`, `0.0`, and everything empty: `""`, `[]`, `{}`, `()`, `set()`. That is why `if not items` works.\n## Why is `0.1 + 0.2 == 0.3` False?\nFloats are stored in binary and cannot hold 0.1 exactly. Compare with `math.isclose`, use `Decimal` for exact decimals, or count money in whole cents.\n## What does slicing do?\n`a[start:stop:step]` makes a new list or text. The stop is not included. `a[::-1]` turns it around, `a[:]` makes a shallow copy.\n## What is the difference between a shallow and a deep copy?\nA shallow copy (`a.copy()`) makes a new outer object, but the inner ones are shared. `copy.deepcopy` copies everything inside too.\n## What are comprehensions, and when should you not use them?\nA short way to build a list, set or dictionary from a loop. Do not use them only for side effects such as printing, or when they need more than about two parts to read.\n## Is a dictionary ordered?\nYes, it keeps the order in which keys were added, guaranteed since Python 3.7. Looking up a key is O(1) on average.\n## What is the difference between `sort()` and `sorted()`?\n`list.sort()` changes the list and returns `None`. `sorted()` takes any iterable and returns a new list. Both are stable and take `key=` and `reverse=`.\n\n# Functions and iterators\n## What is wrong with `def f(items=[])`?\nThe default is made once, when the function is defined, so all calls share the same list. Use `items=None` and make a new list inside.\n## What are `*args` and `**kwargs`?\nThey collect extra arguments: `args` is a tuple of those by position, `kwargs` a dictionary of those by name. In a call, `*` and `**` do the opposite and unpack.\n## What is a closure?\nA function that remembers names from the function around it. To change such a name inside, you need `nonlocal`.\n## How does Python look up a name?\nIn the order LEGB: local, enclosing functions, global (the module), built-in. An assignment makes a name local unless you say `global` or `nonlocal`.\n## Does Python pass by value or by reference?\nNeither. It passes the object itself (call by sharing). Changing a list inside a function is seen outside, but giving the name a new value is not.\n## What is the difference between an iterable and an iterator?\nAn iterable can give you an iterator with `iter()`. An iterator gives one item for each `next()` and can be used once. A list is an iterable, a file or generator is an iterator.\n## What is a generator, and why use one?\nA function with `yield`. It makes one value at a time and pauses in between. So it needs little memory and works with endless or huge data.\n## What does a decorator do?\nIt takes a function and returns a new one with something extra, such as logging, caching or checks. `@d` above `def f` means `f = d(f)`. Use `functools.wraps` to keep the name and docstring.\n## What is a lambda?\nA small function without a name, with a single expression. Good as a `key=` for sorting. For anything longer, use `def`.\n## Why does `[lambda: i for i in range(3)]` give functions that all return 2?\nThey look up `i` when they are called, and by then it is 2. This is late binding. `lambda i=i: i` keeps the value.\n\n# Classes\n## What is `self`?\nThe object the method was called on. `a.grow(1)` is the same as `Plant.grow(a, 1)`. The name is a habit, not a rule.\n## What is the difference between a class attribute and an instance attribute?\nA class attribute exists once and is shared by all objects. An instance attribute is set on `self` and belongs to one object. A list as a class attribute is a classic mistake.\n## What is the difference between `__str__` and `__repr__`?\n`__str__` is for users, `__repr__` for developers, and ideally looks like the code that makes the object. If `__str__` is missing, `__repr__` is used.\n## What is the difference between `@classmethod` and `@staticmethod`?\nA class method gets the class as `cls` and is often a second way to make objects. A static method gets nothing extra. It is a normal function that lives in the class.\n## What does `@property` do?\nIt makes a method readable like an attribute, and with a setter it can check values. You can start with a plain attribute and add a property later without changing the callers.\n## What is the MRO?\nThe method resolution order: the order in which Python looks through a class and its parents. See it with `Class.__mro__`. `super()` goes to the next one in this order.\n## Inheritance or composition?\nInheritance for a real "is a" where the subclass works everywhere the parent does. Composition ("has a") for everything else. It is easier to change and to test.\n## What does `@dataclass` give you?\nIt writes `__init__`, `__repr__` and `__eq__` from the fields. With `frozen=True` objects cannot change, with `order=True` they can be sorted. It does not check types.\n## What is duck typing?\nPython cares about what an object can do, not about its class. A `Protocol` describes such a shape for type checkers without inheritance.\n## Why must `__hash__` fit to `__eq__`?\nEqual objects need the same hash, otherwise sets and dictionaries cannot find them. If you define `__eq__` alone, Python sets `__hash__` to None and the object is not hashable.\n\n# Packages and uv\n## What is pip, and what is PyPI?\nPyPI is the public store of Python packages. pip is the installer that gets packages from there, together with everything they need.\n## Why do you need virtual environments?\nProjects need different versions of the same package. Each environment is a separate folder with its own packages, so projects do not disturb each other or the Python of the system.\n## What is uv, and why do people use it in place of pip?\nOne fast program for packages, environments, lock files, Python versions and tools. It does the work of pip, venv, pip-tools, pipx and pyenv, and it is often 10 to 100 times faster than pip.\n## What does `uv sync` do?\nIt makes the environment match the lock file exactly. It installs what is missing and removes what does not belong there. If the lock file is out of date, it is updated first, unless you use `--locked` or `--frozen`.\n## What is the difference between `pyproject.toml` and `uv.lock`?\n`pyproject.toml` says what you want, often as a range such as `>=2.31`. `uv.lock` says exactly what was chosen for all packages. Both go into git, and you never edit the lock file by hand.\n## What is the difference between `uv add` and `uv pip install`?\n`uv add` writes the package into the project and the lock file, and installs it. `uv pip install` only changes the environment, so the next `uv sync` removes it again.\n## Should `.venv` go into git?\nNo. It is big and only fits one computer. Put it into `.gitignore` and build it again with `uv sync` or from `requirements.txt`.\n## What is the difference between `uv sync --locked` and `--frozen`?\n`--locked` stops with an error if the lock file does not fit to `pyproject.toml`, which is right for CI. `--frozen` uses the lock file without checking it.\n## What does `uvx` do?\nIt runs a tool once in its own hidden environment, for example `uvx ruff check`. Your project is not changed.\n## What does the version number 2.4.1 mean?\nMajor 2, minor 4, patch 1. By the rules of semantic versioning, a patch fixes mistakes, a minor adds features, and a major may break old code. Not every project follows this strictly.\n## What is a wheel?\nA ready-built package (`.whl`) that only has to be unpacked. A source distribution (`.tar.gz`) may have to be built first, which is slower and may need a compiler.\n\n# Code quality\n## Do type hints change how a program runs?\nNo. Python does not check them. Editors and tools such as mypy or pyright do. Libraries such as Pydantic and FastAPI read them on purpose.\n## How should exceptions be caught?\nCatch the exact kind that you can handle, and keep the `try` short. Never use a bare `except:`, because it also catches Ctrl+C. Use a bare `raise` to pass an error on.\n## What are `else` and `finally` for in a `try`?\n`else` runs if there was no exception, `finally` always runs, and is good for cleaning up.\n## What does `with` do?\nIt calls `__enter__` at the start and `__exit__` at the end, also after an error. So files are closed and locks are given back.\n## What is a pytest fixture?\nA function that prepares something for tests. A test gets it by naming it as a parameter. Code after `yield` cleans up.\n## When do you use a mock?\nTo replace slow, costly or changing things in a test, such as network and time. Patch the name where it is used. Too many mocks make tests that prove nothing.\n## Why use logging and not print?\nIt has levels, times and targets, and can be changed without touching the code. In libraries, print would disturb the program that uses them.\n## How do you find out why a program is slow?\nMeasure first: `cProfile` for the whole program, `timeit` for small pieces. Then improve the slowest part, usually with a better data structure or fewer database calls.\n## What belongs into CI for a Python project?\nThe exact environment (`uv sync --locked`), a linter and formatter (ruff), a type checker, and the tests. A change only goes in if all of them pass.\n\n# Concurrency\n## What is the GIL?\nA lock in the normal CPython that lets only one thread run Python code at a time. Threads still help with waiting, but not with calculating. There is also a free-threaded build without it.\n## When threads, when processes, when async?\nThreads for some slow calls with normal libraries, async for very many connections, processes for heavy calculation. If it is fast enough, none of them.\n## What does `await` do?\nIt waits for a result and gives control back to the event loop, so that other tasks can go on in the meantime.\n## What happens if you call `time.sleep` in a coroutine?\nThe whole event loop stops, and all tasks wait. Use `await asyncio.sleep`, or move slow code away with `asyncio.to_thread`.\n## What is the difference between `gather` and a `TaskGroup`?\nIn a TaskGroup, one failure cancels the others and you get an ExceptionGroup. `gather` can also return errors as results with `return_exceptions=True`.\n## What is a race condition?\nThe result depends on who comes first, for example when two tasks read the same value and both write it back. A lock or one single owner of the data solves it.\n## What is a semaphore?\nA counter of free places. `async with semaphore` lets only that many tasks in at the same time, for example to protect a website from too many requests.\n## What is a deadlock?\nTwo tasks each hold a lock that the other one needs, so both wait for ever. Always take locks in the same order, and use timeouts.\n\n# Web and data\n## What is the difference between GET and POST?\nGET reads and changes nothing, so it can be repeated and cached. POST creates or starts something, and doing it twice may have an effect twice.\n## What do 401, 403, 404, 422 and 500 mean?\n401: I do not know who you are. 403: I know you, but you may not. 404: not there. 422: the data is wrong. 500: the server made a mistake.\n## How do you prevent SQL injection?\nNever put user text into the SQL string. Hand values over as parameters: `execute("... WHERE id = ?", (id,))`. An ORM does this for you.\n## What is a transaction?\nSeveral changes that happen completely or not at all. After an error, a rollback takes everything back. In sqlite3, `with db:` does this.\n## What is an index in a database?\nAn extra sorted structure that finds rows without reading the whole table. Reading gets faster, writing a little slower.\n## Django, Flask or FastAPI?\nDjango brings everything (admin pages, ORM, login) and suits large sites. Flask is small and free. FastAPI is made for APIs, with type hints, checks and async.\n## How do you store passwords?\nOnly as a hash from a slow function made for this, such as argon2 or bcrypt, with a random salt. Never as plain text, and not with plain SHA-256.\n## Why is NumPy faster than a Python loop?\nIts arrays hold values of one type next to each other in memory, and the loop runs in compiled code. So you work with whole arrays, not single items.\n## What is the difference between `merge` with `how="inner"` and `how="left"`?\n`inner` keeps only rows with a match in both tables. `left` keeps all rows of the left table and fills missing values with NaN.\n## What is overfitting?\nA model has learned its training data by heart and is bad on new data. You see it by testing on data it has not seen. More data or a simpler model help.\n\n# Under the hood\n## How does Python run your code?\nIt compiles the text to bytecode, and the interpreter runs that. Bytecode of imported modules is kept in `__pycache__`. The usual interpreter is CPython, written in C.\n## How does Python free memory?\nEach object counts how many references point to it, and at 0 it is removed. A garbage collector also finds groups of objects that only point to each other.\n## Which types can be dictionary keys?\nHashable ones: their hash never changes. Text, numbers, frozensets and tuples with hashable content work. Lists, sets and dictionaries do not.\n## What is Big O?\nIt says how the work grows with the size of the input. Looking into a dictionary is O(1), through a list O(n), sorting is O(n log n), and a loop in a loop is often O(n²).\n## How does a dictionary work inside?\nIt is a hash table. The hash of the key leads to a place in the table, and `==` checks the key there. If the place is taken by another key, Python tries further places.\n## What are `__slots__`?\nA fixed list of attributes in a class. Objects then have no `__dict__`, which saves memory when there are millions of them.\n## What is a descriptor?\nAn object in a class with `__get__` or `__set__` that decides what happens when an attribute is read or written. Properties and methods work this way.\n## What is a metaclass?\nThe class of a class, usually `type`. It decides how classes are made. You rarely need one: `__init_subclass__` or a class decorator is mostly enough.\n## What does `if __name__ == "__main__":` do?\nThe part below only runs when the file is started directly. If another file imports it, `__name__` is the name of the module.\n## What is the difference between a module and a package?\nA module is one file. A package is a folder with modules, mostly with an `__init__.py`. What you install from PyPI is also called a package, more exactly a distribution.\n'.split(/^# /m).slice(1).flatMap(e=>{let[t,...n]=e.split(/^## /m);return n.map(e=>{let[n,...r]=e.split(`
`);return{topic:t.trim(),ask:n,answer:r.join(`
`).trim()}})}),Te=[...new Set(T.map(e=>e.topic))],Ee='# pip and uv side by side\nThe same jobs with the old tools and with uv. Commands for a project start with `uv` and need no activated environment.\n| Job | With pip | With uv |\n| Start a project | make the folder and files yourself | `uv init name` |\n| Make an environment | `python -m venv .venv` | `uv venv`, or by itself |\n| Step into it | `source .venv/bin/activate` | not needed, use `uv run` |\n| Step into it on Windows | `.venv\\Scripts\\activate` | not needed, use `uv run` |\n| Add a package | `pip install requests` | `uv add requests` |\n| Add a developer tool | a second file `requirements-dev.txt` | `uv add --dev pytest` |\n| Remove a package | `pip uninstall requests` | `uv remove requests` |\n| Write down exact versions | `pip freeze > requirements.txt` | `uv lock`, or by itself |\n| Install the same versions | `pip install -r requirements.txt` | `uv sync` |\n| Install on a server | `pip install -r requirements.txt` | `uv sync --locked --no-dev` |\n| Upgrade one package | `pip install -U requests` | `uv lock --upgrade-package requests`, then `uv sync` |\n| Upgrade all | one by one | `uv lock --upgrade`, then `uv sync` |\n| See who needs what | `pip show requests` | `uv tree` |\n| Run a program | `python main.py` | `uv run main.py` |\n| Run a tool once | `pipx run ruff` | `uvx ruff` |\n| Get another Python | pyenv or python.org | `uv python install 3.14` |\n| Fix the Python version | write it in the README | `uv python pin 3.14` |\n| Take over an old project | - | `uv init`, then `uv add -r requirements.txt` |\n| Build a package | `python -m build` | `uv build` |\n| Publish a package | `twine upload dist/*` | `uv publish` |\n\n# Built-in functions\nThese work everywhere, without an import.\n| Name | What it does | Example |\n| `len` | How many items | `len("abc")` is 3 |\n| `range` | Row of whole numbers | `range(1, 4)` is 1, 2, 3 |\n| `enumerate` | Items with their number | `for i, x in enumerate(a, 1)` |\n| `zip` | Several rows side by side | `zip(names, ages)` |\n| `sorted` | New sorted list | `sorted(a, key=len, reverse=True)` |\n| `sum`, `min`, `max` | Add up, smallest, biggest | `max(a, default=0)` |\n| `any`, `all` | Is one true, are all true | `all(x > 0 for x in a)` |\n| `map`, `filter` | Change or choose items | `list(map(int, words))` |\n| `isinstance` | Test the type | `isinstance(x, (int, float))` |\n| `open` | Open a file | `with open(p, encoding="utf-8") as f` |\n| `repr` | Text for developers | `repr("a")` is `\'a\'` with quotes |\n| `round`, `abs`, `divmod` | Numbers | `divmod(17, 5)` is (3, 2) |\n| `getattr`, `hasattr` | Attributes by name | `getattr(x, "name", None)` |\n| `iter`, `next` | Work with iterators | `next(it, None)` |\n\n# The standard library\nAll of this comes with Python. Look here before you install something.\n| Module | For what | Good to know |\n| `pathlib` | Files and folders | `Path("a") / "b.txt"`, `.read_text()`, `.glob("*.py")` |\n| `json`, `csv`, `tomllib` | Read and write data | `json.loads`, `csv.DictReader` |\n| `datetime`, `zoneinfo` | Dates and times | `datetime.now(ZoneInfo("Asia/Kolkata"))` |\n| `re` | Patterns in text | `re.search`, `re.findall`, `re.sub` |\n| `collections` | Special containers | `Counter`, `defaultdict`, `deque` |\n| `itertools` | Tools for loops | `chain`, `groupby`, `batched`, `pairwise` |\n| `functools` | Tools for functions | `cache`, `partial`, `wraps`, `reduce` |\n| `dataclasses`, `enum` | Small classes, fixed choices | `field(default_factory=list)` |\n| `typing` | More type hints | `Protocol`, `TypedDict`, `Literal` |\n| `asyncio` | Many things while waiting | `gather`, `TaskGroup`, `timeout` |\n| `concurrent.futures` | Threads and processes | `ThreadPoolExecutor` |\n| `subprocess` | Start other programs | `run([...], check=True)` |\n| `sqlite3` | A database in one file | values with `?` |\n| `argparse`, `logging` | Command line, messages | `add_argument`, `getLogger(__name__)` |\n| `secrets`, `hashlib` | Secret random values, hashes | `secrets.token_urlsafe()` |\n| `unittest.mock` | Stand-ins for tests | `Mock`, `patch` |\n| `heapq`, `bisect` | Smallest first, sorted lists | `nlargest`, `bisect_left` |\n\n# Where to go next\nPython is used in many areas. Choose one, and build something small with it.\n| Area | Learn these | A first project |\n| Web and APIs | FastAPI or Django, PostgreSQL, SQLAlchemy, Docker | A to-do service with login |\n| Data analysis | pandas or Polars, DuckDB, Jupyter, matplotlib | A report about your own spending |\n| Machine learning | scikit-learn, then PyTorch | Predict house prices from a public table |\n| Apps with language models | An API client, Pydantic, a vector search | A helper that answers questions about your notes |\n| Automation | pathlib, httpx, Playwright, openpyxl | Sort your downloads folder every night |\n| Command line tools | Typer, Rich, `uv tool install` | A tool that you use every day |\n| Testing | pytest, Playwright, Hypothesis | Tests for a small open project |\n| Cloud and servers | Linux, Docker, CI, boto3 | Put your web service online |\n| Desktop apps | PySide6 or tkinter | A small timer |\n| Games | pygame-ce or Arcade | Snake, of course |\n| Science and maths | NumPy, SciPy, SymPy | Simulate a pendulum |\n| Small devices | MicroPython, Raspberry Pi | A thermometer with a display |\n\n# Concepts to tick off\nA concept is ticked when you pass its level. You can also tick it yourself.\n| Concept | In one sentence | Level |\n| Variables and types | Names point to values | 0.1 |\n| Numbers and input | `//`, `%`, and turning text into numbers | 0.2 |\n| Slices | Cut a piece out of a text or list | 0.3 |\n| f-strings | Values inside a text | 0.4 |\n| if, elif, else | Decide what happens | 0.5 |\n| for and while | Repeat | 0.6 |\n| Lists | Many things in order | 1.1 |\n| Unpacking | Several names at once | 1.2 |\n| Dictionaries | Find values by key | 1.3 |\n| Sets | No doubles, quick tests | 1.4 |\n| Comprehensions | Build collections in one line | 1.5 |\n| Sorting with a key | Decide what to sort by | 1.6 |\n| Parameters and defaults | Functions with options | 2.1 |\n| `*args`, `**kwargs` | Any number of arguments | 2.2 |\n| Scope and closures | Which names are visible | 2.3 |\n| Functions as values | Hand a function to a function | 2.4 |\n| References and copies | Two names for one object | 2.5 |\n| Recursion and caching | Functions that call themselves | 2.6 |\n| Exceptions | Handle errors | 3.1 |\n| Own exceptions | Raise errors that explain | 3.2 |\n| Files | Read and write safely | 3.3 |\n| JSON and CSV | Exchange data | 3.4 |\n| Modules | Split code into files | 3.5 |\n| Dates and regular expressions | Times and patterns | 3.6 |\n| pip and PyPI | Install packages | 4.1 |\n| Virtual environments | Separate packages for each project | 4.2 |\n| uv projects | One tool for everything | 4.3 |\n| `uv sync` and lock files | The same versions everywhere | 4.4 |\n| Groups and CI | Developer tools stay at home | 4.5 |\n| uvx and scripts | Tools and single files | 4.6 |\n| Building a package | Versions, `uv build` | 4.boss |\n| Classes | Data and behaviour together | 5.1 |\n| Special methods | Objects that work with `+`, `==`, `len` | 5.2 |\n| Inheritance | Take over and change | 5.3 |\n| Properties | Values with a check | 5.4 |\n| Dataclasses and enums | Less typing, fixed choices | 5.5 |\n| ABC and Protocol | Describe what is needed | 5.6 |\n| Design and SOLID | Small parts that fit together | 5.boss |\n| Iterators | What a for loop really does | 6.1 |\n| Generators | One item at a time | 6.2 |\n| itertools and collections | Ready-made tools | 6.3 |\n| Decorators | Wrap a function | 6.4 |\n| Context managers | Clean up for sure | 6.5 |\n| match and walrus | Compare with patterns | 6.6 |\n| Type hints | Say what goes in and out | 7.1 |\n| Generics | Types with a gap | 7.2 |\n| pytest | Code that checks code | 7.3 |\n| Fixtures and parametrize | Prepare tests, many cases | 7.4 |\n| Mocks | Stand-ins for slow things | 7.5 |\n| Debugging and logging | Find and record problems | 7.6 |\n| Threads and the GIL | Wait for many things | 8.1 |\n| async and await | One thread, many waits | 8.2 |\n| Tasks and groups | Start together, end together | 8.3 |\n| Timeouts, locks, semaphores | Limits | 8.4 |\n| Queues | Workers share the work | 8.5 |\n| Profiling | Measure before you change | 8.6 |\n| NumPy | Calculate with whole arrays | 9.1 |\n| Broadcasting | Shapes that fit together | 9.2 |\n| pandas | Tables | 9.3 |\n| Data cleaning | Missing and wrong values | 9.4 |\n| Groups and joins | Sum up and combine | 9.5 |\n| Machine learning | Learn a rule from examples | 9.6 |\n| HTTP and APIs | Talk to other programs | 10.1 |\n| Web frameworks | From address to function | 10.2 |\n| Pydantic | Check data at the border | 10.3 |\n| SQL | Ask a database | 10.4 |\n| Command line tools | argparse and exit codes | 10.5 |\n| Secrets and safety | Keys, paths, tokens | 10.6 |\n| Big O | How the work grows | 11.1 |\n| Stacks | Last in, first out | 11.2 |\n| Sliding window, binary search | Fast ways through a list | 11.3 |\n| LRU cache | A classic design task | 11.4 |\n| Graphs, BFS, DFS | Find ways | 11.5 |\n| CPython inside | Bytecode, memory, descriptors | 11.6 |\n| Heaps | Always the smallest next | 11.boss |\n| Metaclasses | Classes that make classes |  |\n| C extensions | Fast parts in C or Rust |  |\n\n# A study plan\nAbout 30 to 45 minutes a day. Take more time where you need it.\n| Week | Climb | Also do |\n| 1 | Foothill Meadow | Install uv, run your first own file with `uv run` |\n| 2 | Berry Terraces | Revision every second day |\n| 3 | Waterfall Steps | Write three small functions for daily life |\n| 4 | Echo Caves | Read a CSV file of your own |\n| 5 | Supply Camp | Make a real project with `uv init` |\n| 6 | Stone Village | Rebuild your project with classes |\n| 7 | Windmill Ridge | Read the code of a small library |\n| 8 | Lantern Watch | Write tests for your project |\n| 9 | Storm Pass | First 20 interview questions |\n| 10 | Crystal Lake or Signal Station | Choose an area under "Where to go next" |\n| 11 | The other one | Two mock interviews |\n| 12 | The Summit | Write three tasks again on hard |\n'.split(/^# /m).slice(1).map(e=>{let[t,n,...r]=e.trim().split(`
`),i=r.map(e=>e.split(/(?<!\\)\|/).slice(1,-1).map(e=>e.trim().replaceAll(`\\|`,`|`)));return{title:t,intro:n,head:i[0],rows:i.slice(1)}}),et=e=>Object.entries(e.review).filter(([e,t])=>t.due<=Date.now()&&w(e.split(`#`)[0])?.puzzles[+e.split(`#`)[1]]).map(([e])=>e);function tt(){let e=ue(),[t,n]=l.useState(0),r=Ee[t],i=r.title.startsWith(`Concepts`),a=r.head.indexOf(`Level`),o=t=>e.ticks[t[0]]??!!e.passed[t[a]];return p.jsxs(`main`,{className:`page book`,children:[p.jsx(`h1`,{children:`Handbook`}),p.jsx(`nav`,{className:`tabs`,"aria-label":`Chapters`,children:Ee.map((e,r)=>p.jsx(`button`,{"aria-current":r===t?`page`:void 0,onClick:()=>n(r),children:e.title},e.title))}),p.jsx(`h2`,{children:r.title}),p.jsxs(`p`,{children:[r.intro,i&&` ${r.rows.filter(o).length} of ${r.rows.length} ticked.`]}),p.jsx(`div`,{className:`scroll`,children:p.jsxs(`table`,{children:[p.jsx(`thead`,{children:p.jsxs(`tr`,{children:[i&&p.jsx(`th`,{children:p.jsx(`span`,{className:`off`,children:`Known`})}),r.head.map(e=>p.jsx(`th`,{children:e},e))]})}),p.jsx(`tbody`,{children:r.rows.map(t=>p.jsxs(`tr`,{children:[i&&p.jsx(`td`,{children:p.jsx(`input`,{type:`checkbox`,"aria-label":t[0],checked:o(t),onChange:n=>C.set({ticks:{...e.ticks,[t[0]]:n.target.checked}})})}),r.head.map((e,n)=>n===0?p.jsx(`th`,{scope:`row`,children:p.jsx(m,{text:t[0]})},e):p.jsx(`td`,{children:e===`Level`?t[n]?p.jsx(`a`,{href:`#/level/${t[n]}`,children:w(t[n]).title}):`Rare, no level`:p.jsx(m,{text:t[n]??``})},e))]},t[0]))})]})})]})}var E=[`11.1`,`11.2`,`11.3`,`11.4`,`11.5`,`11.6`,`11.boss`,`1.boss`,`2.6`,`3.boss`,`5.boss`,`6.4`,`8.boss`,`10.2`,`10.4`];function D(){let[e,t]=l.useState(`cards`),n=ue(),r=T.filter(e=>n.cards[e.ask]).length;return p.jsxs(`main`,{className:`page ask`,children:[p.jsx(`h1`,{children:`Interview practice`}),p.jsxs(`p`,{children:[r,` of `,T.length,` questions known, `,E.filter(e=>n.passed[e]).length,` of `,E.length,` interview tasks passed.`]}),p.jsx(`nav`,{className:`tabs`,"aria-label":`Kinds of practice`,children:[[`cards`,`Questions`],[`mock`,`Mock interview`],[`tasks`,`Coding tasks`]].map(([n,r])=>p.jsx(`button`,{"aria-current":e===n?`page`:void 0,onClick:()=>t(n),children:r},n))}),e===`cards`&&p.jsx(nt,{}),e===`mock`&&p.jsx(it,{onTasks:()=>t(`tasks`)}),e===`tasks`&&p.jsxs(p.Fragment,{children:[p.jsx(`p`,{children:`These tasks come up again and again. The short ones you write yourself: use the hard difficulty and a timer of 30 minutes. The long ones are finished programs that you read and explain.`}),p.jsx(`ul`,{className:`tasks`,children:E.map(w).map(e=>p.jsx(`li`,{children:p.jsxs(`a`,{href:`#/level/${e.id}`,children:[p.jsxs(`span`,{children:[p.jsx(`b`,{children:e.title}),Ce[e.world].name]}),p.jsx(v,{n:n.passed[e.id]?.stars??0})]})},e.id))})]})]})}function nt(){let e=ue(),[t,n]=l.useState(Te[0]),[r,i]=l.useState(!1),[a,o]=l.useState(!1),s=(e,t)=>C.set({cards:{...C.get().cards,[e]:t}});return p.jsxs(p.Fragment,{children:[p.jsxs(`div`,{className:`filters`,children:[p.jsxs(`label`,{children:[`Topic `,p.jsx(`select`,{value:t,onChange:e=>n(e.target.value),children:Te.map(e=>p.jsx(`option`,{children:e},e))})]}),p.jsxs(`label`,{children:[p.jsx(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.target.checked)}),` Only questions I do not know yet`]}),p.jsx(`button`,{className:`plain`,onClick:()=>i(!r),children:r?`Close all answers`:`Open all answers`})]}),p.jsx(`p`,{children:`Say your answer aloud first. Then open the card and compare.`}),p.jsx(`ul`,{className:`cards`,children:T.filter(n=>n.topic===t&&(!a||!e.cards[n.ask])).map(t=>p.jsx(`li`,{children:p.jsxs(`details`,{open:r,children:[p.jsxs(`summary`,{children:[p.jsx(`span`,{children:p.jsx(m,{text:t.ask})}),e.cards[t.ask]&&p.jsx(b,{name:`check`})]}),p.jsx(h,{text:t.answer}),p.jsxs(`div`,{className:`row`,children:[p.jsx(`button`,{className:`small`,"aria-pressed":e.cards[t.ask]===!0,onClick:()=>s(t.ask,!0),children:`I knew it`}),p.jsx(`button`,{className:`small`,"aria-pressed":e.cards[t.ask]===!1,onClick:()=>s(t.ask,!1),children:`Learn again`})]})]})},t.ask+r))})]})}var rt=90;function it({onTasks:e}){let[t,n]=l.useState(null),[r,i]=l.useState(0),[a,o]=l.useState(rt),[s,c]=l.useState(!1),[u,d]=l.useState([]);l.useEffect(()=>{if(!t||s||r>=t.length)return;let e=Date.now()+rt*1e3,n=setInterval(()=>{let t=Math.ceil((e-Date.now())/1e3);o(Math.max(0,t)),t<=0&&c(!0)},250);return()=>clearInterval(n)},[t,r,s]);let f=()=>{let e=Te.flatMap(e=>T.filter(t=>t.topic===e).sort(()=>Math.random()-.5).slice(0,[`Python basics`,`Under the hood`].includes(e)?2:1)).sort(()=>Math.random()-.5);n(e),i(0),d([]),c(!1),o(rt)};if(!t)return p.jsxs(`div`,{className:`mock`,children:[p.jsx(`h2`,{children:`Ten questions, 90 seconds each`}),p.jsx(`p`,{children:`The questions come from all topics, as in a real interview. Speak your answer aloud as if somebody were listening. Then compare it with the short answer and judge yourself honestly.`}),p.jsx(`button`,{className:`main`,onClick:f,children:`Start the interview`})]});if(r>=t.length){let n=[...new Set(t.filter((e,t)=>!u[t]).map(e=>e.topic))],r=u.filter(Boolean).length;return p.jsxs(`div`,{className:`mock`,children:[p.jsxs(`h2`,{children:[r,` of `,t.length,` answered well`]}),p.jsxs(`p`,{children:[n.length?`Practise these topics next: ${n.join(`, `)}.`:`A strong round. Now show it with code.`,` The questions you missed are marked in the question list.`]}),p.jsx(`p`,{children:`A real interview goes on with a coding task.`}),p.jsxs(`div`,{className:`row`,children:[p.jsx(`button`,{className:`main`,onClick:e,children:`Choose a coding task`}),p.jsx(`button`,{className:`plain`,onClick:f,children:`Another round`})]})]})}let g=t[r],_=e=>{let n=C.get();C.set({cards:{...n.cards,[g.ask]:e},mocks:n.mocks+ +(r+1===t.length)}),d([...u,e]),i(r+1),c(!1),o(rt)};return p.jsxs(`div`,{className:`mock`,children:[p.jsxs(`div`,{className:`round`,children:[p.jsx(`progress`,{value:r,max:t.length,"aria-label":`Questions done`}),p.jsxs(`span`,{children:[r+1,` of `,t.length]})]}),p.jsx(`p`,{className:`kind`,children:g.topic}),p.jsx(`h2`,{children:p.jsx(m,{text:g.ask})}),s?p.jsxs(p.Fragment,{children:[p.jsx(h,{text:g.answer}),p.jsxs(`div`,{className:`row`,children:[p.jsx(`button`,{className:`main`,onClick:()=>_(!0),children:`I said that`}),p.jsx(`button`,{className:`main second`,onClick:()=>_(!1),children:`I missed it`})]})]}):p.jsxs(p.Fragment,{children:[p.jsxs(`p`,{className:`clock`,role:`timer`,children:[Math.floor(a/60),`:`,String(a%60).padStart(2,`0`)]}),p.jsx(`button`,{className:`main`,onClick:()=>c(!0),children:`Show the answer`})]})]})}function at(){let e=ue(),[t,n]=l.useState(()=>et(e)),[r,i]=l.useState(!1),a=l.useMemo(()=>t.slice(0,12).map(e=>{let[t,n]=e.split(`#`);return{key:e,p:w(t).puzzles[+n]}}),[t]),o=Object.values(e.review).map(e=>e.due).filter(e=>e>Date.now()).sort((e,t)=>e-t)[0];if(!a.length||r){let t=et(e);return p.jsxs(`main`,{className:`page`,children:[p.jsx(`h1`,{children:r?`Well done`:`Revision`}),p.jsx(`p`,{children:t.length?`${t.length} more exercises are waiting.`:o?`Nothing is due now. The next exercise comes back on ${new Date(o).toLocaleDateString(`en`,{weekday:`long`,day:`numeric`,month:`long`})}.`:`Exercises from the levels you play come back here after a few days, so that you do not forget them.`}),t.length?p.jsx(`button`,{className:`main`,onClick:()=>{n(t),i(!1)},children:`Go on`}):p.jsx(`button`,{className:`main`,onClick:()=>fe(``),children:`Back to the mountain`})]})}return p.jsxs(`main`,{className:`page play`,children:[p.jsx(`h1`,{children:`Revision`}),p.jsx(ve,{list:a,onAnswer:(e,t,n)=>{if(!n){let n=C.get();C.set({review:{...n.review,[e]:re(n.review[e],t)},reviews:n.reviews+ +!!t})}},onEnd:()=>i(!0)},t.join())]})}var ot=[`First Steps`,`Collector`,`Function Maker`,`Cave Explorer`,`Camp Boss`,`Class Builder`,`Wind Catcher`,`Night Watch`,`Storm Rider`,`Data Diver`,`Signal Keeper`,`Summit Snake`],st=e=>[...Ce.map((t,n)=>({name:ot[n],how:`Finish the boss project of ${t.name}`,have:!!e.passed[`${n}.boss`],color:t.color})),{name:`On My Own`,how:`Get 3 stars in 10 levels`,have:Object.values(e.passed).filter(e=>e.stars===3).length>=10,color:`#2460c4`},{name:`Hard Worker`,how:`Pass 5 levels on hard`,have:Object.values(e.passed).filter(e=>e.mode===`hard`).length>=5,color:`#a32c5b`},{name:`Good Memory`,how:`Get 50 revision exercises right`,have:e.reviews>=50,color:`#0d7263`},{name:`Ready to Talk`,how:`Know 60 interview questions and finish a mock interview`,have:Object.values(e.cards).filter(Boolean).length>=60&&e.mocks>0,color:`#8f5400`}];function ct(){let e=ue(),[t,n]=l.useState(!1),r=st(e);return p.jsxs(`main`,{className:`page me`,children:[p.jsx(`h1`,{children:`My progress`}),p.jsxs(`p`,{children:[Object.keys(e.passed).length,` of `,we.length,` levels passed, `,Object.values(e.passed).reduce((e,t)=>e+t.stars,0),` of `,we.length*3,` stars.`]}),p.jsx(`h2`,{children:`Badges`}),p.jsx(`ul`,{className:`badges`,children:r.map(e=>p.jsxs(`li`,{className:e.have?`have`:``,style:{"--tone":e.color},children:[p.jsx(b,{name:e.have?`flag`:`lock`}),p.jsxs(`div`,{children:[p.jsx(`b`,{children:e.name}),p.jsx(`p`,{children:e.how})]})]},e.name))}),p.jsx(`h2`,{children:`Settings`}),p.jsxs(`label`,{className:`set`,children:[p.jsx(`input`,{type:`checkbox`,checked:e.unlocked,onChange:e=>C.set({unlocked:e.target.checked})}),p.jsxs(`span`,{children:[p.jsx(`b`,{children:`Open all levels`}),`For people who know the basics already`]})]}),p.jsxs(`label`,{className:`set`,children:[p.jsx(`input`,{type:`checkbox`,checked:e.sound,onChange:e=>C.set({sound:e.target.checked})}),p.jsxs(`span`,{children:[p.jsx(`b`,{children:`Sounds`}),`Short sounds for right and wrong answers`]})]}),p.jsx(`h2`,{children:`Start from the beginning`}),p.jsx(`p`,{children:`Your progress is saved only in this browser.`}),t?p.jsxs(`div`,{className:`row`,children:[p.jsx(`button`,{className:`main danger`,onClick:()=>{C.set(te()),n(!1)},children:`Delete all my progress`}),p.jsx(`button`,{className:`plain`,onClick:()=>n(!1),children:`Keep it`})]}):p.jsx(`button`,{className:`plain`,onClick:()=>n(!0),children:`Delete my progress`})]})}var lt=`modulepreload`,ut={},dt={},ft=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},pt=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return ft(ut,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?dt[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:lt,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete dt[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(dt[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},mt=l.lazy(()=>pt(()=>import(`./MountainPage-CzaednTp.js`),[],import.meta.url)),ht=l.lazy(()=>pt(()=>import(`./LevelPage-4VTg0SVb.js`),[],import.meta.url));function gt(){let e=l.useRef(null),[t,n]=l.useState(!1);return l.useEffect(()=>{e.current.showModal(),e.current.querySelector(`.main`).focus()},[]),p.jsxs(`dialog`,{ref:e,className:`hello`,onClose:()=>C.set({started:!0,unlocked:t}),"aria-labelledby":`hello-t`,children:[p.jsx(`h2`,{id:`hello-t`,children:`A small snake wants to reach the top`}),p.jsx(`p`,{children:`It climbs with Python. Every level you pass is one fruit: the snake eats it, moves up and grows, until it is long enough to coil around the whole mountain.`}),p.jsxs(`ol`,{children:[p.jsxs(`li`,{children:[p.jsx(`b`,{children:`Learn`}),` one idea with an example you can change.`]}),p.jsxs(`li`,{children:[p.jsx(`b`,{children:`Play`}),` two quick exercises. A wrong answer shows the right one and why.`]}),p.jsxs(`li`,{children:[p.jsx(`b`,{children:`Build`}),` it yourself. Checks tell you what is missing, and hints help you up to the full solution.`]})]}),p.jsxs(`p`,{className:`earn`,children:[`Fewer hints give more stars. `,p.jsx(v,{n:3})]}),p.jsxs(`label`,{className:`set`,children:[p.jsx(`input`,{type:`checkbox`,checked:t,onChange:e=>n(e.target.checked)}),p.jsxs(`span`,{children:[p.jsx(`b`,{children:`I know some of this already`}),`Open all levels from the start`]})]}),p.jsx(`button`,{className:`main`,onClick:()=>e.current.close(),children:`Start climbing`})]})}n.createRoot(document.getElementById(`app`)).render(p.jsx(l.StrictMode,{children:p.jsx(function(){let e=l.useSyncExternalStore(de,()=>location.hash.replace(/^#\/?/,``)),t=ue(),n=e.startsWith(`level/`)?e.slice(6):``,r=we.find(e=>e.id===n),i=r&&oe(t,we,r),a=!i&&![`interview`,`handbook`,`review`,`me`].includes(e),o=et(t).length,s=we.reduce((e,n)=>e+(t.passed[n.id]?ae(n,t.passed[n.id]):0),0)+t.reviews*5,c=l.useRef(a);return a&&(c.current=!0),l.useEffect(()=>{scrollTo(0,0),document.title=(r&&i?r.title+`, `:``)+`Coil Peak`},[e]),p.jsxs(p.Fragment,{children:[!(r&&i)&&p.jsxs(`header`,{className:`top`,children:[p.jsx(`a`,{className:`logo`,href:`#/`,children:`Coil Peak`}),p.jsx(`nav`,{"aria-label":`Main`,children:[[``,`Mountain`],[`interview`,`Interview`],[`handbook`,`Handbook`],[`review`,`Revision`],[`me`,`Progress`]].map(([t,n])=>p.jsxs(`a`,{href:`#/${t}`,"aria-current":e===t?`page`:void 0,children:[n,t===`review`&&o>0&&p.jsx(`i`,{children:o})]},t))}),p.jsxs(`span`,{className:`xp`,children:[Math.round(s).toLocaleString(`en`),` points`]})]}),p.jsxs(l.Suspense,{fallback:p.jsx(`p`,{className:`wait`,children:`Loading...`}),children:[c.current&&p.jsx(mt,{hidden:!a}),r&&i&&p.jsx(ht,{level:r},n),e===`interview`&&p.jsx(D,{}),e===`handbook`&&p.jsx(tt,{}),e===`review`&&p.jsx(at,{}),e===`me`&&p.jsx(ct,{})]}),!t.started&&a&&p.jsx(gt,{})]})},{})}));export{h as _,fe as a,re as c,ae as d,ee as f,v as g,_ as h,me as i,ie as l,m,Ce as n,ue as o,b as p,ve as r,oe as s,we as t,C as u,r as v,u as y};