var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var c=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}function y(){}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)},y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var ee=b.prototype=new y;ee.constructor=b,g(ee,v.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var x={H:null,A:null,T:null,S:null},S=Object.prototype.hasOwnProperty;function re(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=function(e,t){return re(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=se(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(function(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var C=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ue(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,C)}catch(e){C(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function de(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ue(de.bind(null,e))}var fe={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=fe,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=de,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!S.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return re(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)S.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return re(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ue,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),u=e(((e,t)=>{t.exports=c()})),f=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ae());else{var t=n(l);t!==null&&ce(ee,t.startTime-e)}}}var te=!1,ne=-1,x=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<x)}function ie(){if(g=!1,te){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():te=!1}}}var ae;if(typeof y==`function`)ae=function(){y(ie)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=ie,ae=function(){se.postMessage(null)}}else ae=function(){_(ie,0)};function ce(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):x=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,ce(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ae()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=f()})),a=e((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),n=u(),r=o();function a(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function s(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function c(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function l(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function d(e){if(s(e)!==e)throw Error(a(188))}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=f(e))!==null)return t;e=e.sibling}return null}function p(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function m(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function h(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function g(e){var t=[null,null],n=m(e);return n===null||_(t,e,n.child,{foundSelf:!1}),t}function _(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&_(e,t,n.child,r))return!0;n=n.sibling}return!1}function v(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(a(559))}}var y=null,b=null;function ee(e,t,n){return e===n||e===t&&(y=e,!0)}function te(e,t,n){return e===n?(b=e,!1):e===t&&(b!==null&&(y=e),!0)}function ne(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function x(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,re=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),ue=Symbol.for(`react.forward_ref`),de=Symbol.for(`react.suspense`),fe=Symbol.for(`react.suspense_list`),pe=Symbol.for(`react.memo`),me=Symbol.for(`react.lazy`),he=Symbol.for(`react.activity`),ge=Symbol.for(`react.legacy_hidden`),_e=Symbol.for(`react.memo_cache_sentinel`),ve=Symbol.for(`react.view_transition`),ye=Symbol.for(`react.recoverable`),be=Symbol.iterator;function xe(e){return typeof e!=`object`||!e?null:typeof(e=be&&e[be]||e[`@@iterator`])==`function`?e:null}var Se=Symbol.for(`react.client.reference`);function Ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case de:return`Suspense`;case fe:return`SuspenseList`;case he:return`Activity`;case ve:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case C:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case ue:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case pe:return(t=e.displayName||null)===null?Ce(e.type)||`Memo`:t;case me:t=e._payload,e=e._init;try{return Ce(e(t))}catch{}}return null}var we=Array.isArray,w=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Te={pending:!1,data:null,method:null,action:null},Ee=[],et=-1;function tt(e){return{current:e}}function E(e){0>et||(e.current=Ee[et],Ee[et]=null,et--)}function D(e,t){et++,Ee[et]=e.current,e.current=t}var nt=tt(null),rt=tt(null),it=tt(null),at=tt(null);function ot(e,t){switch(D(it,t),D(rt,e),D(nt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?g6(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=g6(t),e=_6(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}E(nt),D(nt,e)}function st(){E(nt),E(rt),E(it)}function ct(e){var t=e.memoizedState;t!==null&&(Cx._currentValue=t.memoizedState,D(at,e)),t=nt.current;var n=_6(t,e.type);t!==n&&(D(rt,e),D(nt,n))}function lt(e){rt.current===e&&(E(nt),E(rt)),at.current===e&&(E(at),Cx._currentValue=Te)}var ut,dt;function ft(e){if(ut===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ut=t&&t[1]||``,dt=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ut+e+dt}var pt=!1;function mt(e,t){if(!e||pt)return``;pt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{pt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ft(n):``}function ht(e,t){switch(e.tag){case 26:case 27:case 5:return ft(e.type);case 16:return ft(`Lazy`);case 13:return e.child!==t&&t!==null?ft(`Suspense Fallback`):ft(`Suspense`);case 19:return ft(`SuspenseList`);case 0:case 15:return mt(e.type,!1);case 11:return mt(e.type.render,!1);case 1:return mt(e.type,!0);case 31:return ft(`Activity`);case 30:return ft(`ViewTransition`);default:return``}}function gt(e){try{var t=``,n=null;do t+=ht(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var _t=Object.prototype.hasOwnProperty,vt=t.unstable_scheduleCallback,yt=t.unstable_cancelCallback,bt=t.unstable_shouldYield,xt=t.unstable_requestPaint,St=t.unstable_now,Ct=t.unstable_getCurrentPriorityLevel,wt=t.unstable_ImmediatePriority,Tt=t.unstable_UserBlockingPriority,Et=t.unstable_NormalPriority,en=t.unstable_LowPriority,tn=t.unstable_IdlePriority,nn=t.log,rn=t.unstable_setDisableYieldValue,an=null,on=null;function sn(e){if(typeof nn==`function`&&rn(e),on&&typeof on.setStrictMode==`function`)try{on.setStrictMode(an,e)}catch{}}var cn=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(ln(e)/un|0)|0},ln=Math.log,un=Math.LN2,dn=256,fn=262144,pn=4194304;function mn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function hn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=mn(n)):i=mn(o):i=mn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=mn(n)):i=mn(o):i=mn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function gn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _n(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-cn(n),i=1<<r;t|=e[r],n&=~i}return t}function vn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function yn(){var e=pn;return!((pn<<=1)&62914560)&&(pn=4194304),e}function bn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Sn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-cn(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Cn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-cn(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function wn(e,t){var n=t&-t;return((n=n&42?1:Tn(n))&(e.suspendedLanes|t))===0?n:0}function Tn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function En(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function er(){var e=T.p;return e===0?(e=window.event)===void 0?32:u5(e.type):e}function tr(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var nr=Math.random().toString(36).slice(2),rr=`__reactFiber$`+nr,ir=`__reactProps$`+nr,ar=`__reactContainer$`+nr,or=`__reactEvents$`+nr,sr=`__reactListeners$`+nr,cr=`__reactHandles$`+nr,lr=`__reactResources$`+nr,ur=`__reactMarker$`+nr,dr=`__reactLoad$`+nr;function fr(e){delete e[rr],delete e[ir],delete e[sr],delete e[cr]}function pr(e){var t;if(t=e[rr])return t;for(var n=e.parentNode;n;){if(t=n[ar]||n[rr]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=m8(e);e!==null;){if(n=e[rr])return n;e=m8(e)}return t}e=n,n=e.parentNode}return null}function mr(e){if(e=e[rr]||e[ar]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function hr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(a(33))}function gr(e){var t=e[lr];return t||=e[lr]={hoistableStyles:new Map,hoistableScripts:new Map}}function _r(e){e[ur]=!0}function vr(e){e[dr]=void 0}var yr=new Set,br={};function xr(e,t){Sr(e,t),Sr(e+`Capture`,t)}function Sr(e,t){for(br[e]=t,e=0;e<t.length;e++)yr.add(t[e])}var Cr=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),wr={},Tr={},O=!1;function Er(){var e=O;return O=!1,e}function ei(e,t,n){if(_t.call(Tr,t)||!_t.call(wr,t)&&(Cr.test(t)?Tr[t]=!0:(wr[t]=!0,0))){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function ti(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function ni(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function ri(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ii(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ai(e){if(!e._valueTracker){var t=ii(e)?`checked`:`value`;e._valueTracker=function(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e,t,``+e[t])}}function oi(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ii(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var si=/[\n"\\]/g;function ci(e){return e.replace(si,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function li(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+ri(t)):e.value!==``+ri(t)&&(e.value=``+ri(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):di(e,ri(n)):o===`number`&&e.value==t?di(e,ri(e.value)):di(e,ri(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+ri(s):e.removeAttribute(`name`)}function ui(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ai(e);return}n=n==null?``:``+ri(n),t=t==null?n:``+ri(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ai(e)}function di(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function fi(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ri(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function pi(e,t,n){t!=null&&((t=``+ri(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+ri(n)}function mi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(a(92));if(we(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}t=n??=``}n=ri(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ai(e)}function hi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var gi=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function _i(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||gi.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function vi(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(a(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,O=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(_i(e,i,r),O=!0)}else for(var o in t)t.hasOwnProperty(o)&&_i(e,o,t[o])}function yi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var bi=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),xi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Si(e){return xi.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Ci(){}var wi=null;function Ti(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ei=null,ea=null;function ta(e){var t=mr(e);if(t&&(e=t.stateNode)){var n=e[ir]||null;switch(e=t.stateNode,t.type){case`input`:if(li(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+ci(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[ir]||null;if(!i)throw Error(a(90));li(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&oi(r)}break;case`textarea`:pi(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&fi(e,!!n.multiple,t,!1)}}}var na=!1;function ra(e,t,n){if(na)return e(t,n);na=!0;try{return e(t)}finally{if(na=!1,(Ei!==null||ea!==null)&&(T2(),Ei&&(t=Ei,e=ea,ea=Ei=null,ta(t),e)))for(t=0;t<e.length;t++)ta(e[t])}}function ia(e,t){var n=e.stateNode;if(n===null)return null;var r=n[ir]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(a(231,t,typeof n));return n}var aa=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,oa=!1;if(aa)try{var sa={};Object.defineProperty(sa,"passive",{get:function(){oa=!0}}),window.addEventListener(`test`,sa,sa),window.removeEventListener(`test`,sa,sa)}catch{oa=!1}var ca=null,la=null,ua=null;function da(){if(ua)return ua;var e,t=la,n=t.length,r,i=`value`in ca?ca.value:ca.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return ua=i.slice(e,1<r?1-r:void 0)}function fa(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function pa(){return!0}function ma(){return!1}function ha(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?pa:ma,this.isPropagationStopped=ma,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=pa)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=pa)},persist:function(){},isPersistent:pa}),t}var ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_a=ha(ga),va=S({},ga,{view:0,detail:0}),ya=ha(va),ba,xa,Sa,Ca=S({},va,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:so,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Sa&&(Sa&&e.type===`mousemove`?(ba=e.screenX-Sa.screenX,xa=e.screenY-Sa.screenY):xa=ba=0,Sa=e),ba)},movementY:function(e){return`movementY`in e?e.movementY:xa}}),wa=ha(Ca),Ta=ha(S({},Ca,{dataTransfer:0})),Ea=ha(S({},va,{relatedTarget:0})),eo=ha(S({},ga,{animationName:0,elapsedTime:0,pseudoElement:0})),to=ha(S({},ga,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),no=ha(S({},ga,{data:0})),ro={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},io={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ao={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function oo(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ao[e])?!!t[e]:!1}function so(){return oo}var co=ha(S({},va,{key:function(e){if(e.key){var t=ro[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=fa(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?io[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:so,charCode:function(e){return e.type===`keypress`?fa(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?fa(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),lo=ha(S({},Ca,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),uo=ha(S({},ga,{submitter:0})),fo=ha(S({},va,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:so})),po=ha(S({},ga,{propertyName:0,elapsedTime:0,pseudoElement:0})),mo=ha(S({},Ca,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ho=ha(S({},ga,{newState:0,oldState:0,source:0})),go=[9,13,27,32],_o=aa&&`CompositionEvent`in window,vo=null;aa&&`documentMode`in document&&(vo=document.documentMode);var yo=aa&&`TextEvent`in window&&!vo,bo=aa&&(!_o||vo&&8<vo&&11>=vo),xo=` `,So=!1;function Co(e,t){switch(e){case`keyup`:return go.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function wo(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var To=!1,Eo={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function es(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Eo[e.type]:t===`textarea`}function ts(e,t,n,r){Ei?ea?ea.push(r):ea=[r]:Ei=r,t=t6(t,`onChange`),0<t.length&&(n=new _a(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var ns=null,rs=null;function is(e){x3(e,0)}function as(e){if(oi(hr(e)))return e}function os(e,t){if(e===`change`)return t}var ss=!1;if(aa){var cs;if(aa){var ls=`oninput`in document;if(!ls){var us=document.createElement(`div`);us.setAttribute(`oninput`,`return;`),ls=typeof us.oninput==`function`}cs=ls}else cs=!1;ss=cs&&(!document.documentMode||9<document.documentMode)}function ds(){ns&&(ns.detachEvent(`onpropertychange`,fs),rs=ns=null)}function fs(e){if(e.propertyName===`value`&&as(rs)){var t=[];ts(t,rs,e,Ti(e)),ra(is,t)}}function ps(e,t,n){e===`focusin`?(ds(),ns=t,rs=n,ns.attachEvent(`onpropertychange`,fs)):e===`focusout`&&ds()}function ms(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return as(rs)}function hs(e,t){if(e===`click`)return as(t)}function gs(e,t){if(e===`input`||e===`change`)return as(t)}var _s=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function vs(e,t){if(_s(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!_t.call(t,i)||!_s(e[i],t[i]))return!1}return!0}function ys(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function bs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function xs(e,t){var n=bs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=bs(n)}}function Ss(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ss(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Cs(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ys(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=ys(e.document)}return t}function ws(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Ts=aa&&`documentMode`in document&&11>=document.documentMode,Es=null,ec=null,tc=null,nc=!1;function rc(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;nc||Es==null||Es!==ys(r)||(r=Es,`selectionStart`in r&&ws(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),tc&&vs(tc,r)||(tc=r,r=t6(ec,`onSelect`),0<r.length&&(t=new _a(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Es)))}function ic(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ac={animationend:ic(`Animation`,`AnimationEnd`),animationiteration:ic(`Animation`,`AnimationIteration`),animationstart:ic(`Animation`,`AnimationStart`),transitionrun:ic(`Transition`,`TransitionRun`),transitionstart:ic(`Transition`,`TransitionStart`),transitioncancel:ic(`Transition`,`TransitionCancel`),transitionend:ic(`Transition`,`TransitionEnd`)},oc={},sc={};aa&&(sc=document.createElement(`div`).style,`AnimationEvent`in window||(delete ac.animationend.animation,delete ac.animationiteration.animation,delete ac.animationstart.animation),`TransitionEvent`in window||delete ac.transitionend.transition);function cc(e){if(oc[e])return oc[e];if(!ac[e])return e;var t=ac[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in sc)return oc[e]=t[n];return e}var lc=cc(`animationend`),uc=cc(`animationiteration`),dc=cc(`animationstart`),fc=cc(`transitionrun`),pc=cc(`transitionstart`),mc=cc(`transitioncancel`),hc=cc(`transitionend`),gc=new Map,_c=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);_c.push(`scrollEnd`);function vc(e,t){gc.set(e,t),xr(t,[e])}var yc=0;function bc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=o2.identifierPrefix;var n=yc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function xc(e){if(e==null||typeof e==`string`)return e;var t=null,n=m2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Sc(e,t){return e=xc(e),(t=xc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var Cc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},wc=[],Tc=0,Ec=0;function el(){for(var e=Tc,t=Ec=Tc=0;t<e;){var n=wc[t];wc[t++]=null;var r=wc[t];wc[t++]=null;var i=wc[t];wc[t++]=null;var a=wc[t];if(wc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&il(n,i,a)}}function tl(e,t,n,r){wc[Tc++]=e,wc[Tc++]=t,wc[Tc++]=n,wc[Tc++]=r,Ec|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function nl(e,t,n,r){return tl(e,t,n,r),al(e)}function rl(e,t){return tl(e,null,null,t),al(e)}function il(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-cn(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function al(e){if(50<h2)throw h2=0,g2=null,Error(a(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ol={};function sl(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function cl(e,t,n,r){return new sl(e,t,n,r)}function ll(e){return!(!(e=e.prototype)||!e.isReactComponent)}function ul(e,t){var n=e.alternate;return n===null?(n=cl(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function dl(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function fl(e,t,n,r,i,o){var s=0;if(typeof(r=e)==`function`)ll(r)&&(s=1);else if(typeof r==`string`)s=function(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}(e,n,nt.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case he:return e=cl(31,n,t,i),e.elementType=he,e.lanes=o,e;case oe:return pl(n.children,i,o,t);case se:s=8,i|=24;break;case ce:return e=cl(12,n,t,i|2),e.elementType=ce,e.lanes=o,e;case de:return e=cl(13,n,t,i),e.elementType=de,e.lanes=o,e;case fe:return e=cl(19,n,t,i),e.elementType=fe,e.lanes=o,e;case ge:case ve:return e=i|32,e=cl(30,n,t,e),e.elementType=ve,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case C:s=10;break e;case le:s=9;break e;case ue:s=11;break e;case pe:s=14;break e;case me:s=16,r=null;break e}s=29,n=Error(a(130,e===null?`null`:typeof e,``)),r=null}return t=cl(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function pl(e,t,n,r){return e=cl(7,e,r,t),e.lanes=n,e}function ml(e,t,n){return e=cl(6,e,null,t),e.lanes=n,e}function hl(e){var t=cl(18,null,null,0);return t.stateNode=e,t}function gl(e,t,n){return t=cl(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var _l=new WeakMap;function vl(e,t){if(typeof e==`object`&&e){var n=_l.get(e);return n===void 0?(t={value:e,source:t,stack:gt(t)},_l.set(e,t),t):n}return{value:e,source:t,stack:gt(t)}}var yl=[],bl=0,xl=null,Sl=0,Cl=[],wl=0,Tl=null,El=1,eu=``;function tu(e,t){yl[bl++]=Sl,yl[bl++]=xl,xl=e,Sl=t}function nu(e,t,n){Cl[wl++]=El,Cl[wl++]=eu,Cl[wl++]=Tl,Tl=e;var r=El;e=eu;var i=32-cn(r)-1;r&=~(1<<i),n+=1;var a=32-cn(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,El=1<<32-cn(t)+i|n<<i|r,eu=a+e}else El=1<<a|n<<i|r,eu=e}function ru(e){e.return!==null&&(tu(e,1),nu(e,1,0))}function iu(e){for(;e===xl;)xl=yl[--bl],yl[bl]=null,Sl=yl[--bl],yl[bl]=null;for(;e===Tl;)Tl=Cl[--wl],Cl[wl]=null,eu=Cl[--wl],Cl[wl]=null,El=Cl[--wl],Cl[wl]=null}function au(e,t){Cl[wl++]=El,Cl[wl++]=eu,Cl[wl++]=Tl,El=t.id,eu=t.overflow,Tl=e}var ou=null,k=null,A=!1,su=null,cu=!1,lu=Error(a(519));function uu(e){throw gu(vl(Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),lu}function du(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[rr]=e,t[ir]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<y3.length;n++)Q(y3[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),ui(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),mi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||s6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Ci),t=!0):t=!1,t||uu(e,!0)}function fu(e){for(ou=e.return;ou;)switch(ou.tag){case 5:case 31:case 13:cu=!1;return;case 27:case 3:cu=!0;return;default:ou=ou.return}}function pu(e){if(e!==ou)return!1;if(!A)return fu(e),A=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||y6(e.type,e.memoizedProps)),n=!n),n&&k&&uu(e),fu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(317));k=p8(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(317));k=p8(e)}else t===27?(t=k,eb(e.type)?(e=f8,f8=null,k=e):k=t):k=ou?d8(e.stateNode.nextSibling):null;return!0}function mu(){k=ou=null,A=!1}function hu(){var e=su;return e!==null&&(Ey===null?Ey=e:Ey.push.apply(Ey,e),su=null),e}function gu(e){su===null?su=[e]:su.push(e)}var _u=tt(null),vu=null,yu=null;function bu(e,t,n){D(_u,t._currentValue),t._currentValue=n}function xu(e){e._currentValue=_u.current,E(_u)}function Su(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Cu(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var s=i.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),Su(o.return,n,e),r||(s=null);break e}o=c.next}}else if(i.tag===18){if((s=i.return)===null)throw Error(a(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),Su(s,n,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,(s=i.alternate)!==null&&(s.lanes|=n),Su(i.return,n,e),s=i.child,s=s===null?null:s.sibling):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if((i=s.sibling)!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function wu(e,t,n,r){e=null;for(var i=t,o=!1;i!==null;){if(!o){if(i.flags&524288)o=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(a(387));if((s=s.memoizedProps)!==null){var c=i.type;_s(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===at.current){if((s=i.alternate)===null)throw Error(a(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[Cx]:e.push(Cx))}i=i.return}return e!==null&&Cu(t,e,n,r),t.flags|=262144,e!==null}function Tu(e){for(e=e.firstContext;e!==null;){if(!_s(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Eu(e){vu=e,yu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function ed(e){return nd(vu,e)}function td(e,t){return vu===null&&Eu(e),nd(e,t)}function nd(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},yu===null){if(e===null)throw Error(a(308));yu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else yu=yu.next=t;return n}var rd=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},id=t.unstable_scheduleCallback,ad=t.unstable_NormalPriority,j={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function od(){return{controller:new rd,data:new Map,refCount:0}}function sd(e){e.refCount--,e.refCount===0&&id(ad,function(){e.controller.abort()})}function cd(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var ld=null,ud=null,dd=0,fd=0,pd=null;function md(){if(--dd===0&&(ld=null,ud!==null)){pd!==null&&(pd.status=`fulfilled`);var e=ud;ud=null,fd=0,pd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function hd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var gd=w.S;w.S=function(e,t){if(n2=St(),typeof t==`object`&&t&&typeof t.then==`function`&&function(e,t){if(ud===null){var n=ud=[];dd=0,fd=h3(),pd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return dd++,t.then(md,md),t}(e,t),ld!==null)for(var n=n3;n!==null;)cd(n,ld),n=n.next;if((n=e.types)!==null){for(var r=n3;r!==null;)cd(r,n),r=r.next;if(fd!==0){(r=ld)===null&&(r=ld=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}gd!==null&&gd(e,t)};var _d=tt(null);function vd(){var e=_d.current;return e===null?G.pooledCache:e}function yd(e,t){t===null?D(_d,_d.current):D(_d,t.pool)}function bd(){var e=vd();return e===null?null:{parent:j._currentValue,pool:e}}var xd=Error(a(460)),Sd=Error(a(474)),Cd=Error(a(542)),wd={then:function(){}};function Td(e){return(e=e.status)===`fulfilled`||e===`rejected`}function Ed(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(Ci,Ci),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,rf(e),e===void 0&&!(`reason`in t)?Error(a(600)):e;default:if(typeof t.status==`string`)t.then(Ci,Ci);else{if((e=G)!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,rf(e),e}throw tf=t,xd}}function ef(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(tf=e,xd):e}}var tf=null;function nf(){if(tf===null)throw Error(a(459));var e=tf;return tf=null,e}function rf(e){if(e===xd||e===Cd)throw Error(a(483))}var af=null,of=0;function sf(e){var t=of;return of+=1,af===null&&(af=[]),Ed(af,e,t)}function cf(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function lf(e,t){throw t.$$typeof===re?Error(a(525)):(e=Object.prototype.toString.call(t),Error(a(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function uf(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=ul(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t=t===null||t.tag!==6?ml(n,e.mode,r):i(t,n),t.return=e,t}function l(e,t,n,r){var a=n.type;return a===oe?(e=d(e,t,n.props.children,r,n.key),cf(e,n),e):(t=t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===me&&ef(a)===t.type)?i(t,n.props):fl(n.type,n.key,n.props,null,e.mode,r),cf(t,n),t.return=e,t)}function u(e,t,n,r){return t=t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?gl(n,e.mode,r):i(t,n.children||[]),t.return=e,t}function d(e,t,n,r,a){return t=t===null||t.tag!==7?pl(n,e.mode,r,a):i(t,n),t.return=e,t}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=ml(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=fl(t.type,t.key,t.props,null,e.mode,n),cf(n,t),n.return=e,n;case ae:return t=gl(t,e.mode,n),t.return=e,t;case me:return t=ef(t),f(e,t,n)}if(we(t)||xe(t))return t=pl(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,sf(t),n);if(t.$$typeof===C)return f(e,td(e,t),n);lf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case me:return n=ef(n),p(e,t,n,r)}if(we(n)||xe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,sf(n),r);if(n.$$typeof===C)return p(e,t,td(e,n),r);lf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case me:return r=ef(r),m(e,t,n,r,i)}if(we(r)||xe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,sf(r),i);if(r.$$typeof===C)return m(e,t,n,td(t,r),i);lf(t,r)}return null}function h(c,l,u,d){if(typeof u==`object`&&u&&u.type===oe&&u.key===null&&u.props.ref===void 0&&(u=u.props.children),typeof u==`object`&&u){switch(u.$$typeof){case ie:e:{for(var g=u.key;l!==null;){if(l.key===g){if((g=u.type)===oe){if(l.tag===7){n(c,l.sibling),d=i(l,u.props.children),cf(d,u),d.return=c,c=d;break e}}else if(l.elementType===g||typeof g==`object`&&g&&g.$$typeof===me&&ef(g)===l.type){n(c,l.sibling),d=i(l,u.props),cf(d,u),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=u.type===oe?pl(u.props.children,c.mode,d,u.key):fl(u.type,u.key,u.props,null,c.mode,d),cf(d,u),d.return=c,c=d}return s(c);case ae:e:{for(g=u.key;l!==null;){if(l.key===g){if(l.tag===4&&l.stateNode.containerInfo===u.containerInfo&&l.stateNode.implementation===u.implementation){n(c,l.sibling),d=i(l,u.children||[]),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=gl(u,c.mode,d),d.return=c,c=d}return s(c);case me:return u=ef(u),h(c,l,u,d)}if(we(u))return function(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),A&&tu(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return A&&tu(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),A&&tu(i,h),l}(c,l,u,d);if(xe(u)){if(typeof(g=xe(u))!=`function`)throw Error(a(150));return u=g.call(u),function(i,s,c,l){if(c==null)throw Error(a(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),A&&tu(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(i,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return A&&tu(i,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,i,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),A&&tu(i,g),u}(c,l,u,d)}if(typeof u.then==`function`)return h(c,l,sf(u),d);if(u.$$typeof===C)return h(c,l,td(c,u),d);lf(c,u)}return typeof u==`string`&&u!==``||typeof u==`number`||typeof u==`bigint`?(u=``+u,l!==null&&l.tag===6?(n(c,l.sibling),d=i(l,u)):(n(c,l),d=ml(u,c.mode,d)),d.return=c,c=d,s(c)):n(c,l)}return function(e,t,n,r){try{of=0;var i=h(e,t,n,r);return af=null,i}catch(t){if(t===xd||t===Cd)throw t;var a=cl(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var df=uf(!0),ff=uf(!1),pf=!1;function mf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function gf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _f(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=al(e),il(e,null,n),t}return tl(e,r,t,n),al(e)}function vf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cn(e,n)}}function yf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var bf=!1;function xf(){if(bf){var e=pd;if(e!==null)throw e}}function Sf(e,t,n,r){bf=!1;var i=e.updateQueue;pf=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===fd&&(bf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=S({},d,f);break e;case 2:pf=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),by|=o,e.lanes=o,e.memoizedState=d}}function Cf(e,t){if(typeof e!=`function`)throw Error(a(191,e));e.call(t)}function wf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Cf(n[e],t)}var Tf=tt(null),Ef=tt(0);function ep(e,t){e=yy,D(Ef,e),D(Tf,t),yy=e|t.baseLanes}function tp(){D(Ef,yy),D(Tf,Tf.current)}function np(){yy=Ef.current,E(Tf),E(Ef)}var rp=tt(null),ip=null;function ap(e){var t=e.alternate;D(up,up.current&1),D(rp,e),ip===null&&(t===null||Tf.current!==null||t.memoizedState!==null)&&(ip=e)}function op(e){D(up,up.current),D(rp,e),ip===null&&(ip=e)}function sp(e){e.tag===22?(D(up,up.current),D(rp,e),ip===null&&(ip=e)):cp()}function cp(){D(up,up.current),D(rp,rp.current)}function lp(e){E(rp),ip===e&&(ip=null),E(up)}var up=tt(0);function dp(e,t){D(rp,rp.current),D(up,t)}function fp(e){E(up),E(rp),ip===e&&(ip=null)}function pp(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||c8(n)||l8(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var mp=0,M=null,N=null,P=null,hp=!1,gp=!1,_p=!1,vp=0,yp=0,bp=null,xp=0;function F(){throw Error(a(321))}function Sp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!_s(e[n],t[n]))return!1;return!0}function Cp(e,t,n,r,i,a){return mp=a,M=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?dg:fg,_p=!1,a=n(r,i),_p=!1,gp&&(a=Tp(t,n,r,i)),wp(e),a}function wp(e){w.H=ug;var t=N!==null&&N.next!==null;if(mp=0,P=N=M=null,hp=!1,yp=0,bp=null,t)throw Error(a(300));e===null||L||(e=e.dependencies)!==null&&Tu(e)&&(L=!0)}function Tp(e,t,n,r){M=e;var i=0;do{if(gp&&(bp=null),yp=0,gp=!1,25<=i)throw Error(a(301));if(i+=1,P=N=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}w.H=pg,o=t(n,r)}while(gp);return o}function Ep(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?am(t):t,e=e.useState()[0],(N===null?null:N.memoizedState)!==e&&(M.flags|=1024),t}function em(){var e=vp!==0;return vp=0,e}function tm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function nm(e){if(hp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}hp=!1}mp=0,P=N=M=null,gp=!1,yp=vp=0,bp=null}function rm(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return P===null?M.memoizedState=P=e:P=P.next=e,P}function I(){if(N===null){var e=M.alternate;e=e===null?null:e.memoizedState}else e=N.next;var t=P===null?M.memoizedState:P.next;if(t!==null)P=t,N=e;else{if(e===null)throw M.alternate===null?Error(a(467)):Error(a(310));N=e,e={memoizedState:N.memoizedState,baseState:N.baseState,baseQueue:N.baseQueue,queue:N.queue,next:null},P===null?M.memoizedState=P=e:P=P.next=e}return P}function im(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function am(e){var t=yp;return yp+=1,bp===null&&(bp=[]),e=Ed(bp,e,t),t=M,(P===null?t.memoizedState:P.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?dg:fg),e}function om(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return am(e);if(e.$$typeof===ye)return;if(e.$$typeof===C)return ed(e)}throw Error(a(438,String(e)))}function sm(e){var t=null,n=M.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=M.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=im(),M.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=_e;return t.index++,n}function cm(e,t){return typeof t==`function`?t(e):t}function lm(e){return um(I(),N,e)}function um(e,t,n){var r=e.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=n;var i=e.baseQueue,o=r.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}t.baseQueue=i=o,r.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(mp&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===fd&&(d=!0);else if((mp&p)===p){u=u.next,p===fd&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,M.lanes|=p,by|=p;f=u.action,_p&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,M.lanes|=f,by|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!_s(o,e.memoizedState)&&(L=!0,d&&(n=pd)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function dm(e){var t=I(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);_s(o,t.memoizedState)||(L=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function fm(e,t,n){var r=M,i=I(),o=A;if(o){if(n===void 0)throw Error(a(407));n=n()}else n=t();var s=!_s((N||i).memoizedState,n);if(s&&(i.memoizedState=n,L=!0),i=i.queue,uh(hm.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||s||P!==null&&!!(P.memoizedState.tag&1),ah(e?9:8,{destroy:void 0},mm.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(a(349));o||mp&127||pm(r,t,n)}return n}function pm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=M.updateQueue)===null?(t=im(),M.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function mm(e,t,n,r){t.value=n,t.getSnapshot=r,gm(t)&&_m(e)}function hm(e,t,n){return n(function(){gm(t)&&_m(e)})}function gm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!_s(e,n)}catch{return!0}}function _m(e){var t=rl(e,2);t!==null&&b2(t,e,2)}function vm(e){var t=rm();if(typeof e==`function`){var n=e;if(e=n(),_p){sn(!0);try{n()}finally{sn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cm,lastRenderedState:e},t}function ym(e,t,n,r){return e.baseState=n,um(e,N,typeof r==`function`?r:cm)}function bm(e,t,n,r,i){if(sg(e))throw Error(a(485));if((e=t.action)!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};w.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,xm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function xm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};o.types=a===null?null:a.types,w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),Sm(e,t,s)}catch(n){wm(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),Sm(e,t,a)}catch(n){wm(e,t,n)}}function Sm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Cm(e,t,n)},function(n){return wm(e,t,n)}):Cm(e,t,n)}function Cm(e,t,n){t.status=`fulfilled`,t.value=n,Tm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,xm(e,n)))}function wm(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Tm(t),t=t.next;while(t!==r)}e.action=null}function Tm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Em(e,t){return t}function eh(e,t){if(A){var n=G.formState;if(n!==null){e:{var r=M;if(A){if(k){t:{for(var i=k,a=cu;i.nodeType!==8;)if(!a||(i=d8(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){k=d8(i.nextSibling),r=i.data===`F!`;break e}}uu(r)}r=!1}r&&(t=n[0])}}return n=rm(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Em,lastRenderedState:t},n.queue=r,n=ig.bind(null,M,r),r.dispatch=n,r=vm(!1),a=og.bind(null,M,!1,r.queue),r=rm(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=bm.bind(null,M,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function th(e){return nh(I(),N,e)}function nh(e,t,n){if(t=um(e,t,Em)[0],e=lm(cm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=am(t)}catch(e){throw e===xd?Cd:e}else r=t;t=I();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(M.flags|=2048,ah(9,{destroy:void 0},rh.bind(null,i,n),null)),[r,a,e]}function rh(e,t){e.action=t}function ih(e){var t=I(),n=N;if(n!==null)return nh(t,n,e);I(),t=t.memoizedState,n=I();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function ah(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=M.updateQueue)===null&&(t=im(),M.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function oh(){return I().memoizedState}function sh(e,t,n,r){var i=rm();M.flags|=e,i.memoizedState=ah(1|t,{destroy:void 0},n,r===void 0?null:r)}function ch(e,t,n,r){var i=I();r=r===void 0?null:r;var a=i.memoizedState.inst;N!==null&&r!==null&&Sp(r,N.memoizedState.deps)?i.memoizedState=ah(t,a,n,r):(M.flags|=e,i.memoizedState=ah(1|t,a,n,r))}function lh(e,t){sh(8390656,8,e,t)}function uh(e,t){ch(2048,8,e,t)}function dh(e){var t=I().memoizedState;return function(e){M.flags|=4;var t=M.updateQueue;if(t===null)t=im(),M.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}({ref:t,nextImpl:e}),function(){if(W&2)throw Error(a(440));return t.impl.apply(void 0,arguments)}}function fh(e,t){return ch(4,2,e,t)}function ph(e,t){return ch(4,4,e,t)}function mh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hh(e,t,n){n=n==null?null:n.concat([e]),ch(4,4,mh.bind(null,t,e),n)}function gh(){}function _h(e,t){var n=I();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Sp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function vh(e,t){var n=I();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Sp(t,r[1]))return r[0];if(r=e(),_p){sn(!0);try{e()}finally{sn(!1)}}return n.memoizedState=[r,t],r}function yh(e,t,n){return n===void 0||mp&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=v2(),M.lanes|=e,by|=e,n)}function bh(e,t,n,r){return _s(n,t)?n:Tf.current===null?!(mp&106)||mp&0x40000000&&!(q&261930)?(L=!0,e.memoizedState=n):(e=v2(),M.lanes|=e,by|=e,t):(e=yh(e,n,r),_s(e,t)||(L=!0),e)}function xh(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};s.types=o===null?null:o.types,w.T=s,og(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?ag(e,t,hd(c,r),_2(e)):ag(e,t,r,_2(e))}catch(n){ag(e,t,{then:function(){},status:`rejected`,reason:n},_2())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function Sh(){}function Ch(e,t,n,r){if(e.tag!==5)throw Error(a(476));xh(e,wh(e).queue,t,Te,n===null?Sh:function(){return Th(e),n(r)})}function wh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Te,baseState:Te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:cm,lastRenderedState:Te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:cm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function Th(e){var t=wh(e);t.next===null&&(t=e.alternate.memoizedState),ag(e,t.next.queue,{},_2())}function Eh(){return ed(Cx)}function eg(){return I().memoizedState}function tg(){return I().memoizedState}function ng(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=_2();e=gf(n);var r=_f(t,e,n);r!==null&&(b2(r,t,n),vf(r,t,n)),t={cache:od()},e.payload=t;return}t=t.return}}function rg(e,t,n){var r=_2();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},sg(e)?cg(t,n):(n=nl(e,t,n,r))!==null&&(b2(n,e,r),lg(n,t,r))}function ig(e,t,n){ag(e,t,n,_2())}function ag(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(sg(e))cg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,_s(s,o))return tl(e,t,i,0),G===null&&el(),!1}catch{}if((n=nl(e,t,i,r))!==null)return b2(n,e,r),lg(n,t,r),!0}return!1}function og(e,t,n,r){if(r={lane:2,revertLane:h3(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},sg(e)){if(t)throw Error(a(479))}else(t=nl(e,n,r,2))!==null&&b2(t,e,2)}function sg(e){var t=e.alternate;return e===M||t!==null&&t===M}function cg(e,t){gp=hp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function lg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cn(e,n)}}var ug={readContext:ed,use:om,useCallback:F,useContext:F,useEffect:F,useImperativeHandle:F,useLayoutEffect:F,useInsertionEffect:F,useMemo:F,useReducer:F,useRef:F,useState:F,useDebugValue:F,useDeferredValue:F,useTransition:F,useSyncExternalStore:F,useId:F,useHostTransitionStatus:F,useFormState:F,useActionState:F,useOptimistic:F,useMemoCache:F,useCacheRefresh:F,useEffectEvent:F},dg={readContext:ed,use:om,useCallback:function(e,t){return rm().memoizedState=[e,t===void 0?null:t],e},useContext:ed,useEffect:lh,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),sh(4194308,4,mh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return sh(4194308,4,e,t)},useInsertionEffect:function(e,t){sh(4,2,e,t)},useMemo:function(e,t){var n=rm();t=t===void 0?null:t;var r=e();if(_p){sn(!0);try{e()}finally{sn(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=rm();if(n!==void 0){var i=n(t);if(_p){sn(!0);try{n(t)}finally{sn(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=rg.bind(null,M,e),[r.memoizedState,e]},useRef:function(e){var t=rm();return e={current:e},t.memoizedState=e},useState:function(e){e=vm(e);var t=e.queue,n=ig.bind(null,M,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:gh,useDeferredValue:function(e,t){return yh(rm(),e,t)},useTransition:function(){var e=vm(!1);return e=xh.bind(null,M,e.queue,!0,!1),rm().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=M,i=rm();if(A){if(n===void 0)throw Error(a(407));n=n()}else{if(n=t(),G===null)throw Error(a(349));q&127||pm(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,lh(hm.bind(null,r,o,e),[e]),r.flags|=2048,ah(9,{destroy:void 0},mm.bind(null,r,o,n,t),null),n},useId:function(){var e=rm(),t=G.identifierPrefix;if(A){var n=eu,r=El;n=(r&~(1<<32-cn(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=vp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=xp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Eh,useFormState:eh,useActionState:eh,useOptimistic:function(e){var t=rm();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=og.bind(null,M,!0,n),n.dispatch=t,[e,t]},useMemoCache:sm,useCacheRefresh:function(){return rm().memoizedState=ng.bind(null,M)},useEffectEvent:function(e){var t=rm(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(a(440));return n.impl.apply(void 0,arguments)}}},fg={readContext:ed,use:om,useCallback:_h,useContext:ed,useEffect:uh,useImperativeHandle:hh,useInsertionEffect:fh,useLayoutEffect:ph,useMemo:vh,useReducer:lm,useRef:oh,useState:function(){return lm(cm)},useDebugValue:gh,useDeferredValue:function(e,t){return bh(I(),N.memoizedState,e,t)},useTransition:function(){var e=lm(cm)[0],t=I().memoizedState;return[typeof e==`boolean`?e:am(e),t]},useSyncExternalStore:fm,useId:eg,useHostTransitionStatus:Eh,useFormState:th,useActionState:th,useOptimistic:function(e,t){return ym(I(),N,e,t)},useMemoCache:sm,useCacheRefresh:tg,useEffectEvent:dh},pg={readContext:ed,use:om,useCallback:_h,useContext:ed,useEffect:uh,useImperativeHandle:hh,useInsertionEffect:fh,useLayoutEffect:ph,useMemo:vh,useReducer:dm,useRef:oh,useState:function(){return dm(cm)},useDebugValue:gh,useDeferredValue:function(e,t){var n=I();return N===null?yh(n,e,t):bh(n,N.memoizedState,e,t)},useTransition:function(){var e=dm(cm)[0],t=I().memoizedState;return[typeof e==`boolean`?e:am(e),t]},useSyncExternalStore:fm,useId:eg,useHostTransitionStatus:Eh,useFormState:ih,useActionState:ih,useOptimistic:function(e,t){var n=I();return N===null?(n.baseState=e,[e,n.queue.dispatch]):ym(n,N,e,t)},useMemoCache:sm,useCacheRefresh:tg,useEffectEvent:dh};function mg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var hg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=_2(),i=gf(r);i.payload=t,n!=null&&(i.callback=n),(t=_f(e,i,r))!==null&&(b2(t,e,r),vf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=_2(),i=gf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=_f(e,i,r))!==null&&(b2(t,e,r),vf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=_2(),r=gf(n);r.tag=2,t!=null&&(r.callback=t),(t=_f(e,r,n))!==null&&(b2(t,e,n),vf(t,e,n))}};function gg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!vs(n,r)||!vs(i,a):!0}function _g(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&hg.enqueueReplaceState(t,t.state,null)}function vg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function yg(e){Cc(e)}function bg(e){console.error(e)}function xg(e){Cc(e)}function Sg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Cg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function wg(e,t,n){return n=gf(n),n.tag=3,n.payload={element:null},n.callback=function(){Sg(e,t)},n}function Tg(e){return e=gf(e),e.tag=3,e}function Eg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Cg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Cg(t,n,r),typeof i!=`function`&&(a2===null?a2=new Set([this]):a2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function e_(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&wu(t,n,i,!0),(n=rp.current)!==null){switch(n.tag){case 31:case 13:case 19:return ip===null?a4():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===wd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),w4(e,r,i)),!1;case 22:return n.flags|=65536,r===wd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),w4(e,r,i)),!1}throw Error(a(435,n.tag))}return w4(e,r,i),a4(),!1}if(A)return(t=rp.current)===null?(r!==lu&&(t=Error(a(423),{cause:r}),gu(vl(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=vl(r,n),i=wg(e.stateNode,r,i),yf(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==lu&&(e=Error(a(422),{cause:r}),gu(vl(e,n)))),!1;var o=Error(a(520),{cause:r});if(o=vl(o,n),Ty===null?Ty=[o]:Ty.push(o),Y!==4&&(Y=2),t===null)return!0;r=vl(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=wg(n.stateNode,r,e),yf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(a2===null||!a2.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Tg(i),Eg(i,e,n,r),yf(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var t_=Error(a(461)),L=!1;function R(e,t,n,r){t.child=e===null?ff(t,null,n,r):df(t,e.child,n,r)}function n_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Eu(t),r=Cp(e,t,n,o,a,i),s=em(),e!==null&&!L?(tm(e,t,i),n1(e,t,i)):(A&&s&&ru(t),t.flags|=1,R(e,t,r,i),t.child)}function r_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!ll(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,i_(e,t,a,r,i)):(e=fl(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!r1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?vs:n,n(o,r)&&e.ref===t.ref)return n1(e,t,i)}return t.flags|=1,e=ul(a,r),e.ref=t.ref,e.return=t,t.child=e}function i_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(vs(a,r)&&e.ref===t.ref){if(L=!1,t.pendingProps=r=a,r1(e,i))e.flags&131072&&(L=!0);else return t.lanes=e.lanes,n1(e,t,i)}}return f_(e,t,n,r,i)}function a_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return s_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&yd(t,a===null?null:a.cachePool),a===null?tp():ep(t,a),sp(t);else return r=t.lanes=536870912,s_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&yd(t,null),tp(),cp()):(yd(t,a.cachePool),ep(t,a),cp(),t.memoizedState=null);return R(e,t,i,n),t.child}function o_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function s_(e,t,n,r,i){var a=vd();return a=a===null?null:{parent:j._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&yd(t,null),tp(),sp(t),e!==null&&wu(e,t,r,!0),t.childLanes=i,null}function c_(e,t){return t=x_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function l_(e,t,n){return df(t,e.child,null,n),e=c_(t,t.pendingProps),e.flags|=2,lp(t),t.memoizedState=null,e}function u_(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(A){if(r.mode===`hidden`)return e=c_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},o_(null,e);if(op(t),(e=k)?(e=s8(e,cu),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:Tl===null?null:{id:El,overflow:eu},retryLane:536870912,hydrationErrors:null},n=hl(e),n.return=t,t.child=n,ou=t,k=null)):e=null,e===null)throw uu(t);return t.lanes=536870912,null}return c_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(op(t),i){if(t.flags&256)t.flags&=-257,t=l_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(a(558))}else if(L||wu(e,t,n,!1),i=(n&e.childLanes)!==0,L||i){if(Tf.current===null){if((r=G)!==null&&(s=wn(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,rl(e,s),b2(r,e,s),t_;a4()}t=l_(e,t,n)}else e=o.treeContext,k=d8(s.nextSibling),ou=t,A=!0,su=null,cu=!1,e!==null&&au(t,e),t=c_(t,r),t.flags|=0x8001000;return t}return e=ul(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function d_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(a(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function f_(e,t,n,r,i){return Eu(t),n=Cp(e,t,n,r,void 0,i),r=em(),e!==null&&!L?(tm(e,t,i),n1(e,t,i)):(A&&r&&ru(t),t.flags|=1,R(e,t,n,i),t.child)}function p_(e,t,n,r,i,a){return Eu(t),t.updateQueue=null,n=Tp(t,r,n,i),wp(e),r=em(),e!==null&&!L?(tm(e,t,a),n1(e,t,a)):(A&&r&&ru(t),t.flags|=1,R(e,t,n,a),t.child)}function m_(e,t,n,r,i){if(Eu(t),t.stateNode===null){var a=ol,o=n.contextType;typeof o==`object`&&o&&(a=ed(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=hg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},mf(t),o=n.contextType,a.context=typeof o==`object`&&o?ed(o):ol,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(mg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&hg.enqueueReplaceState(a,a.state,null),Sf(t,r,a,i),xf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=vg(n,s);a.props=c;var l=a.context,u=n.contextType;o=ol,typeof u==`object`&&u&&(o=ed(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&_g(t,a,r,o),pf=!1;var f=t.memoizedState;a.state=f,Sf(t,r,a,i),xf(),l=t.memoizedState,s||f!==l||pf?(typeof d==`function`&&(mg(t,n,d,r),l=t.memoizedState),(c=pf||gg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,hf(e,t),o=t.memoizedProps,u=vg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ol,typeof l==`object`&&l&&(c=ed(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&_g(t,a,r,c),pf=!1,f=t.memoizedState,a.state=f,Sf(t,r,a,i),xf();var p=t.memoizedState;o!==d||f!==p||pf||e!==null&&e.dependencies!==null&&Tu(e.dependencies)?(typeof s==`function`&&(mg(t,n,s,r),p=t.memoizedState),(u=pf||gg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Tu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,d_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=df(t,e.child,null,i),t.child=df(t,null,n,i)):R(e,t,n,i),t.memoizedState=a.state,e=t.child):e=n1(e,t,i),e}function h_(e,t,n,r){return mu(),t.flags|=256,R(e,t,n,r),t.child}var g_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function __(e){return{baseLanes:e,cachePool:bd()}}function v_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Cy),e}function y_(e,t,n){var r=t.pendingProps,i=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(up.current&2)),s&&(i=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(A){if(i?ap(t):cp(),(e=k)?(e=s8(e,cu),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:Tl===null?null:{id:El,overflow:eu},retryLane:536870912,hydrationErrors:null},n=hl(e),n.return=t,t.child=n,ou=t,k=null)):e=null,e===null)throw uu(t);return t.lanes=l8(e)?32:536870912,null}return o=r.children,r=r.fallback,i?(cp(),i=t.mode,o=x_({mode:`hidden`,children:o},i),r=pl(r,i,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=__(n),r.childLanes=v_(e,s,n),t.memoizedState=g_,o_(null,r)):(ap(t),b_(t,o))}var c=e.memoizedState;if(c!==null){var l=c.dehydrated;if(l!==null)return function(e,t,n,r,i,o,s,c){if(n)return t.flags&256?(ap(t),t.flags&=-257,S_(e,t,c)):t.memoizedState===null?(cp(),o=i.fallback,s=t.mode,i=x_({mode:`visible`,children:i.children},s),o=pl(o,s,c,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,df(t,e.child,null,c),i=t.child,i.memoizedState=__(c),i.childLanes=v_(e,r,c),t.memoizedState=g_,o_(null,i)):(cp(),t.child=e.child,t.flags|=128,null);if(ap(t),l8(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(i=Error(a(419)),i.stack=``,i.digest=r,gu({value:i,source:null,stack:null})),S_(e,t,c)}if(L||wu(e,t,c,!1),r=(c&e.childLanes)!==0,L||r){if(Tf.current!==null)return S_(e,t,c);if((r=G)!==null&&(i=wn(r,c))!==0&&i!==s.retryLane)throw s.retryLane=i,rl(e,i),b2(r,e,i),t_;return c8(o)||a4(),S_(e,t,c)}return c8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,k=d8(o.nextSibling),ou=t,A=!0,su=null,cu=!1,e!==null&&au(t,e),t=b_(t,i.children),t.flags|=0x8001000,t)}(e,t,o,s,r,l,c,n)}return i?(cp(),i=r.fallback,o=t.mode,c=e.child,l=c.sibling,r=ul(c,{mode:`hidden`,children:r.children}),r.subtreeFlags=c.subtreeFlags&0x47f00000,l===null?(i=pl(i,o,n,null),i.flags|=2):i=ul(l,i),i.return=t,r.return=t,r.sibling=i,t.child=r,o_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=__(n):((o=i.cachePool)===null?o=bd():(c=j._currentValue,o=o.parent===c?o:{parent:c,pool:c}),i={baseLanes:i.baseLanes|n,cachePool:o}),r.memoizedState=i,r.childLanes=v_(e,s,n),t.memoizedState=g_,o_(e.child,r)):(ap(t),n=e.child,e=n.sibling,n=ul(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((s=t.deletions)===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function b_(e,t){return t=x_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function x_(e,t){return e=cl(22,e,null,t),e.lanes=0,e}function S_(e,t,n){return df(t,e.child,null,n),e=b_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function C_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Su(e.return,t,n)}function w_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&pp(n)===null&&(t=e),e=e.sibling}return t}function T_(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function E_(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function e1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=up.current;if(t.flags&128)return dp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,dp(t,o),i===`backwards`&&e!==null?(E_(e),R(e,t,r,n),E_(e)):R(e,t,r,n),r=A?Sl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&C_(e,n,t);else if(e.tag===19)C_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=w_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,E_(t)),T_(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&pp(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}T_(t,!0,n,null,a,r);break;case`together`:T_(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=w_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),T_(t,!1,i,n,a,r)}return t.child}function t1(e,t,n){var r=t.pendingProps;return bu(t,t.type,r.value),R(e,t,r.children,n),t.child}function n1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),by|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(wu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(a(153));if(t.child!==null){for(e=t.child,n=ul(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ul(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function r1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&Tu(e))}function i1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)L=!0;else{if(!r1(e,n)&&!(t.flags&128))return L=!1,function(e,t,n){switch(t.tag){case 3:ot(t,t.stateNode.containerInfo),bu(t,j,e.memoizedState.cache),mu();break;case 27:case 5:ct(t);break;case 4:ot(t,t.stateNode.containerInfo);break;case 10:bu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,op(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return ap(t),t.flags|=128,null;r=wu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?y_(e,t,n):(ap(t),(e=n1(e,t,n))===null?null:e.sibling)}ap(t);break;case 19:if(t.flags&128)return e1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(wu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return e1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),dp(t,up.current),r)break;return null;case 22:return t.lanes=0,a_(e,t,n,t.pendingProps);case 24:bu(t,j,e.memoizedState.cache)}return n1(e,t,n)}(e,t,n);L=!!(e.flags&131072)}}else L=!1,A&&t.flags&1048576&&nu(t,Sl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=ef(t.elementType),t.type=e,typeof e==`function`)ll(e)?(r=vg(e,r),t.tag=1,t=m_(null,t,e,r,n)):(t.tag=0,t=f_(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===ue){t.tag=11,t=n_(null,t,e,r,n);break e}if(i===pe){t.tag=14,t=r_(null,t,e,r,n);break e}if(i===C){t.tag=10,t.type=e,t=t1(null,t,n);break e}}throw t=Ce(e)||e,Error(a(306,t,``))}}return t;case 0:return f_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=vg(r,t.pendingProps),m_(e,t,r,i,n);case 3:e:{if(ot(t,t.stateNode.containerInfo),e===null)throw Error(a(387));r=t.pendingProps;var o=t.memoizedState;i=o.element,hf(e,t),Sf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,bu(t,j,r),r!==o.cache&&Cu(t,[j],n,!0),xf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=h_(e,t,r,n);break e}if(r!==i){i=vl(Error(a(424)),t),gu(i),t=h_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,k=d8(e.firstChild),ou=t,A=!0,su=null,cu=!0,n=ff(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(mu(),r===i){t=n1(e,t,n);break e}R(e,t,r,n)}t=t.child}return t;case 26:return d_(e,t),e===null?(n=w8(t.type,null,t.pendingProps,null))?t.memoizedState=n:A||(t.stateNode=v6(t.type,t.pendingProps,it.current,t)):t.memoizedState=w8(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ct(t),e===null&&A&&(r=t.stateNode=h8(t.type,t.pendingProps,it.current),ou=t,cu=!0,i=k,eb(t.type)?(f8=i,k=d8(r.firstChild)):k=i),R(e,t,t.pendingProps.children,n),d_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&A&&((i=r=k)&&((r=a8(r,t.type,t.pendingProps,cu))===null?i=!1:(t.stateNode=r,ou=t,k=d8(r.firstChild),cu=!1,i=!0)),i||uu(t)),ct(t),i=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,y6(i,o)?r=null:s!==null&&y6(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=Cp(e,t,Ep,null,null,n),Cx._currentValue=i),d_(e,t),R(e,t,r,n),t.child;case 6:return e===null&&A&&((e=n=k)&&((n=o8(n,t.pendingProps,cu))===null?e=!1:(t.stateNode=n,ou=t,k=null,e=!0)),e||uu(t)),null;case 13:return y_(e,t,n);case 4:return ot(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=df(t,null,r,n):R(e,t,r,n),t.child;case 11:return n_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,d_(e,t),R(e,t,r,n),t.child;case 8:case 12:return R(e,t,t.pendingProps.children,n),t.child;case 10:return t1(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,Eu(t),i=ed(i),r=r(i),t.flags|=1,R(e,t,r,n),t.child;case 14:return r_(e,t,t.type,t.pendingProps,n);case 15:return i_(e,t,t.type,t.pendingProps,n);case 19:return e1(e,t,n);case 31:return u_(e,t,n);case 22:return a_(e,t,n,t.pendingProps);case 24:return Eu(t),r=ed(j),e===null?((i=vd())===null&&(i=G,o=od(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:r,cache:i},mf(t),bu(t,j,i)):((e.lanes&n)!==0&&(hf(e,t),Sf(t,null,null,n),xf()),i=e.memoizedState,o=t.memoizedState,i.parent===r?(r=o.cache,bu(t,j,r),r!==i.cache&&Cu(t,[j],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),bu(t,j,r))),R(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:A&&ru(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:d_(e,t),R(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(a(156,t.tag))}function a1(e){e.flags|=4}function o1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?dx(t,r):dx(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(n4())e.flags|=8192;else throw tf=wd,Sd}}else e.flags&=-16777217}function s1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!fx(t)){if(n4())e.flags|=8192;else throw tf=wd,Sd}}function c1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:yn(),e.lanes|=t,wy|=t)}function l1(e,t){if(!A)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function z(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function u1(e,t,n){var r=t.pendingProps;switch(iu(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return z(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),xu(j),st(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(pu(t)?a1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,hu())),z(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(a1(t),o===null?(z(t),o1(t,i,null,r,n)):(z(t),s1(t,o))):o?o===e.memoizedState?(z(t),t.flags&=-16777217):(a1(t),z(t),s1(t,o)):((e=e.memoizedProps)!==r&&a1(t),z(t),o1(t,i,e,r,n)),null;case 27:if(lt(t),n=it.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&a1(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return z(t),t.subtreeFlags&=-33554433,null}e=nt.current,pu(t)?du(t,e):(e=h8(i,r,n),t.stateNode=e,a1(t))}return z(t),t.subtreeFlags&=-33554433,null;case 5:if(lt(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&a1(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return z(t),t.subtreeFlags&=-33554433,null}if(o=nt.current,pu(t))du(t,o);else{var s=h6(it.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}o[rr]=t,o[ir]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,l6(o,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&a1(t)}}return z(t),t.subtreeFlags&=-33554433,o1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&a1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(a(166));if(e=it.current,pu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(i=ou)!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[rr]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||s6(e.nodeValue,n)))||uu(t,!0)}else e=h6(e).createTextNode(r),e[rr]=t,t.stateNode=e}return z(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=pu(t),n!==null){if(e===null){if(!r)throw Error(a(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(557));e[rr]=t}else mu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;z(t),e=!1}else n=hu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(lp(t),t):(lp(t),null);if(t.flags&128)throw Error(a(558))}return z(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=pu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(a(318));if(i=t.memoizedState,!(i=i===null?null:i.dehydrated))throw Error(a(317));i[rr]=t}else mu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;z(t),i=!1}else i=hu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(lp(t),t):(lp(t),null)}return lp(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),c1(t,t.updateQueue),z(t),null);case 4:return st(),e===null&&w3(t.stateNode.containerInfo),t.flags|=67108864,z(t),null;case 10:return xu(t.type),z(t),null;case 19:if(fp(t),(r=t.memoizedState)===null)return z(t),null;if(i=!!(t.flags&128),(o=r.rendering)===null){if(i)l1(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=pp(e))!==null){for(t.flags|=128,l1(r,!1),e=o.updateQueue,t.updateQueue=e,c1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)dl(n,e),n=n.sibling;return dp(t,up.current&1|2),A&&tu(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&St()>r2&&(t.flags|=128,i=!0,l1(r,!1),t.lanes=4194304)}}else{if(!i){if((e=pp(o))!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,c1(t,e),l1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!A)return z(t),null}else 2*St()-r.renderingStartTime>r2&&n!==536870912&&(t.flags|=128,i=!0,l1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=St(),e.sibling=null,o=up.current,o=i?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||A?dp(t,o):(n=o,D(rp,t),D(up,n),ip===null&&(ip=t)),A&&tu(t,r.treeForkCount),e}return z(t),null;case 22:case 23:return lp(t),np(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(z(t),t.subtreeFlags&6&&(t.flags|=8192)):z(t),(n=t.updateQueue)!==null&&c1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&E(_d),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),xu(j),z(t),null;case 25:return null;case 30:return t.flags|=33554432,z(t),null}throw Error(a(156,t.tag))}function d1(e,t){switch(iu(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return xu(j),st(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return lt(t),null;case 31:if(t.memoizedState!==null){if(lp(t),t.alternate===null)throw Error(a(340));mu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(lp(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(a(340));mu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return fp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return st(),null;case 10:return xu(t.type),null;case 22:case 23:return lp(t),np(),e!==null&&E(_d),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return xu(j),null;default:return null}}function f1(e,t){switch(iu(t),t.tag){case 3:xu(j),st();break;case 26:case 27:case 5:lt(t);break;case 4:st();break;case 31:t.memoizedState!==null&&lp(t);break;case 13:lp(t);break;case 19:fp(t);break;case 10:xu(t.type);break;case 22:case 23:lp(t),np(),e!==null&&E(_d);break;case 24:xu(j)}}function p1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function m1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function h1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{wf(t,n)}catch(t){Z(e,e.return,t)}}}function g1(e,t,n){n.props=vg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function _1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=bc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=db(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new fb(e);p(e.child,!1,e8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function v1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function y1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)n8(e.stateNode,t[n])}function b1(e){for(var t=e.return;t!==null&&(C1(t)&&n8(e.stateNode,t.stateNode),!S1(t));)t=t.return}function x1(e){for(var t=e.return;t!==null&&(C1(t)&&r8(e.stateNode,t.stateNode),!S1(t));)t=t.return}function S1(e){return e.tag===5||e.tag===3||e.tag===27}function C1(e){return e&&e.tag===7&&e.stateNode!==null}function w1(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function T1(e,t,n){try{var r=e.stateNode;d6(r,e.type,n,t),r[ir]=t}catch(t){Z(e,e.return,t)}}function E1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&eb(e.type)||e.tag===4}function e0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||E1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&eb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function t0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=Ci)),y1(e,r),O=!0;else if(i!==4&&(i===27&&(y1(e,r),r=null,eb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(t0(e,t,n,r),e=e.sibling;e!==null;)t0(e,t,n,r),e=e.sibling}function n0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),y1(e,r),O=!0;else if(i!==4&&(i===27&&(y1(e,r),r=null,eb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(n0(e,t,n,r),e=e.sibling;e!==null;)n0(e,t,n,r),e=e.sibling}function r0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);l6(t,r,n),t[rr]=e,t[ir]=n}catch(t){Z(e,e.return,t)}}var i0=!1,a0=null;function o0(e){(e.tag===30||e.subtreeFlags&33554432)&&(i0=!0)}var s0=null;function c0(){var e=s0;return s0=null,e}var l0=0;function u0(e,t,n,r,i){return l0=0,d0(e.child,t,n,r,i)}function d0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=ob(o);r.push(s),s.view&&(a=!0)}else a||ob(o).view&&(a=!0);i0=!0,rb(o,l0===0?t:t+`_`+l0,n),l0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||d0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function f0(e,t){for(;e!==null;)e.tag===5?ib(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||f0(e.child,t),e=e.sibling}function p0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(p0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(a(544));var n=t.name;(t=Sc(t.default,t.share))!==`none`&&(u0(e,n,t,null,!1)||f0(e.child,!1))}e=e.sibling}}function m0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=bc(r,n),a=Sc(r.default,n.paired?r.share:r.enter);a===`none`?p0(e):u0(e,i,a,null,!1)?(p0(e),n.paired||t||y2(e,r.onEnter)):f0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)m0(e,t),e=e.sibling;else p0(e)}function h0(e){if(a0!==null&&a0.size!==0){var t=a0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Sc(n.default,n.share);if(a!==`none`&&(u0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,y2(e,n.onShare)):f0(e.child,!1)),t.delete(r),t.size===0)break}}}h0(e)}e=e.sibling}}}function g0(e){if(e.tag===30){var t=e.memoizedProps,n=bc(t,e.stateNode),r=a0===null?void 0:a0.get(n),i=Sc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(u0(e,n,i,null,!1)?r===void 0?y2(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,a0.delete(n),y2(e,t.onShare)):f0(e.child,!1)),a0!==null&&h0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)g0(e),e=e.sibling;else a0!==null&&h0(e)}function _0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=bc(t,e.stateNode);t=Sc(t.default,t.update),e.flags&=-5,t!==`none`&&u0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&_0(e);e=e.sibling}}function v0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,f0(e.child,!1))}v0(e)}e=e.sibling}}function y0(e){if(e.tag===30)e.stateNode.paired=null,f0(e.child,!1),v0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)y0(e),e=e.sibling;else v0(e)}function b0(e){for(e=e.child;e!==null;)e.tag===30?f0(e.child,!1):e.subtreeFlags&33554432&&b0(e),e=e.sibling}function x0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&l0<a.length){var l=a[l0],u=ob(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&rb(c,l0===0?n:n+`_`+l0,i),s&&e.flags&4||(s0===null&&(s0=[]),s0.push(c,l0===0?r:r+`_`+l0,t.memoizedProps)),l0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:x0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function S0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=bc(n,r),a=Sc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;l0=0,i=x0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||y2(e,n.onUpdate))}else e.subtreeFlags&33554432&&S0(e,t);e=e.sibling}}var B=!1,V=!1,C0=!1,w0=!1,T0=typeof WeakSet==`function`?WeakSet:Set,H=null,E0=!1,ev=!1,tv=!1,nv=!1;function rv(e,t,n){if(e=e.containerInfo,p6=r5,e=Cs(e),ws(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(m6={focusedElem:e,selectionRange:r},r5=!1,n=(n&335544064)===n,H=t,t=n?9270:1024;H!==null;){if(e=H,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&g0(r[a]);if(e.alternate===null&&e.flags&2)n&&o0(e),iv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&g0(r),iv(n);continue}if(r!==null&&r.memoizedState!==null){n&&o0(e),iv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,H=r):(n&&_0(e),iv(n))}}a0=null}function iv(e){for(;H!==null;){var t=H,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=vg(t.type,i);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)i8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:i8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=bc(r.memoizedProps,r.stateNode),i=t.memoizedProps,(i=Sc(i.default,i.update))!==`none`&&u0(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(a(163))}if((r=t.sibling)!==null){r.return=t.return,H=r;break}H=t.return}}function av(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Cv(e,n),r&4&&p1(5,n);break;case 1:if(Cv(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=vg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&h1(n),r&512&&_1(n,n.return);break;case 3:if(Cv(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{wf(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&r0(n);case 26:case 5:Cv(e,n),t===null&&r&4&&w1(n),r&512&&_1(n,n.return);break;case 12:Cv(e,n);break;case 31:Cv(e,n),r&4&&pv(e,n);break;case 13:Cv(e,n),r&4&&mv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=e3.bind(null,n),u8(e,n));break;case 22:if(!(r=n.memoizedState!==null||B)){var a=t!==null&&t.memoizedState!==null||V;t=B,i=V,B=r,(V=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Tv(e,n,r)):Cv(e,n),B=t,V=i}break;case 30:Cv(e,n),r&512&&_1(n,n.return);break;case 7:r&512&&_1(n,n.return);default:Cv(e,n)}}function ov(e,t){for(e=e.child;e!==null;)sv(e,t),e=e.sibling}function sv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}cv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,O=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?nb(s,!0):nb(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&ov(e,t);break;default:ov(e,t)}}function cv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:sv(n,r);break e;case 22:n.memoizedState===null&&cv(n,r);break e;default:cv(n,r)}}e=e.sibling}}function lv(e){var t=e.alternate;t!==null&&(e.alternate=null,lv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&fr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,uv=!1;function dv(e,t,n){for(n=n.child;n!==null;)fv(e,t,n),n=n.sibling}function fv(e,t,n){if(on&&typeof on.onCommitFiberUnmount==`function`)try{on.onCommitFiberUnmount(an,n)}catch{}switch(n.tag){case 26:V||v1(n,t),dv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!V&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:V||v1(n,t),x1(n);var r=U,i=uv;eb(n.type)&&(U=n.stateNode,uv=!1),dv(e,t,n),g8(n.stateNode,n.type,n.memoizedProps),U=r,uv=i;break;case 5:V||v1(n,t),x1(n);case 6:if(n.tag===6&&x1(n),r=U,i=uv,U=null,dv(e,t,n),U=r,uv=i,U!==null){if(uv)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),O=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),O=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(uv?(e=U,tb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),t7(e)):tb(U,n.stateNode));break;case 4:r=U,i=uv,U=n.stateNode.containerInfo,uv=!0,dv(e,t,n),U=r,uv=i;break;case 0:case 11:case 14:case 15:m1(2,n,t),V||m1(4,n,t),dv(e,t,n);break;case 1:V||(v1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&g1(n,t,r)),dv(e,t,n);break;case 21:dv(e,t,n);break;case 22:V=(r=V)||n.memoizedState!==null,dv(e,t,n),V=r;break;case 30:v1(n,t),dv(e,t,n);break;case 7:V||v1(n,t),dv(e,t,n);break;default:dv(e,t,n)}}function pv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{t7(e)}catch(e){Z(t,t.return,e)}}}function mv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{t7(e)}catch(e){Z(t,t.return,e)}}function hv(e,t){var n=function(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new T0),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new T0),t;default:throw Error(a(435,e.tag))}}(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=t3.bind(null,e,t);t.then(r,r)}})}function gv(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var o=r[i],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(eb(l.type)){U=l.stateNode,uv=!1;break e}break;case 5:U=l.stateNode,uv=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,uv=!0;break e}l=l.return}if(U===null)throw Error(a(160));fv(s,c,o),U=null,uv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vv(t,e,n),t=t.sibling}var _v=null;function vv(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}gv(t,e,n),yv(e),i&4&&(m1(3,e,e.return),p1(3,e),m1(5,e,e.return));break;case 1:gv(t,e,n),yv(e),i&512&&(V||r===null||v1(r,r.return)),i&64&&B&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=_v,gv(t,e,n),yv(e),i&512&&(V||r===null||v1(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(B)e.stateNode=v6(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=o.ownerDocument||o;t:switch(t){case`title`:(!(r=i.getElementsByTagName(`title`)[0])||r[ur]||r[rr]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),l6(r,t,n),r[rr]=e,_r(r),t=r;break e;case`link`:if(o=lx(`link`,`href`,i).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=i.createElement(t),l6(r,t,n),i.head.appendChild(r);break;case`meta`:if(o=lx(`meta`,`content`,i).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=i.createElement(t),l6(r,t,n),i.head.appendChild(r);break;default:throw Error(a(468,t))}r[rr]=e,_r(r),t=r}e.stateNode=t}}else B||ux(o,e.type,e.stateNode)}else e.stateNode=ix(o,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&T1(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode)===null||V||t.parentNode.removeChild(t):i.count--,n===null?B||ux(o,e.type,e.stateNode):ix(o,n,e.memoizedProps))}break;case 27:gv(t,e,n),yv(e),i&512&&(V||r===null||v1(r,r.return)),r!==null&&i&4&&T1(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=C0,C0=!1,gv(t,e,n),C0=o,yv(e),i&512&&(V||r===null||v1(r,r.return)),e.flags&32){t=e.stateNode;try{hi(t,``),O=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,T1(e,t,r===null?t:r.memoizedProps)),i&1024&&(w0=!0);break;case 6:if(gv(t,e,n),yv(e),i&4){if(e.stateNode===null)throw Error(a(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,O=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(O=!1,cx=null,o=_v,_v=b8(t.containerInfo),gv(t,e,n),_v=o,yv(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{t7(t.containerInfo)}catch(t){Z(e,e.return,t)}w0&&(w0=!1,bv(e)),O=!1;break;case 4:i=C0,C0=B,r=Er(),o=_v,_v=b8(e.stateNode.containerInfo),gv(t,e,n),yv(e),_v=o,O&&ev&&(tv=!0),O=r,C0=i;break;case 12:gv(t,e,n),yv(e);break;case 31:gv(t,e,n),yv(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,hv(e,t));break;case 13:gv(t,e,n),yv(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(t2=St()),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,hv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=B,l=V,u=C0;B=c||o,C0=u||o,V=l||s,gv(t,e,n),V=l,C0=u,B=c,yv(e),i&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||B||V||(t=s||V,n=B,r=V,B=o||B,V=t,wv(e,2),B=n,V=r),!o&&C0||ov(e,o)),i&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,hv(e,n));break;case 19:gv(t,e,n),yv(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,hv(e,t));break;case 30:i&512&&(V||r===null||v1(r,r.return)),i=Er(),o=ev,s=(n&335544064)===n,c=e.memoizedProps,ev=s&&Sc(c.default,c.update)!==`none`,gv(t,e,n),yv(e),s&&r!==null&&O&&(e.flags|=4),ev=o,O=i;break;case 21:break;case 7:i&512&&(V||r===null||v1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:gv(t,e,n),yv(e)}}function yv(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(E1(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(C1(i)){var o=i.stateNode;r===null?r=[o]:r.push(o)}if(S1(i))break;i=i.return}var s=r;if(n==null)throw Error(a(160));switch(n.tag){case 27:var c=n.stateNode;n0(e,e0(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(hi(l,``),n.flags&=-33),n0(e,e0(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;t0(e,e0(e),u,s);break;default:throw Error(a(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,r5=!0,t.reset(),r5=!1),e=e.sibling}}function xv(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Sv(t,e),t=t.sibling;else S0(t,!1)}function Sv(e,t){var n=e.alternate;if(n===null)m0(e,!1);else switch(e.tag){case 3:if(nv=E0=!1,c0(),xv(t,e),!E0&&!tv){if((e=s0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];ib(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),nv=!0}s0=null;break;case 5:xv(t,e);break;case 4:r=E0,E0=!1,xv(t,e),E0&&(tv=!0),E0=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?xv(t,e):m0(e,!1));break;case 30:r=E0,i=c0(),E0=!1,xv(t,e),E0&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=bc(a,o),o=bc(n.memoizedProps,o);var s=Sc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,l0=0,t=x0(e,n,t,o,s,a,!0),l0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(y2(e,e.memoizedProps.onUpdate),s0=i):i!==null&&(i.push.apply(i,s0),s0=i),E0=e.flags&32?!0:r;break;default:xv(t,e)}}function Cv(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)av(e,t.alternate,t),t=t.sibling}function wv(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:m1(4,n,n.return),wv(n,r);break;case 1:v1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&g1(n,n.return,i),wv(n,r);break;case 27:r&2&&g8(n.stateNode,n.type,n.memoizedProps);case 5:v1(n,n.return),n.tag!==5&&n.tag!==27||x1(n),wv(n,r);break;case 6:x1(n);break;case 26:v1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||V||i.parentNode.removeChild(i),wv(n,r);break;case 22:n.memoizedState===null&&wv(n,r);break;case 30:v1(n,n.return),wv(n,r);break;case 7:v1(n,n.return);default:wv(n,r)}e=e.sibling}}function Tv(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Tv(i,a,n),p1(4,a);break;case 1:if(Tv(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Cf(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&h1(a),_1(a,a.return);break;case 27:n&2&&r0(a);case 5:a.tag!==5&&a.tag!==27||b1(a),Tv(i,a,n),s&&r===null&&o&4&&w1(a),_1(a,a.return);break;case 6:b1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||B||ux(b8(c.ownerDocument),a.type,c),Tv(i,a,n),s&&r===null&&o&4&&w1(a),_1(a,a.return);break;case 12:Tv(i,a,n);break;case 31:Tv(i,a,n),s&&o&4&&pv(i,a);break;case 13:Tv(i,a,n),s&&o&4&&mv(i,a);break;case 22:a.memoizedState===null&&Tv(i,a,n),_1(a,a.return);break;case 30:Tv(i,a,n),_1(a,a.return);break;case 7:_1(a,a.return);default:Tv(i,a,n)}t=t.sibling}}function Ev(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&sd(n))}function ey(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&sd(e))}function ty(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)ny(e,t,n,r),t=t.sibling;else i&&b0(t)}function ny(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&y0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:ty(e,t,n,r),a&2048&&p1(9,t);break;case 1:ty(e,t,n,r);break;case 3:ty(e,t,n,r),i&&nv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&sd(a)));break;case 12:if(a&2048){ty(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else ty(e,t,n,r);break;case 31:case 13:ty(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&y0(t),o._visibility&2?ty(e,t,n,r):(o._visibility|=2,ry(e,t,n,r,!!(t.subtreeFlags&10256)))):(i&&s!==null&&s.memoizedState===null&&y0(s),o._visibility&2?ty(e,t,n,r):iy(e,t)),a&2048&&Ev(s,t);break;case 24:ty(e,t,n,r),a&2048&&ey(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(f0(a.child,!0),f0(t.child,!0)),ty(e,t,n,r);break;default:ty(e,t,n,r)}}function ry(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:ry(a,o,s,c,i),p1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,ry(a,o,s,c,i)):u._visibility&2?ry(a,o,s,c,i):iy(a,o),i&&l&2048&&Ev(o.alternate,o);break;case 24:ry(a,o,s,c,i),i&&l&2048&&ey(o.alternate,o);break;default:ry(a,o,s,c,i)}t=t.sibling}}function iy(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:iy(n,r),i&2048&&Ev(r.alternate,r);break;case 24:iy(n,r),i&2048&&ey(r.alternate,r);break;default:iy(n,r)}t=t.sibling}}var ay=8192;function oy(e,t,n){if(e.subtreeFlags&ay)for(e=e.child;e!==null;)sy(e,t,n),e=e.sibling}function sy(e,t,n){switch(e.tag){case 26:oy(e,t,n),e.flags&ay&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&mx(n,e)):hx(n,_v,e.memoizedState,e.memoizedProps));break;case 5:oy(e,t,n),e.flags&ay&&(e=e.stateNode,(t&335544128)===t&&mx(n,e));break;case 3:case 4:var r=_v;_v=b8(e.stateNode.containerInfo),oy(e,t,n),_v=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=ay,ay=16777216,oy(e,t,n),ay=r):oy(e,t,n));break;case 30:if((e.flags&ay)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,a0===null&&(a0=new Map),a0.set(r,i)}oy(e,t,n);break;default:oy(e,t,n)}}function cy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ly(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];H=r,fy(r,e)}cy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)uy(e),e=e.sibling}function uy(e){switch(e.tag){case 0:case 11:case 15:ly(e),e.flags&2048&&m1(9,e,e.return);break;case 3:case 12:ly(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,dy(e)):ly(e);break;default:ly(e)}}function dy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];H=r,fy(r,e)}cy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:m1(8,t,t.return),dy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,dy(t));break;default:dy(t)}e=e.sibling}}function fy(e,t){for(;H!==null;){var n=H;switch(n.tag){case 0:case 11:case 15:m1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:sd(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,H=r;else for(n=e;H!==null;){r=H;var i=r.sibling,a=r.return;if(lv(r),r===n){H=null;break}if(i!==null){i.return=a,H=i;break}H=a}}}var py={getCacheForType:function(e){var t=ed(j),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ed(j).controller.signal}},my=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,hy=null,gy=!1,_y=!1,vy=!1,yy=0,Y=0,by=0,xy=0,Sy=0,Cy=0,wy=0,Ty=null,Ey=null,e2=!1,t2=0,n2=0,r2=1/0,i2=null,a2=null,X=0,o2=null,s2=null,c2=0,l2=0,u2=null,d2=null,f2=null,p2=null,m2=null,h2=0,g2=null;function _2(){return W&2&&q!==0?q&-q:w.T===null?er():h3()}function v2(){if(Cy===0){if(!(q&536870912)||A){var e=fn;!((fn<<=1)&3932160)&&(fn=262144),Cy=e}else Cy=536870912}return(e=rp.current)!==null&&(e.flags|=32),Cy}function y2(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=db(bc(e.memoizedProps,n))),p2===null&&(p2=[]),p2.push(t.bind(null,r))}}function b2(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(e4(e,0),w2(e,q,Cy,!1)),xn(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(xy|=n),Y===4&&w2(e,q,Cy,!1)),c3(e))}function x2(e,t,n){if(W&6)throw Error(a(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||gn(e,t),i=r?function(e,t){var n=W;W|=2;var r=r4(),i=i4();G!==e||q!==t?(i2=null,r2=St()+500,e4(e,t)):_y=gn(e,t);e:do try{if(J!==0&&K!==null){t=K;var o=hy;t:switch(J){case 1:J=0,hy=null,d4(e,t,o,1);break;case 2:case 9:if(Td(o)){J=0,hy=null,u4(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),c3(e)},o.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:Td(o)?(J=0,hy=null,u4(t)):(J=0,hy=null,d4(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?fx(s):c.stateNode.complete){J=0,hy=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,f4(u))}break t}}J=0,hy=null,d4(e,t,o,5);break;case 6:J=0,hy=null,d4(e,t,o,6);break;case 8:E2(),Y=6;break e;default:throw Error(a(462))}}c4();break}catch(t){t4(e,t)}while(1);return yu=vu=null,w.H=r,w.A=i,W=n,K===null?(G=null,q=0,el(),Y):0}(e,t):o4(e,t,!0),o=r;do{if(i===0){_y&&!r&&w2(e,t,0,!1);break}if(n=e.current.alternate,o&&!C2(n))i=o4(e,t,!1),o=!1;else{if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;i=Ty;var l=c.current.memoizedState.isDehydrated;if(l&&(e4(c,s).flags|=256),(s=o4(c,s,!1))!==2&&s!==6){if(vy&&!l){c.errorRecoveryDisabledLanes|=o,xy|=o,i=4;break e}o=Ey,Ey=i,o!==null&&(Ey===null?Ey=o:Ey.push.apply(Ey,o))}i=s}if(o=!1,i!==2)continue}}if(i===1){e4(e,0),w2(e,t,0,!0);break}e:{switch(r=e,o=i){case 0:case 1:throw Error(a(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:w2(r,t,Cy,!gy);break e;case 2:Ey=null;break;case 3:case 5:break;default:throw Error(a(329))}if((t&62914560)===t&&(i=t2+300-St(),10<i)){if(w2(r,t,Cy,!gy),hn(r,0,!0)!==0)break e;c2=t,r.timeoutHandle=x6(S2.bind(null,r,n,Ey,i2,e2,t,Cy,xy,wy,gy,o,`Throttled`,-0,0),i);break e}S2(r,n,Ey,i2,e2,t,Cy,xy,wy,gy,o,null,-0,0)}break}}while(1);c3(e)}function S2(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ci},a0=null,sy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=vx.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?t2-St():(a&4194048)===a?n2-St():0,(m=function(e,t){return e.stylesheets&&e.count===0&&xx(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&gx===0&&(gx=62500*function(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&f6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&f6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>gx?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}(d,m))!==null)?(c2=a,e.cancelPendingCommit=m(m4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),w2(e,a,o,!l)):m4(e,t,a,n,r,i,o,s,c,l,u,d)}function C2(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!_s(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function w2(e,t,n,r){t=_n(e,t),t&=~Sy,t&=~xy,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-cn(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Sn(e,n,t)}function T2(){return W&6?!0:(l3(0,!1),!1)}function E2(){if(K!==null){if(J===0)var e=K.return;else e=K,yu=vu=null,nm(e),af=null,of=0,e=K;for(;e!==null;)f1(e.alternate,e),e=e.return;K=null}}function e4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,S6(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),c2=0,E2(),G=e,K=n=ul(e.current,null),q=t,J=0,hy=null,gy=!1,_y=gn(e,t),vy=!1,wy=Cy=Sy=xy=by=Y=0,Ey=Ty=null,e2=!1,yy=_n(e,t),el(),n}function t4(e,t){M=null,w.H=ug,t===xd||t===Cd?(t=nf(),J=3):t===Sd?(t=nf(),J=4):J=t===t_?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,hy=t,K===null&&(Y=1,Sg(e,vl(t,e.current)))}function n4(){var e=rp.current;return e===null?!0:(q&4194048)===q?ip===null:(q&62914560)===q||q&536870912?e===ip:!1}function r4(){var e=w.H;return w.H=ug,e===null?ug:e}function i4(){var e=w.A;return w.A=py,e}function a4(){Y=4,gy||(q&4194048)!==q&&rp.current!==null||(_y=!0),!(by&0x7ffffff)&&!(xy&0x7ffffff)||G===null||w2(G,q,Cy,!1)}function o4(e,t,n){var r=W;W|=2;var i=r4(),a=i4();(G!==e||q!==t)&&(i2=null,e4(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=hy;switch(J){case 8:E2(),o=6;break e;case 3:case 2:case 9:case 6:rp.current===null&&(t=!0);var l=J;if(J=0,hy=null,d4(e,s,c,l),n&&_y){o=0;break e}break;default:l=J,J=0,hy=null,d4(e,s,c,l)}}s4(),o=Y;break}catch(t){t4(e,t)}while(1);return t&&e.shellSuspendCounter++,yu=vu=null,W=r,w.H=i,w.A=a,K===null&&(G=null,q=0,el()),o}function s4(){for(;K!==null;)l4(K)}function c4(){for(;K!==null&&!bt();)l4(K)}function l4(e){var t=i1(e.alternate,e,yy);e.memoizedProps=e.pendingProps,t===null?f4(e):K=t}function u4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=p_(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=p_(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:nm(t);var r=t;r===ou&&(A?(fu(r),r.tag===5&&r.stateNode!=null&&(k=r.stateNode)):(fu(r),A=!0));default:f1(n,t),t=K=dl(t,yy),t=i1(n,t,yy)}e.memoizedProps=e.pendingProps,t===null?f4(e):K=t}function d4(e,t,n,r){yu=vu=null,nm(t),af=null,of=0;var i=t.return;try{if(e_(e,i,t,n,q)){Y=1,Sg(e,vl(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,Sg(e,vl(n,e.current)),K=null;return}t.flags&32768?(A||r===1?e=!0:_y||q&536870912?e=!1:(gy=e=!0,(r===2||r===9||r===3||r===6)&&(r=rp.current)!==null&&r.tag===13&&(r.flags|=16384)),p4(t,e)):f4(t)}function f4(e){var t=e;do{if(t.flags&32768){p4(t,gy);return}e=t.return;var n=u1(t.alternate,t,yy);if(n!==null){K=n;return}if((t=t.sibling)!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function p4(e,t){do{var n=d1(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function m4(e,t,n,r,i,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do x4();while(X!==0);if(W&6)throw Error(a(327));if(t!==null){if(t===e.current)throw Error(a(177));e===G&&(K=G=null,q=0),s2=t,o2=e,c2=n,u2=i,d2=r,function(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(l2=s,s|=Ec,function(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-cn(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Sn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}(e,n,s,r,i,a),p2=null,(n&335544064)===n?(m2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(m2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return vt(e,t)}(Et,function(){return S4(),null})):(e.callbackNode=null,e.callbackPriority=0),i0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=w.T,w.T=null,i=T.p,T.p=2,a=W,W|=4;try{rv(e,t,n)}finally{W=a,T.p=i,w.T=r}}X=1,i0?f2=function(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=px(f))>gx){s.length=o;break}f=new Promise(lb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}(o,e.containerInfo,m2,_4,v4,g4,y4,S4,h4,null,null):(_4(),v4(),y4())}(e,t,n,s,c,l,f)}}function h4(e){X!==0&&(0,o2.onRecoverableError)(e,{componentStack:null})}function g4(){X===3&&(X=0,Sv(s2,o2),X=4)}function _4(){if(X===1){X=0;var e=o2,t=s2,n=c2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=w.T,w.T=null;var i=T.p;T.p=2;var a=W;W|=4;try{ev=tv=!1,vv(t,e,n),n=m6;var o=Cs(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Ss(s.ownerDocument.documentElement,s)){if(c!==null&&ws(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=xs(s,h),v=xs(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}r5=!!p6,m6=p6=null}finally{W=a,T.p=i,w.T=r}}e.current=t,X=2}}function v4(){if(X===2){X=0;var e=o2,t=s2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=W;W|=4;try{av(e,t.alternate,t)}finally{W=i,T.p=r,w.T=n}}X=3}}function y4(){if(X===4||X===3){X=0;var e=f2;f2=null,xt();var t=o2,n=s2,r=c2,i=d2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,s2=o2=null,b4(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(a2=null),En(r),n=n.stateNode,on&&typeof on.onCommitFiberRoot==`function`)try{on.onCommitFiberRoot(an,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=w.T,a=T.p,T.p=2,w.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{w.T=n,T.p=a}}if(i=p2,o=m2,m2=null,i!==null&&(p2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);c2&3&&x4(),c3(t),a=t.pendingLanes,r&261930&&a&42?t===g2?h2++:(h2=0,g2=t):(h2=0,g2=null),l3(0,!1)}}function b4(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,sd(t))}function x4(){return f2!==null&&(f2.skipTransition(),f2=null),_4(),v4(),y4(),S4()}function S4(){if(X!==5)return!1;var e=o2,t=l2;l2=0;var n=En(c2),r=w.T,i=T.p;try{T.p=32>n?32:n,w.T=null,n=u2,u2=null;var o=o2,s=c2;if(X=0,s2=o2=null,c2=0,W&6)throw Error(a(331));var c=W;if(W|=4,uy(o.current),ny(o,o.current,s,n),W=c,l3(0,!1),on&&typeof on.onPostCommitFiberRoot==`function`)try{on.onPostCommitFiberRoot(an,o)}catch{}return!0}finally{T.p=i,w.T=r,b4(e,t)}}function C4(e,t,n){t=vl(n,t),t=wg(e.stateNode,t,2),(e=_f(e,t,2))!==null&&(xn(e,2),c3(e))}function Z(e,t,n){if(e.tag===3)C4(e,e,n);else for(;t!==null;){if(t.tag===3){C4(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(a2===null||!a2.has(r))){e=vl(n,e),n=Tg(2),(r=_f(t,n,2))!==null&&(Eg(n,r,t,e),xn(r,2),c3(r));break}}t=t.return}}function w4(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new my;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(vy=!0,i.add(n),e=T4.bind(null,e,t,n),t.then(e,e))}function T4(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>St()-t2?W&2?Sy|=n:e4(e,0):Sy|=n,wy===q&&(wy=0)),c3(e)}function E4(e,t){t===0&&(t=yn()),(e=rl(e,t))!==null&&(xn(e,t),c3(e))}function e3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),E4(e,n)}function t3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(a(314))}r!==null&&r.delete(t),E4(e,n)}var n3=null,r3=null,i3=!1,a3=!1,o3=!1,s3=0;function c3(e){e!==r3&&e.next===null&&(r3===null?n3=r3=e:r3=r3.next=e),a3=!0,i3||(i3=!0,T6(function(){W&6?vt(wt,u3):d3()}))}function l3(e,t){if(!o3&&a3){o3=!0;do for(var n=!1,r=n3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-cn(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,m3(r,a))}else a=q,!((a=hn(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||gn(r,a)||(n=!0,m3(r,a))}r=r.next}while(n);o3=!1}}function u3(){d3()}function d3(){a3=i3=!1;var e=0;s3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==b6&&(b6=e,!0):(b6=null,!1)}()&&(e=s3);for(var t=St(),n=null,r=n3;r!==null;){var i=r.next,a=f3(r,t);a===0?(r.next=null,n===null?n3=i:n.next=i,i===null&&(r3=n)):(n=r,(e!==0||a&3)&&(a3=!0)),r=i}X!==0&&X!==5||l3(e,!1),s3!==0&&(s3=0)}function f3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-cn(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=vn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=hn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&yt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||gn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&yt(r),En(n)){case 2:case 8:n=Tt;break;case 32:n=Et;break;case 268435456:n=tn;break;default:n=Et}return r=p3.bind(null,e),n=vt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&yt(r),e.callbackPriority=2,e.callbackNode=null,2}function p3(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(x4()&&e.callbackNode!==n)return null;var r=q;return(r=hn(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(x2(e,r,t),f3(e,St()),e.callbackNode!=null&&e.callbackNode===n?p3.bind(null,e):null)}function m3(e,t){if(x4())return null;x2(e,t,!0)}function h3(){if(s3===0){var e=fd;e===0&&(e=dn,!((dn<<=1)&261888)&&(dn=256)),s3=e}return s3}function g3(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Si(e)}for(var _3=0;_3<_c.length;_3++){var v3=_c[_3];vc(v3.toLowerCase(),`on`+(v3[0].toUpperCase()+v3.slice(1)))}vc(lc,`onAnimationEnd`),vc(uc,`onAnimationIteration`),vc(dc,`onAnimationStart`),vc(`dblclick`,`onDoubleClick`),vc(`focusin`,`onFocus`),vc(`focusout`,`onBlur`),vc(fc,`onTransitionRun`),vc(pc,`onTransitionStart`),vc(mc,`onTransitionCancel`),vc(hc,`onTransitionEnd`),Sr(`onMouseEnter`,[`mouseout`,`mouseover`]),Sr(`onMouseLeave`,[`mouseout`,`mouseover`]),Sr(`onPointerEnter`,[`pointerout`,`pointerover`]),Sr(`onPointerLeave`,[`pointerout`,`pointerover`]),xr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),xr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),xr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),xr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),xr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),xr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var y3=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),b3=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(y3));function x3(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Cc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Cc(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[or];n===void 0&&(n=t[or]=new Set);var r=e+`__bubble`;n.has(r)||(T3(t,e,2,!1),n.add(r))}function S3(e,t,n){var r=0;t&&(r|=4),T3(n,e,r,t)}var C3=`_reactListening`+Math.random().toString(36).slice(2);function w3(e){if(!e[C3]){e[C3]=!0,yr.forEach(function(t){t!==`selectionchange`&&(b3.has(t)||S3(t,!1,e),S3(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[C3]||(t[C3]=!0,S3(`selectionchange`,!1,t))}}function T3(e,t,n,r){switch(u5(t)){case 2:var i=i5;break;case 8:i=a5;break;default:i=o5}n=i.bind(null,t,n,e),i=void 0,!oa||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function E3(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var c=r.stateNode.containerInfo;if(c===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;c!==null;){if((o=pr(c))===null)return;if((l=o.tag)===5||l===6||l===26||l===27){r=a=o;continue e}c=c.parentNode}}r=r.return}ra(function(){var r=a,i=Ti(n),o=[];e:{var c=gc.get(e);if(c!==void 0){var l=_a,u=e;switch(e){case`keypress`:if(fa(n)===0)break e;case`keydown`:case`keyup`:l=co;break;case`focusin`:u=`focus`,l=Ea;break;case`focusout`:u=`blur`,l=Ea;break;case`beforeblur`:case`afterblur`:l=Ea;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=wa;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Ta;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=fo;break;case lc:case uc:case dc:l=eo;break;case hc:l=po;break;case`scroll`:case`scrollend`:l=ya;break;case`wheel`:l=mo;break;case`copy`:case`cut`:case`paste`:l=to;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=lo;break;case`submit`:l=uo;break;case`toggle`:case`beforetoggle`:l=ho}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=ia(m,p))!=null&&d.push(e6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),o.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==wi&&(u=n.relatedTarget||n.fromElement)&&(pr(u)||u[ar]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?pr(l):null)!==null&&(f=s(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=wa,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=lo,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:hr(c),h=l==null?u:hr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,pr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?x(c,l,n6):null,c!==null&&r6(o,u,c,d,!1),l!==null&&f!==null&&r6(o,f,l,d,!0)))}e:{if(c=r?hr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=os;else if(es(c)){if(ss)_=gs;else{_=ms;var v=ps}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&yi(r.elementType)&&(_=os):_=hs;if(_&&=_(e,r)){ts(o,_,n,i);break e}v&&v(e,c,r)}switch(v=r?hr(r):window,e){case`focusin`:(es(v)||v.contentEditable===`true`)&&(Es=v,ec=r,tc=null);break;case`focusout`:tc=ec=Es=null;break;case`mousedown`:nc=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:nc=!1,rc(o,n,i);break;case`selectionchange`:if(Ts)break;case`keydown`:case`keyup`:rc(o,n,i)}var y;if(_o)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else To?Co(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(bo&&n.locale!==`ko`&&(To||b!==`onCompositionStart`?b===`onCompositionEnd`&&To&&(y=da()):(ca=i,la=`value`in ca?ca.value:ca.textContent,To=!0)),v=t6(r,b),0<v.length&&(b=new no(b,e,null,n,i),o.push({event:b,listeners:v}),(y||(y=wo(n))!==null)&&(b.data=y))),(y=yo?function(e,t){switch(e){case`compositionend`:return wo(t);case`keypress`:return t.which===32?(So=!0,xo):null;case`textInput`:return(e=t.data)===xo&&So?null:e;default:return null}}(e,n):function(e,t){if(To)return e===`compositionend`||!_o&&Co(e,t)?(e=da(),ua=la=ca=null,To=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return bo&&t.locale!==`ko`?null:t.data;default:return null}}(e,n))&&(b=t6(r,`onBeforeInput`),0<b.length&&(v=new no(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),function(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=g3((i[ir]||null).action),o=r.submitter;o&&(t=(t=o[ir]||null)?g3(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new _a(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(s3!==0){var e=new FormData(i,o);Ch(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Ch(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}(o,e,r,n,i)}x3(o,t)})}function e6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function t6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=ia(e,n))!=null&&r.unshift(e6(e,i,a)),(i=ia(e,t))!=null&&r.push(e6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function n6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function r6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=ia(n,a))!=null&&o.unshift(e6(n,l,c)):i||(l=ia(n,a))!=null&&o.push(e6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var i6=/\r\n?/g,a6=/\u0000|\uFFFD/g;function o6(e){return(typeof e==`string`?e:``+e).replace(i6,`
`).replace(a6,``)}function s6(e,t){return t=o6(t),o6(e)===t}function $(e,t,n,r,i,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||hi(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&hi(e,``+r);else return;break;case`className`:ti(e,`class`,r);break;case`tabIndex`:ti(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:ti(e,n,r);break;case`style`:vi(e,r,o);return;case`data`:if(t!==`object`){ti(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Si(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Si(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Ci);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Si(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),ei(e,`popover`,r);break;case`xlinkActuate`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:ni(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:ni(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:ni(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:ni(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:ei(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=bi.get(n)||n,ei(e,n,r);else return}O=!0}function c6(e,t,n,r,i,o){switch(n){case`style`:vi(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)hi(e,r);else if(typeof r==`number`||typeof r==`bigint`)hi(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Ci);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!br.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),o=n.slice(2,i?n.length-7:void 0),t=e[ir]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,i);break e}O=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):ei(e,n,r)}return}O=!0}function l6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,o,s,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(a(137,t));break;default:$(e,t,r,d,n,null)}}ui(e,o,c,l,u,s,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(i)&&(c=n[i])!=null)switch(i){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&fi(e,!!r,n,!0):fi(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(a(91));break;default:$(e,t,s,c,n,null)}mi(e,r,i,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<y3.length;r++)Q(y3[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,u,r,n,null)}return;default:if(yi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&c6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var u6={};function d6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(O=!0),o=m;break;case`name`:m!==f&&(O=!0),i=m;break;case`checked`:m!==f&&(O=!0),u=m;break;case`defaultChecked`:m!==f&&(O=!0),d=m;break;case`value`:m!==f&&(O=!0),s=m;break;case`defaultValue`:m!==f&&(O=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(a(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}li(e,s,c,l,u,d,o,i);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(i in r)if(o=r[i],l=n[i],r.hasOwnProperty(i)&&(o!=null||l!=null))switch(i){case`value`:o!==l&&(O=!0),p=o;break;case`defaultValue`:o!==l&&(O=!0),c=o;break;case`multiple`:o!==l&&(O=!0),s=o;default:o!==l&&$(e,t,i,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?fi(e,!!n,n?[]:``,!1):fi(e,!!n,t,!0)):fi(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(s in r)if(i=r[s],o=n[s],r.hasOwnProperty(s)&&(i!=null||o!=null))switch(s){case`value`:i!==o&&(O=!0),p=i;break;case`defaultValue`:i!==o&&(O=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(a(91));break;default:i!==o&&$(e,t,s,i,r,o)}pi(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(O=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(a(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(yi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&c6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||c6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function f6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}var p6=null,m6=null;function h6(e){return e.nodeType===9?e:e.ownerDocument}function g6(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function _6(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function v6(e,t,n,r){return n=h6(n).createElement(e),n[rr]=r,n[ir]=t,l6(n,e,t),_r(n),n}function y6(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var b6=null,x6=typeof setTimeout==`function`?setTimeout:void 0,S6=typeof clearTimeout==`function`?clearTimeout:void 0,C6=typeof Promise==`function`?Promise:void 0,w6=typeof requestAnimationFrame==`function`?requestAnimationFrame:x6,T6=typeof queueMicrotask==`function`?queueMicrotask:C6===void 0?x6:function(e){return C6.resolve(null).then(e).catch(E6)};function E6(e){setTimeout(function(){throw e})}function eb(e){return e===`head`}function tb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),t7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_8(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_8(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[ur]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_8(e.ownerDocument.body)}n=i}while(n);t7(t)}function nb(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function rb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function ib(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function ab(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ob(e){return ab(e.getBoundingClientRect(),getComputedStyle(e),e)}function sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return ab(t,n,e)}function cb(e){return e.documentElement.clientHeight}function lb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function ub(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}function db(e){return{name:e,group:new ub(`group`,e),imagePair:new ub(`image-pair`,e),old:new ub(`old`,e),new:new ub(`new`,e)}}function fb(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}function pb(e,t,n,r){return v(e).addEventListener(t,n,r),!1}function mb(e,t,n,r){return v(e).removeEventListener(t,n,r),!1}function hb(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function gb(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function _b(e,t,n,r){if(e.length===0)return-1;r=gb(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&gb(a.optionsOrUseCapture)===r)return i}return-1}function vb(e,t){return e.tag!==6&&(e=v(e),function(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}(e,t))}function yb(e,t){return t.push(e),!1}function bb(e,t){return e.tag===6?!1:(e=v(e))===t||e.contains(t)?(t.blur(),!0):!1}function xb(e,t){return e.tag===6||(e=v(e),t.observe(e)),!1}ub.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},ub.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},ub.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)},fb.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(_b(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=hb(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),p(this._fragmentFiber.child,!1,pb,e,s,r)}this._eventListeners=a}},fb.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=_b(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=hb(i.optionsOrUseCapture),p(this._fragmentFiber.child,!1,mb,e,n,i),r.splice(t,1),a!==null&&a()}},fb.prototype.dispatchEvent=function(e){var t=m(this._fragmentFiber);if(t===null)return!0;t=v(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},fb.prototype.focus=function(e){p(this._fragmentFiber.child,!0,vb,e,void 0,void 0)},fb.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,yb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!vb(t[n],e);n--);},fb.prototype.blur=function(){var e=m(this._fragmentFiber);e!==null&&(e=v(e),(e=h6(e).activeElement)!==null&&p(this._fragmentFiber.child,!1,bb,e,void 0,void 0))},fb.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,xb,e,void 0,void 0)},fb.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,Sb,e,void 0,void 0);for(var n=t=0;n<Cb.length;n++){var r=Cb[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Cb[t++]=r}Cb.length=t}};function Sb(e,t){return e.tag===6||(e=v(e),t.unobserve(e)),!1}var Cb=[],wb=!1;function Tb(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=v(e),t.push.apply(t,e.getClientRects());return!1}function Eb(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fb.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,Tb,e,void 0,void 0),e},fb.prototype.getRootNode=function(e){var t=m(this._fragmentFiber);return t===null?this:v(t).getRootNode(e)},fb.prototype.compareDocumentPosition=function(e){var t=m(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];p(this._fragmentFiber.child,!1,yb,n,void 0,void 0);var r=v(t);if(n.length===0){if(n=r,h(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=g(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=v(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=v(n[0]),i=v(n[n.length-1]);var a=h(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||function(e,t,n,r,i){var a=pr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=m(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=x(n,a,ne))===null?t=!1:(p(t,!0,ee,a,n),a=y,y=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=x(r,a,ne))===null?t=!1:(p(t,!0,te,a,r),a=y,b=y=null,t=a!==null)),t):!1}(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC},fb.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(a(566));var t=[];p(this._fragmentFiber.child,!1,yb,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=g(this._fragmentFiber);if((r=n?r[1]||r[0]||m(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=v(r),Eb(e,n);return}if((r=v(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=v(i),Eb(i,n)):v(i).scrollIntoView(e),r+=n?-1:1}};function e8(e,t){return e=v(e),t8(e,t),!1}function t8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function n8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<Cb.length;i++){var a=Cb[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Cb[r++]=a)}Cb.length=r,n.observe(e)}),t8(e,t))}function r8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?function(e,t,n){Cb.push({fragmentInstance:e,observer:t,instance:n}),wb||(wb=!0,function(e){w6(function(){w6(function(t){return e(t)})})}(function(){wb=!1;var e=Cb;Cb=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function i8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:i8(n),fr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function a8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[ur])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=d8(e.nextSibling))===null)break}return null}function o8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=d8(e.nextSibling))===null)return null;return e}function s8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=d8(e.nextSibling))===null)return null;return e}function c8(e){return e.data===`$?`||e.data===`$~`}function l8(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function u8(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function d8(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var f8=null;function p8(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return d8(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function m8(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function h8(e,t,n){switch(t=h6(n),e){case`html`:if(!(e=t.documentElement))throw Error(a(452));return e;case`head`:if(!(e=t.head))throw Error(a(453));return e;case`body`:if(!(e=t.body))throw Error(a(454));return e;default:throw Error(a(451))}}function g8(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,u6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Ci&&(e.onclick=null),fr(e)}function _8(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);fr(e)}var v8=new Map,y8=new Set;function b8(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var x8=T.d;T.d={f:function(){var e=x8.f(),t=T2();return e||t},r:function(e){var t=mr(e);t!==null&&t.tag===5&&t.type===`form`?Th(t):x8.r(e)},D:function(e){x8.D(e),C8(`dns-prefetch`,e,null)},C:function(e,t){x8.C(e,t),C8(`preconnect`,e,t)},L:function(e,t,n){x8.L(e,t,n);var r=S8;if(r&&e&&t){var i=`link[rel="preload"][as="`+ci(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+ci(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+ci(n.imageSizes)+`"]`)):i+=`[href="`+ci(e)+`"]`;var a=i;switch(t){case`style`:a=T8(e);break;case`script`:a=nx(e)}if(!(v8.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),v8.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(E8(a))||t===`script`&&r.querySelector(rx(a))))){var o=r.createElement(`link`);l6(o,`link`,e),t===`style`&&(o[dr]=!0,o.onload=o.onerror=function(){vr(o)}),_r(o),r.head.appendChild(o)}}},m:function(e,t){x8.m(e,t);var n=S8;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+ci(r)+`"][href="`+ci(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=nx(e)}if(!v8.has(a)&&(e=S({rel:`modulepreload`,href:e},t),v8.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(rx(a)))return}r=n.createElement(`link`),l6(r,`link`,e),_r(r),n.head.appendChild(r)}}},X:function(e,t){x8.X(e,t);var n=S8;if(n&&e){var r=gr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=S({src:e,async:!0},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),_r(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){x8.S(e,t,n);var r=S8;if(r&&e){var i=gr(r).hoistableStyles,a=T8(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(E8(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=v8.get(a))&&ox(e,n);var c=o=r.createElement(`link`);_r(c),l6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,ax(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){x8.M(e,t);var n=S8;if(n&&e){var r=gr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=S({src:e,async:!0,type:`module`},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),_r(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var S8=typeof document>`u`?null:document;function C8(e,t,n){var r=S8;if(r&&typeof t==`string`&&t){var i=ci(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),y8.has(i)||(y8.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),l6(t,`link`,e),_r(t),r.head.appendChild(t)))}}function w8(e,t,n,r){var i=(i=it.current)?b8(i):null;if(!i)throw Error(a(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=T8(n.href),t=gr(i).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=T8(n.href);var o=gr(i).hoistableStyles,s=o.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=i.querySelector(E8(e)))?o._p||(s.instance=o,s.state.loading=5):((o=v8.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},v8.set(e,o)),tx(i,e,o,s.state))),t&&r===null)throw Error(a(528,``));return s}if(t&&r!==null)throw Error(a(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=nx(n),t=gr(i).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(a(444,e))}}function T8(e){return`href="`+ci(e)+`"`}function E8(e){return`link[rel="stylesheet"][`+e+`]`}function ex(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function tx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[dr]){r.loading=1;return}}else t=e.createElement(`link`),t[dr]=!0,t.onload=t.onerror=vr.bind(null,t),l6(t,`link`,n),_r(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function nx(e){return`[src="`+ci(e)+`"]`}function rx(e){return`script[async]`+e}function ix(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+ci(n.href)+`"]`);if(r)return t.instance=r,_r(r),r;var i=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),_r(r),l6(r,`style`,i),ax(r,n.precedence,e),t.instance=r;case`stylesheet`:i=T8(n.href);var o=e.querySelector(E8(i));if(o)return t.state.loading|=4,t.instance=o,_r(o),o;r=ex(n),(i=v8.get(i))&&ox(r,i),o=(e.ownerDocument||e).createElement(`link`),_r(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),l6(o,`link`,r),t.state.loading|=4,ax(o,n.precedence,e),t.instance=o;case`script`:return o=nx(n.src),(i=e.querySelector(rx(o)))?(t.instance=i,_r(i),i):(r=n,(i=v8.get(o))&&(r=S({},n),sx(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),_r(i),l6(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(a(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,ax(r,n.precedence,e));return t.instance}function ax(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function ox(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function sx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var cx=null;function lx(e,t,n){if(cx===null){var r=new Map,i=cx=new Map;i.set(n,r)}else i=cx,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[ur]||a[rr]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function ux(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function dx(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function fx(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function px(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function mx(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=px(t),e.suspenseyImages.push(t)),e=yx.bind(e),t.decode().then(e,e))}function hx(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=T8(r.href),a=t.querySelector(E8(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=vx.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,_r(a);return}a=t.ownerDocument||t,r=ex(r),(i=v8.get(i))&&ox(r,i),a=a.createElement(`link`),_r(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),l6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=vx.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var gx=0;function _x(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)xx(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function vx(){this.count--,_x(this)}function yx(){this.imgCount--,_x(this)}var bx=null;function xx(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bx=new Map,t.forEach(Sx,e),bx=null,vx.call(e))}function Sx(e,t){if(!(t.state.loading&4)){var n=bx.get(e);if(n)var r=n.get(null);else{n=new Map,bx.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=vx.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var Cx={$$typeof:C,Provider:null,Consumer:null,_currentValue:Te,_currentValue2:Te,_threadCount:0};function wx(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bn(0),this.hiddenUpdates=bn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Tx(e,t,n,r,i,a){i=function(e){return e?e=ol:ol}(i),r.context===null?r.context=i:r.pendingContext=i,r=gf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=_f(e,r,t))!==null&&(b2(n,e,t),vf(n,e,t))}function Ex(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function e5(e,t){Ex(e,t),(e=e.alternate)&&Ex(e,t)}function t5(e){if(e.tag===13||e.tag===31){var t=rl(e,67108864);t!==null&&b2(t,e,67108864),e5(e,67108864)}}function n5(e){if(e.tag===13||e.tag===31){var t=_2();t=Tn(t);var n=rl(e,t);n!==null&&b2(n,e,t),e5(e,t)}}var r5=!0;function i5(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,o5(e,t,n,r)}finally{T.p=a,w.T=i}}function a5(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,o5(e,t,n,r)}finally{T.p=a,w.T=i}}function o5(e,t,n,r){if(r5){var i=s5(r);if(i===null)E3(e,t,r,c5,n),y5(e,r);else if(function(e,t,n,r,i){switch(t){case`focusin`:return f5=b5(f5,e,t,n,r,i),!0;case`dragenter`:return p5=b5(p5,e,t,n,r,i),!0;case`mouseover`:return m5=b5(m5,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return h5.set(a,b5(h5.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,g5.set(a,b5(g5.get(a)||null,e,t,n,r,i)),!0}return!1}(i,e,t,n,r))r.stopPropagation();else if(y5(e,r),t&4&&-1<v5.indexOf(e)){for(;i!==null;){var a=mr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=mn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-cn(o);s.entanglements[1]|=c,o&=~c}c3(a),!(W&6)&&(r2=St()+500,l3(0,!1))}}break;case 31:case 13:(s=rl(a,2))!==null&&b2(s,a,2),T2(),e5(a,2)}if((a=s5(r))===null&&E3(e,t,r,c5,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else E3(e,t,r,null,n)}}function s5(e){return e=Ti(e),l5(e)}var c5=null;function l5(e){if(c5=null,(e=pr(e))!==null){var t=s(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=c(t))!==null)return e;e=null}else if(n===31){if((e=l(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return c5=e,null}function u5(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ct()){case wt:return 2;case Tt:return 8;case Et:case en:return 32;case tn:return 268435456;default:return 32}default:return 32}}var d5=!1,f5=null,p5=null,m5=null,h5=new Map,g5=new Map,_5=[],v5=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function y5(e,t){switch(e){case`focusin`:case`focusout`:f5=null;break;case`dragenter`:case`dragleave`:p5=null;break;case`mouseover`:case`mouseout`:m5=null;break;case`pointerover`:case`pointerout`:h5.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:g5.delete(t.pointerId)}}function b5(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=mr(t))!==null&&t5(t)):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i)),e}function x5(e){var t=pr(e.target);if(t!==null){var n=s(t);if(n!==null){if((t=n.tag)===13){if((t=c(n))!==null){e.blockedOn=t,tr(e.priority,function(){n5(n)});return}}else if(t===31){if((t=l(n))!==null){e.blockedOn=t,tr(e.priority,function(){n5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function S5(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=s5(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);wi=r,n.target.dispatchEvent(r),wi=null}else return(t=mr(n))!==null&&t5(t),e.blockedOn=n,!1;t.shift()}return!0}function C5(e,t,n){S5(e)&&n.delete(t)}function w5(){d5=!1,f5!==null&&S5(f5)&&(f5=null),p5!==null&&S5(p5)&&(p5=null),m5!==null&&S5(m5)&&(m5=null),h5.forEach(C5),g5.forEach(C5)}function T5(e,n){e.blockedOn===n&&(e.blockedOn=null,d5||(d5=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,w5)))}var E5=null;function e7(e){E5!==e&&(E5=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){E5===e&&(E5=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(l5(r||n)===null)continue;break}var a=mr(n);a!==null&&(e.splice(t,3),t-=3,Ch(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function t7(e){function t(t){return T5(t,e)}f5!==null&&T5(f5,e),p5!==null&&T5(p5,e),m5!==null&&T5(m5,e),h5.forEach(t),g5.forEach(t);for(var n=0;n<_5.length;n++){var r=_5[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<_5.length&&(n=_5[0]).blockedOn===null;)x5(n),n.blockedOn===null&&_5.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[ir]||null;if(typeof a==`function`)o||e7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[ir]||null)s=o.formAction;else if(l5(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),e7(n)}}}function n7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function r7(e){this._internalRoot=e}function i7(e){this._internalRoot=e}i7.prototype.render=r7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(a(409));Tx(t.current,_2(),e,t,null,null)},i7.prototype.unmount=r7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tx(e.current,2,null,e,null,null),T2(),t[ar]=null}},i7.prototype.unstable_scheduleHydration=function(e){if(e){var t=er();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_5.length&&t!==0&&t<_5[n].priority;n++);_5.splice(n,0,e),n===0&&x5(e)}};var a7=n.version;if(a7!==`19.3.1`)throw Error(a(527,a7,`19.3.1`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(a(188)):(e=Object.keys(e).join(`,`),Error(a(268,e)));return e=function(e){var t=e.alternate;if(!t){if((t=s(e))===null)throw Error(a(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if((r=i.return)!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return d(i),e;if(o===r)return d(i),t;o=o.sibling}throw Error(a(188))}if(n.return!==r.return)n=i,r=o;else{for(var c=!1,l=i.child;l;){if(l===n){c=!0,n=i,r=o;break}if(l===r){c=!0,r=i,n=o;break}l=l.sibling}if(!c){for(l=o.child;l;){if(l===n){c=!0,n=o,r=i;break}if(l===r){c=!0,r=o,n=i;break}l=l.sibling}if(!c)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(n.tag!==3)throw Error(a(188));return n.stateNode.current===n?e:t}(t),e=e===null?null:f(e),e=e===null?null:e.stateNode};var o7={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var s7=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!s7.isDisabled&&s7.supportsFiber)try{an=s7.inject(o7),on=s7}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(a(299));var n=!1,r=``,i=yg,o=bg,s=xg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=function(e,t,n,r,i,a,o,s,c,l,u,d){return e=new wx(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=cl(3,null,null,t),e.current=a,a.stateNode=e,t=od(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},mf(a),e}(e,1,!1,null,null,n,r,null,i,o,s,n7),e[ar]=t.current,w3(e),new r7(t)}})),t=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=u(),n=t(),d=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),r=e(((e,t)=>{t.exports=d()})),p=r(),m=({text:e})=>e.split(/(\*\*.+?\*\*|`[^`]+`)/).map((e,t)=>e.startsWith(`**`)?p.jsx(`strong`,{children:e.slice(2,-2)},t):e.length>1&&e.startsWith("`")?p.jsx(`code`,{children:e.slice(1,-1)},t):p.jsx(l.Fragment,{children:e},t)),h=({text:e})=>e.split(`
`).filter(Boolean).map((e,t)=>p.jsx(`p`,{children:p.jsx(m,{text:e})},t)),g=/(\/\/.*|'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`|\b(?:const|let|var|function|return|if|else|for|of|in|while|switch|case|default|new|class|extends|async|await|try|catch|throw|import|export|from|type|interface|static|typeof|this|null|undefined|true|false)\b|\b\d+\b|<\/?[A-Za-z][\w.]*)/,_=({code:e})=>e.split(g).map((e,t)=>t%2?p.jsx(`span`,{className:e.startsWith(`//`)?`c-note`:/^['"`]/.test(e)?`c-text`:/^\d/.test(e)?`c-num`:e.startsWith(`<`)?`c-tag`:`c-word`,children:e},t):e),v=({n:e})=>p.jsx(`span`,{className:`stars`,role:`img`,"aria-label":`${e} of 3 stars`,children:[1,2,3].map(t=>p.jsx(`svg`,{viewBox:`0 0 24 24`,className:t<=e?`on`:``,children:p.jsx(`path`,{d:`m12 2.500 2.900 6.100 6.600.8-4.900 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600L2.500 9.400l6.600-.8Z`})},t))}),y={lock:`M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5Z`,check:`m5 13 4.500 4.500L19 7`,cross:`M6 6l12 12M18 6 6 18`,left:`M15 5l-7 7 7 7`,right:`m9 5 7 7-7 7`,bulb:`M9 18h6M10 21h4M8.500 15a6.500 6.500 0 1 1 7 0c-.7.600-.9 1.200-.9 2H9.400c0-.8-.2-1.400-.9-2Z`,flag:`M6 21V4h12l-3 4 3 4H6`},b=({name:e})=>p.jsx(`svg`,{className:`icon`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:p.jsx(`path`,{d:y[e]})}),ee=({children:e,className:t=``})=>p.jsx(`pre`,{className:`code `+t,children:p.jsx(`code`,{children:e})}),te=()=>({passed:{},code:{},hints:{},played:[],review:{},reviews:0,ticks:{},cards:{},mocks:0,mode:`easy`,unlocked:!1,sound:!0,started:!1});function ne(e){let t=te(),n;try{n=JSON.parse(e??`null`)}catch{return t}if(typeof n!=`object`||!n)return t;for(let e of Object.keys(t)){let r=t[e],i=n[e];typeof r==typeof i&&i!==null&&Array.isArray(r)===Array.isArray(i)&&Object.assign(t,{[e]:i})}[`easy`,`medium`,`hard`].includes(t.mode)||(t.mode=`easy`),t.played=t.played.filter(e=>typeof e==`string`);for(let[e,n]of Object.entries(t.passed))n&&n.stars>=1&&n.stars<=3||delete t.passed[e];for(let[e,n]of Object.entries(t.review))n&&Number.isFinite(n.due)&&Number.isInteger(n.step)||delete t.review[e];for(let e of[`code`,`hints`])for(let[n,r]of Object.entries(t[e]))typeof r!=(e===`code`?`string`:`number`)&&delete t[e][n];return t}var x=864e5,S=[1,3,7,16,40],re=(e,t,n=Date.now())=>{let r=t?Math.min((e?.step??0)+1,S.length-1):0;return{step:r,due:n+S[r]*x}},ie=e=>e>=3?1:e===2?2:3,ae=(e,t)=>(e.boss?200:100)*(1+(t.mode===`medium`?.25:t.mode===`hard`?.5:0))*(t.stars===3?1:t.stars===2?.8:.5),oe=(e,t,n)=>{if(e.unlocked||e.passed[n.id])return!0;let r=t.indexOf(n);return r===0?!0:n.n===0&&n.world===9?!!e.passed[`0.boss`]:n.n===0&&n.world===10?!!e.passed[`3.boss`]:!!e.passed[t[r-1].id]},se=`component-quest`,ce=new Set,le;try{le=ne(localStorage.getItem(se))}catch{le=te()}var C={get:()=>le,subscribe:e=>(ce.add(e),()=>{ce.delete(e)}),set:e=>{le={...le,...e};try{localStorage.setItem(se,JSON.stringify(le))}catch{}ce.forEach(e=>e())}},ue=()=>l.useSyncExternalStore(C.subscribe,C.get),de=e=>(addEventListener(`hashchange`,e),()=>removeEventListener(`hashchange`,e)),fe=e=>{location.hash=`/`+e},pe;function me(e){if(!C.get().sound)return;(pe??=new AudioContext).resume();let t=pe.currentTime;({right:[659,880],wrong:[262,220],pass:[523,659,784,1047]})[e].forEach((n,r)=>{let i=pe.createOscillator(),a=pe.createGain(),o=t+r*.09;i.type=e===`wrong`?`sine`:`triangle`,i.frequency.value=n,a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(.12,o+.012),a.gain.exponentialRampToValueAtTime(8e-4,o+.32),i.connect(a).connect(pe.destination),i.start(o),i.stop(o+.34)})}var he=e=>{let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},ge={quiz:`Quiz`,predict:`What will happen?`,gap:`Fill the gap`,bug:`Find the wrong line`,order:`Put it in order`};function _e({p:e,onDone:t,last:n}){let[r,i]=l.useState(!1),[a,o]=l.useState(null),[s,c]=l.useState([]),[u,d]=l.useState(null),f=l.useRef(null),h=l.useMemo(()=>`answers`in e?he(e.answers.map((e,t)=>t)):e.kind===`order`?(()=>{let t=he(e.lines.map((e,t)=>t));for(;t.every((e,t)=>e===t);)t=he(t);return t})():[],[e]),g=l.useMemo(()=>e.kind===`bug`?[e.wrong,e.lines.findIndex((t,n)=>n!==e.wrong&&t.trim().length>2&&Math.abs(n-e.wrong)<=3)]:`answers`in e?[0,1+Math.floor(Math.random()*(e.answers.length-1))]:[],[e]);l.useEffect(()=>{u!==null&&f.current?.focus()},[u]);let v=e=>{d(e),me(e?`right`:`wrong`)},y=u!==null,te=(e,t)=>{y||(o(e),v(t))},ne=t=>{if(y)return;let n=[...s,t];c(n),e.kind===`order`&&n.length===e.lines.length&&v(n.every((t,n)=>e.lines[t]===e.lines[n]))},x=()=>{if(e.kind!==`order`)return;let t=0;for(;t<s.length&&e.lines[s[t]]===e.lines[t];)t++;c([...s.slice(0,t),h.find(n=>e.lines[n]===e.lines[t]&&!s.slice(0,t).includes(n))])};return p.jsxs(`div`,{className:`puzzle`,children:[p.jsx(`p`,{className:`kind`,children:ge[e.kind]}),p.jsx(`h2`,{children:p.jsx(m,{text:e.ask})}),`code`in e&&e.code&&p.jsx(ee,{children:p.jsx(_,{code:e.kind===`gap`&&y?e.code.replace(`___`,e.answers[0]):e.code})}),`answers`in e&&p.jsx(`div`,{className:`answers`,children:h.map(t=>p.jsxs(`button`,{disabled:y||r&&!g.includes(t),className:y?t===0?`right`:t===a?`wrong`:``:``,onClick:()=>te(t,t===0),children:[y&&t===0&&p.jsx(b,{name:`check`}),y&&t===a&&t!==0&&p.jsx(b,{name:`cross`}),p.jsx(`span`,{children:e.kind===`quiz`?p.jsx(m,{text:e.answers[t]}):e.answers[t]})]},t))}),e.kind===`bug`&&p.jsx(`div`,{className:`lines`,children:e.lines.map((t,n)=>t.trim()?p.jsxs(`button`,{disabled:y||r&&!g.includes(n),className:y?n===e.wrong?`found`:n===a?`wrong`:``:``,onClick:()=>te(n,n===e.wrong),children:[p.jsx(`i`,{children:n+1}),p.jsx(`code`,{children:p.jsx(_,{code:t})})]},n):p.jsx(`div`,{className:`gap`},n))}),e.kind===`order`&&p.jsxs(p.Fragment,{children:[p.jsxs(`ol`,{className:`lines built`,"aria-label":`Your order`,children:[y&&!u?e.lines.map((e,t)=>p.jsx(`li`,{children:p.jsx(`code`,{children:p.jsx(_,{code:e})})},t)):s.map((t,n)=>p.jsx(`li`,{children:p.jsx(`button`,{disabled:y,onClick:()=>c(s.filter((e,t)=>t!==n)),title:`Take it back`,children:p.jsx(`code`,{children:p.jsx(_,{code:e.lines[t]})})})},t)),!s.length&&p.jsx(`li`,{className:`empty`,children:`Tap the lines below in the right order.`})]}),!y&&p.jsx(`div`,{className:`lines pool`,children:h.filter(e=>!s.includes(e)).map(t=>p.jsx(`button`,{onClick:()=>ne(t),children:p.jsx(`code`,{children:p.jsx(_,{code:e.lines[t].trim()})})},t))})]}),!y&&p.jsxs(`button`,{className:`hint-b`,disabled:r&&e.kind!==`order`,onClick:()=>e.kind===`order`?x():i(!0),children:[p.jsx(b,{name:`bulb`}),e.kind===`order`?`Hint: place the next line`:`Hint: leave only two`]}),p.jsx(`div`,{className:`verdict`,"aria-live":`polite`,children:y&&p.jsxs(`div`,{className:u?`good`:`bad`,children:[p.jsx(`h3`,{children:u?`Right`:`Not quite. The right answer is marked.`}),!u&&`answers`in e&&p.jsxs(`p`,{children:[`Right answer: `,p.jsx(`b`,{children:e.kind===`quiz`?p.jsx(m,{text:e.answers[0]}):p.jsx(`code`,{children:e.answers[0]})})]}),!u&&e.kind===`bug`&&p.jsxs(`p`,{children:[`The problem is in line `,e.wrong+1,`.`]}),!u&&e.kind===`order`&&p.jsx(`p`,{children:`The list above now shows the right order.`}),p.jsx(`p`,{children:p.jsx(m,{text:e.why})}),p.jsx(`button`,{ref:f,className:`main`,onClick:()=>t(u),children:n})]})})]})}function ve({list:e,onAnswer:t,onEnd:n}){let[r,i]=l.useState(()=>e.map(e=>({...e,again:!1}))),[a,o]=l.useState(0),s=r[a];return p.jsxs(p.Fragment,{children:[p.jsxs(`div`,{className:`round`,children:[p.jsx(`progress`,{value:a,max:r.length,"aria-label":`Exercises done`}),p.jsxs(`span`,{children:[a+1,` of `,r.length]})]}),s.again&&p.jsx(`p`,{className:`again`,children:`You had this one wrong. Try it once more.`}),p.jsx(_e,{p:s.p,last:a+1===r.length?`Continue`:`Next`,onDone:e=>{t(s.key,e,s.again);let c=e?r:[...r,{...s,again:!0}];i(c),a+1===c.length?n():o(a+1)}},a)]})}var ye=e=>e.replace(/^\n+|\s+$/g,``);function be(e,t,n){let r=n.split(`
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
`;continue}let a=` `.repeat(Math.min(...r.filter(e=>e.trim()).map(e=>e.search(/\S/)))),o=[];for(let e of r){if(!e.startsWith(a)||/\s/.test(e[a.length]??` `))continue;let t=e.slice(a.length),n=/^(?:const|let|type|interface) ([\w$]+)/.exec(t);/^(?:export )?(?:async )?(?:function|class) .*\{$/.test(t)?o.push(`${a}${t}
${a}  // your code
${a}}`):/^(?:export )?(?:async )?function .*\{\}$/.test(t)?o.push(`${a}${t.slice(0,-1)}
${a}  // your code
${a}}`):n&&o.push(`${a}// ${n[1]}: your code`)}n.medium+=(o.join(`

`)||`${a}// Your code here`)+`
`,i||(n.hard+=`${a}// Your code here
`),i=!0}return n}var Se=Object.assign({"./worlds/0.md":`# Village
topic: JavaScript basics
color: #2f7d4f

# Variables and functions
The village bakery lost its price machine. Nobody knows what three loaves cost.
## learn
A **variable** is a name for a value. Use \`const\` when the name will always point to the same value, and \`let\` when you will give it a new one.
A **function** is a named piece of work. It takes inputs (parameters) and gives back a result with \`return\`.
Text inside backticks is a **template string**: \`\${name}\` puts a value into the text.
## demo
const bread = 3;
let count = 2;
count = count + 1;

function total(price, amount) {
  return price * amount;
}

console.log(\`\${count} loaves cost \${total(bread, count)}\`);
## predict What does this print?
let x = 5;
x = x + 2;
console.log(x);
+ 7
- 5
- 52
- An error
= let allows a new value, so x becomes 5 + 2, which is 7.
## gap Make the function give its result back.
function double(n) {
  ___ n * 2;
}
+ return
- print
- const
- give
= return sends the result back to the place that called the function. Without it you get undefined.
## task
Write a function \`priceTag(name, price, amount)\`. It returns text like \`3 x Bread = 9\`, where 9 is the price times the amount.
## start
~ function priceTag(name, price, amount) {
~   const total = 0; // work out the total
~   return \`\${name}\`; // build the full text
~ }
~ 
~ console.log(priceTag('Bread', 3, 3));
## done
function priceTag(name, price, amount) {
  const total = price * amount;
  return \`\${amount} x \${name} = \${total}\`;
}

console.log(priceTag('Bread', 3, 3));
## test 3 loaves at 3 each give "3 x Bread = 9"
eq($('priceTag')('Bread', 3, 3), '3 x Bread = 9');
## test it works for other things
eq($('priceTag')('Milk', 2, 5), '5 x Milk = 10');
## hint
First work out the total and keep it in a const. Then build the text.
## hint
Use a template string: \`\${amount} x \${name} = \${total}\`.
## why
The function multiplies its two number inputs, then puts all the values into one template string and returns it.

# Arrays with map and filter
The fruit stall has a long list of prices, and the sign painter needs only the cheap ones.
## learn
An **array** is an ordered list: \`[4, 9, 2]\`.
\`map\` makes a new array by changing every item. \`filter\` makes a new array with only the items that pass a test.
Neither of them changes the old array. React code uses both all the time to turn data into something on the screen.
## demo
const prices = [4, 9, 2, 12];

const cheap = prices.filter(p => p < 5);
const labels = prices.map(p => \`$\${p}\`);

console.log(cheap);
console.log(labels);
console.log('Old list:', prices);
## quiz You have 5 users and want an array of their 5 names. What do you use?
+ map
- filter
- push
- find
= map gives back one new item for every old item. filter would give back whole users, and maybe fewer of them.
## predict What does this print?
const n = [1, 2, 3, 4];
console.log(n.filter(x => x > 2).map(x => x * 10));
+ [30, 40]
- [10, 20, 30, 40]
- [3, 4]
- [20, 30, 40]
= filter keeps 3 and 4 first. Then map multiplies each of them by 10.
## task
Each fruit looks like \`{ name: 'Apple', price: 4 }\`. Write \`cheapNames(fruits, limit)\`. It returns the names of the fruits that cost less than the limit.
## start
~ function cheapNames(fruits, limit) {
~   // 1. keep the cheap fruits  2. take their names
~   return fruits;
~ }
~ 
~ console.log(cheapNames([{ name: 'Apple', price: 4 }, { name: 'Mango', price: 9 }], 5));
## done
function cheapNames(fruits, limit) {
  return fruits
    .filter(fruit => fruit.price < limit)
    .map(fruit => fruit.name);
}

console.log(cheapNames([{ name: 'Apple', price: 4 }, { name: 'Mango', price: 9 }], 5));
## test only the cheap names come back
eq($('cheapNames')([{ name: 'Apple', price: 4 }, { name: 'Mango', price: 9 }, { name: 'Lime', price: 1 }], 5), ['Apple', 'Lime']);
## test a price equal to the limit is not cheaper
eq($('cheapNames')([{ name: 'Pear', price: 5 }], 5), []);
## test the old list is not changed
const list = [{ name: 'Apple', price: 4 }, { name: 'Mango', price: 9 }]; $('cheapNames')(list, 5); eq(list.length, 2);
## hint
You need two steps: first make the list shorter, then change each item.
## hint
Chain them: \`fruits.filter(...)\` and then \`.map(...)\`. The test inside filter is \`fruit.price < limit\`.
## why
filter keeps the fruits under the limit. map then turns each kept fruit into just its name. The first array stays as it was.

# Objects and destructuring
The post office mixed up its address cards.
## learn
An **object** keeps named values together: \`{ name: 'Ana', city: 'Rome' }\`. Read one with a dot: \`person.name\`.
**Destructuring** takes values out in one line: \`const { name, city } = person;\`. It also works in a function's brackets, and that is how React components read their props.
\`city = 'Unknown'\` inside the braces gives a value to use when it is missing.
\`person.address?.street\` stops safely with undefined when there is no address. \`a ?? b\` gives b when a is null or undefined.
## demo
const person = { name: 'Ana', address: { city: 'Rome' } };

const { name, age = 'unknown' } = person;
console.log(name, age);

console.log(person.address?.city);
console.log(person.job?.title ?? 'No job yet');
## predict What does this print?
const { a, b = 2 } = { a: 1 };
console.log(a + b);
+ 3
- 1
- undefined
- NaN
= a is 1. b is missing, so its default value 2 is used.
## quiz What is the difference between \`??\` and \`||\`?
+ ?? falls back only for null and undefined, || also for 0, '' and false
- They are the same
- || falls back only for null and undefined
- ?? works only with numbers
= 0 || 5 gives 5, but 0 ?? 5 gives 0. Interviewers like this one. Use ?? when 0 or empty text is a real value.
## task
Write \`label(person)\` using destructuring. It returns text like \`Ana lives in Rome\`. When there is no city, use \`somewhere\`.
## start
~ function label(person) {
~   // take name and city out of person
~   return \`\${person.name}\`;
~ }
~ 
~ console.log(label({ name: 'Ana', city: 'Rome' }));
~ console.log(label({ name: 'Bo' }));
## done
function label({ name, city = 'somewhere' }) {
  return \`\${name} lives in \${city}\`;
}

console.log(label({ name: 'Ana', city: 'Rome' }));
console.log(label({ name: 'Bo' }));
## test a full card
eq($('label')({ name: 'Ana', city: 'Rome' }), 'Ana lives in Rome');
## test a card without a city
eq($('label')({ name: 'Bo' }), 'Bo lives in somewhere');
## test it uses destructuring
ok(/\\{[^}]*\\bname\\b[^}]*\\}\\s*(\\)|=)/.test(src), 'Take name and city out with braces: { name, city }.');
## hint
You can write the braces right inside the function's brackets.
## hint
\`function label({ name, city = 'somewhere' })\`. The part after = is used when the city is missing.
## why
Destructuring in the brackets gives you name and city as normal variables, and the default covers the missing city.

# Arrow functions and spread
The mayor wants a new list of guests, but the old list hangs behind glass and cannot be touched.
## learn
An **arrow function** is a short way to write a function: \`const add = (a, b) => a + b;\`. With no curly braces, the result is returned for you.
To return an object, wrap it in round brackets: \`() => ({ ok: true })\`.
**Spread** \`...\` copies items out of an array or object: \`[...list, 'new']\` and \`{ ...user, age: 30 }\`. For objects, the last value wins.
React state needs new copies like these, so practise this well.
## demo
const guests = ['Ana', 'Bo'];
const more = [...guests, 'Cy'];

const user = { name: 'Ana', age: 29 };
const older = { ...user, age: 30 };

console.log(guests, more);
console.log(user, older);
## bug Which line is wrong? The function should return an object.
const makeUser = (name) => {
>>   { name: name, active: true }
};
console.log(makeUser('Ana').name);
= With curly braces you must write return. Here nothing is returned, so makeUser gives undefined.
## predict What does this print?
const a = { x: 1, y: 2 };
const b = { ...a, x: 5 };
console.log(a.x, b.x);
+ 1 5
- 5 5
- 1 1
- 5 1
= b is a new object. Its x comes after the copied values, so it wins. a never changes.
## task
Write two arrow functions that never change what they are given.
\`addGuest(list, name)\` returns a new list with the name at the end.
\`rename(user, name)\` returns a new user with the new name and everything else the same.
## start
~ const addGuest = (list, name) => list;
~ const rename = (user, name) => user;
~ 
~ console.log(addGuest(['Ana'], 'Bo'));
~ console.log(rename({ name: 'Ana', age: 29 }, 'Anna'));
## done
const addGuest = (list, name) => [...list, name];
const rename = (user, name) => ({ ...user, name });

console.log(addGuest(['Ana'], 'Bo'));
console.log(rename({ name: 'Ana', age: 29 }, 'Anna'));
## test addGuest adds the name at the end
eq($('addGuest')(['Ana'], 'Bo'), ['Ana', 'Bo']);
## test rename keeps the other values
eq($('rename')({ name: 'Ana', age: 29 }, 'Anna'), { name: 'Anna', age: 29 });
## test the old list and user stay as they were
const l = ['Ana'], u = { name: 'Ana' }; $('addGuest')(l, 'Bo'); $('rename')(u, 'X'); eq(l, ['Ana']); eq(u, { name: 'Ana' });
## hint
Open a new array or object and spread the old one into it.
## hint
\`[...list, name]\` for the list. For the object, put it in round brackets: \`({ ...user, name })\`.
## why
Spread copies the old content into a new array or object. Writing name after the spread replaces the old name.

# Modules
Every house in the village keeps its own tools, and nobody shares. Time to fix that.
## learn
A **module** is a file that shares some of its code. \`export\` offers something, \`import\` takes it.
A **named export** is imported with its own name in braces: \`import { add } from './math'\`.
A file can also have one **default export**: \`import App from './App'\`. Then you choose the name yourself.
Everything you do not export stays private to its file.
## demo
import { useState } from 'react';

// useState is a named export of the module 'react'.
console.log(typeof useState);

export const visibleOutside = true;
const onlyHere = 'private';
console.log(onlyHere);
## quiz math.js has \`export default function add() {}\`. How do you import it?
+ import add from './math'
- import { add } from './math'
- import default from './math'
- require add from './math'
= A default export is imported without braces. Braces are for named exports.
## gap Import the named export \`sum\`.
import ___ from './math';
+ { sum }
- sum
- [sum]
- * sum
= Named exports need curly braces, with exactly the same name.
## task
The file \`math.js\` exports \`add\` and \`multiply\`. Look at it in the second tab. Import both into \`main.jsx\` and export a function \`area(width, height, extra)\`. It returns width times height, plus the extra.
## file math.js
export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}
## start
~ // import add and multiply here
~ 
~ export function area(width, height, extra) {
~   return 0;
~ }
## done
import { add, multiply } from './math';

export function area(width, height, extra) {
  return add(multiply(width, height), extra);
}
## test area(2, 3, 4) is 10
eq($('area')(2, 3, 4), 10);
## test area is exported
ok(typeof mod.area === 'function', 'Write export in front of the function.');
## test it uses the tools from math.js
ok(/import\\s*\\{[^}]*\\}\\s*from\\s*['"]\\.\\/math/.test(src), "Import from './math'."); ok(/multiply\\(/.test(src) && /add\\(/.test(src), 'Call both add and multiply.');
## hint
Import both names in one pair of braces, separated by a comma.
## hint
\`import { add, multiply } from './math';\` and then use the result of one call inside the other.
## why
The import line brings both functions in. multiply runs first and its result goes into add.

# Promises and async/await
A letter was sent to the next village. The answer will come, but not right now.
## learn
Some work takes time, such as asking a server. JavaScript does not stop and wait. It gives you a **promise**: a value that will come later.
Inside an \`async\` function, \`await\` pauses that function until the promise is ready. The rest of the page keeps working.
If the work fails, \`await\` throws an error. Catch it with \`try\` and \`catch\`.
\`Promise.all([a, b])\` waits for several at the same time.
## demo
const wait = (ms, value) =>
  new Promise(resolve => setTimeout(() => resolve(value), ms));

async function readLetter() {
  console.log('Waiting...');
  const text = await wait(600, 'Hello from Hill Village');
  console.log(text);
}

readLetter();
console.log('The village keeps working');
## order Put the lines in order: load a user and show the name, or show an error.
async function showUser() {
  try {
    const user = await getUser();
    console.log(user.name);
  } catch (error) {
    console.log('Could not load');
  }
}
= The await sits inside try, so a failure jumps to catch. The name can be read only after the user has arrived.
## predict In what order do the letters appear?
async function go() {
  console.log('A');
  await null;
  console.log('B');
}
go();
console.log('C');
+ A C B
- A B C
- C A B
- B A C
= The part before await runs at once. The rest waits until the current code is finished, so C comes before B.
## task
The file \`post.js\` gives you \`getLetter(name)\`. It returns a promise for the text, and it fails for unknown names.
Write an async function \`read(name)\`. It returns \`Letter: \` and the text. If it fails, it returns \`No letter for \` and the name.
## file post.js
const letters = { Ana: 'Come to the party', Bo: 'Your bread is ready' };

export function getLetter(name) {
  return new Promise((resolve, reject) => {
    setTimeout(() => (letters[name] ? resolve(letters[name]) : reject(new Error('Not found'))), 50);
  });
}
## start
= import { getLetter } from './post';
= 
~ async function read(name) {
~   // wait for the letter, and catch a failure
~   return 'Letter: ' + getLetter(name);
~ }
~ 
~ read('Ana').then(console.log);
~ read('Zed').then(console.log);
## done
import { getLetter } from './post';

async function read(name) {
  try {
    const text = await getLetter(name);
    return \`Letter: \${text}\`;
  } catch (error) {
    return \`No letter for \${name}\`;
  }
}

read('Ana').then(console.log);
read('Zed').then(console.log);
## test a letter that exists
eq(await $('read')('Ana'), 'Letter: Come to the party');
## test a name without a letter
eq(await $('read')('Zed'), 'No letter for Zed');
## hint
getLetter gives a promise, not the text. What word waits for a promise?
## hint
Put \`const text = await getLetter(name);\` inside \`try { }\` and return the other text in \`catch\`.
## why
await turns the promise into its text. When the promise fails, await throws, and catch returns the friendly message.

# Shopping list in plain JavaScript
The market needs a shopping list, and React has not been invented here yet. Feel how much work it is by hand.
## learn
The **DOM** is the browser's live tree of the page. With plain JavaScript you find an element, listen to it, and change it yourself.
\`document.querySelector('#add')\` finds one element. \`addEventListener('click', ...)\` listens. \`createElement\`, \`textContent\` and \`append\` build new things.
Watch how you must change the list **and** the counter by hand. React removes exactly this work.
## demo
const title = document.createElement('h2');
title.textContent = 'Made by hand';
document.querySelector('#root').append(title);

let clicks = 0;
const button = document.createElement('button');
button.textContent = 'Clicked 0 times';
button.addEventListener('click', () => {
  clicks = clicks + 1;
  button.textContent = \`Clicked \${clicks} times\`;
});
document.querySelector('#root').append(button);
## quiz Why do big apps get hard with plain DOM code?
+ You must keep every part of the screen correct by hand
- The DOM allows only 100 elements
- JavaScript cannot change text
- Buttons work only in React
= Each change of data may touch many places. Forget one and the screen is wrong. With React you describe the screen once for any data.
## quiz A list has 500 items that can each be clicked. What is the good way to listen?
+ One listener on the list that looks at event.target
- 500 listeners, one for each item
- A timer that checks for clicks
- A link around the page
= Events bubble up from the item to its parents. One listener on the parent catches them all. This is called event delegation, and React does it for you.
## html
<h2>Shopping</h2><p id="count">0 items</p><input id="item" aria-label="New item" /><button id="add">Add</button><ul id="list"></ul>
## task
The page already has \`#item\` (input), \`#add\` (button), \`#list\` and \`#count\`.
When Add is clicked: put a new \`li\` with the text into the list, empty the input, and show the new count, like \`2 items\`. Do nothing when the input is empty.
A click on a list item removes it and updates the count.
## start
~ const input = document.querySelector('#item');
~ const list = document.querySelector('#list');
~ const count = document.querySelector('#count');
~ 
~ function showCount() {
~   // list.children.length tells how many there are
~ }
~ 
~ document.querySelector('#add').addEventListener('click', () => {
~   // add the item here
~ });
## done
const input = document.querySelector('#item');
const list = document.querySelector('#list');
const count = document.querySelector('#count');

function showCount() {
  count.textContent = \`\${list.children.length} items\`;
}

document.querySelector('#add').addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;
  list.append(li);
  input.value = '';
  showCount();
});

list.addEventListener('click', event => {
  if (event.target.tagName === 'LI') {
    event.target.remove();
    showCount();
  }
});
## test Add puts the item into the list
await type('#item', 'Milk'); await click('#add'); eq(all('#list li').map(e => e.textContent), ['Milk']);
## test the input is empty after adding
await type('#item', 'Milk'); await click('#add'); eq(q('#item').value, '');
## test the count follows the list
await type('#item', 'Milk'); await click('#add'); await type('#item', 'Eggs'); await click('#add'); eq(text('#count'), '2 items');
## test empty text is ignored
await type('#item', '  '); await click('#add'); eq(all('#list li').length, 0);
## test a click removes an item
await type('#item', 'Milk'); await click('#add'); await type('#item', 'Eggs'); await click('#add'); await click(all('#list li')[0]); eq(all('#list li').map(e => e.textContent), ['Eggs']); eq(text('#count'), '1 items');
## hint
Write one function that updates the count, and call it after every change.
## hint
Build the item with \`document.createElement('li')\`, set its \`textContent\`, then \`list.append(li)\`. To remove, listen on the list and call \`event.target.remove()\`.
## why
Every change needs two steps: change the list, then fix the count. One listener on the list handles all items, even new ones, because clicks bubble up.
`,"./worlds/1.md":`# JSX Town
topic: Components and props
color: #b8431c

# What React is
The town hall clock tower has no face. Someone must describe what it should look like.
## learn
**React** is a library for building screens out of **components**. A component is a function that returns what to show.
You do not tell React which element to change. You describe the result, and React updates the DOM for you.
React keeps a light description of the screen in memory, often called the virtual DOM. After a change it compares the new description with the old one (**reconciliation**) and touches only the parts that differ.
In this game React always shows your component called \`App\`.
## demo
function App() {
  const hour = new Date().getHours();
  return <h1>{hour < 12 ? 'Good morning' : 'Good day'}, town!</h1>;
}
## quiz What does a component return?
+ A description of what should be on the screen
- A finished HTML file
- A CSS style sheet
- A database row
= It returns React elements, which are small descriptions. React turns them into real DOM elements.
## quiz Interview: what is the virtual DOM?
+ An in-memory description of the screen that React compares to find changes
- A faster browser
- A copy of the page on the server
- A hidden iframe
= React compares the new description with the last one and changes only what differs. It is not always faster than careful hand-written code. It makes good updates easy.
## task
Write a component \`App\` that shows a heading \`h1\` with the text \`Hello, JSX Town\`.
## start
~ function App() {
~   return <h1>?</h1>;
~ }
## done
function App() {
  return <h1>Hello, JSX Town</h1>;
}
## test the heading says Hello, JSX Town
await render(); eq(text('h1'), 'Hello, JSX Town');
## hint
A component is a normal function. What it returns looks like HTML.
## hint
\`return <h1>Hello, JSX Town</h1>;\`
## why
React calls App, gets the description of an h1, and creates that element on the page.

# JSX
The sign painter speaks HTML, but the town now speaks JSX. Small differences break every sign.
## learn
**JSX** looks like HTML but lives inside JavaScript. A tool turns \`<h1>Hi</h1>\` into a function call.
Curly braces open a window to JavaScript: \`{price * 2}\`.
Return **one** parent. If you do not want an extra box, use a **Fragment**: \`<>...</>\`.
Close every tag (\`<br />\`), write \`className\` instead of \`class\`, and give \`style\` an object: \`style={{ color: 'red' }}\`.
React shows text as plain text, so \`{userText}\` is safe from script attacks. Avoid \`dangerouslySetInnerHTML\` with text from users.
## demo
function App() {
  const price = 4;
  return (
    <>
      <h2 className="title">Paint</h2>
      <p style={{ color: 'teal' }}>Two cans cost {price * 2}</p>
      <img alt="" width="1" />
    </>
  );
}
## bug Which line breaks the JSX?
function App() {
  return (
    <div className="sign">
      <h2>Open</h2>
>>       <img src="door.png" alt="Door">
    </div>
  );
}
= In JSX every tag must be closed: <img ... />. HTML forgives this, JSX does not.
## gap Show the value of total inside the paragraph.
<p>Total: ___</p>
+ {total}
- \${total}
- "total"
- {{total}}
= Single curly braces hold a JavaScript value. \${} is for template strings.
## task
Write \`App\` that returns, without an extra box around them: an \`h2\` with class \`title\` and the text \`Sale\`, and a \`p\` that shows \`Now 15\` where 15 is worked out from \`price\` minus \`discount\`.
## start
= const price = 20;
= const discount = 5;
= 
~ function App() {
~   return (
~     <h2 class="title">Sale</h2>
~     <p>Now ?</p>
~   );
~ }
## done
const price = 20;
const discount = 5;

function App() {
  return (
    <>
      <h2 className="title">Sale</h2>
      <p>Now {price - discount}</p>
    </>
  );
}
## test the heading has the class title
await render(); eq(text('h2.title'), 'Sale');
## test the paragraph shows Now 15
await render(); eq(text('p'), 'Now 15');
## test the price is worked out, not typed
ok(/\\{\\s*price\\s*-\\s*discount\\s*\\}/.test(src), 'Use {price - discount} inside the paragraph.');
## test there is no extra box
const box = await render(); eq(box.children.length, 2, 'Elements next to each other');
## hint
Two elements side by side need one parent, but you do not want a box. Which special tag helps?
## hint
Wrap both in \`<> </>\`, write \`className\`, and put the sum in single braces.
## why
The Fragment groups both elements without adding a DOM box. JSX uses className because class is a reserved word in JavaScript.

# Components
Every house in town was drawn as one giant picture. Let us build them from bricks.
## learn
Split a screen into small components and use them like tags: \`<Door />\`. This is **composition**.
Component names start with a **capital letter**. React treats \`<door />\` as an HTML tag.
You can use the same component many times.
Keep components **pure**: with the same inputs they return the same result, and they do not change things outside while rendering.
Define components at the top level of the file, not inside another component. An inner one is a new component on every render and loses its state.
## demo
function Window() {
  return <span>[+]</span>;
}

function House() {
  return (
    <div className="card">
      <Window /> door <Window />
    </div>
  );
}

function App() {
  return (
    <>
      <House />
      <House />
    </>
  );
}
## quiz Why does \`<house />\` not show your component?
+ Lowercase tags are treated as HTML elements
- Components cannot stand alone
- It needs a number
- The file name is wrong
= React uses the first letter to tell the two apart. Components must start with a capital.
## bug Which line makes this component impure?
let guests = 0;
function Table() {
>>   guests = guests + 1;
  return <p>Table for guest {guests}</p>;
}
= It changes a variable outside while rendering. React may render twice, so the numbers jump. Strict Mode renders twice in development to help you find this.
## task
Write a component \`Brick\` that shows a \`span\` with the text \`brick\`. Then write \`App\`, which shows a \`div\` with class \`wall\` and 3 bricks inside.
## start
~ function Brick() {
~   return null;
~ }
~ 
~ function App() {
~   return <div className="wall"></div>;
~ }
## done
function Brick() {
  return <span>brick</span>;
}

function App() {
  return (
    <div className="wall">
      <Brick />
      <Brick />
      <Brick />
    </div>
  );
}
## test there are 3 bricks in the wall
await render(); eq(all('.wall span').length, 3); eq(text('.wall span'), 'brick');
## test App uses the Brick component
ok((src.match(/<Brick\\s*\\/?>/g) || []).length >= 3 || /map\\(/.test(src), 'Use <Brick /> three times.');
## hint
Write Brick once, then use it like a tag.
## hint
Brick returns \`<span>brick</span>\`. App returns the div with \`<Brick />\` three times inside.
## why
One small component is used three times. Change Brick once and the whole wall changes.

# Props
All shop signs say the same thing. The owners are not happy.
## learn
**Props** are the inputs of a component. The parent writes them like attributes: \`<Sign name="Bakery" open={true} />\`.
The component receives one object, and you usually destructure it: \`function Sign({ name, open })\`.
Text goes in quotes. Everything else goes in curly braces.
Props are **read-only**. A component never changes its own props.
Whatever you put between the tags arrives as the prop \`children\`.
## demo
function Sign({ name, open = false }) {
  return <p>{name}: {open ? 'open' : 'closed'}</p>;
}

function Card({ children }) {
  return <div className="card">{children}</div>;
}

function App() {
  return (
    <Card>
      <Sign name="Bakery" open={true} />
      <Sign name="Books" />
    </Card>
  );
}
## gap Pass the number 5 as the prop \`stars\`.
<Rating stars=___ />
+ {5}
- 5
- (5)
- [5]
= Numbers, booleans, arrays and functions go in curly braces. "5" in quotes would be text.
## quiz Interview: what is the difference between props and state?
+ Props come from the parent and are read-only, state belongs to the component and can change
- They are the same
- State comes from the parent, props belong to the component
- Props are only for text
= Both cause a new render when they change. The owner of the data is what differs.
## task
Write \`Sign({ name, children })\`. It shows a \`div\` with class \`card\`, an \`h3\` with the name, and then the children.
In \`App\`, show two signs: \`Bakery\` with \`<p>Fresh bread</p>\` inside, and \`Books\` with \`<p>Old stories</p>\` inside.
## start
~ function Sign(props) {
~   return <div className="card"></div>;
~ }
~ 
~ function App() {
~   return (
~     <>
~       <Sign name="Bakery"><p>Fresh bread</p></Sign>
~     </>
~   );
~ }
## done
function Sign({ name, children }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      {children}
    </div>
  );
}

function App() {
  return (
    <>
      <Sign name="Bakery"><p>Fresh bread</p></Sign>
      <Sign name="Books"><p>Old stories</p></Sign>
    </>
  );
}
## test both names are shown
await render(); eq(all('.card h3').map(e => e.textContent), ['Bakery', 'Books']);
## test the content sits inside each card
await render(); eq(all('.card p').map(e => e.textContent), ['Fresh bread', 'Old stories']);
## test Sign works with any name
const Sign = $('Sign'); await render(React.createElement(Sign, { name: 'Test' }, 'inside')); see('Test', 'inside');
## hint
children is a prop like any other. You can put it in curly braces.
## hint
Destructure both: \`function Sign({ name, children })\`. Show \`<h3>{name}</h3>\` and then \`{children}\`.
## why
The parent decides the name and the content. Sign only decides how they look. This is how composition works.

# Lists and keys
The train board shows only one train. There are many more in the data.
## learn
To show a list, \`map\` the data to elements inside curly braces.
Each item needs a **key**: a stable, unique ID from your data. React uses it to know which item is which when the list changes.
Do not use the array index when items can move, be added or be removed. React would then mix up their state, for example the text in an input.
## demo
const trains = [
  { id: 't1', to: 'Rome' },
  { id: 't2', to: 'Paris' },
];

function App() {
  return (
    <ul>
      {trains.map(train => (
        <li key={train.id}>{train.to}</li>
      ))}
    </ul>
  );
}
## bug Which line will cause trouble when the list is sorted?
function List({ people }) {
  return people.map((person, index) => (
>>     <input key={index} defaultValue={person.name} />
  ));
}
= The index changes when the order changes, so React keeps the old input in the old place. Use person.id.
## quiz Why does React need keys?
+ To match old items with new ones when a list changes
- To sort the list
- To style the items
- To count the items
= With stable keys React moves, adds and removes the right DOM elements and keeps the right state with them.
## task
Show the trains in a \`ul\`. Each \`li\` shows text like \`Rome at 9:15\`. Give each item a good key.
## start
= const trains = [
=   { id: 'a7', to: 'Rome', time: '9:15' },
=   { id: 'b2', to: 'Paris', time: '10:40' },
=   { id: 'c9', to: 'Vienna', time: '12:05' },
= ];
= 
~ function App() {
~   return (
~     <ul>
~       <li>{trains[0].to}</li>
~     </ul>
~   );
~ }
## done
const trains = [
  { id: 'a7', to: 'Rome', time: '9:15' },
  { id: 'b2', to: 'Paris', time: '10:40' },
  { id: 'c9', to: 'Vienna', time: '12:05' },
];

function App() {
  return (
    <ul>
      {trains.map(train => (
        <li key={train.id}>{train.to} at {train.time}</li>
      ))}
    </ul>
  );
}
## test all 3 trains are shown
await render(); eq(all('ul li').map(e => e.textContent), ['Rome at 9:15', 'Paris at 10:40', 'Vienna at 12:05']);
## test every item has a key
await render(); ok(!warns().some(w => w.includes('key')), 'React warns: each item in a list needs a unique key.');
## test the key is the id
ok(/key=\\{[^}]*\\bid\\b[^}]*\\}/.test(src), 'Use the id from the data as the key.');
## hint
Put \`{trains.map(...)}\` between the ul tags.
## hint
Each step of map returns \`<li key={train.id}>...</li>\`. Show the place and the time inside it.
## why
map turns each train into an li. The id never changes, so React always knows which row belongs to which train.

# Conditional display
The museum sign says "Open" all night long.
## learn
Show different things with normal JavaScript.
\`{open ? <Open /> : <Closed />}\` chooses one of two.
\`{open && <Tour />}\` shows something or nothing.
An early \`if (...) return ...\` is clearest when the whole screen changes.
Be careful: \`{count && <List />}\` shows a \`0\` when count is 0. Write \`{count > 0 && <List />}\`.
## demo
function Museum({ open, visitors }) {
  if (!open) return <p>Closed today</p>;
  return (
    <div className="card">
      <p>Welcome!</p>
      {visitors > 100 ? <p>Very busy</p> : <p>Plenty of space</p>}
    </div>
  );
}

function App() {
  return (
    <>
      <Museum open={true} visitors={20} />
      <Museum open={false} />
    </>
  );
}
## predict What is on the screen?
const messages = [];
<div>{messages.length && <p>New mail</p>}</div>
+ 0
- Nothing
- New mail
- false
= 0 && something gives 0, and React shows the number 0. It hides false, null and undefined, but not 0.
## gap Show the badge only for members.
<p>{name} {isMember ___ <b>Member</b>}</p>
+ &&
- ||
- ?
- =>
= When isMember is true, && gives the right side. When it is false, React shows nothing.
## task
Write \`Ticket({ age, seats })\`.
When \`seats\` is 0, show only \`<p>Sold out</p>\`.
Otherwise show \`<p>Child ticket</p>\` for an age under 12 and \`<p>Adult ticket</p>\` for others. With fewer than 5 seats, also show \`<b>Hurry</b>\`.
## start
~ function Ticket({ age, seats }) {
~   return <p>Adult ticket</p>;
~ }
~ 
~ function App() {
~   return <Ticket age={8} seats={3} />;
~ }
## done
function Ticket({ age, seats }) {
  if (seats === 0) return <p>Sold out</p>;
  return (
    <>
      <p>{age < 12 ? 'Child ticket' : 'Adult ticket'}</p>
      {seats < 5 && <b>Hurry</b>}
    </>
  );
}

function App() {
  return <Ticket age={8} seats={3} />;
}
## test no seats means Sold out and nothing else
await render(React.createElement($('Ticket'), { age: 8, seats: 0 })); eq(text(), 'Sold out');
## test children and adults get their ticket
await render(React.createElement($('Ticket'), { age: 8, seats: 50 })); see('Child ticket'); hide('Hurry'); await render(React.createElement($('Ticket'), { age: 12, seats: 50 })); see('Adult ticket');
## test Hurry shows with fewer than 5 seats
await render(React.createElement($('Ticket'), { age: 30, seats: 4 })); see('Adult ticket', 'Hurry');
## hint
Handle the sold out case first with an early return.
## hint
Use \`age < 12 ? ... : ...\` for the two tickets and \`seats < 5 && <b>Hurry</b>\` for the extra word.
## why
The early return covers the special case. The ternary chooses one of two texts, and && adds the optional part.

# Profile card gallery
The town gallery is empty. Hang the portraits of all the citizens.
## learn
This boss level uses everything from JSX Town: components, props, lists, keys and conditions.
Plan before you type. Which parts repeat? Each repeated part becomes a component. What differs between them? That becomes props.
## demo
function Tag({ children }) {
  return <span className="card">{children}</span>;
}

function App() {
  const tags = ['painter', 'baker'];
  return <div className="row">{tags.map(t => <Tag key={t}>{t}</Tag>)}</div>;
}
## quiz A card appears 20 times with different people. What becomes a prop?
+ The person
- The card's border
- The word App
- The ul tag
= The part that differs is a prop. The part that stays the same lives inside the component.
## quiz Interview: what does "thinking in React" start with?
+ Splitting the screen into a tree of components
- Writing the CSS
- Choosing a state library
- Adding useEffect
= First the component tree, then a static version with props, then find the least state you need, then decide where it lives.
## task
Write \`Profile({ person })\`: a \`div\` with class \`card\`, the name in an \`h3\`, the job in a \`p\`, a \`ul\` with one \`li\` for each skill, and \`<b>Available</b>\` only when \`person.free\` is true.
Write \`App\`: an \`h1\` with the text \`Gallery (3)\`, where 3 is the number of people, and one Profile for each person.
## start
= const people = [
=   { id: 1, name: 'Ada', job: 'Engineer', skills: ['maths', 'code'], free: true },
=   { id: 2, name: 'Leo', job: 'Painter', skills: ['colour'], free: false },
=   { id: 3, name: 'Mei', job: 'Baker', skills: ['bread', 'cake', 'pies'], free: true },
= ];
= 
~ function Profile({ person }) {
~   return <div className="card"></div>;
~ }
~ 
~ function App() {
~   return <h1>Gallery</h1>;
~ }
## done
const people = [
  { id: 1, name: 'Ada', job: 'Engineer', skills: ['maths', 'code'], free: true },
  { id: 2, name: 'Leo', job: 'Painter', skills: ['colour'], free: false },
  { id: 3, name: 'Mei', job: 'Baker', skills: ['bread', 'cake', 'pies'], free: true },
];

function Profile({ person }) {
  return (
    <div className="card">
      <h3>{person.name}</h3>
      <p>{person.job}</p>
      <ul>
        {person.skills.map(skill => <li key={skill}>{skill}</li>)}
      </ul>
      {person.free && <b>Available</b>}
    </div>
  );
}

function App() {
  return (
    <>
      <h1>Gallery ({people.length})</h1>
      {people.map(person => <Profile key={person.id} person={person} />)}
    </>
  );
}
## test the title counts the people
await render(); eq(text('h1'), 'Gallery (3)');
## test there is one card for each person
await render(); eq(all('.card h3').map(e => e.textContent), ['Ada', 'Leo', 'Mei']); eq(all('.card > p').map(e => e.textContent), ['Engineer', 'Painter', 'Baker']);
## test the skills are listed
await render(); eq(all('.card li').length, 6);
## test only free people are Available
await render(); eq(all('.card b').length, 2);
## test Profile works for a new person, with no key warnings
await render(React.createElement($('Profile'), { person: { id: 9, name: 'Zoe', job: 'Pilot', skills: ['maps', 'wind'], free: false } })); see('Zoe', 'Pilot', 'maps'); hide('Available'); ok(!warns().some(w => w.includes('key')), 'A list is missing its keys.');
## hint
Build Profile for one person first. When it looks right, map over all of them.
## hint
Inside Profile, map \`person.skills\` to li elements with a key. In App, use \`{people.map(person => <Profile key={person.id} person={person} />)}\`.
## why
Profile knows how one person looks. App knows how many there are. Data flows down through one prop.
`,"./worlds/10.md":`# Interview Arena
topic: Common coding tasks
color: #a32c5b

# Stale state and batching
Round one. The judge shows a counter that is wrong only sometimes. Can you say why?
## learn
This is the most asked React question of all. Know these facts:
State does not change inside a render. \`setCount\` asks for a **new render**.
Updates in one event are **batched** into one render. Since React 18 this is true in promises and timers as well.
\`setCount(count + 1)\` uses the count of this render. \`setCount(c => c + 1)\` uses the latest one.
To read the latest value in a timer, keep it in a ref as well.
In an interview, **think aloud**: say what you expect, what you see, and what you will try.
## demo
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  function click() {
    setCount(count + 1);
    console.log('Right after setCount:', count);
  }
  return <button onClick={click}>Count {count}</button>;
}
## predict count is 0. What does the screen show after one click?
setCount(count + 5);
setCount(c => c + 1);
+ 6
- 1
- 5
- 0
= The first line sets it to 5. The second gets the latest value, 5, and adds 1.
## quiz A handler calls setA, setB and setC. How often does React render?
+ Once
- Three times
- Never
- Four times
= React batches all updates of one event and renders once at the end. flushSync can force it earlier, but you rarely need it.
## task
Repair \`App\`. \`Save later\` waits 50 ms (\`WAIT\`) and then adds 1. Clicking it 3 times quickly must add 3. \`Report\` waits as long and then logs \`Now: \` with the **latest** count, not the old one.
## start
= import { useRef, useState } from 'react';
= 
= const WAIT = 50;
= 
= // Repair App.
= function App() {
=   const [count, setCount] = useState(0);
= 
=   function saveLater() {
=     setTimeout(() => setCount(count + 1), WAIT);
=   }
=   function report() {
=     setTimeout(() => console.log(\`Now: \${count}\`), WAIT);
=   }
= 
=   return (
=     <>
=       <p>Saved: {count}</p>
=       <button onClick={saveLater}>Save later</button>
=       <button onClick={report}>Report</button>
=       <button onClick={() => setCount(c => c + 10)}>Add 10</button>
=     </>
=   );
= }
## done
import { useEffect, useRef, useState } from 'react';

const WAIT = 50;

// Repair App.
function App() {
  const [count, setCount] = useState(0);
  const latest = useRef(count);

  useEffect(() => {
    latest.current = count;
  }, [count]);

  function saveLater() {
    setTimeout(() => setCount(c => c + 1), WAIT);
  }
  function report() {
    setTimeout(() => console.log(\`Now: \${latest.current}\`), WAIT);
  }

  return (
    <>
      <p>Saved: {count}</p>
      <button onClick={saveLater}>Save later</button>
      <button onClick={report}>Report</button>
      <button onClick={() => setCount(c => c + 10)}>Add 10</button>
    </>
  );
}
## test three quick clicks add 3
await render(); const b = q('button'); b.click(); b.click(); b.click(); await wait(140); see('Saved: 3');
## test Save later works together with Add 10
await render(); await click('Save later'); await click('Add 10'); await wait(120); see('Saved: 11');
## test Report shows the latest count
await render(); await click('Report'); await click('Add 10'); await wait(120); eq(logs(), ['Now: 10']);
## hint
There are two problems. One needs another form of the setter, the other needs a place that is not tied to a single render.
## hint
\`setCount(c => c + 1)\` in the timer. For the report, keep the count in \`latest.current\` with an effect and read the ref in the timer.
## why
The setter's function gets the newest state. The ref is one box for all renders, so the timer reads what is in it now, not what was there at the click.

# Star rating
Round two. "Build a star rating. You have 20 minutes."
## learn
A small widget with many details. Ask questions before you type: Can the rating be cleared? Half stars? Is there a hover preview? Does it need the keyboard?
A reusable widget is **controlled**: \`value\` and \`onChange\` come from outside. The hovered star is its own private state.
What is shown is worked out: \`hover || value\`.
Buttons give you keyboard support for free. An \`aria-label\` such as \`3 stars\` helps screen readers.
## demo
function Stars({ n }) {
  return <span>{'★'.repeat(n)}{'☆'.repeat(5 - n)}</span>;
}

function App() {
  return (<><Stars n={2} /><br /><Stars n={5} /></>);
}
## quiz Where does the hovered star live?
+ In the state of the Rating component
- In the parent
- In context
- In the DOM
= Only the widget cares about it. The parent cares about the final rating. Keep state as close as possible to its use.
## gap Make an array of 5 numbers, from 1 to 5.
Array.from({ length: 5 }, ___)
+ (_, i) => i + 1
- i => i + 1
- [1, 5]
- 5
= The first argument is the empty item, the second is the index. The index starts at 0, so add 1.
## task
Write \`Rating({ value, onChange, max = 5 })\`. It shows \`max\` buttons with the labels \`1 star\`, \`2 stars\` and so on (\`aria-label\`). A filled star is \`★\`, an empty one \`☆\`.
Hovering shows a preview up to that star, and leaving shows the value again. A click calls \`onChange\` with the number. A click on the current value calls \`onChange(0)\`.
\`App\` holds the state and shows \`<p>Rating: 0</p>\`.
## start
= import { useState } from 'react';
= 
~ function Rating({ value, onChange, max = 5 }) {
~   return (
~     <div>
~       <button aria-label="1 star">☆</button>
~     </div>
~   );
~ }
~ 
~ function App() {
~   const [value, setValue] = useState(0);
~   return (
~     <>
~       <Rating value={value} onChange={setValue} />
~       <p>Rating: {value}</p>
~     </>
~   );
~ }
## done
import { useState } from 'react';

function Rating({ value, onChange, max = 5 }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div onMouseLeave={() => setHover(0)}>
      {Array.from({ length: max }, (_, i) => i + 1).map(star => (
        <button
          key={star}
          aria-label={star === 1 ? '1 star' : \`\${star} stars\`}
          onMouseEnter={() => setHover(star)}
          onClick={() => onChange(star === value ? 0 : star)}
        >
          {star <= shown ? '★' : '☆'}
        </button>
      ))}
    </div>
  );
}

function App() {
  const [value, setValue] = useState(0);
  return (
    <>
      <Rating value={value} onChange={setValue} />
      <p>Rating: {value}</p>
    </>
  );
}
## test it starts with 5 empty stars
await render(); eq(all('button').map(b => b.textContent).join(''), '☆☆☆☆☆'); eq(all('button').map(b => b.getAttribute('aria-label')).slice(0, 2), ['1 star', '2 stars']);
## test a click sets the rating
await render(); await click('3 stars'); see('Rating: 3'); eq(all('button').map(b => b.textContent).join(''), '★★★☆☆');
## test the same star again clears it
await render(); await click('3 stars'); await click('3 stars'); see('Rating: 0');
## test hovering shows a preview
await render(); await click('2 stars'); const b = all('button'); const over = (e, from) => e.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, relatedTarget: from })); over(b[3], document.body); await wait(20); eq(all('button').map(x => x.textContent).join(''), '★★★★☆', 'While hovering star 4'); see('Rating: 2'); b[3].dispatchEvent(new MouseEvent('mouseout', { bubbles: true, relatedTarget: document.body })); await wait(20); eq(all('button').map(x => x.textContent).join(''), '★★☆☆☆', 'After leaving');
## test max and value come from outside
const got = []; await render(React.createElement($('Rating'), { value: 1, max: 3, onChange: n => got.push(n) })); eq(all('button').length, 3); await click('2 stars'); eq(got, [2]); eq(all('button').map(b => b.textContent).join(''), '★☆☆', 'The parent did not change the value');
## hint
The widget needs one state of its own: the star under the mouse. The rating belongs to the parent.
## hint
\`const shown = hover || value;\` and each star is filled when \`star <= shown\`. Use \`onMouseEnter\` on the buttons and \`onMouseLeave\` on the box around them.
## why
The value has one owner, the parent. The preview is short-lived and private. Both meet in a single worked-out number.

# Accordion
Round three. "Only one section may be open. Then we change the rules."
## learn
Interviewers start simple and then add a rule: "Now allow several open sections." Good code changes in one place only.
Store the **ids** of the open sections, not a flag in every section. For one open section an id is enough. For several, use a list or a Set, always copied.
Accessible: a real button with \`aria-expanded\`. For simple cases, HTML has \`<details>\`.
## demo
function App() {
  return (
    <>
      <details name="faq"><summary>Without any JavaScript</summary>The browser does it.</details>
      <details name="faq"><summary>Only one is open</summary>Because the names match.</details>
    </>
  );
}
## quiz Only one section may be open. What is the best state?
+ The id of the open section, or null
- A boolean in every section
- An array of booleans
- The number of open sections
= With one id, two open sections are impossible. With booleans you must keep them in step yourself.
## bug Several sections can be open. Which line is wrong?
const [open, setOpen] = useState(new Set());
function toggle(id) {
>>   open.has(id) ? open.delete(id) : open.add(id);
  setOpen(open);
}
= It changes the old Set and gives React the same object, so nothing renders. Make a copy first: const next = new Set(open).
## task
Write \`Accordion({ items, many = false })\`. Each item is \`{ id, title, text }\`. Show an \`h3\` with a button (the title, with \`aria-expanded\`) and, when open, a \`p\` with the text.
All are closed at first. A click opens a section and closes the others. A second click closes it. With \`many\`, several may be open.
## start
= import { useState } from 'react';
= 
~ function Accordion({ items, many = false }) {
~   return items.map(item => (
~     <div key={item.id}>
~       <h3><button>{item.title}</button></h3>
~     </div>
~   ));
~ }
= // Write Accordion above this line.
= 
= const items = [
=   { id: 'a', title: 'What is JSX?', text: 'HTML-like code in JavaScript.' },
=   { id: 'b', title: 'What is a prop?', text: 'An input of a component.' },
=   { id: 'c', title: 'What is state?', text: 'What a component remembers.' },
= ];
= 
= function App() {
=   return <Accordion items={items} />;
= }
## done
import { useState } from 'react';

function Accordion({ items, many = false }) {
  const [open, setOpen] = useState([]);

  function toggle(id) {
    if (open.includes(id)) setOpen(open.filter(x => x !== id));
    else setOpen(many ? [...open, id] : [id]);
  }

  return items.map(item => (
    <div key={item.id}>
      <h3>
        <button aria-expanded={open.includes(item.id)} onClick={() => toggle(item.id)}>
          {item.title}
        </button>
      </h3>
      {open.includes(item.id) && <p>{item.text}</p>}
    </div>
  ));
}
// Write Accordion above this line.

const items = [
  { id: 'a', title: 'What is JSX?', text: 'HTML-like code in JavaScript.' },
  { id: 'b', title: 'What is a prop?', text: 'An input of a component.' },
  { id: 'c', title: 'What is state?', text: 'What a component remembers.' },
];

function App() {
  return <Accordion items={items} />;
}
## test all sections start closed
await render(); eq(all('h3 button').length, 3); eq(all('p').length, 0); eq(q('button').getAttribute('aria-expanded'), 'false');
## test opening one closes the other
await render(); await click('What is JSX?'); see('HTML-like'); await click('What is state?'); eq(all('p').map(p => p.textContent), ['What a component remembers.']);
## test a second click closes it
await render(); await click('What is JSX?'); eq(q('button').getAttribute('aria-expanded'), 'true'); await click('What is JSX?'); eq(all('p').length, 0);
## test with many, several stay open
await render(React.createElement($('Accordion'), { items: $('items'), many: true })); await click('What is JSX?'); await click('What is a prop?'); eq(all('p').length, 2); await click('What is JSX?'); eq(all('p').map(p => p.textContent), ['An input of a component.']);
## hint
One list of open ids works for both rules. What differs is only how an id is added.
## hint
\`if (open.includes(id)) setOpen(open.filter(x => x !== id)); else setOpen(many ? [...open, id] : [id]);\`
## why
The new rule changed a single line, because the state describes exactly what can be open. That is what the interviewer wants to see.

# Search box with suggestions
Round four. "Type to search. Do not flood our server, and never show old results."
## learn
This task joins debounce, effects, cleanup, race conditions and loading states. It is a favourite for middle and senior roles.
A debounce in React is an effect: start a timer, and clear it in the cleanup. Each key press runs the cleanup first.
The same cleanup can also ignore old answers. One effect, two problems solved.
Next questions could be: caching, keyboard arrows, highlighting the match. Mention them, even without time to build them.
## demo
import { useEffect, useState } from 'react';

function App() {
  const [text, setText] = useState('');
  const [calm, setCalm] = useState('');
  useEffect(() => {
    const id = setTimeout(() => setCalm(text), 400);
    return () => clearTimeout(id);
  }, [text]);
  return (
    <>
      <input aria-label="Search" value={text} onChange={e => setText(e.target.value)} />
      <p>Typed: {text}</p>
      <p>After a pause: {calm}</p>
    </>
  );
}
## order Put the effect of a debounced search in order.
useEffect(() => {
  let ignore = false;
  const id = setTimeout(async () => {
    const found = await search(text);
    if (!ignore) setResults(found);
  }, 300);
  return () => { ignore = true; clearTimeout(id); };
}, [text]);
= The flag comes first. The timer waits, asks and checks the flag. The cleanup stops the timer and marks a running request as old.
## quiz Why is debounce alone not enough?
+ A slow answer can still arrive after a newer one
- Debounce does not work in React
- It sends too many requests
- It needs a library
= Debounce lowers the number of requests, but two can still be on their way at the same time. You need the ignore flag or an AbortController too.
## task
Write \`Search({ delay = 300 })\`. An input with the label \`City\`. When the typing pauses for \`delay\` ms, call \`searchCities(text)\` from \`./api\` and show the results in a \`ul\`.
While waiting for an answer show \`<p>Searching...</p>\`. With no result show \`<p>Nothing found</p>\`. For empty text show nothing and do not call the server. Old answers must never replace newer ones.
## file api.js
const cities = ['Paris', 'Prague', 'Porto', 'Rome', 'Riga'];
export const asked = [];

export async function searchCities(text) {
  asked.push(text);
  // Short searches find a lot and are slow.
  await new Promise(go => setTimeout(go, text.length === 1 ? 160 : 40));
  return cities.filter(c => c.toLowerCase().startsWith(text.toLowerCase()));
}
## start
= import { useEffect, useState } from 'react';
= import { searchCities } from './api';
= 
~ function Search({ delay = 300 }) {
~   const [text, setText] = useState('');
~   const [results, setResults] = useState([]);
~ 
~   useEffect(() => {
~     searchCities(text).then(setResults);
~   }, [text]);
~ 
~   return (
~     <>
~       <label>City <input value={text} onChange={e => setText(e.target.value)} /></label>
~       <ul>{results.map(c => <li key={c}>{c}</li>)}</ul>
~     </>
~   );
~ }
~ 
~ function App() {
~   return <Search />;
~ }
## done
import { useEffect, useState } from 'react';
import { searchCities } from './api';

function Search({ delay = 300 }) {
  const [text, setText] = useState('');
  const [state, setState] = useState({ status: 'idle', results: [] });

  useEffect(() => {
    const query = text.trim();
    if (!query) {
      setState({ status: 'idle', results: [] });
      return;
    }
    let ignore = false;
    const id = setTimeout(async () => {
      setState({ status: 'loading', results: [] });
      const results = await searchCities(query);
      if (!ignore) setState({ status: 'ready', results });
    }, delay);
    return () => { ignore = true; clearTimeout(id); };
  }, [text, delay]);

  return (
    <>
      <label>City <input value={text} onChange={e => setText(e.target.value)} /></label>
      {state.status === 'loading' && <p>Searching...</p>}
      {state.status === 'ready' && state.results.length === 0 && <p>Nothing found</p>}
      <ul>{state.results.map(c => <li key={c}>{c}</li>)}</ul>
    </>
  );
}

function App() {
  return <Search />;
}
## test it finds cities after the pause
await render(React.createElement($('Search'), { delay: 40 })); await type('input', 'pr'); await until(() => text('ul') === 'Prague', 'Prague does not appear.');
## test quick typing asks only once
await render(React.createElement($('Search'), { delay: 70 })); await type('input', 'r'); await type('input', 'ro'); await type('input', 'rom'); await until(() => text('ul') === 'Rome'); eq($('asked'), ['rom']);
## test a slow old answer never wins
await render(React.createElement($('Search'), { delay: 20 })); await type('input', 'p'); await until(() => $('asked').length === 1); await type('input', 'ro'); await until(() => text('ul') === 'Rome'); await wait(200); eq(text('ul'), 'Rome', 'After the slow answer arrived');
## test it says Searching... and Nothing found
await render(React.createElement($('Search'), { delay: 20 })); await type('input', 'zz'); await until(() => text().includes('Searching...'), 'Show Searching... while waiting.'); await until(() => text().includes('Nothing found'), 'Show Nothing found.');
## test empty text asks nothing and shows nothing
await render(React.createElement($('Search'), { delay: 20 })); await wait(60); eq($('asked'), []); await type('input', 'pa'); await until(() => text('ul') === 'Paris'); await type('input', ''); await wait(80); eq(text('ul'), ''); hide('Nothing found', 'Searching'); eq($('asked'), ['pa']);
## hint
One effect with [text]. Its cleanup has two jobs: stop the timer, and make a running request harmless.
## hint
\`let ignore = false; const id = setTimeout(async () => { ... if (!ignore) setResults(...) }, delay); return () => { ignore = true; clearTimeout(id); };\` Leave early for empty text.
## why
Each key press first runs the old cleanup, so only the newest text may ask, and only the newest answer may be shown.

# Tic-tac-toe
Round five. Three in a row wins. So does clean state.
## learn
The task from the official React tutorial, and still common in interviews.
The smallest state is the **history of boards** and the current step. Whose turn it is, who won and whether it is a draw are all worked out.
The winner check is a list of 8 lines. Write it as data, not as 8 ifs.
Going back in time is easy when old boards were never changed. This is a good answer to "why immutability?".
## demo
const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const winner = board =>
  lines.map(([a, b, c]) => (board[a] && board[a] === board[b] && board[a] === board[c] ? board[a] : null)).find(Boolean) ?? null;

console.log(winner(['X', 'X', 'X', 'O', 'O', null, null, null, null]));
console.log(winner(Array(9).fill(null)));
## quiz Which of these must be state?
+ The history of boards
- The winner
- Whose turn it is
- Whether it is a draw
= X begins, so an even number of moves means it is X's turn. The winner and the draw follow from the board.
## bug Undo is broken: all old boards look like the new one. Which line is wrong?
function play(i) {
  const board = history[history.length - 1];
>>   board[i] = player;
  setHistory([...history, board]);
}
= It writes into the old board, and the history holds the same array many times. Copy it: const next = board.with(i, player).
## task
Build \`App\`: 9 buttons in a \`div\` with class \`grid3\`. X begins, then they take turns. A field that is taken cannot be played, and nothing can be played after a win.
A \`p\` with class \`status\` shows \`Next: X\`, \`Winner: X\` or \`Draw\`.
A button \`Undo\` takes back one move (disabled when there is none), and \`New game\` starts again.
## start
= import { useState } from 'react';
= 
~ const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
~ 
~ function App() {
~   const [history, setHistory] = useState([Array(9).fill(null)]);
~   const board = history[history.length - 1];
~   return (
~     <>
~       <p className="status">Next: X</p>
~       <div className="grid3">
~         {board.map((mark, i) => <button key={i} aria-label={\`Field \${i + 1}\`}>{mark}</button>)}
~       </div>
~     </>
~   );
~ }
## done
import { useState } from 'react';

const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

function findWinner(board) {
  const line = lines.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
  return line ? board[line[0]] : null;
}

function App() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const board = history[history.length - 1];
  const player = history.length % 2 === 1 ? 'X' : 'O';
  const winner = findWinner(board);
  const status = winner ? \`Winner: \${winner}\` : board.every(Boolean) ? 'Draw' : \`Next: \${player}\`;

  function play(i) {
    if (board[i] || winner) return;
    setHistory([...history, board.map((mark, j) => (j === i ? player : mark))]);
  }

  return (
    <>
      <p className="status">{status}</p>
      <div className="grid3">
        {board.map((mark, i) => (
          <button key={i} aria-label={\`Field \${i + 1}\`} onClick={() => play(i)}>{mark}</button>
        ))}
      </div>
      <button disabled={history.length === 1} onClick={() => setHistory(history.slice(0, -1))}>Undo</button>
      <button onClick={() => setHistory([Array(9).fill(null)])}>New game</button>
    </>
  );
}
## test the players take turns
await render(); const f = () => all('.grid3 button'); eq(f().length, 9); eq(text('.status'), 'Next: X'); await click(f()[0]); eq(text('.status'), 'Next: O'); await click(f()[4]); eq([f()[0].textContent, f()[4].textContent], ['X', 'O']);
## test a taken field stays as it is
await render(); const f = () => all('.grid3 button'); await click(f()[0]); await click(f()[0]); eq(f()[0].textContent, 'X'); eq(text('.status'), 'Next: O');
## test three in a row wins and ends the game
await render(); const f = () => all('.grid3 button'); for (const i of [0, 3, 1, 4, 2]) await click(f()[i]); eq(text('.status'), 'Winner: X'); await click(f()[8]); eq(f()[8].textContent, '');
## test diagonals and O can win too
await render(); const f = () => all('.grid3 button'); for (const i of [0, 2, 1, 4, 8, 6]) await click(f()[i]); eq(text('.status'), 'Winner: O');
## test a full board is a draw
await render(); const f = () => all('.grid3 button'); for (const i of [0, 1, 2, 4, 3, 5, 7, 6, 8]) await click(f()[i]); eq(text('.status'), 'Draw');
## test Undo and New game work
await render(); const f = () => all('.grid3 button'), b = n => all('button').find(x => x.textContent.trim() === n); ok(b('Undo').disabled, 'Undo should be disabled at the start.'); await click(f()[0]); await click(f()[1]); await click(b('Undo')); eq([f()[0].textContent, f()[1].textContent], ['X', '']); eq(text('.status'), 'Next: O'); await click(b('New game')); eq(f().map(x => x.textContent).join(''), ''); eq(text('.status'), 'Next: X');
## hint
Do not store the player or the winner. How can you tell from the history whose turn it is?
## hint
\`const player = history.length % 2 === 1 ? 'X' : 'O';\`. play leaves early for a taken field or a winner, then adds a copied board. Undo is \`history.slice(0, -1)\`.
## why
One list of boards explains the whole game. Undo removes the last one, and nothing else has to be corrected.

# Folder tree
Round six. "Show these folders. They can be as deep as you like."
## learn
The answer to "any depth" is **recursion**: a component that renders itself.
Each \`Node\` shows its name and, when it is open, a \`Node\` for every child. Recursion stops at items without children.
Open or closed can live in each node. When you need "close all", move the open ids to the top.
The same idea draws comments with replies, menus and organisation charts.
## demo
function Comment({ text, replies = [] }) {
  return (
    <li>
      {text}
      {replies.length > 0 && <ul>{replies.map(r => <Comment key={r.text} {...r} />)}</ul>}
    </li>
  );
}

function App() {
  return <ul><Comment text="First!" replies={[{ text: 'Second', replies: [{ text: 'Third' }] }]} /></ul>;
}
## quiz What stops a recursive component?
+ An item without children
- React, after 10 levels
- The key
- A return of null at the top
= With no children there is nothing more to render. A folder that contains itself would never end, so be careful with circular data.
## predict How many li elements are shown when everything is open?
[{ name: 'src', children: [{ name: 'App.jsx' }, { name: 'ui', children: [{ name: 'Button.jsx' }] }] }]
+ 4
- 3
- 1
- 5
= src, App.jsx, ui and Button.jsx. Every item is one li, at any depth.
## task
Write \`Tree({ items })\` for items like \`{ id, name, children? }\`. Show a \`ul\` with an \`li\` for each item.
A folder (it has \`children\`, perhaps an empty list) has a button with its name and \`aria-expanded\`. It is closed at first and shows its children in a nested \`ul\` when open. A file shows its name in a \`span\`.
Next to each folder button show the number of all files inside at any depth, like \`(2)\`.
## start
= import { useState } from 'react';
= 
~ function Tree({ items }) {
~   return (
~     <ul>
~       {items.map(item => <li key={item.id}>{item.name}</li>)}
~     </ul>
~   );
~ }
= // Write Tree above this line.
= 
= const files = [
=   { id: 1, name: 'src', children: [
=     { id: 2, name: 'App.jsx' },
=     { id: 3, name: 'ui', children: [{ id: 4, name: 'Button.jsx' }, { id: 5, name: 'Card.jsx' }] },
=   ] },
=   { id: 6, name: 'empty', children: [] },
=   { id: 7, name: 'README.md' },
= ];
= 
= function App() {
=   return <Tree items={files} />;
= }
## done
import { useState } from 'react';

function countFiles(item) {
  if (!item.children) return 1;
  return item.children.reduce((sum, child) => sum + countFiles(child), 0);
}

function Node({ item }) {
  const [open, setOpen] = useState(false);
  if (!item.children) return <li><span>{item.name}</span></li>;
  return (
    <li>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{item.name}</button> ({countFiles(item)})
      {open && <Tree items={item.children} />}
    </li>
  );
}

function Tree({ items }) {
  return (
    <ul>
      {items.map(item => <Node key={item.id} item={item} />)}
    </ul>
  );
}
// Write Tree above this line.

const files = [
  { id: 1, name: 'src', children: [
    { id: 2, name: 'App.jsx' },
    { id: 3, name: 'ui', children: [{ id: 4, name: 'Button.jsx' }, { id: 5, name: 'Card.jsx' }] },
  ] },
  { id: 6, name: 'empty', children: [] },
  { id: 7, name: 'README.md' },
];

function App() {
  return <Tree items={files} />;
}
## test only the top level shows at first
await render(); eq(all('li').length, 3); eq(all('button').length, 2); eq(text('li > span'), 'README.md');
## test folders open and close
await render(); await click('src'); see('App.jsx'); eq(all('li').length, 5); await click('ui'); see('Button.jsx', 'Card.jsx'); eq(q('button').getAttribute('aria-expanded'), 'true'); await click('src'); hide('App.jsx', 'Button.jsx');
## test the files are counted at any depth
await render(); see('src (3)', 'empty (0)'); await click('src'); see('ui (2)');
## test it goes as deep as the data
let item = { id: 0, name: 'end.txt' }; for (let i = 1; i <= 6; i++) item = { id: i, name: \`deep\${i}\`, children: [item] }; await render(React.createElement($('Tree'), { items: [item] })); for (let i = 6; i >= 1; i--) await click(\`deep\${i}\`); see('end.txt');
## hint
One component for one item. When the item has children, it shows a Tree again.
## hint
\`Node\` holds \`open\`. A folder renders \`{open && <Tree items={item.children} />}\`. The counter is recursive too: a file is 1, a folder is the sum of its children.
## why
Tree and Node call each other as deep as the data goes. Each folder remembers for itself whether it is open.

# Data table
The final. Sorting, filtering and pages in one table. The whole arena is watching.
## learn
The big task for senior roles. It is not hard, but the **order** matters: filter first, then sort, then cut out the page.
State: the search text, the sort column and direction, and the page. The rows on the screen are worked out.
Traps: \`sort\` changes the array, numbers sort as text by default, and the page must go back to 1 when the filter changes.
Say in the interview when you would use \`useMemo\` (many rows) and when the server should do the work (very many rows).
## demo
import { useState } from 'react';

const names = ['Cy', 'Ana', 'Bo'];

function App() {
  const [up, setUp] = useState(true);
  const sorted = names.toSorted((a, b) => (up ? 1 : -1) * a.localeCompare(b));
  return (
    <>
      <button onClick={() => setUp(!up)}>Name {up ? '▲' : '▼'}</button>
      <ul>{sorted.map(n => <li key={n}>{n}</li>)}</ul>
    </>
  );
}
## order In which order do you work out the visible rows?
Take all rows
Keep the rows that match the search
Sort what is left
Cut out the current page
= Cutting the page first would search and sort only 3 rows. This is the most common mistake in this task.
## quiz You are on page 5 and type a search that finds 2 rows. What should happen?
+ The table goes back to page 1
- It stays on page 5 and is empty
- An error
- The search is ignored
= Reset the page in the same handler that changes the search. No effect is needed for that.
## task
Write \`Table({ rows, pageSize = 3 })\` for rows like \`{ id, name, age }\`.
An input with the label \`Search\` filters by name (capital letters do not matter).
The headers have the buttons \`Name\` and \`Age\`. The first click sorts up, a second click down. The \`th\` has \`aria-sort\` with \`ascending\`, \`descending\` or \`none\`. At first the rows keep their own order.
The buttons \`Previous\` and \`Next\` change the page and are disabled at the ends. A \`p\` with class \`page\` shows \`Page 1 of 3\`. A new search goes back to page 1. Without rows show \`<p>No people found</p>\` and \`Page 1 of 1\`. Never change the \`rows\` prop.
## start
= import { useState } from 'react';
= 
~ function Table({ rows, pageSize = 3 }) {
~   const [search, setSearch] = useState('');
~   const [sort, setSort] = useState({ by: null, up: true });
~   const [page, setPage] = useState(1);
~ 
~   return (
~     <>
~       <label>Search <input value={search} onChange={e => setSearch(e.target.value)} /></label>
~       <table>
~         <thead><tr><th><button>Name</button></th><th><button>Age</button></th></tr></thead>
~         <tbody>
~           {rows.map(r => <tr key={r.id}><td>{r.name}</td><td>{r.age}</td></tr>)}
~         </tbody>
~       </table>
~     </>
~   );
~ }
= // Write Table above this line.
= 
= const people = [
=   { id: 1, name: 'Mia', age: 31 }, { id: 2, name: 'Ana', age: 9 }, { id: 3, name: 'Tom', age: 102 },
=   { id: 4, name: 'Bo', age: 45 }, { id: 5, name: 'Mio', age: 27 }, { id: 6, name: 'Zoe', age: 38 }, { id: 7, name: 'Cy', age: 5 },
= ];
= 
= function App() {
=   return <Table rows={people} />;
= }
## done
import { useState } from 'react';

function Table({ rows, pageSize = 3 }) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ by: null, up: true });
  const [page, setPage] = useState(1);

  const found = rows.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));
  const sorted = sort.by
    ? found.toSorted((a, b) => {
        const order = typeof a[sort.by] === 'number' ? a[sort.by] - b[sort.by] : a[sort.by].localeCompare(b[sort.by]);
        return sort.up ? order : -order;
      })
    : found;
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const shown = sorted.slice((page - 1) * pageSize, page * pageSize);

  function header(by, label) {
    const direction = sort.by !== by ? 'none' : sort.up ? 'ascending' : 'descending';
    return (
      <th aria-sort={direction}>
        <button onClick={() => setSort({ by, up: sort.by === by ? !sort.up : true })}>{label}</button>
      </th>
    );
  }

  return (
    <>
      <label>
        Search <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
      </label>
      <table>
        <thead><tr>{header('name', 'Name')}{header('age', 'Age')}</tr></thead>
        <tbody>
          {shown.map(r => <tr key={r.id}><td>{r.name}</td><td>{r.age}</td></tr>)}
        </tbody>
      </table>
      {sorted.length === 0 && <p>No people found</p>}
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
      <button disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button>
      <p className="page">Page {page} of {pages}</p>
    </>
  );
}
// Write Table above this line.

const people = [
  { id: 1, name: 'Mia', age: 31 }, { id: 2, name: 'Ana', age: 9 }, { id: 3, name: 'Tom', age: 102 },
  { id: 4, name: 'Bo', age: 45 }, { id: 5, name: 'Mio', age: 27 }, { id: 6, name: 'Zoe', age: 38 }, { id: 7, name: 'Cy', age: 5 },
];

function App() {
  return <Table rows={people} />;
}
## test the first page shows 3 rows in their own order
await render(); eq(all('tbody tr td:first-child').map(e => e.textContent), ['Mia', 'Ana', 'Tom']); eq(text('.page'), 'Page 1 of 3');
## test the pages work and stop at the ends
await render(); ok(all('button').find(b => b.textContent === 'Previous').disabled, 'Previous should be disabled on page 1.'); await click('Next'); await click('Next'); eq(all('tbody tr').length, 1); eq(text('.page'), 'Page 3 of 3'); ok(all('button').find(b => b.textContent === 'Next').disabled, 'Next should be disabled on the last page.');
## test sorting covers all rows, numbers as numbers
await render(); await click('Age'); eq(all('tbody tr td:last-child').map(e => e.textContent), ['5', '9', '27']); await click('Age'); eq(all('tbody tr td:last-child').map(e => e.textContent), ['102', '45', '38']); await click('Name'); eq(all('tbody tr td:first-child').map(e => e.textContent), ['Ana', 'Bo', 'Cy']);
## test aria-sort tells the direction
await render(); eq(all('th').map(e => e.getAttribute('aria-sort')), ['none', 'none']); await click('Name'); eq(all('th').map(e => e.getAttribute('aria-sort')), ['ascending', 'none']); await click('Name'); eq(q('th').getAttribute('aria-sort'), 'descending');
## test a search goes back to page 1
await render(); await click('Next'); await click('Next'); await type('input', 'MI'); eq(all('tbody tr td:first-child').map(e => e.textContent), ['Mia', 'Mio']); eq(text('.page'), 'Page 1 of 1');
## test nothing found is handled
await render(); await type('input', 'xyz'); see('No people found', 'Page 1 of 1'); ok(all('button').find(b => b.textContent === 'Next').disabled, 'Next should be disabled.');
## test the rows prop is never changed
const rows = $('people'), before = rows.map(r => r.id); await render(); await click('Age'); await click('Name'); eq(rows.map(r => r.id), before);
## hint
Work out the rows in three steps with three names: found, sorted, shown. The buttons only change the state.
## hint
\`found.toSorted((a, b) => ...)\`, then \`sorted.slice((page - 1) * pageSize, page * pageSize)\`. In the search handler call \`setSearch\` and \`setPage(1)\` together.
## why
Four small pieces of state and a clear chain: filter, sort, cut. Because nothing visible is stored, nothing can be out of step.
`,"./worlds/2.md":`# State City
topic: State and events
color: #2460c4

# Events
The lift buttons in State City do nothing at all when you press them.
## learn
React listens with props that start with \`on\`: \`onClick\`, \`onChange\`, \`onSubmit\`, \`onKeyDown\`.
Give the prop a **function**. Do not call it: \`onClick={open}\` is right, \`onClick={open()}\` runs it at once while rendering.
To pass a value, wrap it: \`onClick={() => open(3)}\`.
The handler receives an event. \`event.preventDefault()\` stops the browser's own action, such as a form reloading the page. \`event.stopPropagation()\` stops the event from bubbling to parents.
## demo
function App() {
  function call(floor) {
    console.log(\`Going to floor \${floor}\`);
  }
  return (
    <>
      <button onClick={() => call(1)}>Floor 1</button>
      <button onClick={() => call(2)}>Floor 2</button>
    </>
  );
}
## bug Which line is wrong?
function App() {
  function hello() {
    console.log('Hello');
  }
>>   return <button onClick={hello()}>Say hello</button>;
}
= hello() calls the function while rendering and passes its result, undefined. Pass the function itself: onClick={hello}.
## quiz Which call stops a form from reloading the page?
+ event.preventDefault()
- event.stopPropagation()
- return false
- event.stop()
= preventDefault stops the browser's own action. stopPropagation only stops bubbling. In React, returning false does nothing.
## task
Write \`Lift({ onCall })\` with two buttons, \`Up\` and \`Down\`. A click calls \`onCall\` with \`'up'\` or \`'down'\`.
\`App\` shows the Lift and logs what it gets with \`console.log\`.
## start
~ function Lift({ onCall }) {
~   return (
~     <>
~       <button>Up</button>
~       <button>Down</button>
~     </>
~   );
~ }
~ 
~ function App() {
~   return <Lift onCall={direction => console.log(direction)} />;
~ }
## done
function Lift({ onCall }) {
  return (
    <>
      <button onClick={() => onCall('up')}>Up</button>
      <button onClick={() => onCall('down')}>Down</button>
    </>
  );
}

function App() {
  return <Lift onCall={direction => console.log(direction)} />;
}
## test nothing is called before a click
let n = 0; await render(React.createElement($('Lift'), { onCall: () => n++ })); eq(n, 0, 'Calls before a click');
## test Up and Down send the right word
const got = []; await render(React.createElement($('Lift'), { onCall: d => got.push(d) })); await click('Up'); await click('Down'); eq(got, ['up', 'down']);
## test App logs the direction
await render(); await click('Down'); ok(logs().includes('down'), 'App should log down.');
## hint
The click must call onCall with a word, but only when clicked.
## hint
\`onClick={() => onCall('up')}\`. The arrow function waits for the click.
## why
The child does not decide what happens. It only reports the click through a function prop, and the parent acts.

# useState
The city's visitor counter shows 0. A thousand people have walked past it.
## learn
Normal variables are forgotten after each render, and changing them does not update the screen. **State** is remembered, and changing it renders again.
\`const [count, setCount] = useState(0);\` gives the current value and a function to set the next one.
Inside one render the value never changes. After \`setCount(count + 1)\`, \`count\` is still the old number until the next render.
When the new value depends on the old one, pass a function: \`setCount(c => c + 1)\`.
React collects several updates and renders once. This is called **batching**.
## demo
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <p>Visitors: {count}</p>
      <button onClick={() => setCount(count + 1)}>One more</button>
    </>
  );
}
## predict count is 0. You click once. What does the screen show?
function add() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
+ 1
- 3
- 0
- An error
= count is 0 in all three lines, so each one says "set it to 1". With setCount(c => c + 1) three times you would get 3. A classic interview question.
## gap Update from the latest value.
setCount(___ => c + 1);
+ c
- count
- ()
- setCount
= The function receives the latest value under the name you choose, here c.
## task
Write \`App\` with state that starts at 0. Show \`<p>Visitors: 0</p>\`. The button \`Add\` adds 1, \`Group\` adds 3, and \`Reset\` sets it back to 0. For Group, call the setter three times to practise the function form.
## start
= import { useState } from 'react';
= 
~ function App() {
~   let count = 0;
~   return (
~     <>
~       <p>Visitors: {count}</p>
~       <button onClick={() => (count = count + 1)}>Add</button>
~       <button>Group</button>
~       <button>Reset</button>
~     </>
~   );
~ }
## done
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  function addGroup() {
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
  }

  return (
    <>
      <p>Visitors: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Add</button>
      <button onClick={addGroup}>Group</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}
## test Add counts up
await render(); see('Visitors: 0'); await click('Add'); await click('Add'); see('Visitors: 2');
## test Group adds 3
await render(); await click('Add'); await click('Group'); see('Visitors: 4');
## test Reset goes back to 0
await render(); await click('Group'); await click('Reset'); see('Visitors: 0');
## hint
A normal variable cannot do this. Which hook remembers a value?
## hint
\`const [count, setCount] = useState(0);\` and in Group call \`setCount(c => c + 1)\` three times.
## why
Each function in setCount gets the result of the one before, so three calls add 3. React then renders once with the final number.

# Updating objects and arrays
The city archive edits its papers with a pen, so nobody can see that something changed.
## learn
Never change state directly. React compares the old and the new value with \`Object.is\`. The same object means "nothing changed", so the screen stays old.
Make a new one instead (**immutability**):
Add: \`setItems([...items, item])\`
Remove: \`setItems(items.filter(i => i.id !== id))\`
Change: \`setItems(items.map(i => i.id === id ? { ...i, done: true } : i))\`
\`push\`, \`splice\`, \`sort\` and \`reverse\` change the old array. Use \`toSorted\` or copy it first.
Nested objects need a copy at every level: \`{ ...user, address: { ...user.address, city } }\`.
## demo
import { useState } from 'react';

function App() {
  const [user, setUser] = useState({ name: 'Ana', address: { city: 'Rome' } });
  return (
    <>
      <p>{user.name} lives in {user.address.city}</p>
      <button onClick={() => setUser({ ...user, address: { ...user.address, city: 'Oslo' } })}>
        Move to Oslo
      </button>
    </>
  );
}
## bug The screen does not update. Which line is to blame?
function add(item) {
>>   items.push(item);
  setItems(items);
}
= push changes the old array, and setItems then gets the same array, so React sees no change. Write setItems([...items, item]).
## quiz Which one makes a new array?
+ items.filter(i => i.ok)
- items.push(4)
- items.sort()
- items.splice(0, 1)
= filter, map, slice, concat, toSorted and spread give new arrays. push, sort and splice change the old one.
## task
The state \`papers\` is ready. Write the three functions.
\`add\` adds \`{ id: papers.length + 1, title: 'Map', read: false }\`. \`toggle(id)\` flips \`read\` for one paper. \`remove(id)\` removes one. Never change the old state.
## start
= import { useState } from 'react';
= 
= const first = [
=   { id: 1, title: 'Law', read: false },
=   { id: 2, title: 'Plan', read: true },
= ];
= 
= function App() {
=   const [papers, setPapers] = useState(first);
= 
~   function add() {
~     papers.push({ id: papers.length + 1, title: 'Map', read: false });
~     setPapers(papers);
~   }
~   function toggle(id) {}
~   function remove(id) {}
=   // Write add, toggle and remove above this line.
= 
=   return (
=     <>
=       <ul>
=         {papers.map(p => (
=           <li key={p.id}>
=             {p.title} {p.read ? '(read)' : '(new)'}
=             <button onClick={() => toggle(p.id)}>Toggle {p.title}</button>
=             <button onClick={() => remove(p.id)}>Remove {p.title}</button>
=           </li>
=         ))}
=       </ul>
=       <button onClick={add}>Add</button>
=     </>
=   );
= }
## done
import { useState } from 'react';

const first = [
  { id: 1, title: 'Law', read: false },
  { id: 2, title: 'Plan', read: true },
];

function App() {
  const [papers, setPapers] = useState(first);

  function add() {
    setPapers([...papers, { id: papers.length + 1, title: 'Map', read: false }]);
  }
  function toggle(id) {
    setPapers(papers.map(p => (p.id === id ? { ...p, read: !p.read } : p)));
  }
  function remove(id) {
    setPapers(papers.filter(p => p.id !== id));
  }

  return (
    <>
      <ul>
        {papers.map(p => (
          <li key={p.id}>
            {p.title} {p.read ? '(read)' : '(new)'}
            <button onClick={() => toggle(p.id)}>Toggle {p.title}</button>
            <button onClick={() => remove(p.id)}>Remove {p.title}</button>
          </li>
        ))}
      </ul>
      <button onClick={add}>Add</button>
    </>
  );
}
## test Add shows a new paper
await render(); await click('Add'); eq(all('li').length, 3); see('Map (new)');
## test Toggle changes only one paper
await render(); await click('Toggle Law'); see('Law (read)', 'Plan (read)'); await click('Toggle Plan'); see('Law (read)', 'Plan (new)');
## test Remove takes one away
await render(); await click('Remove Law'); eq(all('li').length, 1); see('Plan');
## test the old data was not changed
await render(); await click('Toggle Law'); await click('Add'); eq($('first'), [{ id: 1, title: 'Law', read: false }, { id: 2, title: 'Plan', read: true }]);
## hint
Every function should call setPapers with a brand new array.
## hint
Add with spread, change with map, remove with filter. In map, copy the one paper: \`{ ...p, read: !p.read }\`.
## why
A new array tells React that something changed. The paper that changed is copied too, so nothing old is ever edited.

# Controlled inputs
People type their names at the city gate, but the gate does not know what was typed.
## learn
In a **controlled input**, React state holds the text: \`<input value={name} onChange={e => setName(e.target.value)} />\`.
Now you always know the value. You can check it, change it or clear it.
An **uncontrolled input** keeps its own text in the DOM. You read it later with a ref or \`FormData\`. That is fine for simple forms.
\`value\` without \`onChange\` makes the input read-only. Start with \`''\`, not undefined, or React warns that the input changed from uncontrolled to controlled.
Checkboxes use \`checked\` and \`e.target.checked\`.
## demo
import { useState } from 'react';

function App() {
  const [name, setName] = useState('');
  return (
    <>
      <label>Name <input value={name} onChange={e => setName(e.target.value)} /></label>
      <p>{name ? \`Welcome, \${name}\` : 'Who are you?'}</p>
      <button onClick={() => setName('')}>Clear</button>
    </>
  );
}
## gap Read what the user typed.
onChange={e => setCity(___)}
+ e.target.value
- e.value
- value
- this.value
= e.target is the input element, and its value is the text inside.
## quiz Interview: what makes an input controlled?
+ Its value comes from React state
- It has a label
- It is inside a form
- It has a ref
= With value and onChange, React state is the single source of truth. With defaultValue, the DOM holds the text.
## task
Build the gate form. A text input with the label \`Name\`, a checkbox with the label \`Citizen\`, and a button \`Enter\`.
The button is disabled while the name is empty (spaces do not count).
Below it, a \`p\` shows \`Ana is a citizen\` or \`Ana is a guest\`. With no name it shows \`Nobody yet\`.
## start
= import { useState } from 'react';
= 
~ function App() {
~   const [name, setName] = useState('');
~ 
~   return (
~     <>
~       <label>Name <input /></label>
~       <label><input type="checkbox" /> Citizen</label>
~       <button>Enter</button>
~       <p>Nobody yet</p>
~     </>
~   );
~ }
## done
import { useState } from 'react';

function App() {
  const [name, setName] = useState('');
  const [citizen, setCitizen] = useState(false);
  const empty = name.trim() === '';

  return (
    <>
      <label>Name <input value={name} onChange={e => setName(e.target.value)} /></label>
      <label>
        <input type="checkbox" checked={citizen} onChange={e => setCitizen(e.target.checked)} /> Citizen
      </label>
      <button disabled={empty}>Enter</button>
      <p>{empty ? 'Nobody yet' : \`\${name} is a \${citizen ? 'citizen' : 'guest'}\`}</p>
    </>
  );
}
## test the text follows the input
await render(); see('Nobody yet'); await type('input:not([type=checkbox])', 'Ana'); see('Ana is a guest');
## test the checkbox changes the text
await render(); await type('input:not([type=checkbox])', 'Ana'); await click(q('input[type=checkbox]')); see('Ana is a citizen');
## test the button is disabled without a name
await render(); ok(q('button').disabled, 'The button should start disabled.'); await type('input:not([type=checkbox])', '   '); ok(q('button').disabled, 'Spaces are not a name.'); await type('input:not([type=checkbox])', 'Bo'); ok(!q('button').disabled, 'The button should work now.');
## hint
You need two pieces of state: the name and the checkbox. The rest can be worked out from them.
## hint
\`const empty = name.trim() === ''\`. Use it for \`disabled={empty}\` and for the text. For the checkbox use \`checked\` and \`e.target.checked\`.
## why
Only the name and the checkbox are state. "empty" and the sentence are worked out while rendering, so they can never be out of date.

# Sharing state between components
Two screens in the metro show different temperatures for the same station.
## learn
When two components need the same data, move the state to their closest shared parent. This is **lifting state up**.
The parent passes the value down as a prop, and a function to change it.
Keep one **single source of truth**. Do not copy props into state, because the copy goes stale.
If a value can be worked out from other state, do not store it at all. This is **derived state**.
Want a component to forget its state? Give it a different \`key\`. React then throws the old one away and makes a new one.
## demo
import { useState } from 'react';

function Slider({ value, onChange }) {
  return <input type="range" value={value} onChange={e => onChange(Number(e.target.value))} />;
}

function App() {
  const [celsius, setCelsius] = useState(20);
  return (
    <>
      <Slider value={celsius} onChange={setCelsius} />
      <p>{celsius} C is {Math.round(celsius * 1.8 + 32)} F</p>
    </>
  );
}
## bug Which line makes the count go wrong later?
function Cart({ items }) {
>>   const [count, setCount] = useState(items.length);
  return <p>{count} items</p>;
}
= useState uses its start value only once. When items change, count stays old. Just write const count = items.length.
## quiz A chat box should be empty when you switch to another friend. What is the simplest way?
+ <Chat key={friend.id} friend={friend} />
- An effect that clears each state
- A global variable
- Reload the page
= A new key means a new component with fresh state. No effect is needed.
## task
Lift the state up. \`App\` holds \`celsius\` (start at 20).
Write \`Thermo({ label, value, onChange })\`: a label with a number input inside.
\`App\` shows two of them, \`Celsius\` and \`Fahrenheit\`, that always agree. Typing in one changes the other. Round to whole numbers.
C to F: \`c * 1.8 + 32\`. F to C: \`(f - 32) / 1.8\`.
## start
= import { useState } from 'react';
= 
~ function Thermo({ label }) {
~   const [value, setValue] = useState(20);
~   return (
~     <label>
~       {label} <input type="number" value={value} onChange={e => setValue(Number(e.target.value))} />
~     </label>
~   );
~ }
~ 
~ function App() {
~   return (
~     <>
~       <Thermo label="Celsius" />
~       <Thermo label="Fahrenheit" />
~     </>
~   );
~ }
## done
import { useState } from 'react';

function Thermo({ label, value, onChange }) {
  return (
    <label>
      {label} <input type="number" value={value} onChange={e => onChange(Number(e.target.value))} />
    </label>
  );
}

function App() {
  const [celsius, setCelsius] = useState(20);
  return (
    <>
      <Thermo label="Celsius" value={celsius} onChange={setCelsius} />
      <Thermo
        label="Fahrenheit"
        value={Math.round(celsius * 1.8 + 32)}
        onChange={f => setCelsius(Math.round((f - 32) / 1.8))}
      />
    </>
  );
}
## test they start at 20 and 68
await render(); eq(all('input').map(e => e.value), ['20', '68']);
## test typing Celsius changes Fahrenheit
await render(); await type(all('input')[0], '100'); eq(all('input')[1].value, '212');
## test typing Fahrenheit changes Celsius
await render(); await type(all('input')[1], '32'); eq(all('input')[0].value, '0');
## test there is only one state
eq((src.match(/useState\\(/g) || []).length, 1, 'Number of useState calls');
## hint
Which component is the parent of both inputs? The state belongs there.
## hint
App keeps only \`celsius\`. The Fahrenheit value is worked out for the prop, and its onChange turns F back into C before calling setCelsius.
## why
There is one truth, the Celsius number. The Fahrenheit number is derived from it, so the two can never disagree.

# useReducer
The city bank has ten different buttons that all change the same account in their own way.
## learn
When many events change the same state, put all the rules in one function: a **reducer**.
\`reducer(state, action)\` returns the next state. An **action** is an object that says what happened: \`{ type: 'deposit', amount: 5 }\`.
\`const [state, dispatch] = useReducer(reducer, start);\` and then \`dispatch({ type: 'deposit', amount: 5 })\`.
A reducer must be pure: no requests, no timers, no changing the old state.
Redux uses the same idea for a whole app.
## demo
import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'on': return { light: true };
    case 'off': return { light: false };
    default: throw new Error('Unknown action');
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, { light: false });
  return (
    <>
      <p>The light is {state.light ? 'on' : 'off'}</p>
      <button onClick={() => dispatch({ type: 'on' })}>On</button>
      <button onClick={() => dispatch({ type: 'off' })}>Off</button>
    </>
  );
}
## quiz When is useReducer a better choice than useState?
+ When many events change the same state in different ways
- When the state is a single true or false
- When you need to load data
- Always
= For small independent values useState is shorter. A reducer helps when the rules grow, and you can test it without React.
## bug Which line breaks the rules of a reducer?
function reducer(state, action) {
  switch (action.type) {
    case 'add':
>>       state.total = state.total + action.amount;
      return state;
  }
}
= It changes the old state and returns the same object, so React sees no change. Return { ...state, total: state.total + action.amount }.
## task
Write \`reducer(state, action)\` for a bank account \`{ balance, history }\`.
\`deposit\` adds \`action.amount\` to the balance and adds text like \`+50\` to the end of \`history\`.
\`withdraw\` takes it away and adds \`-50\`. When there is not enough money, return the state unchanged.
\`clear\` empties the history but keeps the balance.
## start
= import { useReducer } from 'react';
= 
~ function reducer(state, action) {
~   switch (action.type) {
~     case 'deposit':
~       return state;
~     default:
~       return state;
~   }
~ }
= // Write the reducer above. The screen is ready.
= 
= function App() {
=   const [state, dispatch] = useReducer(reducer, { balance: 100, history: [] });
=   return (
=     <>
=       <h2>Balance: {state.balance}</h2>
=       <button onClick={() => dispatch({ type: 'deposit', amount: 50 })}>Deposit 50</button>
=       <button onClick={() => dispatch({ type: 'withdraw', amount: 80 })}>Withdraw 80</button>
=       <button onClick={() => dispatch({ type: 'clear' })}>Clear</button>
=       <p>{state.history.join(', ')}</p>
=     </>
=   );
= }
## done
import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'deposit':
      return { balance: state.balance + action.amount, history: [...state.history, \`+\${action.amount}\`] };
    case 'withdraw':
      if (action.amount > state.balance) return state;
      return { balance: state.balance - action.amount, history: [...state.history, \`-\${action.amount}\`] };
    case 'clear':
      return { ...state, history: [] };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, { balance: 100, history: [] });
  return (
    <>
      <h2>Balance: {state.balance}</h2>
      <button onClick={() => dispatch({ type: 'deposit', amount: 50 })}>Deposit 50</button>
      <button onClick={() => dispatch({ type: 'withdraw', amount: 80 })}>Withdraw 80</button>
      <button onClick={() => dispatch({ type: 'clear' })}>Clear</button>
      <p>{state.history.join(', ')}</p>
    </>
  );
}
## test deposit and withdraw change the balance
await render(); await click('Deposit 50'); see('Balance: 150', '+50'); await click('Withdraw 80'); see('Balance: 70', '+50, -80');
## test you cannot take more than there is
await render(); await click('Withdraw 80'); await click('Withdraw 80'); see('Balance: 20'); eq(text('p'), '-80');
## test clear keeps the balance
eq($('reducer')({ balance: 7, history: ['+7'] }, { type: 'clear' }), { balance: 7, history: [] });
## test the old state is never changed
const old = Object.freeze({ balance: 10, history: Object.freeze([]) }); eq($('reducer')(old, { type: 'deposit', amount: 5 }), { balance: 15, history: ['+5'] }); eq(old.balance, 10);
## hint
Each case returns a new object. Look at how lists are added to without push.
## hint
\`return { balance: state.balance + action.amount, history: [...state.history, '+' + action.amount] };\` For withdraw, check the amount first and return \`state\` when there is not enough.
## why
All the money rules now sit in one pure function. The buttons only say what happened, and the reducer decides what it means.

# To-do app
The city council forgets everything. Build the to-do app that keeps State City running.
## learn
This boss level is the most common interview task for React. You need events, state, controlled inputs, immutable updates and derived state.
Decide first what is state: the list, the text in the input and the chosen filter. The visible list and the number left are worked out from them.
For IDs, \`crypto.randomUUID()\` or a counter is better than the array index.
## demo
import { useState } from 'react';

function App() {
  const [filter, setFilter] = useState('all');
  const items = [{ id: 1, text: 'Paint', done: true }, { id: 2, text: 'Plan', done: false }];
  const shown = items.filter(i => filter === 'all' || !i.done);
  return (
    <>
      <button onClick={() => setFilter('all')}>All</button>
      <button onClick={() => setFilter('open')}>Open</button>
      <ul>{shown.map(i => <li key={i.id}>{i.text}</li>)}</ul>
    </>
  );
}
## quiz Which of these should be state in a to-do app?
+ The list of items
- The number of open items
- The filtered list
- The title of the page
= The number and the filtered list come from the list and the filter, so work them out while rendering.
## order Put the steps of the submit handler in order.
function submit(event) {
  event.preventDefault();
  if (!text.trim()) return;
  setTodos([...todos, { id: nextId++, text, done: false }]);
}
= First stop the page reload, even for empty text. Then leave early when there is nothing to add. Only then add the item.
## task
Build \`App\`:
A \`form\` with one text input and a button \`Add\`. Submitting adds the item and clears the input. Empty text is ignored.
A \`ul\` with an \`li\` for each item: a checkbox (done or not), the text in a \`span\`, and a button \`Delete\`. A done item has the class \`done\` on its \`span\`.
Three buttons \`All\`, \`Open\` and \`Done\` choose what the list shows.
A \`p\` shows how many are open, like \`2 left\`.
## start
= import { useState } from 'react';
= 
~ function App() {
~   const [todos, setTodos] = useState([]);
~   const [text, setText] = useState('');
~   const [filter, setFilter] = useState('all');
~ 
~   function submit(event) {
~     event.preventDefault();
~   }
~ 
~   return (
~     <>
~       <form onSubmit={submit}>
~         <input aria-label="New item" value={text} onChange={e => setText(e.target.value)} />
~         <button>Add</button>
~       </form>
~       <ul></ul>
~       <p>0 left</p>
~     </>
~   );
~ }
## done
import { useState } from 'react';

let nextId = 1;

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');

  const shown = todos.filter(t => filter === 'all' || (filter === 'done' ? t.done : !t.done));
  const left = todos.filter(t => !t.done).length;

  function submit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: nextId++, text: text.trim(), done: false }]);
    setText('');
  }

  return (
    <>
      <form onSubmit={submit}>
        <input aria-label="New item" value={text} onChange={e => setText(e.target.value)} />
        <button>Add</button>
      </form>
      <button onClick={() => setFilter('all')}>All</button>
      <button onClick={() => setFilter('open')}>Open</button>
      <button onClick={() => setFilter('done')}>Done</button>
      <ul>
        {shown.map(t => (
          <li key={t.id}>
            <input
              type="checkbox"
              aria-label={t.text}
              checked={t.done}
              onChange={() => setTodos(todos.map(x => (x.id === t.id ? { ...x, done: !x.done } : x)))}
            />
            <span className={t.done ? 'done' : ''}>{t.text}</span>{' '}
            <button onClick={() => setTodos(todos.filter(x => x.id !== t.id))}>Delete</button>
          </li>
        ))}
      </ul>
      <p>{left} left</p>
    </>
  );
}
## test you can add items
await render(); for (const t of ['Paint', 'Plan']) { await type('form input', t); await submit(); } eq(all('li span').map(e => e.textContent), ['Paint', 'Plan']); eq(q('form input').value, ''); see('2 left');
## test empty text is ignored
await render(); await type('form input', '   '); await submit(); eq(all('li').length, 0);
## test the checkbox marks an item as done
await render(); await type('form input', 'Paint'); await submit(); await click(q('li input[type=checkbox]')); ok(q('li span').className.includes('done'), 'The span needs the class done.'); see('0 left');
## test Delete removes the right one
await render(); for (const t of ['A1', 'B2', 'C3']) { await type('form input', t); await submit(); } await click(all('li button')[1]); eq(all('li span').map(e => e.textContent), ['A1', 'C3']);
## test the filters work
await render(); for (const t of ['A1', 'B2']) { await type('form input', t); await submit(); } await click(q('li input[type=checkbox]')); await click('Open'); eq(all('li span').map(e => e.textContent), ['B2']); await click(all('button').find(b => b.textContent.trim() === 'Done')); eq(all('li span').map(e => e.textContent), ['A1']); await click('All'); eq(all('li').length, 2);
## hint
Start with adding and showing items. Then the checkbox, then Delete, then the filters. Check after each step.
## hint
Keep \`todos\`, \`text\` and \`filter\` in state. Work out \`shown\` with filter before the return, and map over \`shown\`, not over \`todos\`.
## why
Three small pieces of state drive everything. Each button makes a new list, and the visible items and the count are worked out again on every render.
`,"./worlds/3.md":`# Hook Forest
topic: Effects, refs and context
color: #0d7263

# useRef
A forest door opens only if somebody puts the cursor in the lock. The door cannot do it alone.
## learn
\`useRef(start)\` gives a box with one value: \`ref.current\`. React keeps the box between renders. Changing it does **not** render again.
Use a ref for two things: a DOM element (\`<input ref={box} />\`, then \`box.current.focus()\`), or a value the screen does not show, such as a timer ID.
Do not read or write \`ref.current\` while rendering. Use it in handlers and effects.
A component can take \`ref\` as a normal prop since React 19. Older code uses \`forwardRef\`.
\`useImperativeHandle(ref, () => ({ focus() {} }))\` lets a component choose what its parent may do with the ref.
## demo
import { useRef, useState } from 'react';

function App() {
  const clicks = useRef(0);
  const [shown, setShown] = useState(0);
  return (
    <>
      <button onClick={() => { clicks.current++; console.log('ref:', clicks.current); }}>
        Count in the ref (no render)
      </button>
      <button onClick={() => setShown(clicks.current)}>Show it</button>
      <p>Shown: {shown}</p>
    </>
  );
}
## quiz Interview: what is the difference between a ref and state?
+ Changing a ref does not render again, changing state does
- A ref is faster state
- State is only for numbers
- A ref is forgotten after each render
= Both are remembered between renders. Use state for what the screen shows, and a ref for everything else you must remember.
## gap Put the cursor into the input.
const box = useRef(null);
const open = () => box.___.focus();
+ current
- value
- ref
- element
= The DOM element is stored in box.current after React has put it on the page.
## task
Write \`App\` with a text input and a button \`Open the door\`. A click puts the cursor into the input and also counts the tries in a ref. When the button is clicked, log \`Try 1\`, \`Try 2\` and so on.
## start
= import { useRef } from 'react';
= 
~ function App() {
~   return (
~     <>
~       <input aria-label="Lock" />
~       <button>Open the door</button>
~     </>
~   );
~ }
## done
import { useRef } from 'react';

function App() {
  const lock = useRef(null);
  const tries = useRef(0);

  function open() {
    tries.current = tries.current + 1;
    console.log(\`Try \${tries.current}\`);
    lock.current.focus();
  }

  return (
    <>
      <input aria-label="Lock" ref={lock} />
      <button onClick={open}>Open the door</button>
    </>
  );
}
## test a click puts the cursor into the input
await render(); await click('Open the door'); ok(focused() === q('input'), 'The input should have the cursor.');
## test the tries are counted
await render(); await click('Open the door'); await click('Open the door'); eq(logs(), ['Try 1', 'Try 2']);
## test it uses refs, not state
ok(/useRef\\(/.test(src) && !/useState\\(/.test(src), 'The screen does not show the count, so it should be a ref.');
## hint
You need two refs: one for the element and one for the number.
## hint
Write \`<input ref={lock} />\`. In the handler: \`tries.current++\`, log it, then \`lock.current.focus()\`.
## why
The input's DOM element sits in one ref and the count in another. Nothing on the screen changes, so no render is needed.

# useEffect
The forest radio must follow the chosen channel, but it lives outside React.
## learn
An **effect** connects your component to something outside React: a server, a timer, the page title, a map.
\`useEffect(() => { ... }, [channel])\` runs after the screen is updated, and again when a value in the list has changed.
\`[]\` means only after the first render. No list means after every render.
Every value from the component that the effect uses belongs in the list.
**You often do not need an effect.** Work out values while rendering, and react to clicks in the event handler.
\`useLayoutEffect\` is the same but runs before the browser paints. Use it to measure the layout, for example to place a tooltip.
## demo
import { useEffect, useState } from 'react';

function App() {
  const [channel, setChannel] = useState('birds');

  useEffect(() => {
    document.title = \`Radio: \${channel}\`;
    console.log('Title is now', document.title);
  }, [channel]);

  return (
    <>
      <button onClick={() => setChannel('birds')}>Birds</button>
      <button onClick={() => setChannel('rain')}>Rain</button>
    </>
  );
}
## quiz fullName comes from first and last. Where do you work it out?
+ While rendering: const fullName = first + ' ' + last
- In a useEffect that calls setFullName
- In a ref
- In useLayoutEffect
= An effect would render twice and show an old name for a moment. Values that come from other values need no effect and no state.
## bug This page asks the server without end. Which line is to blame?
function User({ id }) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    load(id).then(setUser);
>>   });
  return <p>{user?.name}</p>;
}
= The list is missing, so the effect runs after every render, sets state, renders again and so on. Write }, [id]);.
## task
Write \`App\` with a text input for the station name (it starts as \`Pine FM\`). An effect keeps \`document.title\` equal to \`On air: \` and the name. Show the name in an \`h2\` too.
The effect must run only when the name changes.
A button \`Volume\` only counts up in a \`p\` like \`Volume 1\`. It must not run the effect. Log \`tuned\` inside the effect, so you can see when it runs.
## start
= import { useEffect, useState } from 'react';
= 
~ function App() {
~   const [name, setName] = useState('Pine FM');
~   const [volume, setVolume] = useState(0);
~ 
~   return (
~     <>
~       <h2>{name}</h2>
~       <input aria-label="Station" value={name} onChange={e => setName(e.target.value)} />
~       <button onClick={() => setVolume(volume + 1)}>Volume</button>
~       <p>Volume {volume}</p>
~     </>
~   );
~ }
## done
import { useEffect, useState } from 'react';

function App() {
  const [name, setName] = useState('Pine FM');
  const [volume, setVolume] = useState(0);

  useEffect(() => {
    document.title = \`On air: \${name}\`;
    console.log('tuned');
  }, [name]);

  return (
    <>
      <h2>{name}</h2>
      <input aria-label="Station" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={() => setVolume(volume + 1)}>Volume</button>
      <p>Volume {volume}</p>
    </>
  );
}
## test the title starts right
await render(); eq(document.title, 'On air: Pine FM');
## test the title follows the name
await render(); await type('input', 'Owl FM'); eq(document.title, 'On air: Owl FM'); eq(text('h2'), 'Owl FM');
## test the volume does not run the effect
await render(); await click('Volume'); await click('Volume'); see('Volume 2'); eq(logs().filter(l => l === 'tuned').length, 1, 'Times the effect ran');
## hint
The title is outside React, so it belongs in an effect. Which value should make it run again?
## hint
\`useEffect(() => { document.title = ...; console.log('tuned'); }, [name]);\`
## why
The list [name] tells React to run the effect after the first render and after each new name. A new volume renders too, but the effect is skipped.

# Effect cleanup
Every visitor leaves a lamp burning. The forest is running out of oil.
## learn
An effect can return a **cleanup** function. React runs it before the effect runs again and when the component goes away.
Clear timers, remove listeners, close connections. Otherwise they pile up. That is a **memory leak**.
In development, **Strict Mode** starts each effect, cleans it up and starts it again. If that breaks something, your cleanup is missing.
A timer sees the values of the render that made it (a **stale closure**). Use \`setTime(t => t + 1)\` to get the latest.
\`useEffectEvent\` makes a function that always reads the latest values, for use inside an effect without adding them to the list.
## demo
import { useEffect, useState } from 'react';

function Clock() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => { clearInterval(id); console.log('timer stopped'); };
  }, []);
  return <p>{seconds} seconds</p>;
}

function App() {
  const [on, setOn] = useState(true);
  return (
    <>
      <button onClick={() => setOn(!on)}>{on ? 'Hide' : 'Show'} clock</button>
      {on && <Clock />}
    </>
  );
}
## bug The clock stops at 1. Which line is wrong?
useEffect(() => {
  const id = setInterval(() => {
>>     setSeconds(seconds + 1);
  }, 1000);
  return () => clearInterval(id);
}, []);
= The effect ran once, when seconds was 0, and its timer keeps that old value. So it sets 1 again and again. Write setSeconds(s => s + 1).
## quiz Why does React run my effect twice in development?
+ Strict Mode checks that your cleanup works
- It is a bug in React
- The list is wrong
- The component is too big
= Start, clean up, start again. With a correct cleanup nobody notices. It happens only in development.
## task
Write \`Lamp({ room })\`. While it is on the screen, it is registered with the forest: call \`forest.on(room)\` in an effect and \`forest.off(room)\` in the cleanup. When \`room\` changes, the old room goes off and the new one on.
It shows \`<p>Lamp in cave</p>\` for the room \`cave\`.
## file forest.js
export const forest = {
  burning: [],
  on(room) { this.burning = [...this.burning, room]; },
  off(room) { this.burning = this.burning.filter(r => r !== room); },
};
## start
= import { useEffect, useState } from 'react';
= import { forest } from './forest';
= 
~ function Lamp({ room }) {
~   useEffect(() => {
~     forest.on(room);
~   });
~   return <p>Lamp in {room}</p>;
~ }
~ 
~ function App() {
~   const [room, setRoom] = useState('cave');
~   return (
~     <>
~       <button onClick={() => setRoom('hut')}>Go to the hut</button>
~       <button onClick={() => setRoom(null)}>Leave</button>
~       {room && <Lamp room={room} />}
~     </>
~   );
~ }
## done
import { useEffect, useState } from 'react';
import { forest } from './forest';

function Lamp({ room }) {
  useEffect(() => {
    forest.on(room);
    return () => forest.off(room);
  }, [room]);
  return <p>Lamp in {room}</p>;
}

function App() {
  const [room, setRoom] = useState('cave');
  return (
    <>
      <button onClick={() => setRoom('hut')}>Go to the hut</button>
      <button onClick={() => setRoom(null)}>Leave</button>
      {room && <Lamp room={room} />}
    </>
  );
}
## test the lamp goes on
await render(React.createElement($('Lamp'), { room: 'cave' })); see('Lamp in cave'); eq($('forest').burning, ['cave']);
## test a new room turns the old lamp off
const L = $('Lamp'); function T() { const [r, s] = React.useState('cave'); return React.createElement('div', null, React.createElement('button', { onClick: () => s('hut') }, 'move'), React.createElement(L, { room: r })); } await render(React.createElement(T)); await click('move'); eq($('forest').burning, ['hut']);
## test leaving turns it off
await render(React.createElement($('Lamp'), { room: 'cave' })); await unmount(); eq($('forest').burning, []);
## test it does not start again on every render
const L = $('Lamp'), f = $('forest'); let n = 0; const on = f.on; f.on = function (r) { n++; on.call(this, r); }; function T() { const [k, s] = React.useState(0); return React.createElement('div', null, React.createElement('button', { onClick: () => s(k + 1) }, 'again'), React.createElement(L, { room: 'cave' })); } await render(React.createElement(T)); await click('again'); await click('again'); eq(n, 1, 'Times the lamp was lit');
## hint
Two things are missing: a way to turn the lamp off, and the list of values.
## hint
Return a function from the effect: \`return () => forest.off(room);\` and end with \`}, [room]);\`
## why
React runs the cleanup with the old room before it runs the effect with the new one, and once more when the component leaves.

# useContext
A message must reach the top of the tallest tree. Today every branch in between has to carry it.
## learn
Passing a prop through many components that do not need it is called **prop drilling**.
**Context** shares a value with everything below:
\`const Theme = createContext('light');\`
\`<Theme value="dark"> ... </Theme>\` offers it. Older code writes \`<Theme.Provider value="dark">\`.
\`const theme = useContext(Theme);\` reads the nearest one above.
When the value changes, every component that reads it renders again. So do not put fast-changing data for a big app into one context.
Often passing components as \`children\` already solves prop drilling.
## demo
import { createContext, useContext, useState } from 'react';

const Season = createContext('summer');

function Leaf() {
  const season = useContext(Season);
  return <p>The leaf is {season === 'summer' ? 'green' : 'red'}</p>;
}

function Tree() {
  return <div className="card"><Leaf /></div>;
}

function App() {
  const [season, setSeason] = useState('summer');
  return (
    <Season value={season}>
      <Tree />
      <button onClick={() => setSeason('autumn')}>Autumn</button>
    </Season>
  );
}
## quiz What does useContext give when there is no provider above?
+ The default value from createContext
- An error
- null
- The last value used
= createContext('light') sets that default. Many teams use null as default and throw a clear error in a custom hook.
## quiz Interview: when is context a bad choice?
+ For data that changes many times each second and is read in many places
- For the theme
- For the logged-in user
- For the language
= Every reader renders again on each change. For such data use a store that lets each component subscribe to just its part.
## task
Make the language available everywhere. Create the context \`Language\` with the default \`en\`.
\`Greeting\` reads it and shows \`<p>Hello</p>\` for \`en\` and \`<p>Hola</p>\` for \`es\`. \`Page\` only shows \`<Greeting />\` and gets no props.
\`App\` holds the language in state, provides it, shows \`Page\`, and has a button \`Change\` that switches between the two.
## start
= import { createContext, useContext, useState } from 'react';
= 
~ // create the context here
~ 
~ function Greeting() {
~   return <p>Hello</p>;
~ }
~ 
~ function Page() {
~   return <Greeting />;
~ }
~ 
~ function App() {
~   const [language, setLanguage] = useState('en');
~   return (
~     <>
~       <Page />
~       <button onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}>Change</button>
~     </>
~   );
~ }
## done
import { createContext, useContext, useState } from 'react';

const Language = createContext('en');

function Greeting() {
  const language = useContext(Language);
  return <p>{language === 'es' ? 'Hola' : 'Hello'}</p>;
}

function Page() {
  return <Greeting />;
}

function App() {
  const [language, setLanguage] = useState('en');
  return (
    <Language value={language}>
      <Page />
      <button onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}>Change</button>
    </Language>
  );
}
## test Change switches the greeting
await render(); see('Hello'); await click('Change'); see('Hola'); await click('Change'); see('Hello');
## test Greeting works alone with the default
await render(React.createElement($('Greeting'))); see('Hello');
## test Greeting reads the nearest provider
const L = $('Language'); await render(React.createElement(L.Provider ?? L, { value: 'es' }, React.createElement($('Page')))); see('Hola');
## hint
Three steps: create it, provide it around Page, read it in Greeting.
## hint
\`const Language = createContext('en');\`, then \`<Language value={language}>\` in App, then \`useContext(Language)\` in Greeting.
## why
Page knows nothing about the language. Greeting takes it straight from the nearest provider above.

# Custom hooks
Every tree house copied the same forty lines of code. One mistake, forty repairs.
## learn
A **custom hook** is your own function whose name starts with \`use\` and that calls other hooks. It shares **logic**, not state: each component that calls it gets its own state.
\`function useToggle(start = false) { const [on, setOn] = useState(start); return [on, () => setOn(o => !o)]; }\`
Return an array when names are chosen by the user of the hook, or an object when there are many values.
\`useDebugValue(value)\` shows a label for your hook in React DevTools.
Common interview hooks: \`useToggle\`, \`useLocalStorage\`, \`usePrevious\`, \`useDebounce\`, \`useFetch\`, \`useOnClickOutside\`.
## demo
import { useState } from 'react';

function useToggle(start = false) {
  const [on, setOn] = useState(start);
  const toggle = () => setOn(o => !o);
  return [on, toggle];
}

function App() {
  const [lamp, toggleLamp] = useToggle();
  const [door, toggleDoor] = useToggle(true);
  return (
    <>
      <button onClick={toggleLamp}>Lamp {lamp ? 'on' : 'off'}</button>
      <button onClick={toggleDoor}>Door {door ? 'open' : 'closed'}</button>
    </>
  );
}
## quiz Two components call useToggle(). Do they share the state?
+ No, each call has its own state
- Yes, always
- Only when they are siblings
- Only in Strict Mode
= A custom hook shares the code. To share the state, lift it up, use context or use a store.
## quiz Why must the name start with \`use\`?
+ So React's tools can check the rules of hooks
- Because JavaScript needs it
- To make it faster
- To export it
= The linter uses the name to know that the function calls hooks, and warns when you call it in the wrong place.
## task
Write the hook \`useSaved(key, start)\`. It works like useState, but it remembers the value in \`storage\` (from \`storage.js\`).
It returns \`[value, setValue]\`. It starts with the saved value if there is one, otherwise with \`start\`. Every change is saved. Use \`JSON.stringify\` and \`JSON.parse\`, so numbers stay numbers.
The App is ready.
## file storage.js
// Works like localStorage, which this locked frame may not use.
const kept = new Map();
export const storage = {
  getItem: key => kept.get(key) ?? null,
  setItem: (key, text) => { kept.set(key, String(text)); },
};
## start
= import { useEffect, useState } from 'react';
= import { storage } from './storage';
= 
~ function useSaved(key, start) {
~   const [value, setValue] = useState(start);
~   return [value, setValue];
~ }
= // Write useSaved above this line.
= 
= function App() {
=   const [acorns, setAcorns] = useSaved('acorns', 0);
=   return <button onClick={() => setAcorns(acorns + 1)}>Acorns: {acorns}</button>;
= }
## done
import { useEffect, useState } from 'react';
import { storage } from './storage';

function useSaved(key, start) {
  const [value, setValue] = useState(() => {
    const saved = storage.getItem(key);
    return saved === null ? start : JSON.parse(saved);
  });

  useEffect(() => {
    storage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function App() {
  const [acorns, setAcorns] = useSaved('acorns', 0);
  return <button onClick={() => setAcorns(acorns + 1)}>Acorns: {acorns}</button>;
}
## test it starts with the start value and changes
await render(); see('Acorns: 0'); await click('button'); see('Acorns: 1');
## test the value is saved
await render(); await click('button'); await click('button'); eq($('storage').getItem('acorns'), '2');
## test it comes back after the component left
await render(); await click('button'); await unmount(); await render(); see('Acorns: 1');
## test a saved number stays a number
$('storage').setItem('acorns', '7'); await render(); see('Acorns: 7'); await click('button'); see('Acorns: 8');
## hint
Two jobs: read the saved value once at the start, and save it after each change.
## hint
Give useState a function, so it reads only once: \`useState(() => { ... })\`. Save in \`useEffect(..., [key, value])\`.
## why
The function in useState runs only for the first render. The effect keeps the storage in step with the state, and any component can now reuse both.

# Rules of hooks
A broken bridge appears only when it rains. Nobody can cross safely.
## learn
React has no names for your hooks. It knows them only by the **order** of the calls. The order must be the same in every render.
So call hooks only **at the top level** of a component or a custom hook: not inside \`if\`, loops, nested functions, or after an early \`return\`.
Put the condition **inside** the hook instead: \`useEffect(() => { if (open) ... }, [open])\`.
The only exception is \`use\`, which reads a promise or a context and may be called in an \`if\`.
\`useId()\` gives a unique ID to connect a label and an input. It is not for list keys.
## demo
import { useId, useState } from 'react';

function Field({ label }) {
  const id = useId();
  const [value, setValue] = useState('');
  return (
    <p>
      <label htmlFor={id}>{label}</label>
      <input id={id} value={value} onChange={e => setValue(e.target.value)} />
    </p>
  );
}

function App() {
  return (<><Field label="Name" /><Field label="Tree" /></>);
}
## bug Which line breaks the rules of hooks?
function Bridge({ rain }) {
  const [safe, setSafe] = useState(true);
  if (rain) {
>>     useEffect(() => { check(); }, []);
  }
  return <p>{safe ? 'Go' : 'Wait'}</p>;
}
= The effect is called only when it rains, so the order of hooks changes between renders. Move the if inside the effect.
## quiz Interview: why can hooks not be called inside a loop?
+ React matches hooks by their call order, and a loop can change it
- Loops are too slow
- Hooks return only once
- JavaScript forbids it
= React stores the hooks of a component in a list. If the number or order changes, the values end up in the wrong places.
## task
\`Bridge\` breaks the rules in two places: a hook after an early return, and a hook inside an \`if\`. Repair it without changing what it shows.
Closed: \`<p>Closed</p>\`. Open: the number of people and a button \`Cross\`. When \`rain\` is true, log \`slippery\` in an effect.
## start
= import { useEffect, useState } from 'react';
= 
= function App() {
=   const [open, setOpen] = useState(false);
=   return (
=     <>
=       <button onClick={() => setOpen(!open)}>Switch</button>
=       <Bridge open={open} rain={open} />
=     </>
=   );
= }
= 
= // Repair Bridge.
= function Bridge({ open, rain }) {
=   if (!open) return <p>Closed</p>;
=   const [people, setPeople] = useState(0);
=   if (rain) {
=     useEffect(() => { console.log('slippery'); }, []);
=   }
=   return (
=     <>
=       <p>{people} crossed</p>
=       <button onClick={() => setPeople(people + 1)}>Cross</button>
=     </>
=   );
= }
## done
import { useEffect, useState } from 'react';

function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(!open)}>Switch</button>
      <Bridge open={open} rain={open} />
    </>
  );
}

// Repair Bridge.
function Bridge({ open, rain }) {
  const [people, setPeople] = useState(0);

  useEffect(() => {
    if (rain) console.log('slippery');
  }, [rain]);

  if (!open) return <p>Closed</p>;
  return (
    <>
      <p>{people} crossed</p>
      <button onClick={() => setPeople(people + 1)}>Cross</button>
    </>
  );
}
## test opening and closing does not crash
await render(); see('Closed'); await click('Switch'); see('0 crossed'); await click('Switch'); see('Closed');
## test people can cross
await render(); await click('Switch'); await click('Cross'); see('1 crossed');
## test rain is logged, dry weather is not
await render(React.createElement($('Bridge'), { open: true, rain: false })); eq(logs().includes('slippery'), false); await render(React.createElement($('Bridge'), { open: true, rain: true })); eq(logs().includes('slippery'), true);
## test the hooks come before the early return
const b = src.slice(src.indexOf('function Bridge')); ok(b.lastIndexOf('useEffect(') < b.indexOf('return <p>Closed') || b.indexOf('return <p>Closed') < 0, 'Call every hook before the early return.');
## hint
All hooks go to the very top of the component, before any return.
## hint
Move useState and useEffect up. Inside the effect write \`if (rain) console.log('slippery');\` and use \`[rain]\` as the list.
## why
Now both hooks run in every render, in the same order. The conditions still exist, but inside the hook or after it.

# Timer and theme switcher
The forest festival needs a timer that everyone can see, by day and by night.
## learn
This boss level joins refs, effects with cleanup, context and a custom hook.
Think about who owns what. The timer logic goes into a custom hook. The theme is needed in many places, so it goes into context.
A test cannot wait for real seconds, so your hook takes the length of one tick in milliseconds.
## demo
import { useEffect, useState } from 'react';

function App() {
  const [running, setRunning] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setN(x => x + 1), 300);
    return () => clearInterval(id);
  }, [running]);
  return <button onClick={() => setRunning(!running)}>{running ? 'Stop' : 'Start'} ({n})</button>;
}
## quiz The timer runs only while \`running\` is true. Where does that condition go?
+ Inside the effect, with running in the list
- Around the useEffect call
- In the cleanup only
- In a second component
= Hooks cannot sit in an if. Inside the effect, leave early when it is not running.
## quiz What happens without clearInterval in the cleanup?
+ Every start adds one more timer, so it counts faster and faster
- Nothing
- React stops the timer itself
- The page reloads
= Old timers keep running. This is a memory leak, and a very common bug.
## task
Write the hook \`useTimer(tick)\`. It returns \`{ time, running, start, stop, reset }\`. While it runs, \`time\` grows by 1 every \`tick\` milliseconds. \`reset\` stops it and sets the time to 0.
Create the context \`Theme\` (default \`light\`).
\`Clock({ tick = 1000 })\` shows a \`div\` with the class \`card\` or \`card dark\` from the context, the time in a \`p\`, and the buttons \`Start\`, \`Stop\` and \`Reset\`.
\`App\` provides the theme, shows \`<Clock />\` and has a button \`Theme\` that switches between \`light\` and \`dark\`.
## start
= import { createContext, useContext, useEffect, useState } from 'react';
= 
~ const Theme = createContext('light');
~ 
~ function useTimer(tick) {
~   const [time, setTime] = useState(0);
~   const [running, setRunning] = useState(false);
~   // the effect goes here
~   return { time, running };
~ }
~ 
~ function Clock({ tick = 1000 }) {
~   const { time } = useTimer(tick);
~   return (
~     <div className="card">
~       <p>{time}</p>
~     </div>
~   );
~ }
~ 
~ function App() {
~   return <Clock />;
~ }
## done
import { createContext, useContext, useEffect, useState } from 'react';

const Theme = createContext('light');

function useTimer(tick) {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTime(t => t + 1), tick);
    return () => clearInterval(id);
  }, [running, tick]);

  return {
    time,
    running,
    start: () => setRunning(true),
    stop: () => setRunning(false),
    reset: () => { setRunning(false); setTime(0); },
  };
}

function Clock({ tick = 1000 }) {
  const theme = useContext(Theme);
  const timer = useTimer(tick);
  return (
    <div className={theme === 'dark' ? 'card dark' : 'card'}>
      <p>{timer.time}</p>
      <button onClick={timer.start}>Start</button>
      <button onClick={timer.stop}>Stop</button>
      <button onClick={timer.reset}>Reset</button>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState('light');
  return (
    <Theme value={theme}>
      <Clock />
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Theme</button>
    </Theme>
  );
}
## test Start makes the time grow
await render(React.createElement($('Clock'), { tick: 15 })); eq(text('.card p'), '0'); await click('Start'); await until(() => Number(text('.card p')) >= 3, 'The time does not grow.');
## test Stop holds the time
await render(React.createElement($('Clock'), { tick: 15 })); await click('Start'); await until(() => Number(text('.card p')) >= 2); await click('Stop'); const t = text('.card p'); await wait(90); eq(text('.card p'), t);
## test Reset goes to 0 and stops
await render(React.createElement($('Clock'), { tick: 15 })); await click('Start'); await until(() => Number(text('.card p')) >= 2); await click('Reset'); await wait(80); eq(text('.card p'), '0');
## test pressing Start twice does not make it faster
const real = window.setInterval; let n = 0; window.setInterval = (...a) => { n++; return real(...a); }; try { await render(React.createElement($('Clock'), { tick: 1000 })); await click('Start'); await click('Start'); eq(n, 1, 'Timers started'); } finally { window.setInterval = real; }
## test no timer is left behind
const real = window.clearInterval; let n = 0; window.clearInterval = id => { n++; real(id); }; try { await render(React.createElement($('Clock'), { tick: 1000 })); await click('Start'); await unmount(); ok(n >= 1, 'Clear the timer in the cleanup.'); } finally { window.clearInterval = real; }
## test the theme reaches the clock
await render(); ok(!all('.dark').length, 'It should start light.'); await click('Theme'); ok(all('.card.dark').length === 1, 'The card needs the class dark.');
## hint
Do it in three parts: first the hook with a working Start, then the other buttons, then the theme.
## hint
In the effect: \`if (!running) return;\` then setInterval with \`setTime(t => t + 1)\`, then return the cleanup. The list is \`[running, tick]\`.
## why
The hook owns the timer and always cleans it up. The clock only shows it. The theme travels through context, so App passes no props to Clock.
`,"./worlds/4.md":`# Type Castle
topic: TypeScript
color: #7a4bb8

# Why types
The castle kitchen received a letter where it expected a chicken. Dinner is late.
## learn
**TypeScript** is JavaScript with types. It checks your code **before** it runs and shows mistakes while you type.
Write a type after a colon: \`function add(a: number, b: number): number\`.
Types disappear when the code runs. Browsers never see them. Vite only removes them, and the TypeScript compiler \`tsc\` does the checking.
Because types are gone at run time, data from a server still needs a real check.
In this world the real TypeScript compiler checks your code. Red lines are its messages.
## demo
function portions(guests: number, each: number): number {
  return guests * each;
}

console.log(portions(4, 2));
// Try portions('4', 2) in your own editor: TypeScript refuses it.
## quiz When does TypeScript find mistakes?
+ Before the code runs
- Only in the browser
- When the server answers
- After a crash
= The editor and tsc check the types. The running program is plain JavaScript without types.
## quiz Interview: does TypeScript protect you from wrong data from a server?
+ No, types are gone at run time, so you must check the data
- Yes, always
- Yes, when you use interfaces
- Only in strict mode
= as User is a promise from you, not a check. Look at the data yourself or use a validation library such as Zod.
## task
Add types to \`serve(name, amount)\`. The name is text, the amount is a number, and the function returns text like \`3 x soup\`. Write the return type too.
## start
~ function serve(name, amount) {
~   return \`\${amount} x \${name}\`;
~ }
~ 
~ console.log(serve('soup', 3));
## done
function serve(name: string, amount: number): string {
  return \`\${amount} x \${name}\`;
}

console.log(serve('soup', 3));
## test it still works
eq($('serve')('soup', 3), '3 x soup');
## test the return type is written
ok(/serve\\s*\\([^)]*\\)\\s*:\\s*string|serve.*=\\s*\\([^)]*\\)\\s*:\\s*string/.test(src), 'Write : string after the brackets.');
## type a number as the name is refused
// @ts-expect-error
serve(5, 3);
## type text as the amount is refused
// @ts-expect-error
serve('soup', 'three');
## hint
A type comes after the name with a colon.
## hint
\`(name: string, amount: number): string\`
## why
Now TypeScript knows what goes in and what comes out. Swapping the two arguments is caught before anyone runs the code.

# Basic types
The treasury counts gold, names and locked doors, all in one messy pile.
## learn
The basic types are \`string\`, \`number\` and \`boolean\`. A list is \`string[]\` or \`Array<string>\`.
TypeScript often knows the type by itself (**inference**): \`const gold = 5\` is a number. Write types for function inputs and for things that start empty.
\`any\` switches all checks off. Avoid it. \`unknown\` is the safe choice: you must check the value before you use it.
Check with \`typeof value === 'string'\`. After that, TypeScript knows the type inside the \`if\`. This is called **narrowing**.
A fixed pair or triple is a **tuple**: \`[string, number]\`.
## demo
const names: string[] = ['Ana', 'Bo'];
const door: [string, boolean] = ['North', true];

function describe(value: unknown): string {
  if (typeof value === 'string') return value.toUpperCase();
  if (typeof value === 'number') return value.toFixed(1);
  return 'something else';
}

console.log(names, door, describe('gold'), describe(3), describe(true));
## quiz Interview: what is the difference between \`any\` and \`unknown\`?
+ unknown forces you to check the value first, any allows everything
- They are the same
- any is safer
- unknown works only for text
= With any, mistakes pass silently. With unknown, TypeScript refuses every use until you have narrowed the type.
## gap The list holds only numbers.
const coins: ___ = [];
+ number[]
- number
- [number]
- array
= number[] is a list of any length. [number] is a tuple with exactly one number. An empty list needs a type, because TypeScript cannot guess it.
## task
Write \`total(coins: number[]): number\`, which adds all the coins.
Write \`toCoin(value: unknown): number\`. A number comes back as it is, text is turned into a number with \`Number(...)\`, and everything else gives 0. Do not use \`any\`.
## start
~ function total(coins) {
~   return 0;
~ }
~ 
~ function toCoin(value) {
~   return 0;
~ }
~ 
~ console.log(total([1, 2, 3]), toCoin('7'), toCoin(null));
## done
function total(coins: number[]): number {
  return coins.reduce((sum, coin) => sum + coin, 0);
}

function toCoin(value: unknown): number {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return Number(value);
  return 0;
}

console.log(total([1, 2, 3]), toCoin('7'), toCoin(null));
## test total adds the coins
eq($('total')([1, 2, 3]), 6); eq($('total')([]), 0);
## test toCoin handles every kind of value
const f = $('toCoin'); eq([f(4), f('7'), f(null), f({})], [4, 7, 0, 0]);
## test there is no any
ok(!/:\\s*any\\b|as any/.test(src), 'Use unknown and check the type.');
## type total refuses a list of text
// @ts-expect-error
total(['1', '2']);
## type toCoin accepts anything and gives a number
const a: number = toCoin({ x: 1 });
## hint
For toCoin, ask what type the value has before you use it.
## hint
\`if (typeof value === 'number') return value;\` and the same for 'string' with \`Number(value)\`. For total, use a loop or \`reduce\`.
## why
Inside each if, TypeScript knows the exact type. That is narrowing, and it works without any trust in the caller.

# Interfaces and unions
The castle guards let everyone in because "status" could be any word at all.
## learn
Describe an object with an \`interface\` or a \`type\`: \`interface Guard { name: string; age?: number }\`. The \`?\` marks something that may be missing.
A **union** is a choice: \`type Status = 'idle' | 'loading' | 'error'\`. A typing mistake is now an error.
Use a shared field to tell shapes apart. This is a **discriminated union**:
\`type Result = { status: 'ok'; data: string } | { status: 'error'; message: string }\`
Interfaces can be extended and merged. Types can also hold unions. Both are fine for props.
Useful helpers: \`Partial<T>\`, \`Pick<T, 'name'>\`, \`Omit<T, 'id'>\`, \`Record<string, number>\`.
## demo
type Result =
  | { status: 'ok'; gold: number }
  | { status: 'error'; message: string };

function show(result: Result): string {
  if (result.status === 'ok') return \`You get \${result.gold} gold\`;
  return \`Sorry: \${result.message}\`;
}

console.log(show({ status: 'ok', gold: 5 }));
console.log(show({ status: 'error', message: 'the vault is empty' }));
## quiz Interview: what can a type do that an interface cannot?
+ Hold a union such as 'a' | 'b'
- Describe an object
- Have optional fields
- Be exported
= An interface describes object shapes and can be merged or extended. A type can name anything, including unions and tuples.
## bug TypeScript refuses one line. Which one?
type Status = 'open' | 'closed';
let gate: Status = 'open';
gate = 'closed';
>> gate = 'opened';
= 'opened' is not one of the two allowed words. The union catches typing mistakes like this.
## task
Write an interface \`Guard\` with \`name\` (text), \`level\` (number) and an optional \`nickname\` (text).
Write a type \`Gate\`: either \`{ state: 'open'; guard: Guard }\` or \`{ state: 'locked'; reason: string }\`.
Write \`report(gate: Gate): string\`. For an open gate: \`Open, watched by Bo\` (use the nickname if there is one, otherwise the name). For a locked one: \`Locked: night\`.
## start
~ interface Guard {
~   name: string;
~ }
~ 
~ type Gate = { state: string };
~ 
~ function report(gate: Gate): string {
~   return gate.state;
~ }
~ 
~ console.log(report({ state: 'locked' }));
## done
interface Guard {
  name: string;
  level: number;
  nickname?: string;
}

type Gate =
  | { state: 'open'; guard: Guard }
  | { state: 'locked'; reason: string };

function report(gate: Gate): string {
  if (gate.state === 'open') return \`Open, watched by \${gate.guard.nickname ?? gate.guard.name}\`;
  return \`Locked: \${gate.reason}\`;
}

console.log(report({ state: 'locked', reason: 'night' }));
## test an open gate names the guard
eq($('report')({ state: 'open', guard: { name: 'Bo', level: 2 } }), 'Open, watched by Bo'); eq($('report')({ state: 'open', guard: { name: 'Bo', level: 2, nickname: 'Bear' } }), 'Open, watched by Bear');
## test a locked gate gives the reason
eq($('report')({ state: 'locked', reason: 'night' }), 'Locked: night');
## type nickname may be missing, level may not
const good: Guard = { name: 'Bo', level: 1 };
// @ts-expect-error
const bad: Guard = { name: 'Bo' };
## type an open gate needs a guard
// @ts-expect-error
report({ state: 'open' });
## type unknown states are refused
// @ts-expect-error
report({ state: 'broken', reason: 'x' });
## hint
The field \`state\` is the sign that tells the two shapes apart. Its type must be the exact word.
## hint
\`type Gate = { state: 'open'; guard: Guard } | { state: 'locked'; reason: string };\` and then \`if (gate.state === 'open')\`.
## why
After the check of state, TypeScript knows which shape it has. Asking a locked gate for its guard is now impossible.

# Typing props
The castle banners were hung upside down, because nobody wrote what a banner needs.
## learn
Describe the props and use the type in the brackets:
\`type Props = { title: string; big?: boolean; onClose: () => void; children?: React.ReactNode };\`
\`function Banner({ title, big = false }: Props) { ... }\`
\`React.ReactNode\` is anything React can show: text, elements, lists, null.
Function props: \`onPick: (id: number) => void\`.
To accept everything a normal button accepts: \`React.ComponentProps<'button'>\`.
Most teams do not use \`React.FC\`. A typed function is simpler.
## demo
type BannerProps = {
  title: string;
  color?: 'red' | 'blue';
  children?: React.ReactNode;
};

function Banner({ title, color = 'red', children }: BannerProps) {
  return (
    <div className="card" style={{ borderColor: color }}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

function App() {
  return <Banner title="Lions" color="blue"><p>Brave and loud</p></Banner>;
}
## gap The prop is a function that gets an id and returns nothing.
type Props = { onPick: ___ };
+ (id: number) => void
- function(id)
- Function
- void(id: number)
= Write the inputs, an arrow, and what comes back. void means the result is not used.
## quiz Which type fits \`children\`?
+ React.ReactNode
- string
- JSX
- HTMLElement
= ReactNode covers text, elements, lists, null and more. JSX.Element would refuse plain text.
## task
Type the props of \`Shield\`: \`name\` is text, \`size\` is only \`'small'\` or \`'large'\` and may be missing (then \`'small'\`), \`onPick\` is a function that gets the name, and \`children\` may be anything React can show.
It shows a \`div\` with class \`card\`, a \`p\` like \`Lion (small)\`, the children, and a button \`Pick\` that calls \`onPick(name)\`.
## start
~ type ShieldProps = {};
~ 
~ function Shield({}: ShieldProps) {
~   return <div className="card"></div>;
~ }
~ 
~ function App() {
~   return <Shield />;
~ }
## done
type ShieldProps = {
  name: string;
  size?: 'small' | 'large';
  onPick: (name: string) => void;
  children?: React.ReactNode;
};

function Shield({ name, size = 'small', onPick, children }: ShieldProps) {
  return (
    <div className="card">
      <p>{name} ({size})</p>
      {children}
      <button onClick={() => onPick(name)}>Pick</button>
    </div>
  );
}

function App() {
  return (
    <Shield name="Lion" onPick={name => console.log(name)}>
      <i>For the brave</i>
    </Shield>
  );
}
## test it shows the name, size and children
await render(React.createElement($('Shield'), { name: 'Lion', onPick() {} }, 'inside')); see('Lion (small)', 'inside'); await render(React.createElement($('Shield'), { name: 'Owl', size: 'large', onPick() {} })); see('Owl (large)');
## test Pick sends the name
const got = []; await render(React.createElement($('Shield'), { name: 'Lion', onPick: n => got.push(n) })); await click('Pick'); eq(got, ['Lion']);
## type a missing name is refused
// @ts-expect-error
<Shield onPick={() => {}} />;
## type a wrong size is refused
// @ts-expect-error
<Shield name="A" size="huge" onPick={() => {}} />;
## type onPick gets text, and children can be a list
<Shield name="A" onPick={n => n.toUpperCase()}>{['a', 1, null]}</Shield>;
## hint
Go through the props one by one: text, a choice of two words, a function, anything React can show.
## hint
\`size?: 'small' | 'large'; onPick: (name: string) => void; children?: React.ReactNode;\`
## why
The type is now the manual of Shield. The editor offers the two sizes, and a missing name is flagged at once.

# Typing hooks and events
The castle bell rings, but nobody knows who pulled the rope.
## learn
\`useState(0)\` needs no type, React works it out. Write one when the state starts empty: \`useState<User | null>(null)\` or \`useState<string[]>([])\`.
A DOM ref: \`useRef<HTMLInputElement>(null)\`, and then \`ref.current?.focus()\`.
Events: \`React.ChangeEvent<HTMLInputElement>\`, \`React.MouseEvent<HTMLButtonElement>\`, \`React.KeyboardEvent\`.
When you write the handler directly in the JSX, the event has its type already.
Reducer actions are a perfect use for a discriminated union.
## demo
import { useRef, useState } from 'react';

type Knight = { name: string };

function App() {
  const [knight, setKnight] = useState<Knight | null>(null);
  const box = useRef<HTMLInputElement>(null);

  function change(event: React.ChangeEvent<HTMLInputElement>) {
    setKnight(event.target.value ? { name: event.target.value } : null);
  }

  return (
    <>
      <input ref={box} aria-label="Name" onChange={change} />
      <button onClick={() => box.current?.focus()}>Focus</button>
      <p>{knight ? \`Sir \${knight.name}\` : 'Nobody'}</p>
    </>
  );
}
## bug TypeScript complains on one line. Which one is the real mistake?
type User = { name: string };
function App() {
>>   const [user, setUser] = useState(null);
  const login = () => setUser({ name: 'Ana' });
  return <p onClick={login}>{user?.name}</p>;
}
= From null alone TypeScript can only guess the type null, so a user never fits. Write useState<User | null>(null).
## gap Type the ref for a text input.
const box = useRef<___>(null);
+ HTMLInputElement
- Input
- string
- HTMLElement[]
= Each tag has its own DOM type: HTMLInputElement, HTMLDivElement, HTMLButtonElement and so on.
## task
Type the guest book. The state \`guests\` is a list of \`Guest\` (\`{ id: number; name: string }\`), and \`chosen\` is a \`Guest\` or \`null\`.
Write \`change\` as a named function with the right event type. \`Add\` adds the guest, clears the input and puts the cursor back with a typed ref. A click on a guest's button chooses it, and the \`p\` shows \`Chosen: Ana\` or \`Chosen: nobody\`.
## start
= import { useRef, useState } from 'react';
= 
~ type Guest = { id: number; name: string };
~ 
~ function App() {
~   const [guests, setGuests] = useState([]);
~   const [chosen, setChosen] = useState(null);
~   const [name, setName] = useState('');
~   const box = useRef(null);
~ 
~   function change(event) {
~     setName(event.target.value);
~   }
~ 
~   function add() {
~     setGuests([...guests, { id: guests.length + 1, name }]);
~   }
~ 
~   return (
~     <>
~       <input ref={box} aria-label="Guest" value={name} onChange={change} />
~       <button onClick={add}>Add</button>
~       <p>Chosen: nobody</p>
~     </>
~   );
~ }
## done
import { useRef, useState } from 'react';

type Guest = { id: number; name: string };

function App() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [chosen, setChosen] = useState<Guest | null>(null);
  const [name, setName] = useState('');
  const box = useRef<HTMLInputElement>(null);

  function change(event: React.ChangeEvent<HTMLInputElement>) {
    setName(event.target.value);
  }

  function add() {
    setGuests([...guests, { id: guests.length + 1, name }]);
    setName('');
    box.current?.focus();
  }

  return (
    <>
      <input ref={box} aria-label="Guest" value={name} onChange={change} />
      <button onClick={add}>Add</button>
      {guests.map(guest => (
        <button key={guest.id} onClick={() => setChosen(guest)}>{guest.name}</button>
      ))}
      <p>Chosen: {chosen?.name ?? 'nobody'}</p>
    </>
  );
}
## test guests can be added and chosen
await render(); see('Chosen: nobody'); await type('input', 'Ana'); await click('Add'); eq(q('input').value, ''); await click('Ana'); see('Chosen: Ana');
## test the cursor goes back into the input
await render(); await type('input', 'Bo'); await click('Add'); ok(focused() === q('input'), 'Focus the input after adding.');
## test the event is typed
ok(/ChangeEvent<HTMLInputElement>/.test(src), 'Use React.ChangeEvent<HTMLInputElement>.'); ok(!/:\\s*any\\b/.test(src), 'No any, please.');
## typed
## hint
State that starts empty needs its type in angle brackets.
## hint
\`useState<Guest[]>([])\`, \`useState<Guest | null>(null)\`, \`useRef<HTMLInputElement>(null)\` and \`box.current?.focus()\`.
## why
The angle brackets tell TypeScript what will come later. The question mark in box.current?.focus() covers the time before the input exists.

# Generics
The castle has a chest for swords, a chest for books and a chest for bread, and three keys that do the same.
## learn
A **generic** is a type with a blank to fill in later. \`function first<T>(items: T[]): T | undefined\` works for every kind of item and still knows the exact type.
\`useState<User>\` is a generic call. You fill the blank with User.
Components can be generic too: \`function List<T>({ items, render }: { items: T[]; render: (item: T) => React.ReactNode })\`.
Limit the blank with \`extends\`: \`<T extends { id: number }>\` accepts only things with an id.
\`keyof T\` is a union of the field names of T.
## demo
function last<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

type Props<T> = { items: T[]; render: (item: T) => React.ReactNode };

function Row<T>({ items, render }: Props<T>) {
  return <div className="row">{items.map((item, i) => <span key={i}>{render(item)}</span>)}</div>;
}

function App() {
  console.log(last([1, 2, 3])?.toFixed(1), last(['a', 'b'])?.toUpperCase());
  return <Row items={[{ name: 'Sword' }, { name: 'Shield' }]} render={x => <b>{x.name}</b>} />;
}
## quiz Why is \`<T>(x: T) => T\` better than \`(x: any) => any\`?
+ The result keeps the exact type of the input
- It runs faster
- It needs less code
- any is not allowed in React
= With any you lose every check after the call. With T, TypeScript remembers that text in means text out.
## gap Accept only items that have an id.
function find<T ___ { id: number }>(items: T[], id: number)
+ extends
- implements
- is
- of
= extends sets a rule for the blank: whatever T is, it must have an id that is a number.
## task
Write \`findById(items, id)\` as a generic function for items that have an \`id: number\`. It returns the item or \`undefined\`.
Write a generic component \`Chest({ items, label, onOpen })\`. \`label\` turns an item into text. It shows a \`ul\` with one button for each item, and a click calls \`onOpen(item)\`. Use the \`id\` as key.
## start
~ function findById(items: any[], id: number): any {
~   return undefined;
~ }
~ 
~ function Chest({ items, label, onOpen }: any) {
~   return <ul></ul>;
~ }
~ 
~ const books = [{ id: 1, title: 'Maps' }, { id: 2, title: 'Stars' }];
~ 
~ function App() {
~   return <Chest items={books} label={(b: any) => b.title} onOpen={(b: any) => console.log(b.title)} />;
~ }
## done
function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find(item => item.id === id);
}

type ChestProps<T> = {
  items: T[];
  label: (item: T) => string;
  onOpen: (item: T) => void;
};

function Chest<T extends { id: number }>({ items, label, onOpen }: ChestProps<T>) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          <button onClick={() => onOpen(item)}>{label(item)}</button>
        </li>
      ))}
    </ul>
  );
}

const books = [{ id: 1, title: 'Maps' }, { id: 2, title: 'Stars' }];

function App() {
  return <Chest items={books} label={b => b.title} onOpen={b => console.log(b.title)} />;
}
## test findById finds the item
eq($('findById')([{ id: 1, a: 'x' }, { id: 2, a: 'y' }], 2), { id: 2, a: 'y' }); eq($('findById')([], 1), undefined);
## test Chest shows and opens the items
const got = []; await render(React.createElement($('Chest'), { items: [{ id: 7, n: 'Axe' }], label: i => i.n, onOpen: i => got.push(i.id) })); await click('Axe'); eq(got, [7]);
## type the exact type comes back
const s = findById([{ id: 1, name: 'x' }], 1);
s?.name.toUpperCase();
// @ts-expect-error
s?.price;
## type items without an id are refused
// @ts-expect-error
findById([{ name: 'x' }], 1);
## type label knows its item
<Chest items={[{ id: 1, w: 5 }]} label={i => i.w.toFixed(1)} onOpen={() => {}} />;
// @ts-expect-error
<Chest items={[{ id: 1, w: 5 }]} label={i => i.nothing} onOpen={() => {}} />;
## hint
Replace each any with a blank called T, and say that T must have an id.
## hint
\`function findById<T extends { id: number }>(items: T[], id: number): T | undefined\`. For Chest, write \`type ChestProps<T> = { items: T[]; label: (item: T) => string; onOpen: (item: T) => void }\`.
## why
One chest now works for books, swords and bread, and TypeScript still knows what is inside. That is the whole idea of generics.

# Typed to-do app
The king wants the to-do app from State City, but this time no mistake may enter the castle.
## learn
This boss level puts types on a real app: a data type, a discriminated union for the actions, typed props and typed events.
Start with the data. Good types for the data make the rest easy.
To be sure that a switch handles every action, end it with \`const never: never = action;\`. TypeScript then complains when you forget one.
## demo
type Action = { type: 'add'; text: string } | { type: 'clear' };

function reducer(state: string[], action: Action): string[] {
  switch (action.type) {
    case 'add': return [...state, action.text];
    case 'clear': return [];
  }
}

console.log(reducer(['a'], { type: 'add', text: 'b' }));
console.log(reducer(['a'], { type: 'clear' }));
## quiz Why is a union of action objects better than \`{ type: string; payload?: any }\`?
+ Each action has exactly its own fields, and typing mistakes are caught
- It is shorter
- React needs it
- It runs faster
= With the union, TypeScript knows that 'add' has a text and 'remove' has an id. A forgotten or wrong field is an error.
## quiz What does \`Omit<Todo, 'id'>\` give you?
+ Todo without the field id
- Only the id
- Todo with an optional id
- An error
= Omit removes fields, Pick keeps only some, Partial makes all optional.
## task
Types: \`Todo\` (\`id: number\`, \`text: string\`, \`done: boolean\`) and \`Action\` with \`add\` (\`text\`), \`toggle\` (\`id\`) and \`remove\` (\`id\`).
Write \`reducer(state: Todo[], action: Action): Todo[]\`. A new item gets an id one higher than the highest one.
Write \`Item({ todo, dispatch })\` with typed props: an \`li\` with a checkbox, the text and a button \`Remove\`.
\`App\` uses \`useReducer\`, a form with an input and a button \`Add\`, and a \`ul\` of Items.
## start
= import { useReducer, useState } from 'react';
= 
~ type Todo = { id: number; text: string; done: boolean };
~ type Action = { type: 'add'; text: string };
~ 
~ function reducer(state: Todo[], action: Action): Todo[] {
~   return state;
~ }
~ 
~ function App() {
~   const [todos, dispatch] = useReducer(reducer, []);
~   const [text, setText] = useState('');
~   return (
~     <form>
~       <input aria-label="New item" value={text} onChange={e => setText(e.target.value)} />
~       <button>Add</button>
~     </form>
~   );
~ }
## done
import { useReducer, useState } from 'react';

type Todo = { id: number; text: string; done: boolean };
type Action =
  | { type: 'add'; text: string }
  | { type: 'toggle'; id: number }
  | { type: 'remove'; id: number };

function reducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'add':
      return [...state, { id: Math.max(0, ...state.map(t => t.id)) + 1, text: action.text, done: false }];
    case 'toggle':
      return state.map(t => (t.id === action.id ? { ...t, done: !t.done } : t));
    case 'remove':
      return state.filter(t => t.id !== action.id);
  }
}

type ItemProps = { todo: Todo; dispatch: React.Dispatch<Action> };

function Item({ todo, dispatch }: ItemProps) {
  return (
    <li>
      <input
        type="checkbox"
        aria-label={todo.text}
        checked={todo.done}
        onChange={() => dispatch({ type: 'toggle', id: todo.id })}
      />
      <span className={todo.done ? 'done' : ''}>{todo.text}</span>{' '}
      <button onClick={() => dispatch({ type: 'remove', id: todo.id })}>Remove</button>
    </li>
  );
}

function App() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [text, setText] = useState('');

  return (
    <>
      <form
        onSubmit={event => {
          event.preventDefault();
          if (!text.trim()) return;
          dispatch({ type: 'add', text });
          setText('');
        }}
      >
        <input aria-label="New item" value={text} onChange={e => setText(e.target.value)} />
        <button>Add</button>
      </form>
      <ul>
        {todos.map(todo => <Item key={todo.id} todo={todo} dispatch={dispatch} />)}
      </ul>
    </>
  );
}
## test the reducer adds, toggles and removes
const r = $('reducer'); let s = r([{ id: 4, text: 'a', done: false }], { type: 'add', text: 'b' }); eq(s[1], { id: 5, text: 'b', done: false }); s = r(s, { type: 'toggle', id: 4 }); eq(s[0].done, true); eq(r(s, { type: 'remove', id: 4 }).map(t => t.id), [5]); eq(r([], { type: 'add', text: 'x' })[0].id, 1);
## test the app works
await render(); await type('form input', 'Guard'); await submit(); await type('form input', 'Feast'); await submit(); eq(all('li').length, 2); await click(q('li input')); ok(q('li input').checked, 'The checkbox should be on.'); await click('Remove'); eq(all('li').length, 1); see('Feast');
## type unknown actions are refused
// @ts-expect-error
reducer([], { type: 'explode' });
## type each action needs its own field
// @ts-expect-error
reducer([], { type: 'toggle' });
// @ts-expect-error
reducer([], { type: 'add', id: 1 });
## type Item needs a real to-do
// @ts-expect-error
<Item todo={{ id: 'x', text: 'a', done: false }} dispatch={() => {}} />;
## hint
Write the types first. Each action is its own small object type, joined with |.
## hint
\`type Action = { type: 'add'; text: string } | { type: 'toggle'; id: number } | { type: 'remove'; id: number };\` The type of dispatch is \`React.Dispatch<Action>\`.
## why
The union says exactly what can happen, so the reducer and every button are checked against it. There is no way to send a wrong action.
`,"./worlds/5.md":`# Speed Track
topic: Performance
color: #b8264a

# How rendering works
One car on the track moves, and all the others are repainted too. The painters are tired.
## learn
A component renders when its own state changes, when its **parent renders**, or when a context it reads changes.
React works in two steps. **Render**: call the components and compare the result. **Commit**: change the DOM where it differs. So a render does not always change the page.
Behind this is **Fiber**, React's internal tree. It lets React split the work and pause it.
Two free ways to render less, without any memo:
Move state **down** into the small component that needs it.
Pass slow parts as **children**. They were created by the parent above, so they do not render again.
## demo
import { useState } from 'react';

function Crowd() {
  console.log('Crowd renders');
  return <p>1000 people</p>;
}

function Track({ children }) {
  const [laps, setLaps] = useState(0);
  return (
    <>
      <button onClick={() => setLaps(laps + 1)}>Laps: {laps}</button>
      {children}
    </>
  );
}

function App() {
  return <Track><Crowd /></Track>;
}
## quiz A parent renders again. What happens to its child without memo?
+ The child renders too, even with the same props
- The child renders only if its props changed
- Nothing
- The child loses its state
= By default React renders everything below. That is usually fast enough. The DOM changes only where the result differs.
## quiz Interview: what is the difference between render and commit?
+ Render works out what should change, commit changes the DOM
- They are two names for the same thing
- Commit comes before render
- Render paints the pixels
= Rendering is only calling functions and comparing. In the commit, React touches the page. After that the browser paints.
## task
\`Crowd\` is slow. It logs \`Crowd renders\` each time. Now it renders on every key press.
Change the code so that typing does not render \`Crowd\` again. Do not use \`memo\`. Hint: only the search needs the text.
## start
= import { useState } from 'react';
= 
= function Crowd() {
=   console.log('Crowd renders');
=   return <p>1000 people</p>;
= }
= 
= // Change the code below this line.
= function App() {
=   const [text, setText] = useState('');
=   return (
=     <>
=       <input aria-label="Search" value={text} onChange={e => setText(e.target.value)} />
=       <p>Looking for: {text}</p>
=       <Crowd />
=     </>
=   );
= }
## done
import { useState } from 'react';

function Crowd() {
  console.log('Crowd renders');
  return <p>1000 people</p>;
}

// Change the code below this line.
function Search() {
  const [text, setText] = useState('');
  return (
    <>
      <input aria-label="Search" value={text} onChange={e => setText(e.target.value)} />
      <p>Looking for: {text}</p>
    </>
  );
}

function App() {
  return (
    <>
      <Search />
      <Crowd />
    </>
  );
}
## test the search still works
await render(); await type('input', 'red car'); see('Looking for: red car', '1000 people');
## test typing does not render the crowd
await render(); const n = logs().length; await type('input', 'a'); await type('input', 'ab'); await type('input', 'abc'); eq(logs().length, n, 'Crowd renders'); see('Looking for: abc');
## test there is no memo
ok(!/memo/i.test(src), 'This time, move the state instead of using memo.');
## hint
Who needs the text? Only the input and the line under it.
## hint
Make a component \`Search\` with the state, the input and the paragraph. App then shows \`<Search />\` and \`<Crowd />\`.
## why
The state now lives in Search, so only Search renders on a key press. App and Crowd have nothing to do.

# memo
The scoreboard has 200 rows. One score changes, and all 200 are written again.
## learn
\`const Row = memo(function Row(props) { ... })\` skips the render when all props are the same as last time.
The check is **shallow**: each prop is compared with \`Object.is\`. Numbers and text compare by value. Objects, arrays and functions compare by identity, so a new \`{}\` is always different.
memo does not stop renders from the component's own state or from context.
Use it for components that render often, with the same props, and are slow. Measure first. memo has a cost too.
## demo
import { memo, useState } from 'react';

const Row = memo(function Row({ name, score }) {
  console.log('Row', name);
  return <p>{name}: {score}</p>;
});

function App() {
  const [ana, setAna] = useState(0);
  return (
    <>
      <button onClick={() => setAna(ana + 1)}>Point for Ana</button>
      <Row name="Ana" score={ana} />
      <Row name="Bo" score={5} />
    </>
  );
}
## bug Row uses memo, but it still renders every time. Which line is the reason?
const Row = memo(({ car }) => <p>{car.name}</p>);
function App() {
  const [n, setN] = useState(0);
  return (
    <div onClick={() => setN(n + 1)}>
>>       <Row car={{ name: 'Red' }} />
    </div>
  );
}
= The braces make a new object in every render, so the prop is never the same. Keep the object outside, or pass the name as text.
## quiz What does memo compare?
+ Each prop with Object.is
- The HTML
- All props deeply
- The state
= A deep check could be slower than rendering. That is why objects need a stable identity to work with memo.
## task
Each \`Row\` logs its name when it renders. Change the code so that a click on \`Point for Ana\` renders only Ana's row.
Look closely at the props that \`App\` passes.
## start
= import { memo, useState } from 'react';
= 
= const start = [
=   { id: 1, name: 'Ana', score: 0 },
=   { id: 2, name: 'Bo', score: 3 },
=   { id: 3, name: 'Cy', score: 5 },
= ];
= 
= // Change Row, and the way App uses it.
= function Row({ data }) {
=   console.log(\`Row \${data.name}\`);
=   return <li>{data.name}: {data.score}</li>;
= }
= 
= function App() {
=   const [rows, setRows] = useState(start);
=   const point = () => setRows(rows.map(r => (r.id === 1 ? { ...r, score: r.score + 1 } : r)));
=   return (
=     <>
=       <button onClick={point}>Point for Ana</button>
=       <ul>
=         {rows.map(r => <Row key={r.id} data={{ name: r.name, score: r.score }} />)}
=       </ul>
=     </>
=   );
= }
## done
import { memo, useState } from 'react';

const start = [
  { id: 1, name: 'Ana', score: 0 },
  { id: 2, name: 'Bo', score: 3 },
  { id: 3, name: 'Cy', score: 5 },
];

// Change Row, and the way App uses it.
const Row = memo(function Row({ name, score }) {
  console.log(\`Row \${name}\`);
  return <li>{name}: {score}</li>;
});

function App() {
  const [rows, setRows] = useState(start);
  const point = () => setRows(rows.map(r => (r.id === 1 ? { ...r, score: r.score + 1 } : r)));
  return (
    <>
      <button onClick={point}>Point for Ana</button>
      <ul>
        {rows.map(r => <Row key={r.id} name={r.name} score={r.score} />)}
      </ul>
    </>
  );
}
## test all rows are shown and Ana gets her point
await render(); await click('Point for Ana'); eq(all('li').map(e => e.textContent), ['Ana: 1', 'Bo: 3', 'Cy: 5']);
## test only Ana's row renders again
await render(); const n = logs().length; await click('Point for Ana'); eq(logs().slice(n), ['Row Ana']);
## hint
memo alone is not enough here. What does App create anew for every row?
## hint
Wrap Row in memo and pass plain values: \`<Row name={r.name} score={r.score} />\`. Passing the row object \`data={r}\` works too.
## why
Text and numbers compare by value. Bo's name and score are the same as before, so memo skips his row.

# useMemo
The race computer sorts ten thousand lap times again whenever someone changes the colour of the sign.
## learn
\`const sorted = useMemo(() => slowSort(laps), [laps]);\` keeps a result and works it out again only when a value in the list changes.
Two good reasons: the work is really slow, or the result is an object or array that goes to a \`memo\` component or into an effect's list.
Do not wrap everything. Most calculations take less than a millisecond.
The function must be pure. React may throw the kept value away, so your code must also work without useMemo.
## demo
import { useMemo, useState } from 'react';

function sum(limit) {
  console.log('working...');
  let total = 0;
  for (let i = 0; i <= limit; i++) total += i;
  return total;
}

function App() {
  const [limit, setLimit] = useState(1000);
  const [red, setRed] = useState(false);
  const total = useMemo(() => sum(limit), [limit]);
  return (
    <>
      <p style={{ color: red ? 'crimson' : 'inherit' }}>Total: {total}</p>
      <button onClick={() => setLimit(limit + 1000)}>More</button>
      <button onClick={() => setRed(!red)}>Colour</button>
    </>
  );
}
## gap When should the list be sorted again?
useMemo(() => sortBy(cars, key), [___])
+ cars, key
- cars
- key
- sortBy()
= Every value from the component that the calculation uses belongs in the list. Without key, a new sort order would be ignored.
## quiz Interview: what is the difference between useMemo and memo?
+ useMemo keeps a value, memo skips the render of a component
- They are the same
- memo is for functions only
- useMemo is only for numbers
= useMemo is a hook inside a component. memo wraps a component from the outside.
## task
\`fastest(laps)\` is slow and logs \`sorting\`. Use \`useMemo\` so that it runs only when \`laps\` change, not when the sign's colour changes.
## start
= import { useMemo, useState } from 'react';
= 
= function fastest(laps) {
=   console.log('sorting');
=   return laps.toSorted((a, b) => a - b)[0];
= }
= 
= // Change App.
= function App() {
=   const [laps, setLaps] = useState([62, 58, 71]);
=   const [night, setNight] = useState(false);
=   const best = fastest(laps);
=   return (
=     <div className={night ? 'dark' : 'card'}>
=       <p>Best lap: {best}</p>
=       <button onClick={() => setLaps([...laps, 50])}>New lap</button>
=       <button onClick={() => setNight(!night)}>Night</button>
=     </div>
=   );
= }
## done
import { useMemo, useState } from 'react';

function fastest(laps) {
  console.log('sorting');
  return laps.toSorted((a, b) => a - b)[0];
}

// Change App.
function App() {
  const [laps, setLaps] = useState([62, 58, 71]);
  const [night, setNight] = useState(false);
  const best = useMemo(() => fastest(laps), [laps]);
  return (
    <div className={night ? 'dark' : 'card'}>
      <p>Best lap: {best}</p>
      <button onClick={() => setLaps([...laps, 50])}>New lap</button>
      <button onClick={() => setNight(!night)}>Night</button>
    </div>
  );
}
## test a new lap updates the best time
await render(); see('Best lap: 58'); await click('New lap'); see('Best lap: 50');
## test the colour does not sort again
await render(); const n = logs().length; await click('Night'); await click('Night'); eq(logs().length, n, 'Times it sorted'); ok(all('.card').length === 1);
## hint
Which value decides the result of fastest? Only that one goes into the list.
## hint
\`const best = useMemo(() => fastest(laps), [laps]);\`
## why
night is not in the list, so a new colour uses the kept result. A new lap makes a new array, so the work is done again.

# useCallback
The pit crew gets a "new" radio every second. It is the same radio in a new box.
## learn
A function made inside a component is new in every render. For a \`memo\` child that is a changed prop.
\`const save = useCallback(id => { ... }, [deps]);\` keeps the same function until a value in the list changes. It is \`useMemo\` for functions.
It helps only when somebody compares the function: a \`memo\` child, or the list of an effect.
With the function form of the setter, \`setCars(cars => ...)\`, you often need no values in the list at all.
## demo
import { memo, useCallback, useState } from 'react';

const Button = memo(function Button({ onClick, children }) {
  console.log('Button renders:', children);
  return <button onClick={onClick}>{children}</button>;
});

function App() {
  const [n, setN] = useState(0);
  const add = useCallback(() => setN(x => x + 1), []);
  return (
    <>
      <p>{n}</p>
      <Button onClick={add}>With useCallback</Button>
      <Button onClick={() => setN(x => x + 1)}>Without</Button>
    </>
  );
}
## bug The button always shows 0 in the console. Which line is wrong?
const [n, setN] = useState(0);
const show = useCallback(() => {
  console.log(n);
>> }, []);
= The function was made in the first render and keeps n = 0 from there. This is a stale closure. Put n in the list.
## quiz useCallback without a memo child or an effect that uses the function gives you...
+ Nothing but extra code
- Faster clicks
- Fewer DOM elements
- Safer code
= The function is still created in every render and then thrown away. Only a comparison somewhere makes useCallback useful.
## task
\`Car\` uses \`memo\`, but every car renders on each click. Use \`useCallback\` in \`App\` so that \`Fuel Red\` renders only the red car. Do not change \`Car\`.
## start
= import { memo, useCallback, useState } from 'react';
= 
= const Car = memo(function Car({ name, fuel, onFuel }) {
=   console.log(\`Car \${name}\`);
=   return <p>{name}: {fuel} <button onClick={() => onFuel(name)}>Fuel {name}</button></p>;
= });
= 
= // Change App.
= function App() {
=   const [cars, setCars] = useState({ Red: 1, Blue: 1, Green: 1 });
= 
=   function addFuel(name) {
=     setCars({ ...cars, [name]: cars[name] + 1 });
=   }
= 
=   return (
=     <>
=       {Object.keys(cars).map(name => (
=         <Car key={name} name={name} fuel={cars[name]} onFuel={addFuel} />
=       ))}
=     </>
=   );
= }
## done
import { memo, useCallback, useState } from 'react';

const Car = memo(function Car({ name, fuel, onFuel }) {
  console.log(\`Car \${name}\`);
  return <p>{name}: {fuel} <button onClick={() => onFuel(name)}>Fuel {name}</button></p>;
});

// Change App.
function App() {
  const [cars, setCars] = useState({ Red: 1, Blue: 1, Green: 1 });

  const addFuel = useCallback(name => {
    setCars(cars => ({ ...cars, [name]: cars[name] + 1 }));
  }, []);

  return (
    <>
      {Object.keys(cars).map(name => (
        <Car key={name} name={name} fuel={cars[name]} onFuel={addFuel} />
      ))}
    </>
  );
}
## test fuel is added to the right cars
await render(); await click('Fuel Red'); await click('Fuel Blue'); await click('Fuel Red'); see('Red: 3', 'Blue: 2', 'Green: 1');
## test only the clicked car renders
await render(); const n = logs().length; await click('Fuel Red'); eq(logs().slice(n), ['Car Red']);
## hint
addFuel must stay the same function. But it uses cars, which changes on every click. How can it get the latest cars without the list?
## hint
\`useCallback(name => { setCars(cars => ({ ...cars, [name]: cars[name] + 1 })); }, [])\`
## why
The setter hands you the latest cars, so the function needs nothing from the render. It never changes, and memo can skip the other cars.

# Lazy loading
Visitors wait at the gate until the whole stadium has been carried in, even the parts they never visit.
## learn
A build tool puts your code into **bundles**. A big bundle means a slow first visit.
**Code splitting** loads a part only when it is needed:
\`const Map = lazy(() => import('./Map'));\`
\`<Suspense fallback={<p>Loading...</p>}><Map /></Suspense>\` shows the fallback while the code arrives.
The file must have a **default export**. Call \`lazy\` outside your components.
Split by page first, then heavy parts such as charts and editors. For images use \`loading="lazy"\`. For very long lists use **virtualisation**: draw only the rows that can be seen.
## demo
import { lazy, Suspense, useState } from 'react';

const Slow = lazy(async () => {
  await new Promise(r => setTimeout(r, 900));
  return { default: () => <p>The big map is here</p> };
});

function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open the map</button>
      {open && <Suspense fallback={<p>Loading the map...</p>}><Slow /></Suspense>}
    </>
  );
}
## bug Which line makes the page load again and again?
function App() {
>>   const Chart = lazy(() => import('./Chart'));
  return (
    <Suspense fallback={<p>Wait</p>}>
      <Chart />
    </Suspense>
  );
}
= Inside App, every render makes a brand new component, so its state is lost and it loads again. Move the lazy line to the top of the file.
## quiz Interview: a list has 50 000 rows and scrolls badly. What helps most?
+ Virtualisation: put only the visible rows into the DOM
- useMemo around the list
- A bigger server
- More keys
= The DOM itself is the problem. Libraries such as TanStack Virtual draw about 20 rows and swap them while you scroll.
## task
\`Chart.jsx\` is heavy. Load it with \`lazy\` only after a click on \`Show chart\`. While it loads, show \`<p>Loading chart...</p>\`.
## file Chart.jsx
console.log('Chart code loaded');

export default function Chart() {
  return <p>Chart: 3, 5, 8</p>;
}
## start
~ import { useState } from 'react';
~ import Chart from './Chart';
~ 
~ function App() {
~   const [open, setOpen] = useState(false);
~   return (
~     <>
~       <button onClick={() => setOpen(true)}>Show chart</button>
~       {open && <Chart />}
~     </>
~   );
~ }
## done
import { lazy, Suspense, useState } from 'react';

const Chart = lazy(() => import('./Chart'));

function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Show chart</button>
      {open && (
        <Suspense fallback={<p>Loading chart...</p>}>
          <Chart />
        </Suspense>
      )}
    </>
  );
}
## test the chart code is not loaded at the start
await render(); ok(!logs().includes('Chart code loaded'), 'The code was loaded before the click.'); hide('Chart: 3');
## test the chart appears after the click
await render(); await click('Show chart'); await until(() => text().includes('Chart: 3, 5, 8'), 'The chart does not appear.');
## test there is a loading text
ok(/<Suspense\\s+fallback=/.test(src) && /Loading chart\\.\\.\\./.test(src), 'Give Suspense a fallback with the text Loading chart...');
## hint
A normal import at the top loads the file at once. You need the import that is a function.
## hint
\`const Chart = lazy(() => import('./Chart'));\` at the top of the file, and \`<Suspense fallback={...}>\` around \`<Chart />\`.
## why
import('./Chart') runs only when Chart is first shown. Until its code is there, Suspense shows the fallback.

# React Compiler and profiler
The track doctor says: do not guess where it hurts. Measure.
## learn
Always **measure first**. React DevTools has a **Profiler** tab that shows what rendered, why, and for how long.
In code, \`<Profiler id="Board" onRender={(id, phase, ms) => ...}>\` reports the same numbers. \`phase\` is \`mount\` or \`update\`.
The **React Compiler** is a build tool that adds memo, useMemo and useCallback for you. Its code must follow the rules: pure components and correct hooks. With it, you rarely write these three by hand.
You still need to know them, because old code is full of them, and interviewers ask.
Web pages are also judged by **Core Web Vitals**: LCP (how fast the main content appears), INP (how fast the page reacts) and CLS (how much things jump).
## demo
import { Profiler, useState } from 'react';

function Board({ n }) {
  return <p>Score {n}</p>;
}

function App() {
  const [n, setN] = useState(0);
  return (
    <>
      <Profiler id="Board" onRender={(id, phase, ms) => console.log(id, phase, \`\${ms.toFixed(1)} ms\`)}>
        <Board n={n} />
      </Profiler>
      <button onClick={() => setN(n + 1)}>Point</button>
    </>
  );
}
## quiz What does the React Compiler do?
+ It adds memoisation for you when the app is built
- It turns React into another language
- It checks the types
- It removes unused CSS
= It works at build time and skips work whose inputs have not changed, much like memo, useMemo and useCallback written by hand.
## quiz An app feels slow. What do you do first?
+ Record it with the Profiler
- Add memo to every component
- Rewrite it
- Remove all effects
= Measure first. Often one slow component or one state in the wrong place is the whole problem.
## task
Write \`Meter({ id, children, onSlow })\`. It wraps the children in a \`Profiler\`.
It logs \`Board: mount\` for the first render and \`Board: update\` for later ones, where \`Board\` is the id. When a render takes 5 milliseconds or more, it calls \`onSlow(id)\`.
\`App\` shows a Meter with the id \`Board\` around a counter button.
## start
= import { Profiler, useState } from 'react';
= 
~ function Meter({ id, children, onSlow }) {
~   return children;
~ }
~ 
~ function Counter() {
~   const [n, setN] = useState(0);
~   return <button onClick={() => setN(n + 1)}>Count {n}</button>;
~ }
~ 
~ function App() {
~   return <Meter id="Board" onSlow={id => console.log(id, 'is slow')}><Counter /></Meter>;
~ }
## done
import { Profiler, useState } from 'react';

function Meter({ id, children, onSlow }) {
  function report(id, phase, milliseconds) {
    console.log(\`\${id}: \${phase}\`);
    if (milliseconds >= 5) onSlow(id);
  }
  return <Profiler id={id} onRender={report}>{children}</Profiler>;
}

function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>Count {n}</button>;
}

function App() {
  return <Meter id="Board" onSlow={id => console.log(id, 'is slow')}><Counter /></Meter>;
}
## test the first render and updates are logged
await render(); eq(logs()[0], 'Board: mount'); await click('button'); ok(logs().includes('Board: update'), 'Log Board: update after a click.');
## test slow renders are reported
const slow = []; const Slow = () => { const t = performance.now(); while (performance.now() - t < 12) { } return 'slow'; }; await render(React.createElement($('Meter'), { id: 'Map', onSlow: i => slow.push(i) }, React.createElement(Slow))); eq(slow, ['Map']);
## test fast renders are not
const slow = []; await render(React.createElement($('Meter'), { id: 'Dot', onSlow: i => slow.push(i) }, 'dot')); eq(slow, []);
## hint
Profiler gives your function the id, the phase and the time, in this order.
## hint
\`<Profiler id={id} onRender={report}>{children}</Profiler>\` and in report check \`if (milliseconds >= 5) onSlow(id);\`
## why
The Profiler measures everything inside it. Your function turns the numbers into a log and a warning.

# Speed up a slow dashboard
Race day. The dashboard freezes with every key press, and the public is watching.
## learn
In this boss level the app works, but it does far too much. Find each reason and fix it.
A good order: measure, move state down, keep props the same, then memoise what is still slow.
Every fix must keep the app working exactly as before.
## demo
import { memo, useState } from 'react';

const Heavy = memo(function Heavy({ list }) {
  console.log('Heavy renders');
  return <p>{list.length} items</p>;
});

const list = [1, 2, 3];

function App() {
  const [n, setN] = useState(0);
  return (<><button onClick={() => setN(n + 1)}>{n}</button><Heavy list={list} /></>);
}
## quiz The same array is passed to a memo child. Which one stays the same between renders?
+ A useMemo result with an unchanged list
- items.filter(...) while rendering
- [...items]
- [] in the JSX
= filter, spread and [] make a new array every time. useMemo gives back the kept one.
## quiz What is wrong with adding memo everywhere?
+ Every check costs a little, and the code is harder to read
- It breaks the state
- It is forbidden
- It makes the bundle huge
= Comparing props is work too, and one new object in the props makes the check useless. Measure and use it where it helps.
## task
Make these true without changing what the user sees:
Typing in the note box renders no \`Driver\` and does not run \`rank\`.
\`Cheer\` for one driver renders only that \`Driver\`.
\`rank\` (it logs \`ranking\`) runs only when the drivers change.
## start
= import { memo, useCallback, useMemo, useState } from 'react';
= 
= const start = [
=   { id: 1, name: 'Ana', points: 12 },
=   { id: 2, name: 'Bo', points: 30 },
=   { id: 3, name: 'Cy', points: 21 },
= ];
= 
= function rank(drivers) {
=   console.log('ranking');
=   return drivers.toSorted((a, b) => b.points - a.points);
= }
= 
= // Speed up everything below. It must look and work the same.
= function Driver({ driver, onCheer }) {
=   console.log(\`Driver \${driver.name}\`);
=   return <li>{driver.name}: {driver.points} <button onClick={() => onCheer(driver.id)}>Cheer {driver.name}</button></li>;
= }
= 
= function App() {
=   const [drivers, setDrivers] = useState(start);
=   const [note, setNote] = useState('');
=   const sorted = rank(drivers);
= 
=   function cheer(id) {
=     setDrivers(drivers.map(d => (d.id === id ? { ...d, points: d.points + 1 } : d)));
=   }
= 
=   return (
=     <>
=       <input aria-label="Note" value={note} onChange={e => setNote(e.target.value)} />
=       <p>Note: {note}</p>
=       <ul>
=         {sorted.map(d => <Driver key={d.id} driver={{ ...d }} onCheer={cheer} />)}
=       </ul>
=     </>
=   );
= }
## done
import { memo, useCallback, useMemo, useState } from 'react';

const start = [
  { id: 1, name: 'Ana', points: 12 },
  { id: 2, name: 'Bo', points: 30 },
  { id: 3, name: 'Cy', points: 21 },
];

function rank(drivers) {
  console.log('ranking');
  return drivers.toSorted((a, b) => b.points - a.points);
}

// Speed up everything below. It must look and work the same.
const Driver = memo(function Driver({ driver, onCheer }) {
  console.log(\`Driver \${driver.name}\`);
  return <li>{driver.name}: {driver.points} <button onClick={() => onCheer(driver.id)}>Cheer {driver.name}</button></li>;
});

function Note() {
  const [note, setNote] = useState('');
  return (
    <>
      <input aria-label="Note" value={note} onChange={e => setNote(e.target.value)} />
      <p>Note: {note}</p>
    </>
  );
}

function App() {
  const [drivers, setDrivers] = useState(start);
  const sorted = useMemo(() => rank(drivers), [drivers]);

  const cheer = useCallback(id => {
    setDrivers(drivers => drivers.map(d => (d.id === id ? { ...d, points: d.points + 1 } : d)));
  }, []);

  return (
    <>
      <Note />
      <ul>
        {sorted.map(d => <Driver key={d.id} driver={d} onCheer={cheer} />)}
      </ul>
    </>
  );
}
## test it still shows the ranking
await render(); eq(all('li').map(e => e.textContent.split(' ').slice(0, 2).join(' ')), ['Bo: 30', 'Cy: 21', 'Ana: 12']);
## test the note works and costs nothing
await render(); const n = logs().length; await type('input', 'rain'); see('Note: rain'); eq(logs().slice(n), []);
## test Cheer renders only one driver
await render(); const n = logs().length; await click('Cheer Cy'); see('Cy: 22'); eq(logs().slice(n), ['ranking', 'Driver Cy']);
## test cheering twice counts twice
await render(); await click('Cheer Ana'); await click('Cheer Ana'); see('Ana: 14');
## hint
There are four problems: the note's state is too high, Driver has no memo, the driver prop is a new object, and cheer is a new function.
## hint
Move the note into its own component. Use \`memo\` for Driver, pass \`driver={d}\`, \`useMemo\` for rank and \`useCallback\` with \`setDrivers(drivers => ...)\` for cheer.
## why
Each fix removes one reason to render. The note is on its own, the sorted list is kept, and unchanged drivers keep the same object and the same function.
`,"./worlds/6.md":`# Data Harbour
topic: Data and forms
color: #0b6f9c

# Fetching data
Ships report by radio. Sometimes an old report arrives after a new one, and the board shows the wrong port.
## learn
\`const res = await fetch(url)\` asks a server. \`await res.json()\` reads the answer.
\`fetch\` fails only when the network fails. For an answer like 404 you must check \`res.ok\` yourself.
Load data for the screen in an effect with the right list. An effect cannot be \`async\` itself, so write an async function inside it.
**Race condition**: the user switches quickly, and a slow old answer replaces the new one. Stop the old request in the cleanup with an \`AbortController\`, or ignore its answer.
Real apps mostly use a library such as **TanStack Query** or a framework. It also handles caching, retries and loading twice.
## demo
import { useEffect, useState } from 'react';
import { fetch } from './api';

function App() {
  const [ships, setShips] = useState([]);
  useEffect(() => {
    let ignore = false;
    async function load() {
      const res = await fetch('/ships/north');
      const data = await res.json();
      if (!ignore) setShips(data);
    }
    load();
    return () => { ignore = true; };
  }, []);
  return <p>{ships.length ? ships.join(', ') : 'Listening...'}</p>;
}
## bug The server answers 404, but no error is shown. Which line is wrong?
async function load() {
  try {
    const res = await fetch('/ships/nowhere');
>>     setShips(await res.json());
  } catch {
    setError('Could not load');
  }
}
= fetch does not throw for 404 or 500. Check first: if (!res.ok) throw new Error(res.status).
## quiz Interview: what is a race condition in an effect that loads data?
+ An older request finishes last and overwrites the newer answer
- Two components have the same name
- The server is too fast
- An effect without a list
= Answers do not always arrive in the order you asked. The cleanup must stop or ignore the old request.
## task
\`App\` has the buttons \`North\` and \`South\` and starts with north. It loads \`/ships/north\` or \`/ships/south\` with \`fetch\` from \`./api\` and shows the names in a \`ul\`.
North answers slowly and South quickly. Clicking South at once must never end with the ships of North.
## file api.js
// A small imitation of a server. It understands signal, ok, status and json().
const data = { '/ships/north': ['Aurora', 'Polar'], '/ships/south': ['Coral', 'Palm'] };
const speed = { '/ships/north': 150, '/ships/south': 30 };

export async function fetch(url, { signal } = {}) {
  await new Promise((go, stop) => {
    const id = setTimeout(go, speed[url] ?? 30);
    signal?.addEventListener('abort', () => {
      clearTimeout(id);
      stop(new DOMException('Stopped', 'AbortError'));
    });
  });
  return { ok: url in data, status: url in data ? 200 : 404, json: async () => data[url] };
}
## start
= import { useEffect, useState } from 'react';
= import { fetch } from './api';
= 
~ function App() {
~   const [port, setPort] = useState('north');
~   const [ships, setShips] = useState([]);
~ 
~   useEffect(() => {
~     async function load() {
~       const res = await fetch(\`/ships/\${port}\`);
~       setShips(await res.json());
~     }
~     load();
~     // something is missing here
~   }, [port]);
~ 
~   return (
~     <>
~       <button onClick={() => setPort('north')}>North</button>
~       <button onClick={() => setPort('south')}>South</button>
~       <ul>{ships.map(s => <li key={s}>{s}</li>)}</ul>
~     </>
~   );
~ }
## done
import { useEffect, useState } from 'react';
import { fetch } from './api';

function App() {
  const [port, setPort] = useState('north');
  const [ships, setShips] = useState([]);

  useEffect(() => {
    const control = new AbortController();
    async function load() {
      try {
        const res = await fetch(\`/ships/\${port}\`, { signal: control.signal });
        setShips(await res.json());
      } catch (error) {
        if (error.name !== 'AbortError') throw error;
      }
    }
    load();
    return () => control.abort();
  }, [port]);

  return (
    <>
      <button onClick={() => setPort('north')}>North</button>
      <button onClick={() => setPort('south')}>South</button>
      <ul>{ships.map(s => <li key={s}>{s}</li>)}</ul>
    </>
  );
}
## test the ships of the north are loaded
await render(); await until(() => text('ul') === 'AuroraPolar', 'The northern ships do not appear.');
## test South loads its own ships
await render(); await until(() => text('ul').includes('Aurora')); await click('South'); await until(() => text('ul') === 'CoralPalm', 'The southern ships do not appear.');
## test a slow old answer never wins
await render(); await click('South'); await until(() => text('ul') === 'CoralPalm'); await wait(200); eq(text('ul'), 'CoralPalm', 'After the slow answer arrived');
## hint
When port changes, the old request is still on its way. What runs before an effect starts again?
## hint
Make \`const control = new AbortController();\`, pass \`{ signal: control.signal }\` to fetch, return \`() => control.abort()\`, and catch the error named \`AbortError\`. A simple \`let ignore = false\` flag works too.
## why
The cleanup stops the request for the old port. Its answer never arrives, so it cannot replace the new ships.

# Loading and error states
The fog is thick. Sailors stare at an empty screen and do not know if anything is happening.
## learn
A screen with data has at least four faces: **loading**, **error**, **empty** and **ready**. Users should always know which one it is.
Three separate true/false states can disagree. One \`status\` text cannot: \`'loading' | 'error' | 'ready'\`.
Give people a way out of an error: a button to try again.
\`role="alert"\` makes screen readers read an error aloud.
## demo
import { useState } from 'react';

function Screen({ status }) {
  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'error') return <p role="alert">The radio is broken</p>;
  return <p>All ships are fine</p>;
}

function App() {
  const [status, setStatus] = useState('loading');
  return (
    <>
      {['loading', 'error', 'ready'].map(s => <button key={s} onClick={() => setStatus(s)}>{s}</button>)}
      <Screen status={status} />
    </>
  );
}
## quiz Why is one \`status\` better than isLoading, isError and isReady?
+ Impossible mixes such as loading and error together cannot happen
- It needs less memory
- React allows only one state
- It loads faster
= Three booleans have eight mixes, and most make no sense. One status has only the valid ones.
## order Put the lines of a safe load function in order.
async function load() {
  setStatus('loading');
  try {
    const res = await fetch('/ships');
    if (!res.ok) throw new Error('Bad answer');
    setShips(await res.json());
    setStatus('ready');
  } catch {
    setStatus('error');
  }
}
= Say that you are loading, ask, check the answer, read it, and only then say ready. Any failure on the way jumps to catch.
## task
Load \`/cargo\` with \`fetch\` from \`./api\` when \`App\` appears.
While loading: \`<p>Loading...</p>\`. On failure (also when \`res.ok\` is false): a \`p\` with \`role="alert"\` and the text \`Could not load the cargo\`, and a button \`Try again\` that loads once more.
When it worked: a \`ul\` with the cargo, or \`<p>No cargo</p>\` when the list is empty.
## file api.js
// next holds the answers that come one after the other. The last one stays.
export const server = { next: ['fail', ['Tea', 'Silk']], calls: 0 };

export async function fetch(url) {
  server.calls++;
  await new Promise(go => setTimeout(go, 40));
  const answer = server.next.length > 1 ? server.next.shift() : server.next[0];
  if (answer === 'offline') throw new TypeError('Failed to fetch');
  return { ok: answer !== 'fail', status: answer === 'fail' ? 500 : 200, json: async () => answer };
}
## start
= import { useEffect, useState } from 'react';
= import { fetch } from './api';
= 
~ function App() {
~   const [status, setStatus] = useState('loading');
~   const [cargo, setCargo] = useState([]);
~ 
~   async function load() {
~     setStatus('loading');
~     const res = await fetch('/cargo');
~     setCargo(await res.json());
~     setStatus('ready');
~   }
~ 
~   useEffect(() => { load(); }, []);
~ 
~   return <p>{status}</p>;
~ }
## done
import { useEffect, useState } from 'react';
import { fetch } from './api';

function App() {
  const [status, setStatus] = useState('loading');
  const [cargo, setCargo] = useState([]);

  async function load() {
    setStatus('loading');
    try {
      const res = await fetch('/cargo');
      if (!res.ok) throw new Error(\`Status \${res.status}\`);
      setCargo(await res.json());
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }

  useEffect(() => { load(); }, []);

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'error') {
    return (
      <>
        <p role="alert">Could not load the cargo</p>
        <button onClick={load}>Try again</button>
      </>
    );
  }
  if (cargo.length === 0) return <p>No cargo</p>;
  return <ul>{cargo.map(c => <li key={c}>{c}</li>)}</ul>;
}
## test it shows Loading... first
await render(); eq(text(), 'Loading...');
## test an answer like 500 shows the error
await render(); await until(() => all('[role=alert]').length, 'No element with role="alert" appears.'); eq(text('[role=alert]'), 'Could not load the cargo');
## test a broken network shows the error
await render(); $('server').next = ['offline']; await until(() => all('[role=alert]').length || text('ul')); $('server').next = ['offline']; await click('Try again'); see('Loading...'); await until(() => all('[role=alert]').length, 'A broken network should show the error too.');
## test Try again loads the cargo
await render(); await until(() => all('[role=alert]').length); await click('Try again'); see('Loading...'); await until(() => text().includes('Silk'), 'The cargo does not appear.'); eq(all('li').length, 2); eq(all('[role=alert]').length, 0);
## test an empty list says No cargo
await render(); $('server').next = [[]]; await until(() => text() === 'No cargo' || all('[role=alert]').length); if (all('[role=alert]').length) await click('Try again'); await until(() => text() === 'No cargo', 'An empty list should show No cargo.');
## hint
Two things can go wrong: fetch throws, or the answer is not ok. Send both to the same catch.
## hint
Inside \`try\`: \`if (!res.ok) throw new Error();\`. In \`catch\`: \`setStatus('error')\`. Then use early returns, one for each status.
## why
Throwing for a bad answer lets one catch handle every failure. One status decides which face the screen shows.

# Suspense and use
Every dock has its own waiting sign. One sign for the whole pier would be enough.
## learn
\`use(promise)\` reads a promise while rendering. Until it is ready, React shows the \`fallback\` of the nearest \`<Suspense>\` above.
If the promise fails, the nearest **error boundary** above shows its message.
So the component itself has no loading code at all.
Important: do not create the promise while rendering, or it starts again each time. Create it in an event, keep it in state, or get it from a library, a framework or a server component.
\`use\` can also read context, and it is allowed inside an \`if\`.
## demo
import { Suspense, use, useState } from 'react';

const ask = name => new Promise(go => setTimeout(() => go(\`\${name} is on its way\`), 700));

function Report({ promise }) {
  return <p>{use(promise)}</p>;
}

function App() {
  const [promise, setPromise] = useState(() => ask('Aurora'));
  return (
    <>
      <button onClick={() => setPromise(ask('Coral'))}>Ask Coral</button>
      <Suspense fallback={<p>Calling...</p>}>
        <Report promise={promise} />
      </Suspense>
    </>
  );
}
## bug This stays on "Loading" forever. Which line is wrong?
function Ship() {
>>   const ship = use(getShip(1));
  return <p>{ship.name}</p>;
}
= Every render makes a new promise, so React waits again and again. Create the promise outside and pass it in.
## quiz Who shows the loading text when a component calls use(promise)?
+ The nearest Suspense above it
- The component itself
- The browser
- The error boundary
= The component pauses, and Suspense shows its fallback. For a failed promise the error boundary steps in.
## task
Write \`Ship({ promise })\`. It reads the promise with \`use\` and shows \`<p>Aurora, 40 crates</p>\` (name and crates).
\`App\` keeps the promise in state and starts with \`getShip(1)\`. A button \`Next ship\` asks for \`getShip(2)\`. While waiting, show \`<p>Signal sent...</p>\`.
## file api.js
const ships = { 1: { name: 'Aurora', crates: 40 }, 2: { name: 'Coral', crates: 12 } };

export function getShip(id) {
  return new Promise(go => setTimeout(() => go(ships[id]), 60));
}
## start
= import { Suspense, use, useState } from 'react';
= import { getShip } from './api';
= 
~ function Ship({ promise }) {
~   return <p>?</p>;
~ }
~ 
~ function App() {
~   const [promise, setPromise] = useState(() => getShip(1));
~   return (
~     <>
~       <button>Next ship</button>
~       <Ship promise={promise} />
~     </>
~   );
~ }
## done
import { Suspense, use, useState } from 'react';
import { getShip } from './api';

function Ship({ promise }) {
  const ship = use(promise);
  return <p>{ship.name}, {ship.crates} crates</p>;
}

function App() {
  const [promise, setPromise] = useState(() => getShip(1));
  return (
    <>
      <button onClick={() => setPromise(getShip(2))}>Next ship</button>
      <Suspense fallback={<p>Signal sent...</p>}>
        <Ship promise={promise} />
      </Suspense>
    </>
  );
}
## test the waiting text comes first
await render(); see('Signal sent...');
## test then the ship appears
await render(); await until(() => text().includes('Aurora, 40 crates'), 'The first ship does not appear.');
## test Next ship loads the second one
await render(); await until(() => text().includes('Aurora')); await click('Next ship'); see('Signal sent...'); await until(() => text().includes('Coral, 12 crates'), 'The second ship does not appear.');
## test there is no effect
ok(!/useEffect/.test(src), 'With use and Suspense you need no effect here.');
## hint
Ship can read the promise as if the value were already there. Who shows something in the meantime?
## hint
\`const ship = use(promise);\` in Ship, and \`<Suspense fallback={<p>Signal sent...</p>}>\` around it in App.
## why
use pauses Ship until its promise is ready, and Suspense fills the gap. A click stores a new promise, and the same thing happens again.

# Form Actions
The harbour office fills in every form by hand, one state for every box.
## learn
Since React 19, \`<form action={save}>\` accepts a function. React calls it with the **FormData** of the form, stops the page reload for you, and clears the form when the action succeeds.
Read a field by its \`name\`: \`formData.get('ship')\`. The inputs need no state.
The function may be \`async\`. React treats it as an **Action** and follows it until it is finished.
Always check the data on the server too. Anyone can send anything to a server.
## demo
import { useState } from 'react';

function App() {
  const [last, setLast] = useState('nobody');
  function greet(formData) {
    setLast(formData.get('captain'));
  }
  return (
    <form action={greet}>
      <input name="captain" aria-label="Captain" defaultValue="Ana" />
      <button>Greet</button>
      <p>Welcome, {last}</p>
    </form>
  );
}
## gap Read the field \`<input name="port" />\`.
function save(formData) {
  const port = ___;
}
+ formData.get('port')
- formData.port
- formData['port']
- formData.value('port')
= FormData is not a plain object. Use get with the name of the input. Object.fromEntries(formData) turns it into an object.
## quiz What do you no longer need with a form action?
+ event.preventDefault() and a state for each input
- A submit button
- The name attributes
- A form tag
= React stops the reload and hands you the data. The names are now essential, because you read the fields by name.
## task
Write a form with an input named \`ship\`, a number input named \`crates\` and a button \`Log arrival\`.
Its action waits for \`saveArrival({ ship, crates })\` from \`./api\`, with crates as a number. Then it adds the result to a list. Each \`li\` shows text like \`Aurora: 40\`. Use no state for the inputs.
## file api.js
export const saved = [];

export async function saveArrival(arrival) {
  await new Promise(go => setTimeout(go, 40));
  saved.push(arrival);
  return { ...arrival, id: saved.length };
}
## start
= import { useState } from 'react';
= import { saveArrival } from './api';
= 
~ function App() {
~   const [arrivals, setArrivals] = useState([]);
~ 
~   async function log(formData) {
~     // read ship and crates, save them, add the result
~   }
~ 
~   return (
~     <>
~       <form>
~         <input name="ship" aria-label="Ship" />
~         <input name="crates" type="number" aria-label="Crates" />
~         <button>Log arrival</button>
~       </form>
~       <ul></ul>
~     </>
~   );
~ }
## done
import { useState } from 'react';
import { saveArrival } from './api';

function App() {
  const [arrivals, setArrivals] = useState([]);

  async function log(formData) {
    const arrival = await saveArrival({
      ship: formData.get('ship'),
      crates: Number(formData.get('crates')),
    });
    setArrivals(arrivals => [...arrivals, arrival]);
  }

  return (
    <>
      <form action={log}>
        <input name="ship" aria-label="Ship" />
        <input name="crates" type="number" aria-label="Crates" />
        <button>Log arrival</button>
      </form>
      <ul>
        {arrivals.map(a => <li key={a.id}>{a.ship}: {a.crates}</li>)}
      </ul>
    </>
  );
}
## test an arrival appears in the list
await render(); await type('[name=ship]', 'Aurora'); await type('[name=crates]', '40'); await submit(); await until(() => all('li').length === 1, 'The list stays empty.'); eq(text('li'), 'Aurora: 40');
## test crates are saved as a number
await render(); await type('[name=ship]', 'Coral'); await type('[name=crates]', '7'); await submit(); await until(() => all('li').length === 1); eq($('saved')[0], { ship: 'Coral', crates: 7 });
## test the form is empty again
await render(); await type('[name=ship]', 'Aurora'); await type('[name=crates]', '1'); await submit(); await until(() => all('li').length === 1); await until(() => q('[name=ship]').value === '', 'React clears the form after an action. Did you use action={...}?');
## test the inputs have no state
ok(!/onChange/.test(src), 'No onChange is needed here.');
## hint
Give the function to the form itself, not to the button.
## hint
\`<form action={log}>\`. In log: \`formData.get('ship')\` and \`Number(formData.get('crates'))\`, then \`await saveArrival(...)\` and setArrivals.
## why
React collects the fields, runs your async function and clears the form after it. Your code only says what to do with the data.

# useActionState and useFormStatus
Captains press the booking button five times because nothing seems to happen.
## learn
\`const [state, formAction, pending] = useActionState(book, start);\` joins a form action with its result.
The action gets the last state first: \`async function book(previous, formData) { return newState; }\`. What it returns becomes the new state.
\`pending\` is true while it runs.
\`useFormStatus()\` from \`react-dom\` tells a component **inside** the form if the form is being sent: \`const { pending } = useFormStatus();\`. It does not work in the same component that renders the \`<form>\`.
## demo
import { useActionState } from 'react';

async function count(previous, formData) {
  await new Promise(go => setTimeout(go, 700));
  return previous + Number(formData.get('boxes'));
}

function App() {
  const [total, action, pending] = useActionState(count, 0);
  return (
    <form action={action}>
      <input name="boxes" type="number" defaultValue="3" aria-label="Boxes" />
      <button disabled={pending}>{pending ? 'Counting...' : 'Add'}</button>
      <p>Total: {total}</p>
    </form>
  );
}
## bug pending is always false here. Which line is the reason?
function Form() {
>>   const { pending } = useFormStatus();
  return (
    <form action={save}>
      <button disabled={pending}>Save</button>
    </form>
  );
}
= useFormStatus looks for a form above the component. Here the form is inside it. Move the button into its own component.
## gap Complete the action for useActionState.
async function book(___) {
  return { message: \`Booked \${formData.get('dock')}\` };
}
+ previous, formData
- formData
- formData, previous
- event
= The first value is the last state, the second is the form's data. Forgetting the first one is the usual mistake.
## task
Write the action \`book(previous, formData)\`. With a \`captain\` name shorter than 2 letters it returns \`{ error: 'Name is too short' }\`. Otherwise it waits for \`reserve(name)\` from \`./api\` and returns \`{ message: 'Dock booked for Ana' }\`.
\`SendButton\` uses \`useFormStatus\`: normally \`Book\`, and while sending it is disabled and says \`Booking...\`.
\`App\` shows the form, the error in a \`p\` with \`role="alert"\`, or the message in a \`p\`.
## file api.js
export const reserved = [];

export async function reserve(name) {
  await new Promise(go => setTimeout(go, 80));
  reserved.push(name);
}
## start
= import { useActionState } from 'react';
= import { useFormStatus } from 'react-dom';
= import { reserve } from './api';
= 
~ async function book(previous, formData) {
~   return {};
~ }
~ 
~ function SendButton() {
~   return <button>Book</button>;
~ }
~ 
~ function App() {
~   const [state, action] = useActionState(book, {});
~   return (
~     <form action={action}>
~       <input name="captain" aria-label="Captain" />
~       <SendButton />
~     </form>
~   );
~ }
## done
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { reserve } from './api';

async function book(previous, formData) {
  const name = formData.get('captain').trim();
  if (name.length < 2) return { error: 'Name is too short' };
  await reserve(name);
  return { message: \`Dock booked for \${name}\` };
}

function SendButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? 'Booking...' : 'Book'}</button>;
}

function App() {
  const [state, action] = useActionState(book, {});
  return (
    <form action={action}>
      <input name="captain" aria-label="Captain" />
      <SendButton />
      {state.error && <p role="alert">{state.error}</p>}
      {state.message && <p>{state.message}</p>}
    </form>
  );
}
## test a good name is booked
await render(); await type('[name=captain]', 'Ana'); await submit(); await until(() => text().includes('Dock booked for Ana'), 'The message does not appear.'); eq($('reserved'), ['Ana']);
## test the button shows that it is working
await render(); await type('[name=captain]', 'Ana'); await submit(); ok(q('button').disabled, 'Disable the button while sending.'); eq(text('button'), 'Booking...'); await until(() => !q('button').disabled); eq(text('button'), 'Book');
## test a short name gives an error and books nothing
await render(); await type('[name=captain]', 'A'); await submit(); await until(() => all('[role=alert]').length, 'No error appears.'); eq(text('[role=alert]'), 'Name is too short'); eq($('reserved'), []);
## test the error goes away after a good try
await render(); await type('[name=captain]', 'A'); await submit(); await until(() => all('[role=alert]').length); await type('[name=captain]', 'Bo'); await submit(); await until(() => text().includes('Dock booked for Bo')); eq(all('[role=alert]').length, 0);
## hint
Whatever book returns is the new state. So return either an error or a message, never both.
## hint
SendButton: \`const { pending } = useFormStatus();\`. In App: \`{state.error && <p role="alert">{state.error}</p>}\` and the same for the message.
## why
The action owns the rules and returns the result. The button asks the form around it whether it is busy, so any form can use it.

# useOptimistic
A sailor sends "Land ahoy!" and waits two seconds to see their own words.
## learn
An **optimistic update** shows the result at once and corrects it later if the server says no. Likes and chat messages work this way.
\`const [shown, addShown] = useOptimistic(messages, (list, text) => [...list, { text, sending: true }]);\`
Call \`addShown(text)\` inside an Action. React shows the temporary list while the Action runs. When it ends, React goes back to the real \`messages\`.
So if it worked, put the real message into the state. If it failed, do nothing and the temporary one disappears by itself.
After an \`await\`, wrap the state change in \`startTransition\`, so that both changes appear together.
## demo
import { startTransition, useOptimistic, useState } from 'react';

const save = value => new Promise(go => setTimeout(() => go(value), 1000));

function App() {
  const [likes, setLikes] = useState(4);
  const [shown, setShown] = useOptimistic(likes);
  function like() {
    startTransition(async () => {
      setShown(likes + 1);
      const real = await save(likes + 1);
      startTransition(() => setLikes(real));
    });
  }
  return <button onClick={like}>Likes: {shown} {shown !== likes && '(saving)'}</button>;
}
## quiz The server refuses the message. What happens to the optimistic one?
+ It disappears by itself when the Action ends
- It stays forever
- You must delete it by hand
- React sends it again
= The optimistic value lives only while the Action runs. Then the real state is shown, and the message was never added there.
## quiz For which button is an optimistic update a bad idea?
+ Pay 500 euros
- Like
- Mark as read
- Add to favourites
= Use it where success is almost certain and a mistake is cheap. For a payment, wait for the real answer.
## task
Finish the chat. After submitting, the message appears at once with \`(sending)\` behind it. When \`send(text)\` from \`./api\` answers, the real message stays without \`(sending)\`.
If \`send\` fails, the message disappears and a \`p\` with \`role="alert"\` says \`Not sent\`. A text with the word \`storm\` always fails.
## file api.js
let id = 1;

export async function send(text) {
  await new Promise(go => setTimeout(go, 90));
  if (text.includes('storm')) throw new Error('No connection');
  return { id: id++, text };
}
## start
= import { startTransition, useOptimistic, useState } from 'react';
= import { send } from './api';
= 
~ function App() {
~   const [messages, setMessages] = useState([]);
~   const [error, setError] = useState('');
~ 
~   async function submit(formData) {
~     const text = formData.get('text');
~     const message = await send(text);
~     setMessages(messages => [...messages, message]);
~   }
~ 
~   return (
~     <>
~       <ul>{messages.map(m => <li key={m.id}>{m.text}</li>)}</ul>
~       <form action={submit}>
~         <input name="text" aria-label="Message" />
~         <button>Send</button>
~       </form>
~     </>
~   );
~ }
## done
import { startTransition, useOptimistic, useState } from 'react';
import { send } from './api';

function App() {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');
  const [shown, addShown] = useOptimistic(messages, (list, text) => [
    ...list,
    { id: 'new', text, sending: true },
  ]);

  async function submit(formData) {
    const text = formData.get('text');
    addShown(text);
    try {
      const message = await send(text);
      startTransition(() => {
        setError('');
        setMessages(messages => [...messages, message]);
      });
    } catch {
      startTransition(() => setError('Not sent'));
    }
  }

  return (
    <>
      <ul>
        {shown.map(m => <li key={m.id}>{m.text} {m.sending && '(sending)'}</li>)}
      </ul>
      {error && <p role="alert">{error}</p>}
      <form action={submit}>
        <input name="text" aria-label="Message" />
        <button>Send</button>
      </form>
    </>
  );
}
## test the message appears at once
await render(); await type('[name=text]', 'Land ahoy'); await submit(); eq(text('ul'), 'Land ahoy (sending)');
## test the real message stays
await render(); await type('[name=text]', 'Land ahoy'); await submit(); await until(() => text('ul') === 'Land ahoy', 'After the answer, (sending) should be gone.'); await wait(50); eq(all('li').length, 1);
## test a failed message disappears with an error
await render(); await type('[name=text]', 'A storm comes'); await submit(); see('A storm comes'); await until(() => all('li').length === 0, 'The failed message should disappear.'); await until(() => all('[role=alert]').length); eq(text('[role=alert]'), 'Not sent');
## hint
Show the optimistic list in the ul, not the real one. Add to it before you wait for the server.
## hint
\`const [shown, addShown] = useOptimistic(messages, (list, text) => [...list, { id: 'new', text, sending: true }]);\` Call \`addShown(text)\` first, then \`try { await send(text) } catch { setError('Not sent') }\`.
## why
While the action runs, React shows messages plus the temporary one. At the end only the real state counts, so success and failure both correct themselves.

# Weather and chat app
The harbour master wants one screen: the weather on the left, the crew's chat on the right.
## learn
This boss level joins everything about data: loading, errors, races, forms and optimistic updates.
Build two components that do not know each other. Then one can fail while the other still works.
## demo
function Panel({ title, children }) {
  return <section className="card"><h2>{title}</h2>{children}</section>;
}

function App() {
  return (
    <>
      <Panel title="Weather"><p>Sunny</p></Panel>
      <Panel title="Chat"><p>No messages</p></Panel>
    </>
  );
}
## quiz Interview: what does a library like TanStack Query give you over useEffect and fetch?
+ Caching, no double requests, retries and refreshing old data
- A faster internet connection
- Its own server
- Types for the server's data
= You can write all of this by hand, but it is a lot of code with many edge cases. Server data is a cache, not normal state.
## quiz What is the difference between client state and server state?
+ Server state belongs to the server, your copy can be out of date
- There is no difference
- Client state is always global
- Server state lives in localStorage
= An open menu is client state. A list of orders is server state: others can change it, so it must be loaded and refreshed.
## task
\`Weather\`: a \`select\` with the cities \`Lisbon\`, \`Oslo\` and \`Atlantis\`. It loads \`getWeather(city)\`: first \`<p>Checking the sky...</p>\`, then \`<p>Lisbon: 24 degrees, sunny</p>\`. Atlantis fails: \`<p role="alert">No weather for Atlantis</p>\`. A slow old answer must not win.
\`Chat\`: a form with the input \`text\` and a button \`Send\`. Messages appear at once with \`(sending)\` and stay after \`send(text)\` has answered. Empty text is not sent.
\`App\` shows both.
## file api.js
const sky = { Lisbon: { degrees: 24, sky: 'sunny', wait: 120 }, Oslo: { degrees: 3, sky: 'snow', wait: 30 } };
let id = 1;

export async function getWeather(city) {
  await new Promise(go => setTimeout(go, sky[city]?.wait ?? 30));
  if (!sky[city]) throw new Error('Unknown city');
  return { degrees: sky[city].degrees, sky: sky[city].sky };
}

export const sent = [];
export async function send(text) {
  sent.push(text);
  await new Promise(go => setTimeout(go, 90));
  return { id: id++, text };
}
## start
= import { startTransition, useEffect, useOptimistic, useState } from 'react';
= import { getWeather, send } from './api';
= 
~ function Weather() {
~   const [city, setCity] = useState('Lisbon');
~   return (
~     <section className="card">
~       <select aria-label="City" value={city} onChange={e => setCity(e.target.value)}>
~         <option>Lisbon</option>
~         <option>Oslo</option>
~         <option>Atlantis</option>
~       </select>
~       <p>Checking the sky...</p>
~     </section>
~   );
~ }
~ 
~ function Chat() {
~   return <section className="card"></section>;
~ }
~ 
~ function App() {
~   return (<><Weather /><Chat /></>);
~ }
## done
import { startTransition, useEffect, useOptimistic, useState } from 'react';
import { getWeather, send } from './api';

function Weather() {
  const [city, setCity] = useState('Lisbon');
  const [result, setResult] = useState({ status: 'loading' });

  useEffect(() => {
    let ignore = false;
    setResult({ status: 'loading' });
    getWeather(city).then(
      weather => { if (!ignore) setResult({ status: 'ready', weather }); },
      () => { if (!ignore) setResult({ status: 'error' }); },
    );
    return () => { ignore = true; };
  }, [city]);

  return (
    <section className="card">
      <select aria-label="City" value={city} onChange={e => setCity(e.target.value)}>
        <option>Lisbon</option>
        <option>Oslo</option>
        <option>Atlantis</option>
      </select>
      {result.status === 'loading' && <p>Checking the sky...</p>}
      {result.status === 'error' && <p role="alert">No weather for {city}</p>}
      {result.status === 'ready' && (
        <p>{city}: {result.weather.degrees} degrees, {result.weather.sky}</p>
      )}
    </section>
  );
}

function Chat() {
  const [messages, setMessages] = useState([]);
  const [shown, addShown] = useOptimistic(messages, (list, text) => [
    ...list,
    { id: 'new', text, sending: true },
  ]);

  async function submit(formData) {
    const text = formData.get('text').trim();
    if (!text) return;
    addShown(text);
    const message = await send(text);
    startTransition(() => setMessages(messages => [...messages, message]));
  }

  return (
    <section className="card">
      <ul>
        {shown.map(m => <li key={m.id}>{m.text} {m.sending && '(sending)'}</li>)}
      </ul>
      <form action={submit}>
        <input name="text" aria-label="Message" />
        <button>Send</button>
      </form>
    </section>
  );
}

function App() {
  return (<><Weather /><Chat /></>);
}
## test the weather loads
await render(); see('Checking the sky...'); await until(() => text().includes('Lisbon: 24 degrees, sunny'), 'The weather for Lisbon does not appear.');
## test Atlantis shows an error
await render(); await type('select', 'Atlantis'); await until(() => all('[role=alert]').length, 'No error appears.'); eq(text('[role=alert]'), 'No weather for Atlantis');
## test a slow answer does not win
await render(); await type('select', 'Oslo'); await until(() => text().includes('Oslo: 3 degrees, snow')); await wait(170); see('Oslo: 3 degrees, snow');
## test a message appears at once and stays
await render(); await type('[name=text]', 'Hello crew'); await submit(); see('Hello crew (sending)'); await until(() => text('ul') === 'Hello crew'); eq(all('li').length, 1);
## test empty text is not sent
await render(); await type('[name=text]', '   '); await submit(); await wait(30); eq($('sent'), []);
## test the chat works while the weather fails
await render(); await type('select', 'Atlantis'); await until(() => all('[role=alert]').length); await type('[name=text]', 'Still here'); await submit(); await until(() => text('ul') === 'Still here');
## hint
Build Weather first with one status, then Chat. They share nothing.
## hint
Weather: an effect with \`[city]\` and \`let ignore = false\` with a cleanup. Chat: \`useOptimistic\` as in the last level, and leave early when the trimmed text is empty.
## why
Each part owns its data and its problems. The cleanup guards against slow answers, and the optimistic list makes the chat feel instant.
`,"./worlds/7.md":`# App Kingdom
topic: Building real apps
color: #8f5400

# Routing
The kingdom has many halls but only one door. People want an address for each hall.
## learn
A **single-page app** loads one HTML page and changes the screen with JavaScript. A **router** connects the address to a component, so links, the back button and bookmarks work.
Most apps use **React Router**, **TanStack Router** or the router of a framework such as Next.js.
In React Router: \`<Route path="/product/:id" element={<Product />} />\`, \`<Link to="/about">\`, \`useParams()\`, \`useNavigate()\`.
Here you build a tiny one yourself with the part after \`#\` in the address. The browser fires \`hashchange\` when it changes. After that, no router is a mystery.
## demo
import { useEffect, useState } from 'react';

function App() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const update = () => setHash(location.hash);
    addEventListener('hashchange', update);
    return () => removeEventListener('hashchange', update);
  }, []);
  return (
    <>
      <a href="#/hall">Hall</a> <a href="#/tower">Tower</a>
      <p>You are at {hash || 'the door'}</p>
    </>
  );
}
## quiz Interview: why use a router's Link instead of a normal link to a path?
+ A normal link loads the whole page again and loses the state
- Links are not allowed in React
- Link is shorter
- A normal link has no address
= Link changes the address and lets React swap only the page component. It still renders a real <a>, so opening in a new tab works.
## gap In React Router, read the id of \`/product/:id\`.
const { id } = ___();
+ useParams
- useId
- useNavigate
- useRoute
= useParams gives the dynamic parts of the address. useNavigate sends the user to another page, and useId makes IDs for labels.
## task
Write the hook \`useRoute()\`. It returns the address after \`#\`, with \`/\` when there is nothing, and renders again when it changes.
\`App\` shows links to \`#/\`, \`#/about\` and \`#/product/7\` with the texts \`Home\`, \`About\` and \`Lamp\`, and one page in an \`h1\`: \`Welcome\`, \`About us\`, \`Product 7\` (any id), or \`Page not found\`.
## start
= import { useEffect, useState } from 'react';
= 
~ function useRoute() {
~   return location.hash.slice(1) || '/';
~ }
~ 
~ function App() {
~   const route = useRoute();
~   return (
~     <>
~       <nav>
~         <a href="#/">Home</a> <a href="#/about">About</a> <a href="#/product/7">Lamp</a>
~       </nav>
~       <h1>Welcome</h1>
~     </>
~   );
~ }
## done
import { useEffect, useState } from 'react';

function useRoute() {
  const [route, setRoute] = useState(() => location.hash.slice(1) || '/');
  useEffect(() => {
    const update = () => setRoute(location.hash.slice(1) || '/');
    addEventListener('hashchange', update);
    return () => removeEventListener('hashchange', update);
  }, []);
  return route;
}

function Page({ route }) {
  if (route === '/') return <h1>Welcome</h1>;
  if (route === '/about') return <h1>About us</h1>;
  const product = route.match(/^\\/product\\/(\\w+)$/);
  if (product) return <h1>Product {product[1]}</h1>;
  return <h1>Page not found</h1>;
}

function App() {
  const route = useRoute();
  return (
    <>
      <nav>
        <a href="#/">Home</a> <a href="#/about">About</a> <a href="#/product/7">Lamp</a>
      </nav>
      <Page route={route} />
    </>
  );
}
## test it starts at Welcome
await render(); eq(text('h1'), 'Welcome');
## test the links change the page
await render(); await click('About'); await until(() => text('h1') === 'About us', 'About does not open.'); await click('Lamp'); await until(() => text('h1') === 'Product 7', 'The product page does not open.'); await click('Home'); await until(() => text('h1') === 'Welcome');
## test any product id works
await render(); location.hash = '#/product/42'; await until(() => text('h1') === 'Product 42', 'Take the id from the address.');
## test an unknown address says so
await render(); location.hash = '#/dragon'; await until(() => text('h1') === 'Page not found', 'Unknown addresses need their own page.');
## test the listener is removed
const real = window.removeEventListener; let n = 0; window.removeEventListener = function (t, ...a) { if (t === 'hashchange') n++; return real.call(window, t, ...a); }; try { await render(); await unmount(); ok(n >= 1, 'Remove the hashchange listener in the cleanup.'); } finally { window.removeEventListener = real; }
## hint
The hook needs state and an effect that listens to the address. The page is then a question of ifs.
## hint
Listen with \`addEventListener('hashchange', update)\` and clean up. For products use \`route.startsWith('/product/')\` and take the part after it.
## why
The address is the single source of truth. The hook mirrors it into state, and the page is chosen from it.

# Folder structure
All 300 papers of the kingdom lie on one table. Finding one takes a week.
## learn
React has no fixed folder rules. A structure that grows well groups files by **feature**, not by type:
\`features/cart/\` holds its components, hooks and helpers. \`shared/\` holds what many features use. \`pages/\` puts features together.
A file \`features/cart/index.js\` exports only what others may use. This is its public door. Other features do not reach behind it.
Import in one direction: pages use features, features use shared. Never the other way.
Keep things close to where they are used. Move them to \`shared\` when a second feature needs them, not before.
## demo
import { Price } from './shared/Price';

function App() {
  return <p>One crown costs <Price value={1200} /></p>;
}
## quiz Where does a helper go that only the cart uses?
+ Into features/cart
- Into shared
- Into pages
- Into a new repository
= Keep it next to its only user. When a second feature needs it, move it to shared.
## quiz \`shared/Button.jsx\` imports from \`features/cart\`. What is wrong?
+ Shared code must not depend on a feature
- Buttons cannot import
- The file name
- Nothing
= The arrows must point one way. Otherwise everything depends on everything and nothing can be changed alone. Circular imports are a typical result.
## task
The files are already sorted. Look at the tabs. Finish the page: import \`CartList\` and \`useCart\` through the door of the feature (\`./features/cart\`) and \`Button\` from \`./shared/Button\`.
\`App\` shows the CartList with the items, the total with \`Price\`, and a \`Button\` with the text \`Add crown\` that calls \`add({ id, name: 'Crown', price: 1200 })\` with a new id.
## file features/cart/index.jsx
export { CartList } from './CartList';
export { useCart } from './useCart';
## file features/cart/CartList.jsx
import { Price } from '../../shared/Price';

export function CartList({ items }) {
  return <ul>{items.map(i => <li key={i.id}>{i.name} <Price value={i.price} /></li>)}</ul>;
}
## file features/cart/useCart.jsx
import { useState } from 'react';

export function useCart() {
  const [items, setItems] = useState([{ id: 1, name: 'Shield', price: 300 }]);
  const total = items.reduce((sum, i) => sum + i.price, 0);
  return { items, total, add: item => setItems([...items, item]) };
}
## file shared/Price.jsx
export function Price({ value }) {
  return <b>{value.toLocaleString('en')} gold</b>;
}
## file shared/Button.jsx
export function Button({ children, ...rest }) {
  return <button type="button" {...rest}>{children}</button>;
}
## start
~ // import what the page needs
~ 
~ function App() {
~   return (
~     <>
~       <h1>Cart</h1>
~     </>
~   );
~ }
## done
import { CartList, useCart } from './features/cart';
import { Button } from './shared/Button';
import { Price } from './shared/Price';

function App() {
  const { items, total, add } = useCart();
  return (
    <>
      <h1>Cart</h1>
      <CartList items={items} />
      <p>Total: <Price value={total} /></p>
      <Button onClick={() => add({ id: items.length + 1, name: 'Crown', price: 1200 })}>
        Add crown
      </Button>
    </>
  );
}
## test the cart shows its items and the total
await render(); eq(text('li'), 'Shield 300 gold'); see('Total: 300 gold');
## test Add crown works
await render(); await click('Add crown'); eq(all('li').length, 2); see('1,500 gold');
## test it goes through the door of the feature
ok(/from\\s*['"]\\.\\/features\\/cart(\\/index)?['"]/.test(src), "Import from './features/cart'."); ok(!/features\\/cart\\/(CartList|useCart)/.test(src), 'Do not reach behind the door of the cart.');
## test there are no key warnings
await render(); await click('Add crown'); await click('Add crown'); ok(!warns().some(w => w.includes('key')), 'Every new item needs its own id.');
## hint
You write no new logic here. Import the pieces and put them together.
## hint
\`const { items, total, add } = useCart();\` and \`<Button onClick={() => add({ id: items.length + 1, name: 'Crown', price: 1200 })}>\`.
## why
The page only puts things together. How the cart works stays inside its folder, so it can change without touching the page.

# Styling
Every guild paints its shields differently, and nobody can tell which one means danger.
## learn
Common ways to style React:
**CSS Modules**: \`import s from './Button.module.css'\` and \`className={s.main}\`. Names cannot clash.
**Tailwind CSS**: small ready-made classes in the markup.
**CSS-in-JS** such as styled-components: styles inside JavaScript. It costs run time and is used less for new apps.
**Inline** \`style={{ width }}\`: only for values that change while running.
Pick classes with a small helper: \`cx('btn', big && 'btn-big')\`. The library \`clsx\` does this.
Offer named **variants** such as \`kind="danger"\` instead of free colours. That keeps an app consistent.
## demo
const looks = {
  main: { background: '#1f5fbf', color: 'white' },
  danger: { background: '#b3261e', color: 'white' },
};

function Button({ kind = 'main', children }) {
  return <button style={looks[kind]}>{children}</button>;
}

function App() {
  return (<><Button>Save</Button><Button kind="danger">Delete</Button></>);
}
## predict What is the className?
const big = false;
const on = true;
['btn', big && 'big', on && 'on'].filter(Boolean).join(' ')
+ "btn on"
- "btn false on"
- "btn big on"
- "btn,on"
= filter(Boolean) removes false, and join puts a space between the rest. This is all that clsx does at heart.
## quiz What problem do CSS Modules solve?
+ Two files can use the same class name without a clash
- They make CSS faster
- They add types
- They remove the need for CSS
= The build tool gives every class a unique name, so .title in one file never touches .title in another.
## task
Write \`cx(...names)\`. It joins all names that are not empty or false with one space.
Write \`Button({ kind = 'main', big, className, ...rest })\`. Its class is always \`btn\`, then \`btn-main\` or \`btn-danger\` and so on, \`btn-big\` when big, and last the \`className\` from outside. All other props go to the \`button\`.
## start
~ function cx(...names) {
~   return names.join(' ');
~ }
~ 
~ function Button({ children }) {
~   return <button className="btn">{children}</button>;
~ }
~ 
~ function App() {
~   return (
~     <>
~       <Button big>Save</Button>
~       <Button kind="danger" disabled>Delete</Button>
~     </>
~   );
~ }
## done
function cx(...names) {
  return names.filter(Boolean).join(' ');
}

function Button({ kind = 'main', big, className, ...rest }) {
  return <button className={cx('btn', \`btn-\${kind}\`, big && 'btn-big', className)} {...rest} />;
}

function App() {
  return (
    <>
      <Button big>Save</Button>
      <Button kind="danger" disabled>Delete</Button>
    </>
  );
}
## test cx skips empty names
eq($('cx')('a', false, undefined, '', null, 'b'), 'a b'); eq($('cx')(), '');
## test the kind and size become classes
await render(); eq(all('button')[0].className, 'btn btn-main btn-big'); eq(all('button')[1].className, 'btn btn-danger');
## test a class from outside comes last
await render(React.createElement($('Button'), { className: 'wide' }, 'x')); eq(q('button').className, 'btn btn-main wide');
## test other props reach the button
let n = 0; await render(React.createElement($('Button'), { onClick: () => n++, title: 'Go' }, 'Go')); await click('Go'); eq(n, 1); eq(q('button').title, 'Go'); await render(); ok(all('button').at(-1).disabled, 'disabled should reach the button.');
## hint
Collect the props you do not know with \`...rest\` and spread them on the button.
## hint
\`cx('btn', \`btn-\${kind}\`, big && 'btn-big', className)\`, and in cx use \`names.filter(Boolean).join(' ')\`.
## why
children is part of rest, so it arrives too. The outside class is last in the text. Which style wins still depends on the CSS file.

# State libraries
The king's treasure count is needed in every hall. The messengers run themselves tired.
## learn
Try this order: local state, lift it up, context, and only then a **state library**.
A library keeps the state **outside** React in a **store**. Components subscribe to just the part they need, so others do not render.
**Zustand**: very small. **Redux Toolkit**: strict rules, actions and great tools, common in big companies. **Jotai**: many small atoms.
Do not put server data in them. TanStack Query is made for that.
React connects to any outside store with \`useSyncExternalStore(subscribe, getSnapshot)\`. You will build a tiny Zustand with it.
## demo
import { useSyncExternalStore } from 'react';

let gold = 10;
const listeners = new Set();
const subscribe = f => { listeners.add(f); return () => listeners.delete(f); };
const spend = () => { gold = gold - 1; listeners.forEach(f => f()); };

function Gold() {
  const value = useSyncExternalStore(subscribe, () => gold);
  return <p>Gold: {value}</p>;
}

function App() {
  return (<><Gold /><Gold /><button onClick={spend}>Spend</button></>);
}
## quiz Interview: context or a state library?
+ Context for values that change rarely, a store for data that changes often and is read in many places
- Context is always better
- A store is needed in every app
- They cannot be used together
= Every reader of a context renders on each change. A store lets each component choose its part with a selector.
## order Put the Redux data flow in order.
The user clicks a button
The component dispatches an action
The reducer works out the next state
The store saves the new state
Components that use this part render again
= Data flows in one direction. That makes changes easy to follow and to replay in the dev tools.
## task
Write \`createStore(start)\`. It returns an object with \`get()\`, \`set(part)\` which merges the part into the state as a new object and informs everyone, and \`subscribe(listener)\` which returns a function to stop.
Write the hook \`useStore(store, pick)\`. It returns \`pick(state)\` and renders again only when that value changes.
The App is ready.
## start
= import { useSyncExternalStore } from 'react';
= 
~ function createStore(start) {
~   let state = start;
~   return {
~     get: () => state,
~     set: part => {},
~     subscribe: listener => () => {},
~   };
~ }
~ 
~ function useStore(store, pick) {
~   return pick(store.get());
~ }
= // Write createStore and useStore above this line.
= 
= const kingdom = createStore({ gold: 10, knights: 3 });
= 
= function Gold() {
=   const gold = useStore(kingdom, s => s.gold);
=   console.log('Gold renders');
=   return <p>Gold: {gold}</p>;
= }
= 
= function Knights() {
=   const knights = useStore(kingdom, s => s.knights);
=   console.log('Knights render');
=   return <p>Knights: {knights}</p>;
= }
= 
= function App() {
=   return (
=     <>
=       <Gold />
=       <Knights />
=       <button onClick={() => kingdom.set({ gold: kingdom.get().gold + 5 })}>Tax</button>
=     </>
=   );
= }
## done
import { useSyncExternalStore } from 'react';

function createStore(start) {
  let state = start;
  const listeners = new Set();
  return {
    get: () => state,
    set: part => {
      state = { ...state, ...part };
      listeners.forEach(listener => listener());
    },
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

function useStore(store, pick) {
  return useSyncExternalStore(store.subscribe, () => pick(store.get()));
}
// Write createStore and useStore above this line.

const kingdom = createStore({ gold: 10, knights: 3 });

function Gold() {
  const gold = useStore(kingdom, s => s.gold);
  console.log('Gold renders');
  return <p>Gold: {gold}</p>;
}

function Knights() {
  const knights = useStore(kingdom, s => s.knights);
  console.log('Knights render');
  return <p>Knights: {knights}</p>;
}

function App() {
  return (
    <>
      <Gold />
      <Knights />
      <button onClick={() => kingdom.set({ gold: kingdom.get().gold + 5 })}>Tax</button>
    </>
  );
}
## test the store merges and keeps the old object
const s = $('createStore')({ a: 1, b: 2 }), old = s.get(); s.set({ a: 5 }); eq(s.get(), { a: 5, b: 2 }); eq(old, { a: 1, b: 2 });
## test listeners are told, and can stop
const s = $('createStore')({ a: 1 }); let n = 0; const stop = s.subscribe(() => n++); s.set({ a: 2 }); eq(n, 1); stop(); s.set({ a: 3 }); eq(n, 1, 'Calls after stopping');
## test Tax changes the gold on the screen
await render(); await click('Tax'); see('Gold: 15', 'Knights: 3');
## test Knights does not render when only the gold changes
await render(); const n = logs().length; await click('Tax'); const more = logs().slice(n); ok(more.includes('Gold renders')); ok(!more.includes('Knights render'), 'Knights rendered although nothing changed for them.');
## hint
The store is plain JavaScript: a variable and a Set of listeners. React comes in only with the hook.
## hint
set: \`state = { ...state, ...part }; listeners.forEach(l => l());\`. Hook: \`useSyncExternalStore(store.subscribe, () => pick(store.get()))\`.
## why
After each change React asks every subscribed component for its picked value. If the value is the same as before, that component is skipped.

# Testing
A bridge was opened without a test. The kingdom now has one wagon less.
## learn
Test what the **user** sees and does, not how the code works inside. Then you can rewrite the inside and the tests still help.
Common tools: **Vitest** or **Jest** run the tests, **React Testing Library** renders components, **Playwright** drives a real browser.
A test has three parts: **arrange** (render), **act** (click), **assert** (check).
Find things as people do: \`getByRole('button', { name: 'Add' })\` before \`getByText\`, and \`getByTestId\` last. \`queryBy...\` gives null when nothing is there. \`findBy...\` waits.
Replace the network in tests. This is called **mocking**, for example with MSW.
A test that cannot fail is worth nothing.
## demo
import { screen, fireEvent, expect, renderForTest } from './testing';

function Lamp() {
  return <button onClick={e => { e.currentTarget.textContent = 'On'; }}>Off</button>;
}

function App() {
  return <button onClick={async () => {
    await renderForTest(<Lamp />);
    await fireEvent.click(screen.getByText('Off'));
    expect(screen.getByText('On')).toBeInTheDocument();
    console.log('Test passed');
  }}>Run my test</button>;
}
## quiz Which query should you try first?
+ getByRole
- getByTestId
- querySelector('.btn')
- getByClassName
= Roles and names are what screen readers use too. If getByRole cannot find your button, some users cannot either.
## quiz Interview: what is the difference between a unit test and an end-to-end test?
+ A unit test checks one small part alone, an end-to-end test checks the whole app in a browser
- They are the same
- A unit test is slower
- End-to-end tests need no app
= Many small fast tests and a few big slow ones is a good mix. In between are integration tests, where React Testing Library shines.
## task
Write \`testCounter(Counter)\`, an async function that finds broken counters. A correct counter shows \`Count: 0\`, goes up by 1 with the button \`Add\`, and \`Reset\` brings it back to 0.
Use \`renderForTest\`, \`screen\`, \`fireEvent\` and \`expect\` from \`./testing\`. It must pass for the good counter and throw an error for each of the broken ones.
## file testing.jsx
// A very small imitation of React Testing Library and expect.
import { createRoot } from 'react-dom/client';

const settle = () => new Promise(go => setTimeout(go, 12));
let box;
export async function renderForTest(element) {
  box?.remove();
  box = document.createElement('div');
  document.body.append(box);
  createRoot(box).render(element);
  await settle();
}
const find = text => [...box.querySelectorAll('*')].filter(e => !e.children.length && e.textContent.trim() === text)[0] ?? null;
export const screen = {
  queryByText: find,
  getByText(text) {
    const hit = find(text);
    if (!hit) throw new Error(\`Unable to find an element with the text: \${text}\`);
    return hit;
  },
  getByRole(role, { name } = {}) {
    const hit = [...box.querySelectorAll(role === 'button' ? 'button' : \`[role=\${role}]\`)].find(e => !name || e.textContent.trim() === name);
    if (!hit) throw new Error(\`Unable to find the role "\${role}" with the name "\${name}"\`);
    return hit;
  },
};
export const fireEvent = { click: async element => { element.click(); await settle(); } };
export const expect = value => ({
  toBeInTheDocument() { if (!value?.isConnected) throw new Error('Expected the element to be in the document'); },
  toBe(other) { if (!Object.is(value, other)) throw new Error(\`Expected \${other}, got \${value}\`); },
  toBeNull() { if (value !== null) throw new Error('Expected null'); },
});
## file Counter.jsx
import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <>
      <p>{\`Count: \${count}\`}</p>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}
## start
= import { Counter } from './Counter';
= import { expect, fireEvent, renderForTest, screen } from './testing';
= 
~ async function testCounter(Counter) {
~   // arrange
~   await renderForTest(<Counter />);
~   expect(screen.getByText('Count: 0')).toBeInTheDocument();
~   // act: click Add with fireEvent.click(...)
~   // assert: the new count
~ }
= // Write testCounter above this line.
= 
= function App() {
=   return <button onClick={() => testCounter(Counter).then(() => console.log('Passed'), e => console.log(e.message))}>Run my test</button>;
= }
## done
import { Counter } from './Counter';
import { expect, fireEvent, renderForTest, screen } from './testing';

async function testCounter(Counter) {
  await renderForTest(<Counter />);
  expect(screen.getByText('Count: 0')).toBeInTheDocument();

  await fireEvent.click(screen.getByRole('button', { name: 'Add' }));
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
  await fireEvent.click(screen.getByRole('button', { name: 'Add' }));
  expect(screen.getByText('Count: 2')).toBeInTheDocument();

  await fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
  expect(screen.getByText('Count: 0')).toBeInTheDocument();
}
// Write testCounter above this line.

function App() {
  return <button onClick={() => testCounter(Counter).then(() => console.log('Passed'), e => console.log(e.message))}>Run my test</button>;
}
## test your test passes for the good counter
await $('testCounter')($('Counter'));
## test it finds a counter that starts wrong
const h = React.createElement; const Bad = () => { const [c, s] = React.useState(1); return h('div', null, h('p', null, \`Count: \${c}\`), h('button', { onClick: () => s(c + 1) }, 'Add'), h('button', { onClick: () => s(0) }, 'Reset')); }; let found = false; try { await $('testCounter')(Bad); } catch { found = true; } ok(found, 'A counter that starts at 1 passed your test.');
## test it finds an Add button that does nothing
const h = React.createElement; const Bad = () => h('div', null, h('p', null, 'Count: 0'), h('button', null, 'Add'), h('button', null, 'Reset')); let found = false; try { await $('testCounter')(Bad); } catch { found = true; } ok(found, 'A dead Add button passed your test.');
## test it finds a counter that adds 2 the second time
const h = React.createElement; const Bad = () => { const [c, s] = React.useState(0); return h('div', null, h('p', null, \`Count: \${c}\`), h('button', { onClick: () => s(c * 2 + 1) }, 'Add'), h('button', { onClick: () => s(0) }, 'Reset')); }; let found = false; try { await $('testCounter')(Bad); } catch { found = true; } ok(found, 'Click Add twice: this counter shows 3 after the second click.');
## test it finds a Reset button that does nothing
const h = React.createElement; const Bad = () => { const [c, s] = React.useState(0); return h('div', null, h('p', null, \`Count: \${c}\`), h('button', { onClick: () => s(c + 1) }, 'Add'), h('button', null, 'Reset')); }; let found = false; try { await $('testCounter')(Bad); } catch { found = true; } ok(found, 'A dead Reset button passed your test.');
## hint
Do what a user would do: look, click Add twice, look again, click Reset, look again.
## hint
\`await fireEvent.click(screen.getByRole('button', { name: 'Add' }));\` and then \`expect(screen.getByText('Count: 1')).toBeInTheDocument();\`
## why
Each check catches one kind of bug. Clicking twice matters, because some counters are right only the first time.

# Accessibility and deployment
The royal gate opens only for people with a mouse. Many citizens stay outside.
## learn
**Accessibility** means everybody can use the app: with a keyboard, a screen reader or low sight.
Use the real element. A \`<button>\` gets focus, Enter and Space for free. A \`<div onClick>\` gets nothing.
Every input needs a \`<label>\`. Every image needs \`alt\` (empty when it is only decoration). Icon buttons need \`aria-label\`. Use \`aria-expanded\` for things that open.
Text needs a contrast of at least 4.5 to 1.
**Deployment**: \`npm run build\` makes a \`dist\` folder of small static files. Put it on Vercel, Netlify, Cloudflare or GitHub Pages. Run the tests before every release (CI).
Values in \`import.meta.env.VITE_...\` end up in the browser, so never put secrets there.
## demo
import { useId, useState } from 'react';

function App() {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>Opening hours</button>
      <p id={id} hidden={!open}>9 to 5, every day</p>
    </>
  );
}
## bug Which line locks out keyboard users?
function Gate() {
  return (
    <main>
      <h1>Royal gate</h1>
>>       <div className="btn" onClick={open}>Open</div>
    </main>
  );
}
= A div cannot get the focus and does not react to Enter or Space. Use a <button>.
## quiz Where may a secret API key live?
+ Only on a server
- In import.meta.env.VITE_KEY
- In a React component
- In localStorage
= Everything in the browser can be read by the user, also values from VITE_ variables. Let your own server hold the key and make the call.
## task
Repair the page without changing its texts:
The name input gets a real label \`Your name\`. The \`div\` that acts as a button becomes a real button. The flag image gets the \`alt\` text \`Royal flag\`. The button \`X\` gets the accessible name \`Close\`. The menu button says with \`aria-expanded\` whether the menu is open.
## start
= import { useState } from 'react';
= 
= // Repair everything below.
= function App() {
=   const [open, setOpen] = useState(false);
=   const [name, setName] = useState('');
=   const [sent, setSent] = useState(false);
=   return (
=     <main>
=       <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="40" height="24" />
=       <button onClick={() => setOpen(!open)}>Menu</button>
=       {open && <ul><li>Feasts</li></ul>}
=       <p>Your name</p>
=       <input value={name} onChange={e => setName(e.target.value)} />
=       <div className="card" onClick={() => setSent(true)}>Send</div>
=       {sent && <p>Thank you {name} <button onClick={() => setSent(false)}>X</button></p>}
=     </main>
=   );
= }
## done
import { useState } from 'react';

// Repair everything below.
function App() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [sent, setSent] = useState(false);
  return (
    <main>
      <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="40" height="24" alt="Royal flag" />
      <button aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      {open && <ul><li>Feasts</li></ul>}
      <label htmlFor="name">Your name</label>
      <input id="name" value={name} onChange={e => setName(e.target.value)} />
      <button className="card" onClick={() => setSent(true)}>Send</button>
      {sent && (
        <p>Thank you {name} <button aria-label="Close" onClick={() => setSent(false)}>X</button></p>
      )}
    </main>
  );
}
## test the input has a label
await render(); const l = q('input').labels[0]; ok(l, 'Connect a label to the input.'); eq(l.textContent.trim(), 'Your name');
## test Send is a real button and works
await render(); await type('input', 'Ana'); const b = all('button').find(e => e.textContent.trim() === 'Send'); ok(b, 'Send is not a button yet.'); await click(b); see('Thank you Ana');
## test the image has its text
await render(); eq(q('img').getAttribute('alt'), 'Royal flag');
## test X has the name Close
await render(); await click(all('main > *').find(e => e.textContent.trim() === 'Send')); const x = all('button').find(e => e.textContent.trim() === 'X' || e.getAttribute('aria-label') === 'Close'); eq(x.getAttribute('aria-label'), 'Close'); await click(x); hide('Thank you');
## test the menu tells its state
await render(); const m = all('button').find(e => e.textContent.trim() === 'Menu'); eq(m.getAttribute('aria-expanded'), 'false'); await click(m); eq(m.getAttribute('aria-expanded'), 'true'); see('Feasts');
## hint
Go through the five points in the task one by one. Most of them are a single attribute.
## hint
\`<label htmlFor="name">\` with \`<input id="name">\`, \`<button>\` instead of the div, \`alt="Royal flag"\`, \`aria-label="Close"\`, \`aria-expanded={open}\`.
## why
Real elements bring focus, keyboard and names with them. The extra attributes only fill the gaps that HTML cannot know.

# Online shop
The royal shop opens tomorrow. Shelves, basket and till must work together.
## learn
This boss level is the classic take-home task. It mixes lists, filters, a reducer, context and derived values.
Put the cart into a reducer: \`add\`, \`less\`, \`clear\`. Store only the id and the amount. Names and prices come from the products, and the total is worked out.
Money is safer in whole cents. In JavaScript 0.1 + 0.2 is not 0.3.
## demo
const money = cents => \`$\${(cents / 100).toFixed(2)}\`;

function App() {
  const cart = { 1: 2, 2: 1 };
  const prices = { 1: 250, 2: 1000 };
  const total = Object.entries(cart).reduce((sum, [id, n]) => sum + prices[id] * n, 0);
  return <p>Total: {money(total)}</p>;
}
## predict What does this print?
console.log(0.1 + 0.2 === 0.3);
+ false
- true
- undefined
- An error
= Computers store decimals with a tiny error, so the sum is 0.30000000000000004. Count money in cents.
## quiz The cart stores a copy of the price. What can go wrong?
+ The price changes and the cart shows the old one
- Nothing
- The cart gets slower
- The key is missing
= Store the id and look up the rest. One source of truth again.
## task
\`products\` is given, prices are in cents. Build \`App\`:
A search input (label \`Search\`) that filters by name, without caring about capital letters. A \`ul\` with class \`shop\`: each \`li\` shows the name, the price like \`$2.50\` and a button \`Add Tea\`.
A \`ul\` with class \`cart\`: each \`li\` shows \`Tea x 2\` and a button \`Less Tea\` that takes one away. At 0 the line disappears. With an empty cart show \`<p>Your cart is empty</p>\`.
A \`p\` with class \`total\` shows \`Total: $5.00\`. A button \`Buy\` empties the cart and shows \`<p>Thank you!</p>\`. It is disabled when the cart is empty.
## start
= import { useReducer, useState } from 'react';
= 
= const products = [
=   { id: 1, name: 'Tea', price: 250 },
=   { id: 2, name: 'Teapot', price: 1999 },
=   { id: 3, name: 'Honey', price: 675 },
= ];
= 
~ const money = cents => \`$\${(cents / 100).toFixed(2)}\`;
~ 
~ // cart looks like { 1: 2 }: product 1, two pieces
~ function reducer(cart, action) {
~   return cart;
~ }
~ 
~ function App() {
~   const [cart, dispatch] = useReducer(reducer, {});
~   return (
~     <>
~       <ul className="shop"></ul>
~       <ul className="cart"></ul>
~       <p className="total">Total: {money(0)}</p>
~     </>
~   );
~ }
## done
import { useReducer, useState } from 'react';

const products = [
  { id: 1, name: 'Tea', price: 250 },
  { id: 2, name: 'Teapot', price: 1999 },
  { id: 3, name: 'Honey', price: 675 },
];

const money = cents => \`$\${(cents / 100).toFixed(2)}\`;

// cart looks like { 1: 2 }: product 1, two pieces
function reducer(cart, action) {
  switch (action.type) {
    case 'add': return { ...cart, [action.id]: (cart[action.id] ?? 0) + 1 };
    case 'less': return { ...cart, [action.id]: cart[action.id] - 1 };
    case 'clear': return {};
    default: return cart;
  }
}

function App() {
  const [cart, dispatch] = useReducer(reducer, {});
  const [search, setSearch] = useState('');
  const [thanks, setThanks] = useState(false);

  const shown = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  const lines = products.filter(p => cart[p.id] > 0);
  const total = lines.reduce((sum, p) => sum + p.price * cart[p.id], 0);

  return (
    <>
      <label>Search <input value={search} onChange={e => setSearch(e.target.value)} /></label>
      <ul className="shop">
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {money(p.price)}{' '}
            <button onClick={() => { setThanks(false); dispatch({ type: 'add', id: p.id }); }}>Add {p.name}</button>
          </li>
        ))}
      </ul>
      {lines.length === 0 && <p>Your cart is empty</p>}
      <ul className="cart">
        {lines.map(p => (
          <li key={p.id}>
            {p.name} x {cart[p.id]}{' '}
            <button onClick={() => dispatch({ type: 'less', id: p.id })}>Less {p.name}</button>
          </li>
        ))}
      </ul>
      <p className="total">Total: {money(total)}</p>
      <button
        disabled={lines.length === 0}
        onClick={() => { dispatch({ type: 'clear' }); setThanks(true); }}
      >
        Buy
      </button>
      {thanks && <p>Thank you!</p>}
    </>
  );
}
## test the shelves show names and prices
await render(); eq(all('.shop li').length, 3); see('$2.50', '$19.99', 'Your cart is empty');
## test the search ignores capital letters
await render(); await type('input', 'TEA'); eq(all('.shop li').length, 2); await type('input', 'hon'); eq(all('.shop li').length, 1);
## test adding counts up and totals
await render(); await click('Add Tea'); await click('Add Tea'); await click('Add Honey'); ok(text('.cart').includes('Tea x 2'), 'The cart should show Tea x 2.'); eq(text('.total'), 'Total: $11.75'); hide('Your cart is empty');
## test the search does not change the cart
await render(); await click('Add Honey'); await type('input', 'tea'); ok(text('.cart').includes('Honey x 1'), 'Honey should stay in the cart.'); eq(text('.total'), 'Total: $6.75');
## test Less removes one, then the line
await render(); await click('Add Tea'); await click('Add Tea'); await click('Less Tea'); ok(text('.cart').includes('Tea x 1')); await click('Less Tea'); eq(all('.cart li').length, 0); see('Your cart is empty');
## test Buy empties the cart
await render(); const buy = () => all('button').find(b => b.textContent.trim() === 'Buy'); ok(buy().disabled, 'Buy should be disabled for an empty cart.'); await click('Add Tea'); await click(buy()); see('Thank you!', 'Your cart is empty'); eq(text('.total'), 'Total: $0.00');
## hint
Do the shelf first, then the reducer with add, then the cart lines and the total, then Less and Buy.
## hint
\`add\` returns \`{ ...cart, [action.id]: (cart[action.id] ?? 0) + 1 }\`. The cart lines are \`products.filter(p => cart[p.id] > 0)\`.
## why
The cart holds only ids and amounts. Everything else on the screen comes from the products and is worked out again on each render.
`,"./worlds/8.md":`# Sky Tower
topic: Advanced React
color: #4a4fc4

# Error boundaries and portals
One broken window on floor 80, and the whole tower goes dark.
## learn
An error while rendering removes the **whole** React tree. An **error boundary** catches it and shows something else instead.
It must still be a **class component**, with \`static getDerivedStateFromError(error)\` for the fallback and \`componentDidCatch\` for reporting. Many teams use the package \`react-error-boundary\`.
It does not catch errors in event handlers, in timers or in requests. Use \`try\` and \`catch\` there.
A **portal** renders a child into another place in the DOM: \`createPortal(<Dialog />, document.body)\`. Use it for dialogs and tooltips that a parent would cut off. Events still bubble to the React parent.
## demo
import { Component } from 'react';

class Safe extends Component {
  state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  render() {
    return this.state.broken ? <p>This part is closed.</p> : this.props.children;
  }
}

function Window({ glass }) {
  return <p>{glass.colour}</p>;
}

function App() {
  return (
    <>
      <Safe><Window glass={{ colour: 'blue' }} /></Safe>
      <Safe><Window /></Safe>
    </>
  );
}
## quiz Which error does an error boundary catch?
+ One while a child component renders
- One in an onClick handler
- One in setTimeout
- A failed fetch in a handler
= Boundaries catch errors in rendering, in effects and in the constructors of children. For handlers use try and catch.
## quiz Why put a dialog in a portal?
+ So that a parent with overflow: hidden cannot cut it off
- To make it load faster
- To hide it from screen readers
- To give it its own state
= The dialog sits directly in the body, but in React it stays a child: props, context and events work as usual.
## task
Write the class \`ErrorBoundary\`. When a child fails, it shows \`<p role="alert">Something broke</p>\` and a button \`Try again\` that shows the children again.
Write \`Dialog({ children, onClose })\`. It renders into \`document.body\` with \`createPortal\`: a \`div\` with \`role="dialog"\`, the children and a button \`Close\`.
## start
= import { Component, useState } from 'react';
= import { createPortal } from 'react-dom';
= 
~ class ErrorBoundary extends Component {
~   state = { broken: false };
~   render() {
~     return this.props.children;
~   }
~ }
~ 
~ function Dialog({ children, onClose }) {
~   return <div role="dialog">{children}</div>;
~ }
= // Write ErrorBoundary and Dialog above this line.
= 
= const lift = { broken: true };
= function Lift() {
=   if (lift.broken) throw new Error('The lift is stuck');
=   return <p>The lift works</p>;
= }
= 
= function App() {
=   const [open, setOpen] = useState(false);
=   return (
=     <>
=       <ErrorBoundary><Lift /></ErrorBoundary>
=       <button onClick={() => { lift.broken = false; }}>Repair the lift</button>
=       <button onClick={() => setOpen(true)}>Open the map</button>
=       {open && <Dialog onClose={() => setOpen(false)}><p>Map of the tower</p></Dialog>}
=     </>
=   );
= }
## done
import { Component, useState } from 'react';
import { createPortal } from 'react-dom';

class ErrorBoundary extends Component {
  state = { broken: false };

  static getDerivedStateFromError() {
    return { broken: true };
  }

  render() {
    if (!this.state.broken) return this.props.children;
    return (
      <>
        <p role="alert">Something broke</p>
        <button onClick={() => this.setState({ broken: false })}>Try again</button>
      </>
    );
  }
}

function Dialog({ children, onClose }) {
  return createPortal(
    <div role="dialog" aria-modal="true" className="card">
      {children}
      <button onClick={onClose}>Close</button>
    </div>,
    document.body,
  );
}
// Write ErrorBoundary and Dialog above this line.

const lift = { broken: true };
function Lift() {
  if (lift.broken) throw new Error('The lift is stuck');
  return <p>The lift works</p>;
}

function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <ErrorBoundary><Lift /></ErrorBoundary>
      <button onClick={() => { lift.broken = false; }}>Repair the lift</button>
      <button onClick={() => setOpen(true)}>Open the map</button>
      {open && <Dialog onClose={() => setOpen(false)}><p>Map of the tower</p></Dialog>}
    </>
  );
}
## test the error stays inside the boundary
await render(); eq(text('[role=alert]'), 'Something broke'); see('Open the map');
## test Try again works after the repair
await render(); await click('Try again'); eq(text('[role=alert]'), 'Something broke'); await click('Repair the lift'); await click('Try again'); see('The lift works'); eq(all('[role=alert]').length, 0);
## test the dialog sits in the body
await render(); await click('Open the map'); see('Map of the tower'); eq(q('[role=dialog]').parentElement, document.body, 'Parent of the dialog');
## test Close closes it
await render(); await click('Open the map'); await click('Close'); eq(all('[role=dialog]').length, 0);
## hint
getDerivedStateFromError returns the new state. render then decides what to show.
## hint
\`static getDerivedStateFromError() { return { broken: true }; }\`, the retry button calls \`this.setState({ broken: false })\`, and Dialog returns \`createPortal(<div role="dialog">...</div>, document.body)\`.
## why
React looks upwards for the nearest boundary and lets it render its fallback. The dialog is moved in the DOM only. For React it is still a child of App.

# useTransition and useDeferredValue
The tower's search box stutters, because ten thousand rooms are listed after every letter.
## learn
Not every update is equally urgent. Typing must feel instant. A long list may come a moment later. This is **concurrent rendering**: React can pause slow work for an urgent update.
\`const [pending, startTransition] = useTransition();\` and \`startTransition(() => setTab('rooms'))\` marks a change as not urgent. The old screen stays usable, and \`pending\` tells you to show a hint.
\`const slow = useDeferredValue(text);\` gives a value that follows behind. Pass it to a slow child wrapped in \`memo\`.
Neither makes the work itself faster, and they do not wait for a fixed time like debounce does.
## demo
import { useState, useTransition } from 'react';

function Rooms() {
  const end = performance.now() + 400;
  while (performance.now() < end) { }
  return <p>10 000 rooms</p>;
}

function App() {
  const [tab, setTab] = useState('hall');
  const [pending, startTransition] = useTransition();
  return (
    <>
      <button onClick={() => setTab('hall')}>Hall</button>
      <button onClick={() => startTransition(() => setTab('rooms'))}>Rooms {pending && '...'}</button>
      {tab === 'rooms' ? <Rooms /> : <p>The hall</p>}
    </>
  );
}
## quiz Interview: what is the difference between useDeferredValue and debounce?
+ Deferring has no fixed delay and can be interrupted, debounce always waits for a set time
- They are the same
- Debounce is a React hook
- useDeferredValue sends fewer requests to a server
= On a fast computer the deferred value is there almost at once. Use debounce when you want fewer network requests.
## bug Typing in this box feels broken. Which line is wrong?
function change(e) {
>>   startTransition(() => setText(e.target.value));
}
return <input value={text} onChange={change} />;
= The text of a controlled input is urgent and must not be a transition. Defer the list, not the input.
## task
\`Rooms\` is slow. Keep the input quick: \`App\` shows the typed text at once in the input, and gives \`Rooms\` a deferred value.
While the list is behind, the \`div\` around \`Rooms\` has the class \`old\`. \`Rooms\` must not render again for a value it already has.
## start
= import { memo, useDeferredValue, useState } from 'react';
= 
= const names = ['Blue room', 'Red room', 'Bakery', 'Library', 'Roof garden'];
= 
= // Change the code below. Rooms must stay slow.
= function Rooms({ search }) {
=   const end = performance.now() + 25;
=   while (performance.now() < end) { }
=   console.log(\`Rooms: \${search}\`);
=   return <ul>{names.filter(n => n.toLowerCase().includes(search)).map(n => <li key={n}>{n}</li>)}</ul>;
= }
= 
= function App() {
=   const [text, setText] = useState('');
=   return (
=     <>
=       <input aria-label="Search" value={text} onChange={e => setText(e.target.value)} />
=       <div><Rooms search={text} /></div>
=     </>
=   );
= }
## done
import { memo, useDeferredValue, useState } from 'react';

const names = ['Blue room', 'Red room', 'Bakery', 'Library', 'Roof garden'];

// Change the code below. Rooms must stay slow.
const Rooms = memo(function Rooms({ search }) {
  const end = performance.now() + 25;
  while (performance.now() < end) { }
  console.log(\`Rooms: \${search}\`);
  return <ul>{names.filter(n => n.toLowerCase().includes(search)).map(n => <li key={n}>{n}</li>)}</ul>;
});

function App() {
  const [text, setText] = useState('');
  const search = useDeferredValue(text);
  return (
    <>
      <input aria-label="Search" value={text} onChange={e => setText(e.target.value)} />
      <div className={search === text ? '' : 'old'}><Rooms search={search} /></div>
    </>
  );
}
## test the search works
await render(); await type('input', 'room'); await until(() => all('li').length === 2, 'The list should show the 2 rooms.');
## test the input is ahead of the list
await render(); const p = type('input', 'red'); for (let i = 0; i < 6; i++) await null; const mid = [q('input').value, all('li').length, all('.old').length]; await p; eq(mid, ['red', 5, 1], 'Right after typing (input, rooms, old)'); await until(() => all('li').length === 1); eq(all('.old').length, 0);
## test Rooms does no double work
await render(); const n = logs().length; await type('input', 'red'); await until(() => all('li').length === 1); await wait(40); eq(logs().slice(n), ['Rooms: red']);
## hint
Two things are needed: a value that follows behind, and a child that skips values it already knows.
## hint
\`const search = useDeferredValue(text);\`, wrap Rooms in \`memo\`, and use \`className={search === text ? '' : 'old'}\`.
## why
React first renders with the old search, and memo makes that free. Then it renders the slow list in the background with the new one.

# Activity
You leave a half-written letter to look at the map. When you come back, the letter is gone.
## learn
\`{tab === 'letter' && <Letter />}\` removes the component, and its state and scroll position are lost.
\`<Activity mode={tab === 'letter' ? 'visible' : 'hidden'}>\` hides it instead. The state and the DOM stay.
While hidden, React **cleans up the effects**, so timers and connections stop. It updates the hidden part with low priority. Effects start again when it is visible.
You can also use a hidden Activity to prepare a page that the user will probably open next.
## demo
import { Activity, useState } from 'react';

function Letter() {
  return <textarea aria-label="Letter" defaultValue="Dear friend," />;
}

function App() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <button onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Show'} the letter</button>
      <Activity mode={open ? 'visible' : 'hidden'}><Letter /></Activity>
    </>
  );
}
## quiz What happens to the effects inside a hidden Activity?
+ They are cleaned up, and start again when it is visible
- They keep running
- They run twice as often
- They are deleted for good
= Hidden parts should not play sound or hold connections. This is one more reason to write a cleanup for every effect.
## quiz When is \`{open && <Panel />}\` the better choice?
+ When the panel should start fresh every time
- Always
- Never
- When the panel has a form to keep
= Removing really forgets everything, and frees the memory. Use Activity when people come back and expect their work.
## task
The tabs \`Letter\` and \`Map\` lose the letter's text. Use \`Activity\` so that both tabs keep their state. Only the chosen tab is visible.
## start
= import { Activity, useEffect, useState } from 'react';
= 
= function Letter() {
=   const [text, setText] = useState('');
=   return <textarea aria-label="Letter" value={text} onChange={e => setText(e.target.value)} />;
= }
= 
= function Map() {
=   const [zoom, setZoom] = useState(1);
=   useEffect(() => {
=     console.log('map on');
=     return () => console.log('map off');
=   }, []);
=   return <button onClick={() => setZoom(zoom + 1)}>Zoom {zoom}</button>;
= }
= 
= // Change App.
= function App() {
=   const [tab, setTab] = useState('letter');
=   return (
=     <>
=       <button onClick={() => setTab('letter')}>Letter</button>
=       <button onClick={() => setTab('map')}>Map</button>
=       {tab === 'letter' && <Letter />}
=       {tab === 'map' && <Map />}
=     </>
=   );
= }
## done
import { Activity, useEffect, useState } from 'react';

function Letter() {
  const [text, setText] = useState('');
  return <textarea aria-label="Letter" value={text} onChange={e => setText(e.target.value)} />;
}

function Map() {
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    console.log('map on');
    return () => console.log('map off');
  }, []);
  return <button onClick={() => setZoom(zoom + 1)}>Zoom {zoom}</button>;
}

// Change App.
function App() {
  const [tab, setTab] = useState('letter');
  return (
    <>
      <button onClick={() => setTab('letter')}>Letter</button>
      <button onClick={() => setTab('map')}>Map</button>
      <Activity mode={tab === 'letter' ? 'visible' : 'hidden'}><Letter /></Activity>
      <Activity mode={tab === 'map' ? 'visible' : 'hidden'}><Map /></Activity>
    </>
  );
}
## test the letter keeps its text
await render(); await type('textarea', 'Dear Ana'); await click('Map'); await click('Letter'); eq(q('textarea').value, 'Dear Ana');
## test only the chosen tab can be seen
await render(); const shown = e => e && getComputedStyle(e).display !== 'none'; await click('Map'); await until(() => shown(all('button').find(b => b.textContent.includes('Zoom'))), 'The map does not appear.'); ok(!shown(all('textarea')[0]), 'The letter should be hidden.');
## test the map keeps its zoom
await render(); await click('Map'); await until(() => all('button').length === 3); const zoom = () => all('button').find(b => b.textContent.includes('Zoom')); await click(zoom()); await click('Letter'); await click('Map'); eq(zoom().textContent, 'Zoom 2');
## test the map's effect stops while hidden
await render(); await click('Map'); await until(() => logs().includes('map on')); await click('Letter'); await until(() => logs().includes('map off'), 'The effect should be cleaned up.');
## hint
Do not remove the tabs. Keep both and change only their mode.
## hint
\`<Activity mode={tab === 'letter' ? 'visible' : 'hidden'}><Letter /></Activity>\` and the same for the map.
## why
Both components stay in the tree, so their state survives. React hides the one you do not need and stops its effects.

# View Transitions
The lift doors open and you are suddenly somewhere else. People feel dizzy.
## learn
A **view transition** animates between two states of the page. The browser takes a picture before and after, and blends them.
In React: wrap the part in \`<ViewTransition>\` and make the change inside \`startTransition\`. Without a transition nothing is animated.
Give the same \`name\` to a small picture and its big version. The browser then lets one grow into the other. A name must be unique on the page.
Style it with CSS: \`::view-transition-old(...)\` and \`::view-transition-new(...)\`.
Respect people who do not like motion: \`@media (prefers-reduced-motion: reduce)\`.
\`ViewTransition\` is still new. In browsers that lack it, the change simply happens without animation.
## demo
import { startTransition, useState, ViewTransition } from 'react';

function App() {
  const [big, setBig] = useState(false);
  return (
    <>
      <button onClick={() => startTransition(() => setBig(!big))}>Change size</button>
      <ViewTransition>
        <div style={{ width: big ? 220 : 80, height: 80, background: '#4a4fc4', borderRadius: 12 }} />
      </ViewTransition>
    </>
  );
}
## bug The change jumps without animation. Which line is the reason?
function App() {
  const [open, setOpen] = useState(false);
  return (
    <ViewTransition>
>>       <div onClick={() => setOpen(!open)}>{open ? <Big /> : <Small />}</div>
    </ViewTransition>
  );
}
= A normal state change is not animated. Wrap it: startTransition(() => setOpen(!open)).
## quiz Why should you check prefers-reduced-motion?
+ Movement can make some people feel ill
- It saves money
- Animations are not allowed on phones
- React needs it
= It is a system setting. Turn big movements off or make them a simple fade for these people.
## task
Clicking a floor in the list opens its page, and \`Back\` returns. Make both changes animated: wrap the view in \`ViewTransition\` and change the state inside \`startTransition\`. The picture of a floor has the same transition name in both views: \`floor-1\` for floor 1.
## start
= import { startTransition, useState, ViewTransition } from 'react';
= 
= const floors = [{ id: 1, name: 'Garden' }, { id: 2, name: 'Clouds' }];
= 
= function Picture({ floor, size }) {
=   return <div data-floor={floor.id} style={{ width: size, height: size, background: '#a9c7f5', borderRadius: 12 }} />;
= }
= 
= // Change App.
= function App() {
=   const [open, setOpen] = useState(null);
=   if (open) {
=     return (
=       <>
=         <Picture floor={open} size={160} />
=         <h2>{open.name}</h2>
=         <button onClick={() => setOpen(null)}>Back</button>
=       </>
=     );
=   }
=   return floors.map(f => (
=     <div key={f.id}>
=       <Picture floor={f} size={50} />
=       <button onClick={() => setOpen(f)}>{f.name}</button>
=     </div>
=   ));
= }
## done
import { startTransition, useState, ViewTransition } from 'react';

const floors = [{ id: 1, name: 'Garden' }, { id: 2, name: 'Clouds' }];

function Picture({ floor, size }) {
  return <div data-floor={floor.id} style={{ width: size, height: size, background: '#a9c7f5', borderRadius: 12 }} />;
}

// Change App.
function App() {
  const [open, setOpen] = useState(null);
  const go = floor => startTransition(() => setOpen(floor));
  if (open) {
    return (
      <>
        <ViewTransition name={\`floor-\${open.id}\`}><Picture floor={open} size={160} /></ViewTransition>
        <h2>{open.name}</h2>
        <button onClick={() => go(null)}>Back</button>
      </>
    );
  }
  return floors.map(f => (
    <div key={f.id}>
      <ViewTransition name={\`floor-\${f.id}\`}><Picture floor={f} size={50} /></ViewTransition>
      <button onClick={() => go(f)}>{f.name}</button>
    </div>
  ));
}
## test opening and going back works
await render(); await click('Garden'); await until(() => all('h2').length === 1, 'The page of the floor does not open.'); eq(text('h2'), 'Garden'); await click('Back'); await until(() => all('h2').length === 0 && all('[data-floor]').length === 2, 'Back does not return to the list.');
## test the pictures are named
ok(/<ViewTransition[^>]*name=\\{[^}]*floor-/.test(src), 'Give ViewTransition a name such as \`floor-\${f.id}\`.'); ok((src.match(/<ViewTransition/g) || []).length >= 2, 'Both views need a ViewTransition with the same name.');
## test the browser is asked to animate
if (document.startViewTransition) { let n = 0; const real = document.startViewTransition; document.startViewTransition = function (...a) { n++; return real.apply(document, a); }; try { await render(); await click('Clouds'); await until(() => all('h2').length === 1); await until(() => n > 0, 'Change the state inside startTransition.'); } finally { delete document.startViewTransition; } }
## hint
Three changes: a transition around the state change, a wrapper around the picture, the same name in both views.
## hint
\`const go = floor => startTransition(() => setOpen(floor));\` and \`<ViewTransition name={\`floor-\${open.id}\`}>\` around the Picture in both places.
## why
The shared name tells the browser that both pictures are the same thing. startTransition tells React that this change may be animated.

# Server Components
The top floors are so heavy that visitors must not carry them. The staff prepares them downstairs.
## learn
A **Server Component** runs only on the server. It can be \`async\` and read a database directly. Its code is never sent to the browser. It cannot use state, effects or \`onClick\`.
A **Client Component** starts with \`'use client'\` at the top of its file. It works as you know it. It is also rendered to HTML on the server for the first view.
Pass data from server to client as props. They must be **serializable**: text, numbers, plain objects, not normal functions.
\`'use server'\` marks a **Server Function** that the browser may call, for example from a form.
**CSR**: the browser builds the page. **SSR**: the server sends ready HTML for each request, and React makes it live (**hydration**). **SSG**: HTML is made once at build time.
You need a framework such as **Next.js** for this. Here in the game we only imitate the server part.
## demo
import { Suspense, use } from 'react';

// Imitation: on a real server, React waits for this function itself.
async function Hours() {
  const hours = await new Promise(go => setTimeout(() => go('9 to 5'), 500));
  return <p>Open {hours}</p>;
}
const page = Hours();

function FromServer() { return use(page); }
function App() {
  return <Suspense fallback={<p>The server is working...</p>}><FromServer /></Suspense>;
}
## quiz Which component must be a Client Component?
+ One with onClick and useState
- One that reads a database
- One that shows a long text
- One that formats a date
= Everything interactive needs the browser. The rest can stay on the server and costs the user no JavaScript.
## quiz Interview: what is hydration?
+ React attaches events and state to HTML that came from the server
- Loading CSS
- Clearing the cache
- Sending a form
= The user sees the page before it can react. If the server and the browser render different things, you get a hydration mismatch, for example from new Date() or Math.random().
## task
Write the Server Component \`FloorPage({ id })\`. It is \`async\` and waits for \`db.floor(id)\`.
It shows an \`h1\` with the name, a \`p\` like \`120 rooms\`, and the Client Component \`BookButton\` with the prop \`floor\` set to the name. When there is no such floor, it returns \`<p>Floor not found</p>\`. Use no hooks in it.
## file db.js
const floors = { 1: { name: 'Garden', rooms: 120 }, 2: { name: 'Clouds', rooms: 8 } };

export const db = {
  async floor(id) {
    await new Promise(go => setTimeout(go, 40));
    return floors[id] ?? null;
  },
};
## file BookButton.jsx
'use client';
import { useState } from 'react';

export function BookButton({ floor }) {
  const [booked, setBooked] = useState(false);
  return <button onClick={() => setBooked(true)}>{booked ? \`Booked \${floor}\` : 'Book'}</button>;
}
## start
= import { Suspense, use } from 'react';
= import { BookButton } from './BookButton';
= import { db } from './db';
= 
~ async function FloorPage({ id }) {
~   return <h1>?</h1>;
~ }
= // Write FloorPage above this line. The rest imitates a server.
= 
= const page = FloorPage({ id: 1 });
= function FromServer() { return use(page); }
= function App() {
=   return <Suspense fallback={<p>The server is working...</p>}><FromServer /></Suspense>;
= }
## done
import { Suspense, use } from 'react';
import { BookButton } from './BookButton';
import { db } from './db';

async function FloorPage({ id }) {
  const floor = await db.floor(id);
  if (!floor) return <p>Floor not found</p>;
  return (
    <>
      <h1>{floor.name}</h1>
      <p>{floor.rooms} rooms</p>
      <BookButton floor={floor.name} />
    </>
  );
}
// Write FloorPage above this line. The rest imitates a server.

const page = FloorPage({ id: 1 });
function FromServer() { return use(page); }
function App() {
  return <Suspense fallback={<p>The server is working...</p>}><FromServer /></Suspense>;
}
## test the page shows the floor from the database
await render(await $('FloorPage')({ id: 2 })); eq(text('h1'), 'Clouds'); see('8 rooms');
## test the button is interactive
await render(await $('FloorPage')({ id: 1 })); await click('Book'); see('Booked Garden');
## test an unknown floor says so
await render(await $('FloorPage')({ id: 99 })); eq(text(), 'Floor not found');
## test the server component uses no hooks
const f = src.slice(src.indexOf('async function FloorPage'), src.indexOf('const page')); ok(!/\\buse[A-Z]?\\w*\\(/.test(f), 'No hooks in a Server Component.');
## hint
On the server you can simply wait for the data and then return JSX. No effect, no state.
## hint
\`const floor = await db.floor(id); if (!floor) return <p>Floor not found</p>;\` and then the JSX with \`<BookButton floor={floor.name} />\`.
## why
The data is ready before anything is sent, so there is no loading code. Only the small button needs JavaScript in the browser.

# Patterns and old class components
In the cellar stands the old machine that ran the tower for years. Someone still has to look after it.
## learn
**Class components** are the old way. You will meet them at work and in interviews:
\`componentDidMount\` is like \`useEffect(..., [])\`, \`componentDidUpdate\` like an effect with a list, \`componentWillUnmount\` like the cleanup. State is \`this.state\`, changed with \`this.setState\`.
Patterns for sharing:
**Compound components** work together through context: \`<Tabs><Tab id="a">A</Tab><Panel id="a">...</Panel></Tabs>\`.
**Render props**: a function as a prop decides what to show. **Higher-order component**: a function that takes a component and returns a better one, such as \`memo\`. Custom hooks have replaced most uses of both.
## demo
import { Component } from 'react';

class Clock extends Component {
  state = { seconds: 0 };
  componentDidMount() {
    this.id = setInterval(() => this.setState(s => ({ seconds: s.seconds + 1 })), 1000);
  }
  componentWillUnmount() {
    clearInterval(this.id);
  }
  render() {
    return <p>{this.state.seconds} seconds</p>;
  }
}

function App() {
  return <Clock />;
}
## quiz Which hook code replaces componentWillUnmount?
+ The function returned from useEffect(..., [])
- useMemo
- useEffect without a list
- useRef
= The cleanup of an effect with an empty list runs when the component goes away.
## quiz What is a higher-order component?
+ A function that takes a component and returns a new one
- A component with many children
- The top component of the app
- A component that renders first
= memo is one. withRouter and connect are famous old examples. Today a custom hook often does the job.
## task
Write the compound components \`Tabs({ start, children })\`, \`Tab({ id, children })\` and \`Panel({ id, children })\`. They share the chosen id through context.
\`Tab\` is a button with \`role="tab"\` and \`aria-selected\`. \`Panel\` is a \`div\` with \`role="tabpanel"\` and shows only when its id is chosen. Two separate \`Tabs\` must not disturb each other.
## start
= import { createContext, useContext, useState } from 'react';
= 
~ const TabContext = createContext(null);
~ 
~ function Tabs({ start, children }) {
~   return children;
~ }
~ 
~ function Tab({ id, children }) {
~   return <button role="tab">{children}</button>;
~ }
~ 
~ function Panel({ id, children }) {
~   return <div role="tabpanel">{children}</div>;
~ }
= // Write Tabs, Tab and Panel above this line.
= 
= function App() {
=   return (
=     <Tabs start="rooms">
=       <Tab id="rooms">Rooms</Tab>
=       <Tab id="food">Food</Tab>
=       <Panel id="rooms">120 rooms with a view</Panel>
=       <Panel id="food">Soup of the day</Panel>
=     </Tabs>
=   );
= }
## done
import { createContext, useContext, useState } from 'react';

const TabContext = createContext(null);

function Tabs({ start, children }) {
  const [chosen, choose] = useState(start);
  return <TabContext value={{ chosen, choose }}>{children}</TabContext>;
}

function Tab({ id, children }) {
  const { chosen, choose } = useContext(TabContext);
  return (
    <button role="tab" aria-selected={chosen === id} onClick={() => choose(id)}>
      {children}
    </button>
  );
}

function Panel({ id, children }) {
  const { chosen } = useContext(TabContext);
  return chosen === id && <div role="tabpanel">{children}</div>;
}
// Write Tabs, Tab and Panel above this line.

function App() {
  return (
    <Tabs start="rooms">
      <Tab id="rooms">Rooms</Tab>
      <Tab id="food">Food</Tab>
      <Panel id="rooms">120 rooms with a view</Panel>
      <Panel id="food">Soup of the day</Panel>
    </Tabs>
  );
}
## test only the first panel shows
await render(); eq(all('[role=tabpanel]').map(e => e.textContent), ['120 rooms with a view']);
## test a click changes the panel
await render(); await click('Food'); eq(all('[role=tabpanel]').map(e => e.textContent), ['Soup of the day']);
## test the chosen tab is marked
await render(); eq(all('[role=tab]').map(e => e.getAttribute('aria-selected')), ['true', 'false']); await click('Food'); eq(all('[role=tab]').map(e => e.getAttribute('aria-selected')), ['false', 'true']);
## test two groups are independent
const h = React.createElement, T = $('Tabs'), B = $('Tab'), P = $('Panel'), group = n => h(T, { key: n, start: 'a' }, h(B, { id: 'a' }, \`A\${n}\`), h(B, { id: 'b' }, \`B\${n}\`), h(P, { id: 'a' }, \`one\${n}\`), h(P, { id: 'b' }, \`two\${n}\`)); await render(h('div', null, group(1), group(2))); await click('B2'); see('one1', 'two2'); hide('two1', 'one2');
## hint
Tabs holds the state. How can Tab and Panel read it when App passes them only an id?
## hint
Tabs: \`<TabContext value={{ chosen, choose }}>\`. Tab calls \`choose(id)\` on click. Panel returns \`chosen === id && <div role="tabpanel">...\`.
## why
The user of Tabs decides the order and the look, and the parts find each other through context. Many UI libraries, such as Radix, work this way.

# Your own full app
The top of the tower is empty. What stands there is up to you.
## learn
The last boss of the main road: a small complete app, with the parts that real apps have. You choose the look and the extra features. The checks only test the points in the task.
Plan like a professional. Which components are there? What is state, and what is worked out? What can fail?
After this level, build it again on your own computer: \`npm create vite@latest\`, choose React and TypeScript, and put it online.
## demo
import { useState } from 'react';

function App() {
  const [notes, setNotes] = useState(['Learn React']);
  return (
    <>
      <h1>My notes</h1>
      <button onClick={() => setNotes([...notes, \`Idea \${notes.length + 1}\`])}>New idea</button>
      <ul>{notes.map(n => <li key={n}>{n}</li>)}</ul>
    </>
  );
}
## order Put the steps of building a React app in order.
Draw the screen and split it into components
Build a version that only shows fixed data
Find the smallest state the app needs
Decide which component owns that state
Add the events that change it
= This is the "thinking in React" recipe. Many people start with the state and get lost.
## quiz What do you show in a job interview about your app?
+ Why you made your decisions, and what you would improve
- Only the code length
- The number of libraries
- Nothing, the code speaks
= Interviewers want to hear how you think. Explain one hard decision, one bug you solved and one thing you would do differently.
## task
Build a diary app \`App\`:
An \`h1\` with a title of your choice. A form with an input named \`title\`, a \`select\` named \`mood\` (\`good\`, \`okay\`, \`bad\`) and a button \`Save\`. Empty titles are not saved.
Saved entries appear in a \`ul\`, newest first, with the title and the mood. Each has a button \`Delete\`.
A search input with the label \`Search\` filters by title. A \`p\` with class \`count\` shows \`2 of 3 entries\`.
A button \`Theme\` switches the class \`dark\` on the outermost element.
Entries are kept in \`storage\` (from \`./storage\`, it works like localStorage) under the key \`diary\`, and come back when the app starts again. Broken saved text must not crash the app.
## file storage.js
const kept = new Map();
export const storage = {
  getItem: key => kept.get(key) ?? null,
  setItem: (key, text) => { kept.set(key, String(text)); },
};
## start
= import { useEffect, useState } from 'react';
= import { storage } from './storage';
= 
~ function readDiary() {
~   // read and parse, with [] when nothing is there or it is broken
~   return [];
~ }
~ 
~ function App() {
~   const [entries, setEntries] = useState(readDiary);
~   return (
~     <main>
~       <h1>My diary</h1>
~     </main>
~   );
~ }
## done
import { useEffect, useState } from 'react';
import { storage } from './storage';

function readDiary() {
  try {
    const saved = JSON.parse(storage.getItem('diary'));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function EntryForm({ onSave }) {
  function submit(formData) {
    const title = formData.get('title').trim();
    if (title) onSave({ id: crypto.randomUUID(), title, mood: formData.get('mood') });
  }
  return (
    <form action={submit}>
      <input name="title" aria-label="Title" />
      <select name="mood" aria-label="Mood">
        <option>good</option>
        <option>okay</option>
        <option>bad</option>
      </select>
      <button>Save</button>
    </form>
  );
}

function App() {
  const [entries, setEntries] = useState(readDiary);
  const [search, setSearch] = useState('');
  const [dark, setDark] = useState(false);
  const shown = entries.filter(e => e.title.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    storage.setItem('diary', JSON.stringify(entries));
  }, [entries]);

  return (
    <main className={dark ? 'dark' : ''}>
      <h1>My diary</h1>
      <button onClick={() => setDark(!dark)}>Theme</button>
      <EntryForm onSave={entry => setEntries(entries => [entry, ...entries])} />
      <label>Search <input value={search} onChange={e => setSearch(e.target.value)} /></label>
      <p className="count">{shown.length} of {entries.length} entries</p>
      <ul>
        {shown.map(e => (
          <li key={e.id}>
            {e.title} ({e.mood}){' '}
            <button onClick={() => setEntries(entries.filter(x => x.id !== e.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
## test entries are saved, newest first
await render(); await type('[name=title]', 'Rain'); await submit(); await until(() => all('li').length === 1, 'The entry does not appear.'); await type('[name=title]', 'Sun'); await type('[name=mood]', 'bad'); await submit(); await until(() => all('li').length === 2); ok(all('li')[0].textContent.includes('Sun') && all('li')[0].textContent.includes('bad'), 'The newest entry comes first, with its mood.');
## test empty titles are not saved
await render(); await type('[name=title]', '  '); await submit(); await wait(30); eq(all('li').length, 0);
## test the search filters and counts
await render(); for (const t of ['Rain', 'Sun', 'Train']) { await type('[name=title]', t); await submit(); await until(() => text('ul').includes(t)); } const s = all('label').find(l => l.textContent.includes('Search')); ok(s?.control, 'The search input needs the label Search.'); await type(s.control, 'rain'); eq(all('li').length, 2); eq(text('.count'), '2 of 3 entries');
## test Delete removes one entry
await render(); for (const t of ['A1', 'B2']) { await type('[name=title]', t); await submit(); await until(() => text('ul').includes(t)); } await click(all('li button').find(b => b.textContent.includes('Delete'))); eq(all('li').length, 1); see('A1');
## test the diary comes back
await render(); await type('[name=title]', 'Remember me'); await submit(); await until(() => all('li').length === 1); await wait(20); await unmount(); await render(); eq(all('li').length, 1); see('Remember me');
## test broken saved text does not crash
$('storage').setItem('diary', '{oops'); await render(); eq(all('li').length, 0); ok(all('form').length === 1);
## test Theme switches to dark
await render(); eq(all('.dark').length, 0); await click('Theme'); eq(all('.dark').length, 1);
## hint
Work in this order: form and list, delete, search and count, theme, saving. Check after each step.
## hint
\`useState(readDiary)\` reads once at the start, with \`try\` and \`catch\` around \`JSON.parse\`. An effect with \`[entries]\` saves. The visible list is worked out with filter.
## why
The entries are the only important state, and everything else follows from them. Reading is guarded, because saved data can always be broken.
`,"./worlds/9.md":`# Deep JS Mine
topic: JavaScript for interviews
color: #6b5137

# Closures
Every miner has a secret pocket. Nobody else can look inside, but the miner always can.
## learn
A **closure** is a function together with the variables around it. The function remembers them, even after the outer function has finished.
You use closures all the time in React: every event handler remembers the props and state of its render. That is also why **stale closures** happen.
They are good for private data: the variable cannot be reached from outside.
Famous question: a loop with \`var\` and \`setTimeout\`. \`var\` makes one shared variable, \`let\` makes a new one for each round.
## demo
function makeCounter() {
  let count = 0;
  return () => {
    count = count + 1;
    return count;
  };
}

const a = makeCounter();
const b = makeCounter();
console.log(a(), a(), a());
console.log(b());
## predict What does this print?
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i));
}
+ 3 3 3
- 0 1 2
- 0 0 0
- 2 2 2
= var makes one i for the whole loop. The timers run after the loop, when i is 3. With let you get 0 1 2.
## quiz Why does a click handler with setTimeout sometimes show an old count?
+ It remembers the count of the render in which it was made
- setTimeout copies the state
- React is slow
- The count is a ref
= Each render has its own count. The timer keeps the one from its own render. Read a ref or use the setter's function form for the latest value.
## task
Write \`makeWallet(start)\`. It returns an object with \`add(n)\`, \`spend(n)\` and \`balance()\`. \`spend\` returns \`false\` and changes nothing when there is not enough money, otherwise \`true\`. Nobody can change the money from outside.
Write \`once(fn)\`. It returns a function that calls \`fn\` only the first time and then always gives the first result.
## start
~ function makeWallet(start) {
~   let money = start;
~   return { money };
~ }
~ 
~ function once(fn) {
~   return fn;
~ }
~ 
~ const wallet = makeWallet(10);
~ console.log(wallet);
## done
function makeWallet(start) {
  let money = start;
  return {
    add: n => { money += n; },
    spend: n => {
      if (n > money) return false;
      money -= n;
      return true;
    },
    balance: () => money,
  };
}

function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

const wallet = makeWallet(10);
console.log(wallet.spend(50), wallet.balance());
## test the wallet adds and spends
const w = $('makeWallet')(10); w.add(5); eq(w.balance(), 15); eq(w.spend(6), true); eq(w.balance(), 9); eq(w.spend(100), false); eq(w.balance(), 9);
## test the money is private, and each wallet has its own
const f = $('makeWallet'), a = f(1), b = f(2); a.money = 999; a.add(1); eq([a.balance(), b.balance()], [2, 2]);
## test once calls the function a single time
let n = 0; const f = $('once')((a, b) => { n++; return a + b; }); eq([f(1, 2), f(5, 5), f(9, 9)], [3, 3, 3]); eq(n, 1);
## test once works for a function that returns undefined
let n = 0; const f = $('once')(() => { n++; }); f(); f(); eq(n, 1);
## hint
Keep the secret in a variable of the outer function. Return only functions that use it.
## hint
For once: \`let called = false; let result;\` outside, and inside the returned function \`if (!called) { called = true; result = fn(...args); } return result;\`
## why
The returned functions share the variables of the call that made them. Every new call makes a new set of variables.

# Scope and hoisting
A miner calls for a tool that has not arrived yet. Sometimes it works, and nobody knows why.
## learn
\`let\` and \`const\` live inside the nearest \`{ }\`. \`var\` lives in the whole function.
**Hoisting**: JavaScript knows all names of a scope before it runs. Function declarations are ready at once. \`var\` exists but is \`undefined\`. \`let\` and \`const\` exist but may not be touched before their line. This time is called the **temporal dead zone**, and touching them throws an error.
\`const\` fixes the name, not the content: you can still push into a const array.
\`==\` converts types first, \`===\` does not. Use \`===\`. \`null == undefined\` is true.
**Falsy** values: \`false\`, \`0\`, \`''\`, \`null\`, \`undefined\`, \`NaN\`. Everything else is truthy, also \`[]\` and \`'0'\`.
## demo
console.log(typeof early, later);
function early() {}
var later = 5;

{
  let inside = 'only here';
  console.log(inside);
}

console.log(0 == '', 0 === '', null == undefined, NaN === NaN);
## predict What happens?
console.log(gem);
let gem = 'ruby';
+ A ReferenceError
- undefined
- ruby
- null
= gem exists from the start of the scope, but it cannot be used before its line. With var you would get undefined.
## predict What does this print?
const list = [1];
list.push(2);
console.log(list.length, Boolean([]), Boolean(''));
+ 2 true false
- An error, list is const
- 2 false false
- 1 true true
= const only forbids a new value for the name. An empty array is truthy, empty text is falsy.
## task
The function has four bugs from \`var\`, \`==\` and falsy checks. Repair \`report(values)\`:
It returns an object \`{ zeros, missing, last }\`. \`zeros\` counts values that are exactly the number 0 (not \`''\` or \`false\`). \`missing\` counts \`null\` and \`undefined\`. \`last\` is a list of functions, and function number i returns \`values[i]\`.
## start
= // Repair this function.
= function report(values) {
=   var zeros = 0;
=   var missing = 0;
=   var last = [];
=   for (var i = 0; i < values.length; i++) {
=     if (values[i] == 0) zeros++;
=     if (!values[i]) missing++;
=     last.push(() => values[i]);
=   }
=   return { zeros, missing, last };
= }
= 
= console.log(report([0, '', null, 5]));
## done
// Repair this function.
function report(values) {
  let zeros = 0;
  let missing = 0;
  const last = [];
  for (let i = 0; i < values.length; i++) {
    if (values[i] === 0) zeros++;
    if (values[i] === null || values[i] === undefined) missing++;
    last.push(() => values[i]);
  }
  return { zeros, missing, last };
}

console.log(report([0, '', null, 5]));
## test only real zeros count
eq($('report')([0, '', false, '0', 0, 7]).zeros, 2);
## test only null and undefined are missing
eq($('report')([0, '', null, undefined, false, NaN]).missing, 2);
## test every function keeps its own value
eq($('report')(['a', 'b', 'c']).last.map(f => f()), ['a', 'b', 'c']);
## hint
Look at each comparison: which values does it let through? Then look at the i inside the arrow function.
## hint
\`=== 0\` for zeros, \`=== null || === undefined\` for missing (or \`== null\`), and \`let i\` in the loop.
## why
Strict comparison lets only the exact value through. let gives every round of the loop its own i for the closure to remember.

# this and prototypes
"Give it to this miner!" calls the boss. Everyone looks around: which one?
## learn
\`this\` depends on **how a function is called**, not where it was written.
\`mine.dig()\`: this is \`mine\`. \`dig()\` alone: undefined in strict code. \`new Miner()\`: the new object. \`dig.call(x)\`, \`dig.apply(x)\`, \`dig.bind(x)\`: you choose it.
**Arrow functions** have no \`this\` of their own. They use the one around them.
A method passed as a callback loses its object. Old class components therefore needed \`this.go = this.go.bind(this)\`.
**Prototypes**: when an object lacks a property, JavaScript looks in its prototype, then in the next one. \`class\` is a nicer way to write this.
## demo
class Miner {
  constructor(name) { this.name = name; }
  hello() { return \`I am \${this.name}\`; }
}
const ana = new Miner('Ana');
const loose = ana.hello;

console.log(ana.hello());
console.log(loose.call({ name: 'someone else' }));
console.log(Object.hasOwn(ana, 'hello'), 'hello' in ana);
## predict What does this print?
const mine = {
  gold: 5,
  show: () => typeof this,
  count() { return this.gold; },
};
console.log(mine.count());
+ 5
- undefined
- 0
- An error
= count is called on mine, so this is mine. The arrow function show would not get mine as this.
## bug The timer prints undefined. Which line is wrong?
class Lamp {
  constructor() { this.oil = 9; }
  report() { console.log(this.oil); }
  start() {
>>     setTimeout(this.report, 100);
  }
}
= The method is passed without its object, so this is lost. Write setTimeout(() => this.report(), 100).
## task
Write your own \`bind\`: \`myBind(fn, self, ...first)\` returns a function that calls \`fn\` with \`this\` set to \`self\`, the first arguments, and then the new ones. Do not use the built-in \`bind\`.
Write a class \`Cart\` with a method \`add(rock)\` that returns the cart itself, so calls can be chained, and a getter \`weight\` that adds up \`rock.kg\`.
## start
~ function myBind(fn, self, ...first) {
~   return fn;
~ }
~ 
~ class Cart {
~   rocks = [];
~   add(rock) {}
~ }
~ 
~ console.log(new Cart());
## done
function myBind(fn, self, ...first) {
  return (...rest) => fn.apply(self, [...first, ...rest]);
}

class Cart {
  rocks = [];

  add(rock) {
    this.rocks.push(rock);
    return this;
  }

  get weight() {
    return this.rocks.reduce((sum, rock) => sum + rock.kg, 0);
  }
}

console.log(new Cart().add({ kg: 3 }).add({ kg: 4 }).weight);
## test myBind sets this and the arguments
const f = $('myBind')(function (a, b, c) { return [this.x, a, b, c]; }, { x: 9 }, 1, 2); eq(f(3), [9, 1, 2, 3]);
## test the built-in bind is not used
ok(!/\\.bind\\(/.test(src), 'Use apply or call.');
## test add can be chained
const C = $('Cart'), c = new C(); eq(c.add({ kg: 3 }).add({ kg: 4 }).weight, 7);
## test every cart has its own rocks
const C = $('Cart'), a = new C(), b = new C(); a.add({ kg: 5 }); eq([a.weight, b.weight], [5, 0]);
## hint
There are two built-in methods that call a function with a chosen this: call and apply.
## hint
\`return (...rest) => fn.apply(self, [...first, ...rest]);\` For chaining, \`add\` ends with \`return this;\`. A getter is written \`get weight() { ... }\`.
## why
apply sets this for one call, and the closure remembers self and the first arguments. Returning this lets the next call work on the same cart.

# Copying and equality
Two miners share one map. One draws on it, and the other gets lost.
## learn
Text, numbers and booleans are copied by **value**. Objects and arrays are passed by **reference**: two names, one object.
\`{} === {}\` is false, because they are two different objects.
**Shallow copy**: \`{ ...a }\`, \`[...a]\`. Only the first level is new. Inner objects are still shared.
**Deep copy**: \`structuredClone(a)\`. \`JSON.parse(JSON.stringify(a))\` loses dates, undefined, Map and functions.
React compares with \`Object.is\` and \`memo\` compares shallowly, so all of this matters for your components.
\`Map\` keeps any kind of key, \`Set\` keeps unique values.
## demo
const a = { name: 'Map', rooms: [1, 2] };
const shallow = { ...a };
const deep = structuredClone(a);

a.rooms.push(3);
console.log(shallow.rooms.length, deep.rooms.length);
console.log([1] === [1], [...new Set([1, 1, 2])]);
## predict What does this print?
const a = { x: { n: 1 } };
const b = { ...a };
b.x.n = 5;
console.log(a.x.n);
+ 5
- 1
- undefined
- An error
= The spread copies only the first level. a.x and b.x are the same object, so the change is seen in both.
## quiz Which one makes a real deep copy with dates intact?
+ structuredClone(data)
- { ...data }
- JSON.parse(JSON.stringify(data))
- Object.assign({}, data)
= Spread and assign are shallow. JSON turns dates into text. structuredClone keeps dates, Map and Set, but it cannot copy functions.
## task
Write \`deepEqual(a, b)\`. It is true when two values have the same content: simple values (\`NaN\` equals \`NaN\`), arrays and plain objects, at any depth.
Write \`deepCopy(value)\` for simple values, arrays and plain objects, without \`structuredClone\` and without \`JSON\`.
## start
~ function deepEqual(a, b) {
~   return a === b;
~ }
~ 
~ function deepCopy(value) {
~   return value;
~ }
~ 
~ console.log(deepEqual({ a: [1] }, { a: [1] }));
## done
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length
    && keys.every(key => Object.hasOwn(b, key) && deepEqual(a[key], b[key]));
}

function deepCopy(value) {
  if (typeof value !== 'object' || value === null) return value;
  if (Array.isArray(value)) return value.map(deepCopy);
  return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, deepCopy(v)]));
}

console.log(deepEqual({ a: [1] }, { a: [1] }));
## test equal content is equal
const f = $('deepEqual'); ok(f({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }) === true, 'Nested content should be equal.'); ok(f({ a: 1, b: 2 }, { b: 2, a: 1 }) === true, 'The order of the keys does not matter.'); ok(f(NaN, NaN) === true, 'NaN should equal NaN.');
## test different content is not
const f = $('deepEqual'); eq([f({ a: 1 }, { a: 2 }), f({ a: 1 }, { a: 1, b: 2 }), f({ a: undefined }, { b: undefined }), f([1], { 0: 1 }), f(null, {}), f(1, '1')], [false, false, false, false, false, false]);
## test the copy has the same content
const x = { a: [1, { b: null }], c: 'd' }; eq($('deepCopy')(x), x);
## test changing the copy leaves the original alone
const x = { a: [1, { b: 2 }] }, y = $('deepCopy')(x); y.a[1].b = 99; y.a.push(3); eq(x, { a: [1, { b: 2 }] });
## test it is written by hand
ok(!/structuredClone|JSON\\./.test(src), 'Write it yourself this time.');
## hint
Both functions call themselves for the inner values. First handle the simple case where there is nothing inside.
## hint
Remember that \`typeof null\` is 'object'. Compare the number of keys, then every key with \`deepEqual(a[key], b[key])\`. For the copy: \`value.map(deepCopy)\` for arrays, and \`Object.entries\` for objects.
## why
Recursion follows the data as deep as it goes. The simple values stop it.

# The event loop
There is one lift in the mine. Who goes first: the timer, the promise or the boss?
## learn
JavaScript does one thing at a time on one **call stack**.
Things that must wait are handled outside, and their callbacks queue up:
**Microtasks**: promises (\`then\`, code after \`await\`), \`queueMicrotask\`. All of them run as soon as the current code is finished.
**Tasks**: \`setTimeout\`, clicks, messages. One at a time, and only after all microtasks.
So the order is: normal code, then promises, then timers. The browser paints between tasks. Long code blocks everything, also clicks.
\`Promise.all\` fails when one fails. \`allSettled\` waits for all. \`race\` takes the first one that finishes, \`any\` the first that succeeds.
## demo
console.log('1 normal');
setTimeout(() => console.log('4 timer'), 0);
Promise.resolve().then(() => console.log('3 promise'));
console.log('2 normal');
## predict In what order?
setTimeout(() => console.log('A'), 0);
Promise.resolve().then(() => console.log('B'));
console.log('C');
+ C B A
- A B C
- C A B
- B C A
= Normal code first, then the microtasks (promises), then the timer, even with 0 milliseconds.
## quiz You start 3 requests and need all answers, even if some fail. What do you use?
+ Promise.allSettled
- Promise.all
- Promise.race
- Three awaits in a row
= allSettled reports the result of every promise. all gives up at the first failure. Three awaits in a row are slow, because each waits for the one before.
## task
Write \`myAll(promises)\`, your own \`Promise.all\`, without using it. It resolves to all results in the **original order**, rejects with the first error, accepts plain values, and gives \`[]\` for an empty list.
Write \`retry(fn, times)\`. It calls the async function \`fn\` until it works, at most \`times\` times, and then throws the last error.
## start
~ function myAll(promises) {
~   return new Promise((resolve, reject) => {
~     // collect the results here
~   });
~ }
~ 
~ async function retry(fn, times) {
~   return fn();
~ }
## done
function myAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let left = promises.length;
    if (left === 0) resolve(results);
    promises.forEach((promise, i) => {
      Promise.resolve(promise).then(value => {
        results[i] = value;
        left--;
        if (left === 0) resolve(results);
      }, reject);
    });
  });
}

async function retry(fn, times) {
  let last;
  for (let i = 0; i < times; i++) {
    try {
      return await fn();
    } catch (error) {
      last = error;
    }
  }
  throw last;
}
## test the results keep their order
const later = (ms, v) => new Promise(r => setTimeout(() => r(v), ms)); eq(await $('myAll')([later(40, 'a'), later(5, 'b'), 'c']), ['a', 'b', 'c']);
## test an empty list and a failure
eq(await Promise.race([$('myAll')([]), sleep(300).then(() => 'nothing')]), []); let e; try { await Promise.race([$('myAll')([Promise.reject(new Error('no')), 1]), sleep(300)]); } catch (x) { e = x.message; } eq(e, 'no');
## test they run at the same time
const later = ms => new Promise(r => setTimeout(r, ms)), t = performance.now(); await $('myAll')([later(80), later(80), later(80)]); ok(performance.now() - t < 200, 'Do not wait for them one after the other.');
## test Promise.all is not used
ok(!/Promise\\.all\\b/.test(src), 'Write it without Promise.all.');
## test retry tries until it works
let n = 0; eq(await $('retry')(async () => { n++; if (n < 3) throw new Error('x'); return 'ok'; }, 5), 'ok'); eq(n, 3);
## test retry gives up with the last error
let n = 0, e; try { await $('retry')(async () => { n++; throw new Error('fail ' + n); }, 3); } catch (x) { e = x.message; } eq([n, e], [3, 'fail 3']);
## hint
Count how many promises are still open. Store each result at its own index, not with push.
## hint
\`Promise.resolve(p).then(value => { results[i] = value; left--; if (left === 0) resolve(results); }, reject)\`. In retry you need \`return await fn()\` inside \`try\`, otherwise catch never sees the error.
## why
Every promise writes into its own place, so the order is safe. The counter tells when the last one has arrived.

# Your own array methods
The mine's machines are locked. The foreman asks: can you build them yourself?
## learn
Interviewers love "write your own \`map\`". It shows that you know loops, callbacks and return values.
\`map(fn)\`, \`filter(fn)\` and \`reduce(fn, start)\` call \`fn(item, index, array)\`.
\`reduce\` carries one value through the list: \`[1, 2, 3].reduce((sum, n) => sum + n, 0)\`. Almost every list job can be done with it.
Know the cost: one loop over n items is **O(n)**. A loop inside a loop is **O(n²)**. Looking up a key in a \`Map\` or \`Set\` is O(1), so it often removes the inner loop.
## demo
const rocks = [{ kind: 'gold', kg: 2 }, { kind: 'iron', kg: 9 }, { kind: 'gold', kg: 3 }];

const total = rocks.reduce((sum, r) => sum + r.kg, 0);
const byKind = rocks.reduce((all, r) => ({ ...all, [r.kind]: (all[r.kind] ?? 0) + r.kg }), {});

console.log(total, byKind);
## predict What does this print?
console.log(['1', '2', '3'].map(Number), [3, 10, 2].sort());
+ [1, 2, 3] [10, 2, 3]
- [1, 2, 3] [2, 3, 10]
- ["1", "2", "3"] [2, 3, 10]
- [1, 2, 3] [3, 10, 2]
= sort compares as text by default, so "10" comes before "2". Use sort((a, b) => a - b) for numbers.
## quiz You check for each of 10 000 names whether it is in a second list of 10 000. What is fast?
+ Put the second list into a Set and use has
- list.includes inside filter
- Two for loops
- Sort both lists every time
= includes looks through the list for each name: up to 100 million steps. A Set answers at once, so it is about 20 000 steps.
## task
Without the built-in versions, write:
\`myMap(list, fn)\`, \`myFilter(list, fn)\` and \`myReduce(list, fn, start)\`. The callbacks get the item and the index.
\`flatten(list)\` makes a nested list flat at any depth: \`[1, [2, [3]]]\` becomes \`[1, 2, 3]\`.
\`groupBy(list, fn)\` returns an object of lists: \`groupBy([1, 2, 3], n => n % 2 ? 'odd' : 'even')\` gives \`{ odd: [1, 3], even: [2] }\`.
## start
~ function myMap(list, fn) {
~   const result = [];
~   for (let i = 0; i < list.length; i++) {
~     // fill the result
~   }
~   return result;
~ }
~ 
~ function myFilter(list, fn) {}
~ 
~ function myReduce(list, fn, start) {}
~ 
~ function flatten(list) {}
~ 
~ function groupBy(list, fn) {}
## done
function myMap(list, fn) {
  const result = [];
  for (let i = 0; i < list.length; i++) result.push(fn(list[i], i));
  return result;
}

function myFilter(list, fn) {
  const result = [];
  for (let i = 0; i < list.length; i++) {
    if (fn(list[i], i)) result.push(list[i]);
  }
  return result;
}

function myReduce(list, fn, start) {
  let value = start;
  for (let i = 0; i < list.length; i++) value = fn(value, list[i], i);
  return value;
}

function flatten(list) {
  return myReduce(list, (all, item) => (Array.isArray(item) ? [...all, ...flatten(item)] : [...all, item]), []);
}

function groupBy(list, fn) {
  const groups = {};
  for (const item of list) {
    const key = fn(item);
    groups[key] = [...(groups[key] ?? []), item];
  }
  return groups;
}
## test myMap
eq($('myMap')([5, 6], (x, i) => x * 10 + i), [50, 61]);
## test myFilter
eq($('myFilter')([1, 2, 3, 4], (x, i) => x % 2 === 0 || i === 0), [1, 2, 4]);
## test myReduce
eq($('myReduce')([1, 2, 3], (a, b) => a + b, 10), 16); eq($('myReduce')([], (a, b) => a + b, 7), 7);
## test flatten goes to any depth
eq($('flatten')([1, [2, [3, [4]], 5], []]), [1, 2, 3, 4, 5]);
## test groupBy
eq($('groupBy')([1, 2, 3], n => (n % 2 ? 'odd' : 'even')), { odd: [1, 3], even: [2] });
## test the built-in versions are not used
ok(!/\\.(map|filter|reduce|reduceRight|flat|flatMap)\\(|Object\\.groupBy/.test(src), 'Use loops instead of the built-in methods.');
## hint
Every one of them starts with an empty result and a loop.
## hint
flatten calls itself: when \`Array.isArray(item)\`, add \`...flatten(item)\`, otherwise add the item. For groupBy use \`groups[key] ??= []\` and then push.
## why
All five are one loop and one result. Once you see that, the built-in methods hold no secrets.

# The interview toolbox
At the bottom of the mine lies a box with three tools. Every company asks for them.
## learn
**Debounce**: wait until things are quiet, then act once. For search boxes and automatic saving.
**Throttle**: act at most once in a time span. For scrolling and moving the mouse.
**Memoize**: remember results for the same input. This is what \`useMemo\` does for one result.
All three are closures around a timer, a time or a Map.
**Event emitter**: \`on\`, \`off\` and \`emit\`. It is the heart of stores and of the DOM events.
## demo
function debounce(fn, ms) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), ms);
  };
}

const save = debounce(text => console.log('Saved', text), 300);
save('R');
save('Re');
save('React');
## quiz A search box asks the server while you type. What fits?
+ Debounce, so it asks once when you pause
- Throttle, every 10 ms
- Memoize only
- Nothing, ask on every key
= With debounce, "react" sends one request instead of five. Keep the race condition in mind too.
## gap Complete the debounce.
return (...args) => {
  ___;
  id = setTimeout(() => fn(...args), ms);
};
+ clearTimeout(id)
- fn(...args)
- id = null
- return id
= Each call cancels the timer of the call before. Only the last one survives the quiet time.
## task
Write \`debounce(fn, ms)\`: calls \`fn\` once, \`ms\` after the last call, with the last arguments.
Write \`throttle(fn, ms)\`: calls \`fn\` at once, then ignores calls until \`ms\` have passed.
Write \`memoize(fn)\`: remembers the result for the same arguments, whatever their number.
Write the class \`Emitter\` with \`on(name, fn)\`, which returns a function to stop, and \`emit(name, ...args)\`.
## start
~ function debounce(fn, ms) {
~   let id;
~   return (...args) => {};
~ }
~ 
~ function throttle(fn, ms) {
~   return (...args) => {};
~ }
~ 
~ function memoize(fn) {
~   return fn;
~ }
~ 
~ class Emitter {
~   on(name, fn) {}
~   emit(name, ...args) {}
~ }
## done
function debounce(fn, ms) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), ms);
  };
}

function throttle(fn, ms) {
  let ready = true;
  return (...args) => {
    if (!ready) return;
    ready = false;
    setTimeout(() => { ready = true; }, ms);
    fn(...args);
  };
}

function memoize(fn) {
  const known = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (!known.has(key)) known.set(key, fn(...args));
    return known.get(key);
  };
}

class Emitter {
  listeners = {};

  on(name, fn) {
    this.listeners[name] = [...(this.listeners[name] ?? []), fn];
    return () => {
      this.listeners[name] = this.listeners[name].filter(f => f !== fn);
    };
  }

  emit(name, ...args) {
    (this.listeners[name] ?? []).forEach(fn => fn(...args));
  }
}
## test debounce waits for quiet and uses the last value
const got = [], f = $('debounce')(x => got.push(x), 60); f(1); f(2); await sleep(20); f(3); eq(got, []); await sleep(130); eq(got, [3]); f(4); await sleep(130); eq(got, [3, 4]);
## test throttle acts at once and then rests
const got = [], f = $('throttle')(x => got.push(x), 80); f(1); f(2); f(3); eq(got, [1]); await sleep(140); f(4); eq(got, [1, 4]);
## test memoize remembers
let n = 0; const f = $('memoize')((a, b) => { n++; return a + b; }); eq([f(1, 2), f(1, 2), f(2, 1), f(2, 1)], [3, 3, 3, 3]); eq(n, 2);
## test memoize remembers undefined and tells types apart
let n = 0; const f = $('memoize')(x => { n++; return undefined; }); f(1); f(1); eq(n, 1); f('1'); eq(n, 2, 'The number 1 and the text "1" are different');
## test Emitter calls the listeners, and they can stop
const E = $('Emitter'), e = new E(), got = []; const stop = e.on('dig', (a, b) => got.push(a + b)); e.on('dig', () => got.push('x')); e.emit('dig', 1, 2); stop(); e.emit('dig', 5, 5); e.emit('nothing'); eq(got, [3, 'x', 'x']);
## hint
Each tool keeps one thing in the outer function: a timer ID, a ready flag, or a Map.
## hint
memoize: \`const key = JSON.stringify(args); if (!known.has(key)) known.set(key, fn(...args)); return known.get(key);\`. Emitter.on ends with a function that filters \`fn\` out again.
## why
Every tool is a closure that remembers something between calls. Say this sentence in an interview, then explain the time or key it remembers.
`}),Ce=Array.from({length:11},(e,t)=>function(e,t){let[n,...r]=t.split(/^# /m).slice(1),[i,...a]=n.split(`
`),o=e=>a.find(t=>t.startsWith(e+`: `)).slice(e.length+2);return{n:e,name:i.trim(),topic:o(`topic`),color:o(`color`),levels:r.map((t,n)=>{let[i,...a]=t.split(/^## /m),[o,...s]=i.split(`
`),c=n===r.length-1,l=`${e}.${c?`boss`:n+1}`,u={id:l,world:e,n,boss:c,title:o.trim(),story:s.join(` `).trim(),learn:``,demo:``,puzzles:[],task:``,start:{easy:``,medium:``,hard:``},done:``,why:``,tests:[],types:[],hints:[],files:{},html:``,typed:!1};for(let e of a){let t=e.indexOf(`
`),[n,...r]=e.slice(0,t).trim().split(` `),i=r.join(` `),a=ye(e.slice(t+1));if(n===`start`)u.start=xe(a);else if(n===`learn`||n===`demo`||n===`task`||n===`done`||n===`why`||n===`html`)u[n]=a;else if(n===`test`)u.tests.push({name:i,code:a});else if(n===`type`)u.types.push({name:i,code:a}),u.typed=!0;else if(n===`typed`)u.typed=!0;else if(n===`hint`)u.hints.push(a);else if(n===`file`)u.files[i]=a;else if([`quiz`,`predict`,`gap`,`order`,`bug`].includes(n))u.puzzles.push(be(n,i,a));else throw Error(`${l}: unknown part "${n}"`)}return u})}}(t,Se[`./worlds/${t}.md`])),we=Ce.flatMap(e=>e.levels),w=e=>we.find(t=>t.id===e),T=e=>e.typed||e.world===4?`main.tsx`:`main.jsx`,Te="# JavaScript\n## What is a closure?\nA function that remembers the variables around it, even after the outer function has finished. Used for private data, event handlers, debounce and every React handler.\n## What is the difference between `var`, `let` and `const`?\n`var` belongs to the whole function and is `undefined` before its line. `let` and `const` belong to the block and cannot be used before their line. `const` cannot get a new value, but the object inside can still change.\n## What is hoisting?\nJavaScript knows all names of a scope before it runs the code. Function declarations work at once, `var` is undefined, `let` and `const` throw an error until their line.\n## What is the difference between `==` and `===`?\n`==` converts the types first, `===` compares value and type. Use `===`. A common exception is `x == null`, which is true for null and undefined.\n## How does the event loop work?\nCode runs on one call stack. When it is empty, all microtasks run (promises), then one task (timers, clicks). So `Promise.then` runs before `setTimeout(..., 0)`.\n## What decides the value of `this`?\nHow the function is called. `obj.f()` gives obj, `new F()` the new object, `call`, `apply` and `bind` let you choose. Arrow functions take `this` from the code around them.\n## What is the difference between null and undefined?\n`undefined` means nothing was set. `null` is a value you give on purpose to say \"empty\".\n## What is the difference between a shallow and a deep copy?\nA shallow copy (`{ ...a }`) copies the first level only, inner objects are shared. A deep copy (`structuredClone(a)`) copies everything.\n## What is the difference between `Promise.all`, `allSettled`, `race` and `any`?\n`all` needs every promise and fails with the first failure. `allSettled` waits for all and reports each result. `race` takes the first that finishes. `any` takes the first that succeeds.\n## What are debounce and throttle?\nDebounce waits for quiet and then acts once, for example in a search box. Throttle acts at most once in a time span, for example while scrolling.\n## What is event delegation?\nOne listener on a parent handles the events of all children, because events bubble up. It saves listeners and works for children added later.\n## What is prototypal inheritance?\nWhen an object lacks a property, JavaScript looks in its prototype, and then in the prototype of that. `class` is a nicer way to write it.\n## When do you use Map instead of an object?\nWhen keys are not text, when you add and remove often, when the order and `size` matter, or when keys come from users.\n## What is the difference between `??` and `||`?\n`??` uses the fallback only for null and undefined. `||` also uses it for 0, empty text and false.\n# React basics\n## What is React and why use it?\nA library for building screens from components. You describe the screen for the current data, and React updates the page. That is easier to reason about than changing the DOM by hand.\n## What is JSX?\nHTML-like code in JavaScript. A build tool turns it into function calls that create React elements. Browsers cannot read it directly.\n## What is the virtual DOM?\nA light description of the screen in memory. React compares the new one with the old one and changes only what differs in the real DOM.\n## How does reconciliation work?\nReact compares element trees. A different type at the same place means: throw the old part away and build a new one. The same type keeps the DOM and the state. In lists, keys tell which item is which.\n## Why do lists need keys, and why not the index?\nKeys let React match old items with new ones. With the index, sorting or removing items mixes up their state, for example the text in an input.\n## What is the difference between props and state?\nProps come from the parent and are read-only. State belongs to the component and changes over time. A change in either leads to a new render.\n## What is a controlled component?\nAn input whose value comes from React state through `value` and `onChange`. An uncontrolled input keeps its value in the DOM, and you read it with a ref or FormData.\n## What does lifting state up mean?\nMoving state to the closest shared parent when several components need it. The value goes down as a prop and changes come up through a function.\n## What is prop drilling, and how do you avoid it?\nPassing props through components that do not need them. Pass components as children, use context, or use a store.\n## What does Strict Mode do?\nOnly in development: it renders components twice and starts effects twice to find impure code and missing cleanups.\n## Why must state never be changed directly?\nReact compares by identity. The same object means no change, so nothing renders. New objects also make undo, memo and debugging possible.\n## What is the difference between an element and a component?\nA component is a function. An element is the object it returns, a description such as `{ type: 'h1', props }`.\n# Hooks\n## What are the rules of hooks, and why do they exist?\nCall hooks only at the top level of components and custom hooks. React identifies them by their order, so the order must be the same in every render. The hook `use` may be called in conditions.\n## Is setState synchronous?\nNo. It asks for a new render, and the value of the current render never changes. Several updates in one event are batched into one render.\n## When do you need `setCount(c => c + 1)`?\nWhen the new value depends on the old one, especially in timers, after `await`, or with several updates in one event.\n## What is useEffect for, and when do you not need it?\nTo connect to things outside React: network, timers, listeners. Not for values you can work out while rendering, and not for reactions to a click.\n## When does the cleanup of an effect run?\nBefore the effect runs again and when the component is removed. It gets the values of the old render.\n## What is the difference between useEffect and useLayoutEffect?\n`useLayoutEffect` runs before the browser paints and blocks it. Use it only to measure or move things without a flicker.\n## What is a stale closure, and how do you fix it?\nA function that still sees the values of an old render. Fix the dependency list, use the setter's function form, a ref, or `useEffectEvent`.\n## When do you use useReducer instead of useState?\nWhen many events change the same state or the next state has complex rules. A reducer is a pure function and easy to test.\n## What is the difference between useMemo and useCallback?\n`useMemo` keeps a result, `useCallback` keeps a function. `useCallback(fn, d)` is the same as `useMemo(() => fn, d)`.\n## What is a ref used for?\nFor a DOM element or a value that must survive renders without causing one, such as a timer ID.\n## How do you share logic between components?\nWith a custom hook. It shares the code, not the state. Older ways are higher-order components and render props.\n## How do you prevent a race condition when loading data?\nIn the cleanup, abort the request with an AbortController or set an ignore flag, so an old answer cannot overwrite a new one. Libraries such as TanStack Query do it for you.\n# Performance\n## What makes a component render again?\nIts own state, a render of its parent, or a context it reads. Changed props alone are not the trigger: they arrive because the parent rendered.\n## Does a render always change the DOM?\nNo. In the render phase React only calls components and compares. In the commit phase it changes what differs.\n## When does React.memo help, and when not?\nIt helps for slow components that often get the same props. It does not help when a prop is a new object or function every time, or when the state is the component's own.\n## A page is slow. What do you do?\nMeasure with the React Profiler and the browser's Performance tab. Then move state down, split slow parts, memoise what is proven slow, virtualise long lists and split the bundle.\n## What is the React Compiler?\nA build tool that adds memoisation for you, if the code follows the rules of React. It replaces most hand-written memo, useMemo and useCallback.\n## What is code splitting?\nLoading parts of the code only when they are needed, with `import()`, `lazy` and `Suspense`. Most apps start by splitting by page.\n## What are Core Web Vitals?\nLCP: how soon the main content shows. INP: how quickly the page reacts to input. CLS: how much the layout jumps.\n## What is concurrent rendering?\nReact can pause a slow render for something more urgent, such as typing. You use it through `useTransition` and `useDeferredValue`.\n# Data and server\n## What is the difference between client state and server state?\nClient state belongs to the app, such as an open menu. Server state is a copy of data that others can change. It needs caching and refreshing, so use a tool such as TanStack Query.\n## What does Suspense do?\nIt shows a fallback while something below it is not ready: lazy code, or a promise read with `use`.\n## What is an Action in React 19?\nAn async function run inside a transition, for example `<form action={fn}>`. React tracks it, and `useActionState`, `useFormStatus` and `useOptimistic` build on it.\n## What are CSR, SSR and SSG?\nCSR: the browser builds the page. SSR: the server makes the HTML for each request. SSG: the HTML is made once when building. SSR and SSG show content sooner and help search engines.\n## What is hydration, and what is a hydration mismatch?\nReact attaches events and state to HTML from the server. A mismatch happens when the browser renders something else, for example because of the time, random numbers or `window`.\n## What is the difference between Server and Client Components?\nServer Components run only on the server, can read data directly and send no code to the browser. Client Components (`'use client'`) can have state, effects and events.\n## What does an error boundary not catch?\nErrors in event handlers, timers, async code and in the boundary itself. Use try and catch there.\n## What is CORS?\nA rule of the browser: a page may read answers from another origin only when that server allows it with headers. You fix it on the server, not in React.\n## How do you protect a React app against XSS?\nReact shows values as text by default. Do not use `dangerouslySetInnerHTML` with content from users, or clean it first. Also check links that users give, such as `javascript:` addresses.\n## Where do you store a login token?\nAn HttpOnly, Secure, SameSite cookie is the safer choice, because scripts cannot read it. Anything in localStorage can be stolen by a script that runs on your page. Cookies need protection against CSRF.\n# TypeScript\n## Why use TypeScript?\nIt finds mistakes before the code runs, documents the code and makes editor help and refactoring better. The types are gone at run time.\n## What is the difference between interface and type?\nBoth describe objects. An interface can be extended and merged. A type can also name unions, tuples and other combinations. Pick one style and keep to it.\n## What is the difference between any, unknown and never?\n`any` turns the checks off. `unknown` must be checked before use. `never` is a value that cannot exist, useful to prove that every case is handled.\n## What is a generic?\nA type with a blank to fill in later, such as `Array<T>`. The code works for many types and still knows the exact one.\n## What is type narrowing?\nAfter a check such as `typeof x === 'string'` or `status === 'ok'`, TypeScript knows a more exact type in that branch.\n## What is a discriminated union?\nA union of objects that share one field with different fixed values, such as `status`. Checking that field tells TypeScript which object it is.\n## Which utility types do you use?\n`Partial` makes all fields optional, `Pick` and `Omit` choose fields, `Record` describes a dictionary, `ReturnType` gives what a function returns.\n## How do you type component props and events?\n`type Props = { title: string; onClose: () => void; children?: React.ReactNode }`, and for events for example `React.ChangeEvent<HTMLInputElement>`.\n# Quality and design\n## How do you test React components?\nWith Vitest or Jest and React Testing Library: render, act like a user, and check what is visible. Prefer `getByRole`. Test complete paths with Playwright.\n## How do you make a component accessible?\nUse the right HTML element, label every input, support the keyboard, show the focus, give images alt text and use enough contrast. ARIA only fills the gaps.\n## How do you choose between local state, context and a store?\nStart local. Lift it up when siblings need it. Use context for rarely changing data for many. Use a store for data that changes often and is read in many places.\n## How would you structure a large React app?\nBy feature: each folder holds its components, hooks and tests, and exports a small public part. Shared code goes into its own folder. Imports go in one direction.\n## What are compound components?\nComponents that belong together and share state through context, such as `Tabs`, `Tab` and `Panel`. The user decides the layout.\n## What is new in React 19?\nActions, `useActionState`, `useOptimistic`, `useFormStatus`, `use`, `ref` as a normal prop, `<Context value>` without `.Provider`, stable Server Components, and page titles written inside components. Later 19 versions added `Activity` and `useEffectEvent`.\n## Tell me about a hard bug you solved.\nUse four steps: the situation, what you had to do, what you tried, and the result. Say how you found the cause and what you changed so that it cannot come back.\n## How do you review someone else's code?\nFirst: does it solve the problem, and what can go wrong? Then names, tests, accessibility and speed. Ask questions, explain why, and say what is good too.\n".split(/^# /m).slice(1).flatMap(e=>{let[t,...n]=e.split(/^## /m);return n.map(e=>{let[n,...r]=e.split(`
`);return{topic:t.trim(),ask:n,answer:r.join(`
`).trim()}})}),Ee=[...new Set(Te.map(e=>e.topic))],et=`# How a page works
What happens between your code and the screen.
| Word | Simple meaning |
| HTML | The structure of a page: headings, buttons, inputs |
| CSS | The look: colours, spacing, layout |
| JavaScript (JS) | The programming language that makes the page act |
| Browser | The app that reads these files and shows the page |
| Server | A computer that sends files and data when asked |
| JavaScript engine | The part of the browser that runs JS, such as V8 in Chrome |
| Interpreter | Runs code step by step while the program runs |
| Compiler | Translates code into another form. Engines compile often-used code to run it faster (JIT) |
| Node.js | Runs JavaScript outside the browser. Development tools use it |
| DOM | The browser's live tree of the page. Changing it changes the screen, and big changes are slow |
| Virtual DOM | React's light description of the screen. React compares it with the last one and changes only what differs |
# Files and tools
Four kinds of files, and the tools around them.
| Name | What it is |
| \`.js\` | Plain JavaScript |
| \`.ts\` | TypeScript: JavaScript with types |
| \`.jsx\` | JavaScript with JSX, which is HTML-like markup inside code |
| \`.tsx\` | TypeScript with JSX |
| npm | Installs packages, which are ready-made code |
| Vite | Starts a project, runs it on your computer and builds it |
| Transpiler | Turns TSX into plain JavaScript |
| Bundler | Packs many files into a few for the browser |
| ESLint | Warns about mistakes, also about broken rules of hooks |
| Prettier | Puts code into one tidy format |
| React DevTools | Shows components, state and slow renders |
| Git | Saves versions of your code |
# All hooks
Every hook in React 19, what it is for, and where you practise it.
| Hook | Use it to | Stage | Level |
| \`useState\` | Remember a value that changes the screen | Basic | 2.2 |
| \`useReducer\` | Manage complex state with actions | Basic | 2.6 |
| \`useContext\` | Read shared data without passing props down | Middle | 3.4 |
| \`useRef\` | Keep a value or DOM element without a new render | Middle | 3.1 |
| \`useEffect\` | Connect to something outside React | Middle | 3.2 |
| \`useId\` | Make unique IDs for accessible forms | Middle | 3.6 |
| \`useMemo\` | Reuse a calculated result | Middle | 5.3 |
| \`useCallback\` | Reuse a function between renders | Middle | 5.4 |
| \`useActionState\` | Track the result of a form Action | Middle | 6.5 |
| \`useFormStatus\` | Know whether a form is being sent (from react-dom) | Middle | 6.5 |
| \`use\` | Read a promise or context while rendering | Middle | 6.3 |
| \`useOptimistic\` | Show the expected result before the server replies | Advanced | 6.6 |
| \`useTransition\` | Keep the screen quick during slow updates | Advanced | 8.2 |
| \`useDeferredValue\` | Update a less urgent part later | Advanced | 8.2 |
| \`useEffectEvent\` | Read the latest values in an effect without running it again | Advanced | 3.3 |
| \`useLayoutEffect\` | Measure the layout before the screen is painted | Advanced | 3.2 |
| \`useSyncExternalStore\` | Subscribe to data stored outside React | Expert | 7.4 |
| \`useImperativeHandle\` | Choose what a ref offers to the parent | Expert | 3.1 |
| \`useInsertionEffect\` | Insert styles, only for styling libraries | Expert | |
| \`useDebugValue\` | Label custom hooks in the developer tools | Expert | 3.5 |
# Concepts to tick off
A concept is ticked when you pass its level. You can also tick it yourself.
| Concept | Simple meaning | Level |
| React | A library for building screens from components | 1.1 |
| Component | A function that returns part of the screen | 1.3 |
| Element | A small description of what to show | 1.1 |
| Props | Inputs a parent gives a component | 1.4 |
| Composition and children | Building big parts out of small ones | 1.4 |
| Keys | IDs that help React track list items | 1.5 |
| Fragment | Groups elements without an extra DOM box | 1.2 |
| State | Data a component remembers | 2.2 |
| Batching | Several updates in one event lead to one render | 2.2 |
| Immutability | Make a new object instead of changing the old one | 2.3 |
| Events | Reacting to clicks and typing | 2.1 |
| Controlled and uncontrolled inputs | Whether React or the DOM holds the value | 2.4 |
| Lifting state up | Moving state to a shared parent | 2.5 |
| Derived state | Working a value out instead of storing it | 2.5 |
| Resetting with a key | A new key gives a component a fresh start | 2.5 |
| Render and commit | React calculates, then updates the DOM | 5.1 |
| Reconciliation | Comparing the new screen with the old one | 1.1 |
| Purity and Strict Mode | Same input gives same output. Extra checks catch mistakes | 1.3 |
| Refs | A handle to a value or DOM element | 3.1 |
| Effects | Staying in step with things outside React | 3.2 |
| Cleanup | Undoing what an effect started | 3.3 |
| Stale closure | A function that still sees old values | 3.3 |
| Context | Sharing data across many levels | 3.4 |
| Custom hooks | Reusing logic that has state | 3.5 |
| Memoisation | Skipping repeated work | 5.2 |
| Code splitting | Loading code only when needed | 5.5 |
| Virtualisation | Drawing only the rows that can be seen | 5.5 |
| Race condition | An old answer overwrites a newer one | 6.1 |
| Suspense | Showing a fallback while something loads | 6.3 |
| Actions | Functions that handle form submits and updates | 6.4 |
| Optimistic update | Showing the result before the server confirms it | 6.6 |
| Routing | Showing different pages in one app | 7.1 |
| SPA | One page that updates without full reloads | 7.1 |
| State management | Organising data shared by the whole app | 7.4 |
| Testing | Checking what the user sees and does | 7.5 |
| Accessibility | Making the app usable for everybody | 7.6 |
| Security | Never insert untrusted HTML, to avoid script attacks | 1.2 |
| Error boundary | Catches rendering errors and shows a backup screen | 8.1 |
| Portal | Renders outside the parent's DOM box, as for popups | 8.1 |
| Concurrent rendering | React can pause less urgent work for urgent work | 8.2 |
| SSR and SSG | Building HTML on the server, for each request or in advance | 8.5 |
| Hydration | Making server HTML interactive in the browser | 8.5 |
| Server Components and Server Functions | Code that stays on the server | 8.5 |
| Compound components | Parts that share state through context | 8.6 |
| Older patterns | Class components, higher-order components, render props | 8.6 |
# TypeScript types
The types you meet most in React.
| Type | Example | Used for |
| Basic | \`string\`, \`number\`, \`boolean\`, \`string[]\` | Simple values |
| Object shape | \`interface User { name: string }\` | Props and data |
| Union | \`'idle' \\| 'loading' \\| 'error'\` | A fixed set of choices |
| Optional | \`age?: number\` | Values that may be missing |
| Children | \`React.ReactNode\` | Anything shown inside a component |
| Events | \`React.ChangeEvent<HTMLInputElement>\` | Input handlers |
| Style | \`React.CSSProperties\` | Style props |
| Hook state | \`useState<User \\| null>(null)\` | State that starts empty |
| Generic | \`List<T>\` | Reusable components |
| Unknown | \`unknown\` instead of \`any\` | Data you must check first |
| Utility | \`Partial\`, \`Pick\`, \`Omit\`, \`Record\` | Building types from other types |
# A study plan
About 30 to 60 minutes a day. Go faster or slower as you like.
| Weeks | Worlds |
| 1 to 2 | Village: JavaScript |
| 3 to 5 | JSX Town and State City |
| 6 to 7 | Hook Forest |
| 8 to 9 | Type Castle |
| 10 to 12 | Speed Track and Data Harbour |
| 13 to 16 | App Kingdom and Sky Tower |
| 17 to 18 | Deep JS Mine and Interview Arena, before you apply for a job |
`.split(/^# /m).slice(1).map(e=>{let[t,n,...r]=e.trim().split(`
`),i=r.map(e=>e.split(/(?<!\\)\|/).slice(1,-1).map(e=>e.trim().replaceAll(`\\|`,`|`)));return{title:t,intro:n,head:i[0],rows:i.slice(1)}}),tt=e=>Object.entries(e.review).filter(([e,t])=>t.due<=Date.now()&&w(e.split(`#`)[0])?.puzzles[+e.split(`#`)[1]]).map(([e])=>e);function E(){let e=ue(),[t,n]=l.useState(0),r=et[t],i=r.title.startsWith(`Concepts`),a=r.head.indexOf(`Level`),o=t=>e.ticks[t[0]]??!!e.passed[t[a]];return p.jsxs(`main`,{className:`page book`,children:[p.jsx(`h1`,{children:`Handbook`}),p.jsx(`nav`,{className:`tabs`,"aria-label":`Chapters`,children:et.map((e,r)=>p.jsx(`button`,{"aria-current":r===t?`page`:void 0,onClick:()=>n(r),children:e.title},e.title))}),p.jsx(`h2`,{children:r.title}),p.jsxs(`p`,{children:[r.intro,i&&` ${r.rows.filter(o).length} of ${r.rows.length} ticked.`]}),p.jsx(`div`,{className:`scroll`,children:p.jsxs(`table`,{children:[p.jsx(`thead`,{children:p.jsxs(`tr`,{children:[i&&p.jsx(`th`,{children:p.jsx(`span`,{className:`off`,children:`Known`})}),r.head.map(e=>p.jsx(`th`,{children:e},e))]})}),p.jsx(`tbody`,{children:r.rows.map(t=>p.jsxs(`tr`,{children:[i&&p.jsx(`td`,{children:p.jsx(`input`,{type:`checkbox`,"aria-label":t[0],checked:o(t),onChange:n=>C.set({ticks:{...e.ticks,[t[0]]:n.target.checked}})})}),r.head.map((e,n)=>n===0?p.jsx(`th`,{scope:`row`,children:p.jsx(m,{text:t[0]})},e):p.jsx(`td`,{children:e===`Level`?t[n]?p.jsx(`a`,{href:`#/level/${t[n]}`,children:w(t[n]).title}):`Rare, no level`:p.jsx(m,{text:t[n]??``})},e))]},t[0]))})]})})]})}var D=[`10.1`,`10.2`,`10.3`,`10.4`,`10.5`,`10.6`,`10.boss`,`2.boss`,`3.5`,`7.4`,`7.boss`,`9.4`,`9.5`,`9.6`,`9.boss`];function nt(){let[e,t]=l.useState(`cards`),n=ue(),r=Te.filter(e=>n.cards[e.ask]).length;return p.jsxs(`main`,{className:`page ask`,children:[p.jsx(`h1`,{children:`Interview practice`}),p.jsxs(`p`,{children:[r,` of `,Te.length,` questions known, `,D.filter(e=>n.passed[e]).length,` of `,D.length,` coding tasks passed.`]}),p.jsx(`nav`,{className:`tabs`,"aria-label":`Kinds of practice`,children:[[`cards`,`Questions`],[`mock`,`Mock interview`],[`tasks`,`Coding tasks`]].map(([n,r])=>p.jsx(`button`,{"aria-current":e===n?`page`:void 0,onClick:()=>t(n),children:r},n))}),e===`cards`&&p.jsx(rt,{}),e===`mock`&&p.jsx(at,{onTasks:()=>t(`tasks`)}),e===`tasks`&&p.jsxs(p.Fragment,{children:[p.jsx(`p`,{children:`These tasks come up again and again. Use the hard difficulty and set yourself a timer of 30 minutes.`}),p.jsx(`ul`,{className:`tasks`,children:D.map(w).map(e=>p.jsx(`li`,{children:p.jsxs(`a`,{href:`#/level/${e.id}`,children:[p.jsxs(`span`,{children:[p.jsx(`b`,{children:e.title}),Ce[e.world].name]}),p.jsx(v,{n:n.passed[e.id]?.stars??0})]})},e.id))})]})]})}function rt(){let e=ue(),[t,n]=l.useState(Ee[0]),[r,i]=l.useState(!1),[a,o]=l.useState(!1),s=(e,t)=>C.set({cards:{...C.get().cards,[e]:t}});return p.jsxs(p.Fragment,{children:[p.jsxs(`div`,{className:`filters`,children:[p.jsxs(`label`,{children:[`Topic `,p.jsx(`select`,{value:t,onChange:e=>n(e.target.value),children:Ee.map(e=>p.jsx(`option`,{children:e},e))})]}),p.jsxs(`label`,{children:[p.jsx(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.target.checked)}),` Only questions I do not know yet`]}),p.jsx(`button`,{className:`plain`,onClick:()=>i(!r),children:r?`Close all answers`:`Open all answers`})]}),p.jsx(`p`,{children:`Say your answer aloud first. Then open the card and compare.`}),p.jsx(`ul`,{className:`cards`,children:Te.filter(n=>n.topic===t&&(!a||!e.cards[n.ask])).map(t=>p.jsx(`li`,{children:p.jsxs(`details`,{open:r,children:[p.jsxs(`summary`,{children:[p.jsx(`span`,{children:p.jsx(m,{text:t.ask})}),e.cards[t.ask]&&p.jsx(b,{name:`check`})]}),p.jsx(h,{text:t.answer}),p.jsxs(`div`,{className:`row`,children:[p.jsx(`button`,{className:`small`,"aria-pressed":e.cards[t.ask]===!0,onClick:()=>s(t.ask,!0),children:`I knew it`}),p.jsx(`button`,{className:`small`,"aria-pressed":e.cards[t.ask]===!1,onClick:()=>s(t.ask,!1),children:`Learn again`})]})]})},t.ask+r))})]})}var it=90;function at({onTasks:e}){let[t,n]=l.useState(null),[r,i]=l.useState(0),[a,o]=l.useState(it),[s,c]=l.useState(!1),[u,d]=l.useState([]);l.useEffect(()=>{if(!t||s||r>=t.length)return;let e=Date.now()+it*1e3,n=setInterval(()=>{let t=Math.ceil((e-Date.now())/1e3);o(Math.max(0,t)),t<=0&&c(!0)},250);return()=>clearInterval(n)},[t,r,s]);let f=()=>{let e=Ee.flatMap(e=>Te.filter(t=>t.topic===e).sort(()=>Math.random()-.5).slice(0,[`JavaScript`,`React basics`,`Hooks`].includes(e)?2:1)).sort(()=>Math.random()-.5);n(e),i(0),d([]),c(!1),o(it)};if(!t)return p.jsxs(`div`,{className:`mock`,children:[p.jsx(`h2`,{children:`Ten questions, 90 seconds each`}),p.jsx(`p`,{children:`The questions come from all topics, as in a real interview. Speak your answer aloud as if somebody were listening. Then compare it with the short answer and judge yourself honestly.`}),p.jsx(`button`,{className:`main`,onClick:f,children:`Start the interview`})]});if(r>=t.length){let n=[...new Set(t.filter((e,t)=>!u[t]).map(e=>e.topic))],r=u.filter(Boolean).length;return p.jsxs(`div`,{className:`mock`,children:[p.jsxs(`h2`,{children:[r,` of `,t.length,` answered well`]}),p.jsxs(`p`,{children:[n.length?`Practise these topics next: ${n.join(`, `)}.`:`A strong round. Now show it with code.`,` The questions you missed are marked in the question list.`]}),p.jsx(`p`,{children:`A real interview goes on with a coding task.`}),p.jsxs(`div`,{className:`row`,children:[p.jsx(`button`,{className:`main`,onClick:e,children:`Choose a coding task`}),p.jsx(`button`,{className:`plain`,onClick:f,children:`Another round`})]})]})}let g=t[r],_=e=>{let n=C.get();C.set({cards:{...n.cards,[g.ask]:e},mocks:n.mocks+ +(r+1===t.length)}),d([...u,e]),i(r+1),c(!1),o(it)};return p.jsxs(`div`,{className:`mock`,children:[p.jsxs(`div`,{className:`round`,children:[p.jsx(`progress`,{value:r,max:t.length,"aria-label":`Questions done`}),p.jsxs(`span`,{children:[r+1,` of `,t.length]})]}),p.jsx(`p`,{className:`kind`,children:g.topic}),p.jsx(`h2`,{children:p.jsx(m,{text:g.ask})}),s?p.jsxs(p.Fragment,{children:[p.jsx(h,{text:g.answer}),p.jsxs(`div`,{className:`row`,children:[p.jsx(`button`,{className:`main`,onClick:()=>_(!0),children:`I said that`}),p.jsx(`button`,{className:`main second`,onClick:()=>_(!1),children:`I missed it`})]})]}):p.jsxs(p.Fragment,{children:[p.jsxs(`p`,{className:`clock`,role:`timer`,children:[Math.floor(a/60),`:`,String(a%60).padStart(2,`0`)]}),p.jsx(`button`,{className:`main`,onClick:()=>c(!0),children:`Show the answer`})]})]})}function ot(){let e=ue(),[t,n]=l.useState(()=>tt(e)),[r,i]=l.useState(!1),a=l.useMemo(()=>t.slice(0,12).map(e=>{let[t,n]=e.split(`#`);return{key:e,p:w(t).puzzles[+n]}}),[t]),o=Object.values(e.review).map(e=>e.due).filter(e=>e>Date.now()).sort((e,t)=>e-t)[0];if(!a.length||r){let t=tt(e);return p.jsxs(`main`,{className:`page`,children:[p.jsx(`h1`,{children:r?`Well done`:`Revision`}),p.jsx(`p`,{children:t.length?`${t.length} more exercises are waiting.`:o?`Nothing is due now. The next exercise comes back on ${new Date(o).toLocaleDateString(`en`,{weekday:`long`,day:`numeric`,month:`long`})}.`:`Exercises from the levels you play come back here after a few days, so that you do not forget them.`}),t.length?p.jsx(`button`,{className:`main`,onClick:()=>{n(t),i(!1)},children:`Go on`}):p.jsx(`button`,{className:`main`,onClick:()=>fe(``),children:`Back to the city`})]})}return p.jsxs(`main`,{className:`page play`,children:[p.jsx(`h1`,{children:`Revision`}),p.jsx(ve,{list:a,onAnswer:(e,t,n)=>{if(!n){let n=C.get();C.set({review:{...n.review,[e]:re(n.review[e],t)},reviews:n.reviews+ +!!t})}},onEnd:()=>i(!0)},t.join())]})}var st=[`First Lines`,`Component Maker`,`State Keeper`,`Hook Master`,`Type Guardian`,`Speed Mechanic`,`Harbour Pilot`,`App Builder`,`Tower Architect`,`Deep Digger`,`Interview Champion`],ct=e=>[...Ce.map((t,n)=>({name:st[n],how:`Finish the boss project of ${t.name}`,have:!!e.passed[`${n}.boss`],color:t.color})),{name:`On My Own`,how:`Get 3 stars in 10 levels`,have:Object.values(e.passed).filter(e=>e.stars===3).length>=10,color:`#2460c4`},{name:`Hard Worker`,how:`Pass 5 levels on hard`,have:Object.values(e.passed).filter(e=>e.mode===`hard`).length>=5,color:`#a32c5b`},{name:`Good Memory`,how:`Get 50 revision exercises right`,have:e.reviews>=50,color:`#0d7263`},{name:`Ready to Talk`,how:`Know 60 interview questions and finish a mock interview`,have:Object.values(e.cards).filter(Boolean).length>=60&&e.mocks>0,color:`#8f5400`}];function lt(){let e=ue(),[t,n]=l.useState(!1),r=ct(e);return p.jsxs(`main`,{className:`page me`,children:[p.jsx(`h1`,{children:`My progress`}),p.jsxs(`p`,{children:[Object.keys(e.passed).length,` of `,we.length,` levels passed, `,Object.values(e.passed).reduce((e,t)=>e+t.stars,0),` of `,we.length*3,` stars.`]}),p.jsx(`h2`,{children:`Badges`}),p.jsx(`ul`,{className:`badges`,children:r.map(e=>p.jsxs(`li`,{className:e.have?`have`:``,style:{"--tone":e.color},children:[p.jsx(b,{name:e.have?`flag`:`lock`}),p.jsxs(`div`,{children:[p.jsx(`b`,{children:e.name}),p.jsx(`p`,{children:e.how})]})]},e.name))}),p.jsx(`h2`,{children:`Settings`}),p.jsxs(`label`,{className:`set`,children:[p.jsx(`input`,{type:`checkbox`,checked:e.unlocked,onChange:e=>C.set({unlocked:e.target.checked})}),p.jsxs(`span`,{children:[p.jsx(`b`,{children:`Open all levels`}),`For people who know the basics already`]})]}),p.jsxs(`label`,{className:`set`,children:[p.jsx(`input`,{type:`checkbox`,checked:e.sound,onChange:e=>C.set({sound:e.target.checked})}),p.jsxs(`span`,{children:[p.jsx(`b`,{children:`Sounds`}),`Short sounds for right and wrong answers`]})]}),p.jsx(`h2`,{children:`Start from the beginning`}),p.jsx(`p`,{children:`Your progress is saved only in this browser.`}),t?p.jsxs(`div`,{className:`row`,children:[p.jsx(`button`,{className:`main danger`,onClick:()=>{C.set(te()),n(!1)},children:`Delete all my progress`}),p.jsx(`button`,{className:`plain`,onClick:()=>n(!1),children:`Keep it`})]}):p.jsx(`button`,{className:`plain`,onClick:()=>n(!0),children:`Delete my progress`})]})}var ut=`modulepreload`,dt={},ft={},pt=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},mt=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return pt(dt,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ft[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ut,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ft[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ft[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ht=l.lazy(()=>mt(()=>import(`./CityPage-TuMFdQlj.js`),[],import.meta.url)),gt=l.lazy(()=>mt(()=>import(`./LevelPage-BZOZ6Ntg.js`),[],import.meta.url));function _t(){let e=l.useRef(null),[t,n]=l.useState(!1);return l.useEffect(()=>{e.current.showModal(),e.current.querySelector(`.main`).focus()},[]),p.jsxs(`dialog`,{ref:e,className:`hello`,onClose:()=>C.set({started:!0,unlocked:t}),"aria-labelledby":`hello-t`,children:[p.jsx(`h2`,{id:`hello-t`,children:`The city has lost its colours`}),p.jsx(`p`,{children:`Every building is broken. You repair them with code: JavaScript first, then React and TypeScript, up to job interview tasks.`}),p.jsxs(`ol`,{children:[p.jsxs(`li`,{children:[p.jsx(`b`,{children:`Learn`}),` one idea with an example you can change.`]}),p.jsxs(`li`,{children:[p.jsx(`b`,{children:`Play`}),` two quick exercises. A wrong answer shows the right one and why.`]}),p.jsxs(`li`,{children:[p.jsx(`b`,{children:`Build`}),` it yourself. Checks tell you what is missing, and hints help you up to the full solution.`]})]}),p.jsxs(`p`,{className:`earn`,children:[`Fewer hints give more stars. `,p.jsx(v,{n:3})]}),p.jsxs(`label`,{className:`set`,children:[p.jsx(`input`,{type:`checkbox`,checked:t,onChange:e=>n(e.target.checked)}),p.jsxs(`span`,{children:[p.jsx(`b`,{children:`I know some of this already`}),`Open all levels from the start`]})]}),p.jsx(`button`,{className:`main`,onClick:()=>e.current.close(),children:`Start repairing`})]})}n.createRoot(document.getElementById(`app`)).render(p.jsx(l.StrictMode,{children:p.jsx(function(){let e=l.useSyncExternalStore(de,()=>location.hash.replace(/^#\/?/,``)),t=ue(),n=e.startsWith(`level/`)?e.slice(6):``,r=we.find(e=>e.id===n),i=r&&oe(t,we,r),a=!i&&![`interview`,`handbook`,`review`,`me`].includes(e),o=tt(t).length,s=we.reduce((e,n)=>e+(t.passed[n.id]?ae(n,t.passed[n.id]):0),0)+t.reviews*5,c=l.useRef(a);return a&&(c.current=!0),l.useEffect(()=>{scrollTo(0,0),document.title=(r&&i?r.title+`, `:``)+`Component Quest`},[e]),p.jsxs(p.Fragment,{children:[!(r&&i)&&p.jsxs(`header`,{className:`top`,children:[p.jsx(`a`,{className:`logo`,href:`#/`,children:`Component Quest`}),p.jsx(`nav`,{"aria-label":`Main`,children:[[``,`City`],[`interview`,`Interview`],[`handbook`,`Handbook`],[`review`,`Revision`],[`me`,`Progress`]].map(([t,n])=>p.jsxs(`a`,{href:`#/${t}`,"aria-current":e===t?`page`:void 0,children:[n,t===`review`&&o>0&&p.jsx(`i`,{children:o})]},t))}),p.jsxs(`span`,{className:`xp`,children:[Math.round(s).toLocaleString(`en`),` points`]})]}),p.jsxs(l.Suspense,{fallback:p.jsx(`p`,{className:`wait`,children:`Loading...`}),children:[c.current&&p.jsx(ht,{hidden:!a}),r&&i&&p.jsx(gt,{level:r},n),e===`interview`&&p.jsx(nt,{}),e===`handbook`&&p.jsx(E,{}),e===`review`&&p.jsx(ot,{}),e===`me`&&p.jsx(lt,{})]}),!t.started&&a&&p.jsx(_t,{})]})},{})}));export{v as _,me as a,u as b,oe as c,C as d,ae as f,_ as g,m as h,ve as i,re as l,b as m,T as n,fe as o,ee as p,Ce as r,ue as s,we as t,ie as u,h as v,r as y};