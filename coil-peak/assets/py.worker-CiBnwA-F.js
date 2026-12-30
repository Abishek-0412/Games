var o=Object.create,te=Object.defineProperty,ne=Object.getOwnPropertyDescriptor,ie=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of ie(t))!a.call(e,i)&&i!==n&&(r=ne(t,i),te(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e},c=(e,t,n)=>(n=e==null?{}:o(i(e)),s(t||!e||!e.__esModule||!a.call(e,`default`)?te(n,`default`,{value:e,enumerable:!0}):n,e)),l=/* @__PURE__ */ (e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")}),ee=Object.defineProperty,u=(e,t)=>ee(e,`name`,{value:t,configurable:!0}),d=(e=>typeof l<`u`?l:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof l<`u`?l:e)[t]}):e)(function(e){if(typeof l<`u`)return l.apply(this,arguments);throw Error(`Dynamic require of "`+e+`" is not supported`)}),t=(()=>{for(var e=/* @__PURE__ */ new Uint8Array(128),t=0;t<64;t++)e[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return t=>{for(var n=t.length,r=new Uint8Array((n-(t[n-1]==`=`)-(t[n-2]==`=`))*3/4|0),i=0,a=0;i<n;){var o=e[t.charCodeAt(i++)],s=e[t.charCodeAt(i++)],c=e[t.charCodeAt(i++)],l=e[t.charCodeAt(i++)];r[a++]=o<<2|s>>4,r[a++]=s<<4|c>>2,r[a++]=c<<6|l}return r}})();function f(e){return!isNaN(parseFloat(e))&&isFinite(e)}function p(e){return e.charAt(0).toUpperCase()+e.substring(1)}function m(e){return function(){return this[e]}}u(f,`_isNumber`),u(p,`_capitalize`),u(m,`_getter`);var h=[`isConstructor`,`isEval`,`isNative`,`isToplevel`],g=[`columnNumber`,`lineNumber`],_=[`fileName`,`functionName`,`source`],v=h.concat(g,_,[`args`],[`evalOrigin`]);function y(e){if(e)for(var t=0;t<v.length;t++)e[v[t]]!==void 0&&this[`set`+p(v[t])](e[v[t]])}for(u(y,`StackFrame`),y.prototype={getArgs:u(function(){return this.args},`getArgs`),setArgs:u(function(e){if(Object.prototype.toString.call(e)!==`[object Array]`)throw TypeError(`Args must be an Array`);this.args=e},`setArgs`),getEvalOrigin:u(function(){return this.evalOrigin},`getEvalOrigin`),setEvalOrigin:u(function(e){if(e instanceof y)this.evalOrigin=e;else if(e instanceof Object)this.evalOrigin=new y(e);else throw TypeError(`Eval Origin must be an Object or StackFrame`)},`setEvalOrigin`),toString:u(function(){var e=this.getFileName()||``,t=this.getLineNumber()||``,n=this.getColumnNumber()||``,r=this.getFunctionName()||``;return this.getIsEval()?e?`[eval] (`+e+`:`+t+`:`+n+`)`:`[eval]:`+t+`:`+n:r?r+` (`+e+`:`+t+`:`+n+`)`:e+`:`+t+`:`+n},`toString`)},y.fromString=u(function(e){var t=e.indexOf(`(`),n=e.lastIndexOf(`)`),r=e.substring(0,t),i=e.substring(t+1,n).split(`,`),a=e.substring(n+1);if(a.indexOf(`@`)===0)var o=/@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(a,``),s=o[1],c=o[2],l=o[3];return new y({functionName:r,args:i||void 0,fileName:s,lineNumber:c||void 0,columnNumber:l||void 0})},`StackFrame$$fromString`),b=0;b<h.length;b++)y.prototype[`get`+p(h[b])]=m(h[b]),y.prototype[`set`+p(h[b])]=function(e){return function(t){this[e]=!!t}}(h[b]);var b;for(x=0;x<g.length;x++)y.prototype[`get`+p(g[x])]=m(g[x]),y.prototype[`set`+p(g[x])]=function(e){return function(t){if(!f(t))throw TypeError(e+` must be a Number`);this[e]=Number(t)}}(g[x]);var x;for(S=0;S<_.length;S++)y.prototype[`get`+p(_[S])]=m(_[S]),y.prototype[`set`+p(_[S])]=function(e){return function(t){this[e]=String(t)}}(_[S]);var S,C=y;function n(){var e=/^\s*at .*(\S+:\d+|\(native\))/m,t=/^(eval@)?(\[native code])?$/;return{parse:u(function(t){if(t.stack&&t.stack.match(e))return this.parseV8OrIE(t);if(t.stack)return this.parseFFOrSafari(t);throw Error(`Cannot parse given Error object`)},`ErrorStackParser$$parse`),extractLocation:u(function(e){if(e.indexOf(`:`)===-1)return[e];var t=/(.+?)(?::(\d+))?(?::(\d+))?$/.exec(e.replace(/[()]/g,``));return[t[1],t[2]||void 0,t[3]||void 0]},`ErrorStackParser$$extractLocation`),parseV8OrIE:u(function(t){return t.stack.split(`
`).filter(function(t){return!!t.match(e)},this).map(function(e){e.indexOf(`(eval `)>-1&&(e=e.replace(/eval code/g,`eval`).replace(/(\(eval at [^()]*)|(,.*$)/g,``));var t=e.replace(/^\s+/,``).replace(/\(eval code/g,`(`).replace(/^.*?\s+/,``),n=t.match(/ (\(.+\)$)/);t=n?t.replace(n[0],``):t;var r=this.extractLocation(n?n[1]:t);return new C({functionName:n&&t||void 0,fileName:[`eval`,`<anonymous>`].indexOf(r[0])>-1?void 0:r[0],lineNumber:r[1],columnNumber:r[2],source:e})},this)},`ErrorStackParser$$parseV8OrIE`),parseFFOrSafari:u(function(e){return e.stack.split(`
`).filter(function(e){return!e.match(t)},this).map(function(e){if(e.indexOf(` > eval`)>-1&&(e=e.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g,`:$1`)),e.indexOf(`@`)===-1&&e.indexOf(`:`)===-1)return new C({functionName:e});var t=/((.*".+"[^@]*)?[^@]*)(?:@)/,n=e.match(t),r=n&&n[1]?n[1]:void 0,i=this.extractLocation(e.replace(t,``));return new C({functionName:r,fileName:i[0],lineNumber:i[1],columnNumber:i[2],source:e})},this)},`ErrorStackParser$$parseFFOrSafari`)}}u(n,`ErrorStackParser`);var re=new n;function r(){return typeof API<`u`&&API!==globalThis.API?API.runtimeEnv:ae({IN_BUN:typeof Bun<`u`,IN_DENO:typeof Deno<`u`,IN_NODE:typeof process==`object`&&typeof process.versions==`object`&&typeof process.versions.node==`string`&&!process.browser,IN_SAFARI:typeof navigator==`object`&&typeof navigator.userAgent==`string`&&navigator.userAgent.indexOf(`Chrome`)===-1&&navigator.userAgent.indexOf(`Safari`)>-1,IN_SHELL:typeof read==`function`&&typeof load==`function`,IN_WORKERD:typeof navigator==`object`&&navigator.userAgent?.includes(`Cloudflare-Workers`)})}u(r,`getGlobalRuntimeEnv`);var w=r();function ae(e){let t=e.IN_NODE&&typeof module<`u`&&module.exports&&typeof d==`function`&&typeof __dirname==`string`,n=e.IN_NODE&&!t,r=!e.IN_NODE&&!e.IN_DENO&&!e.IN_BUN,i=r&&typeof window<`u`&&typeof window.document<`u`&&typeof document.createElement==`function`&&`sessionStorage`in window&&typeof globalThis.importScripts!=`function`,a=r&&typeof globalThis.WorkerGlobalScope<`u`&&typeof globalThis.self<`u`&&globalThis.self instanceof globalThis.WorkerGlobalScope;if(a&&T())throw Error(`Classic web workers are not supported`);let o={...e,IN_BROWSER:r,IN_BROWSER_MAIN_THREAD:i,IN_BROWSER_WEB_WORKER:a,IN_NODE_COMMONJS:t,IN_NODE_ESM:n};if(!(o.IN_BROWSER_MAIN_THREAD||o.IN_BROWSER_WEB_WORKER||o.IN_NODE||o.IN_SHELL||o.IN_WORKERD))throw Error(`Cannot determine runtime environment: ${JSON.stringify(o)}`);return o}function T(){try{return globalThis.importScripts(`data:text/javascript,`),!0}catch{return!1}}u(ae,`calculateDerivedFlags`),u(T,`isClassicWorker`);var E,D,O,k;async function A(){if(!w.IN_NODE||(E=(await import(`./__vite-browser-external-DNAjfbkE.js`).then(e=>/* @__PURE__ */ c(e.default,1))).default,O=await import(`./__vite-browser-external-DNAjfbkE.js`).then(e=>/* @__PURE__ */ c(e.default,1)),k=await import(`./__vite-browser-external-DNAjfbkE.js`).then(e=>/* @__PURE__ */ c(e.default,1)),(await import(`./__vite-browser-external-DNAjfbkE.js`).then(e=>/* @__PURE__ */ c(e.default,1))).default,D=await import(`./__vite-browser-external-DNAjfbkE.js`).then(e=>/* @__PURE__ */ c(e.default,1)),P=D.sep,typeof d<`u`))return;let e={fs:O,crypto:await import(`./__vite-browser-external-DNAjfbkE.js`).then(e=>/* @__PURE__ */ c(e.default,1)),ws:await import(`./__vite-browser-external-DNAjfbkE.js`).then(e=>/* @__PURE__ */ c(e.default,1)),child_process:await import(`./__vite-browser-external-DNAjfbkE.js`).then(e=>/* @__PURE__ */ c(e.default,1))};globalThis.require=function(t){return e[t]}}function j(e,t){return D.resolve(t||`.`,e)}function M(e,t){return t===void 0&&(t=location),new URL(e,t).toString()}u(A,`initNodeModules`),u(j,`node_resolvePath`),u(M,`browser_resolvePath`);var N=w.IN_NODE?j:w.IN_SHELL?u(e=>e,`resolvePath`):M,P;function F(e,t){return e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`)?{response:fetch(e)}:{binary:k.readFile(e).then(e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength))}}function I(e,t){if(e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`))throw Error(`Shell cannot fetch urls`);return{binary:Promise.resolve(new Uint8Array(readbuffer(e)))}}function L(e,t){let n=new URL(e,location);return{response:fetch(n,t?{integrity:t}:{})}}w.IN_NODE||(P=`/`),u(F,`node_getBinaryResponse`),u(I,`shell_getBinaryResponse`),u(L,`browser_getBinaryResponse`);var R=w.IN_NODE?F:w.IN_SHELL?I:L;async function z(e,t){let{response:n,binary:r}=R(e,t);if(r)return r;let i=await n;if(!i.ok)throw Error(`Failed to load '${e}': request failed.`);return new Uint8Array(await i.arrayBuffer())}u(z,`loadBinaryFile`);var oe=w.IN_NODE?B:u(async e=>await import(e),`loadScript`);async function B(e){return e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`)?await import(e):await import(E.pathToFileURL(e).href)}async function V(e){if(w.IN_NODE){await A();let t=await k.readFile(e,{encoding:`utf8`});return JSON.parse(t)}if(w.IN_SHELL){let t=read(e);return JSON.parse(t)}return await(await fetch(e)).json()}async function H(){if(w.IN_NODE_COMMONJS)return __dirname;let e;try{throw Error()}catch(t){e=t}let t=re.parse(e)[0].fileName;if(w.IN_NODE&&!t.startsWith(`file://`)&&(t=`file://${t}`),w.IN_NODE_ESM){let e=await import(`./__vite-browser-external-DNAjfbkE.js`).then(e=>/* @__PURE__ */ c(e.default,1));return(await import(`./__vite-browser-external-DNAjfbkE.js`).then(e=>/* @__PURE__ */ c(e.default,1))).fileURLToPath(e.dirname(t))}let n=t.lastIndexOf(P);if(n===-1)throw Error(`Could not extract indexURL path from pyodide module location. Please pass the indexURL explicitly to loadPyodide.`);return t.slice(0,n)}function U(e){return e.substring(0,e.lastIndexOf(`/`)+1)||globalThis.location?.toString()||`.`}function W(e){let t=e.FS,n=e.FS.filesystems.MEMFS,r=e.PATH,i={DIR_MODE:16895,FILE_MODE:33279,mount:u(function(e){if(!e.opts.fileSystemHandle)throw Error(`opts.fileSystemHandle is required`);return n.mount.apply(null,arguments)},`mount`),syncfs:u(async(e,t,n)=>{try{let r=i.getLocalSet(e),a=await i.getRemoteSet(e),o=t?a:r,s=t?r:a;await i.reconcile(e,o,s),n(null)}catch(e){n(e)}},`syncfs`),getLocalSet:u(e=>{let n=Object.create(null);function i(e){return e!==`.`&&e!==`..`}function a(e){return t=>r.join2(e,t)}u(i,`isRealDir`),u(a,`toAbsolute`);let o=t.readdir(e.mountpoint).filter(i).map(a(e.mountpoint));for(;o.length;){let e=o.pop(),r=t.stat(e);t.isDir(r.mode)&&o.push.apply(o,t.readdir(e).filter(i).map(a(e))),n[e]={timestamp:r.mtime,mode:r.mode}}return{type:`local`,entries:n}},`getLocalSet`),getRemoteSet:u(async e=>{let t=Object.create(null),n=await se(e.opts.fileSystemHandle);for(let[a,o]of n)a!==`.`&&(t[r.join2(e.mountpoint,a)]={timestamp:o.kind===`file`?new Date((await o.getFile()).lastModified):/* @__PURE__ */ new Date,mode:o.kind===`file`?i.FILE_MODE:i.DIR_MODE});return{type:`remote`,entries:t,handles:n}},`getRemoteSet`),loadLocalEntry:u(e=>{let r=t.lookupPath(e,{}).node,i=t.stat(e);if(t.isDir(i.mode))return{timestamp:i.mtime,mode:i.mode};if(t.isFile(i.mode))return r.contents=n.getFileDataAsTypedArray(r),{timestamp:i.mtime,mode:i.mode,contents:r.contents};throw Error(`node type not supported`)},`loadLocalEntry`),storeLocalEntry:u((e,n)=>{if(t.isDir(n.mode))t.mkdirTree(e,n.mode);else if(t.isFile(n.mode))t.writeFile(e,n.contents,{canOwn:!0});else throw Error(`node type not supported`);t.chmod(e,n.mode),t.utime(e,n.timestamp,n.timestamp)},`storeLocalEntry`),removeLocalEntry:u(e=>{var n=t.stat(e);t.isDir(n.mode)?t.rmdir(e):t.isFile(n.mode)&&t.unlink(e)},`removeLocalEntry`),loadRemoteEntry:u(async e=>{if(e.kind===`file`){let t=await e.getFile();return{contents:new Uint8Array(await t.arrayBuffer()),mode:i.FILE_MODE,timestamp:new Date(t.lastModified)}}if(e.kind===`directory`)return{mode:i.DIR_MODE,timestamp:/* @__PURE__ */ new Date};throw Error(`unknown kind: `+e.kind)},`loadRemoteEntry`),storeRemoteEntry:u(async(e,n,i)=>{let a=e.get(r.dirname(n)),o=t.isFile(i.mode)?await a.getFileHandle(r.basename(n),{create:!0}):await a.getDirectoryHandle(r.basename(n),{create:!0});if(o.kind===`file`){let e=await o.createWritable();await e.write(i.contents),await e.close()}e.set(n,o)},`storeRemoteEntry`),removeRemoteEntry:u(async(e,t)=>{await e.get(r.dirname(t)).removeEntry(r.basename(t)),e.delete(t)},`removeRemoteEntry`),reconcile:u(async(e,n,a)=>{let o=0,s=[];Object.keys(n.entries).forEach(function(e){let r=n.entries[e],i=a.entries[e];(!i||t.isFile(r.mode)&&r.timestamp.getTime()>i.timestamp.getTime())&&(s.push(e),o++)}),s.sort();let c=[];if(Object.keys(a.entries).forEach(function(e){n.entries[e]||(c.push(e),o++)}),c.sort().reverse(),!o)return;let l=n.type===`remote`?n.handles:a.handles;for(let t of s){let n=r.normalize(t.replace(e.mountpoint,`/`)).substring(1);if(a.type===`local`){let e=l.get(n),r=await i.loadRemoteEntry(e);i.storeLocalEntry(t,r)}else{let e=i.loadLocalEntry(t);await i.storeRemoteEntry(l,n,e)}}for(let t of c)if(a.type===`local`)i.removeLocalEntry(t);else{let n=r.normalize(t.replace(e.mountpoint,`/`)).substring(1);await i.removeRemoteEntry(l,n)}},`reconcile`)};e.FS.filesystems.NATIVEFS_ASYNC=i}u(B,`nodeLoadScript`),u(V,`loadLockFile`),u(H,`calculateDirname`),u(U,`calculateInstallBaseUrl`),u(W,`initializeNativeFS`);var se=u(async e=>{let t=[];async function n(e){for await(let r of e.values())t.push(r),r.kind===`directory`&&await n(r)}u(n,`collect`),await n(e);let r=/* @__PURE__ */ new Map;r.set(`.`,e);for(let n of t){let t=(await e.resolve(n)).join(`/`);r.set(t,n)}return r},`getFsHandles`),ce=t(`AGFzbQEAAAABDANfAGAAAW9gAW8BfwMDAgECBygCE0pzdl9HZXRFcnJvcl9pbXBvcnQAAA5Kc3ZFcnJvcl9DaGVjawABChMCBwD7AQD7GwsJACAA+xr7FAAL`),le=async function(){try{let e=await WebAssembly.compile(ce);return await WebAssembly.instantiate(e)}catch(e){if(e instanceof WebAssembly.CompileError)return;throw e}}();async function G(){let e=await le;if(e)return e.exports;let t=Symbol(`error marker`);return{Jsv_GetError_import:u(()=>t,`Jsv_GetError_import`),JsvError_Check:u(e=>e===t,`JsvError_Check`)}}function K(e){let t={config:e,runtimeEnv:w},n={noImageDecoding:!0,noAudioDecoding:!0,noWasmDecoding:!1,preRun:ue(e),print:e.stdout,printErr:e.stderr,onExit(e){n.exitCode=e},thisProgram:e._sysExecutable,arguments:e.args,API:t,locateFile:u(t=>e.indexURL+t,`locateFile`),instantiateWasm:de(e.indexURL)};return n}function q(e){return function(t){try{t.FS.mkdirTree(e)}catch(t){console.error(`Error occurred while making a home directory '${e}':`),console.error(t),console.error(`Using '/' for a home directory instead`),e=`/`}t.FS.chdir(e)}}function J(e){return function(t){Object.assign(t.ENV,e)}}function Y(e){return e?[async t=>{t.addRunDependency(`fsInitHook`);try{await e(t.FS,{sitePackages:t.API.sitePackages})}finally{t.removeRunDependency(`fsInitHook`)}}]:[]}function X(e){let t=e.HEAPU32[e._Py_Version>>>2];return[t>>>24&255,t>>>16&255,t>>>8&255]}function Z(e){let t=z(e);return async e=>{e.API.pyVersionTuple=X(e);let[n,r]=e.API.pyVersionTuple;e.FS.mkdirTree(`/lib`),e.API.sitePackages=`/lib/python${n}.${r}/site-packages`,e.FS.mkdirTree(e.API.sitePackages),e.FS.mkdirTree(`/lib/python${n}.${r}/lib-dynload`),e.addRunDependency(`install-stdlib`);try{let i=await t;e.FS.writeFile(`/lib/python${n}${r}.zip`,i)}catch(e){console.error(`Error occurred while installing the standard library:`),console.error(e)}finally{e.removeRunDependency(`install-stdlib`)}}}function ue(e){let t;return t=e.stdLibURL==null?e.indexURL+`python_stdlib.zip`:e.stdLibURL,[Z(t),q(e.env.HOME),J(e.env),W,...Y(e.fsInit)]}function de(e){if(typeof WasmOffsetConverter<`u`)return;let{binary:t,response:n}=R(e+`pyodide.asm.wasm`),r=G();return function(e,i){return async function(){let{Jsv_GetError_import:a,JsvError_Check:o}=await r;e.env.Jsv_GetError_import=a,e.env.JsvError_Check=o;try{let r;r=n?await WebAssembly.instantiateStreaming(n,e):await WebAssembly.instantiate(await t,e);let{instance:a,module:o}=r;i(a,o)}catch(e){console.warn(`wasm instantiation failed!`),console.warn(e)}}(),{}}}function Q(e){return e===void 0||e.endsWith(`/`)?e:e+`/`}u(G,`getJsvErrorImport`),u(K,`createSettings`),u(q,`createHomeDirectory`),u(J,`setEnvironment`),u(Y,`callFsInitHook`),u(X,`computeVersionTuple`),u(Z,`installStdlib`),u(ue,`getFileSystemInitializationFuncs`),u(de,`getInstantiateWasmFunc`),u(Q,`withTrailingSlash`);var et=`314.0.8`;async function tt(e={}){if(await A(),e.lockFileContents&&e.lockFileURL)throw Error(`Can't pass both lockFileContents and lockFileURL`);let t=e.indexURL||await H();if(t=Q(N(t)),e.packageBaseUrl=Q(e.packageBaseUrl),e.cdnUrl=Q(e.packageBaseUrl??`https://cdn.jsdelivr.net/pyodide/v314.0.8/full/`),!e.lockFileContents){let n=e.lockFileURL??t+`pyodide-lock.json`;e.lockFileContents=V(n),e.packageBaseUrl??=U(n)}e.indexURL=t,e.packageCacheDir&&=Q(N(e.packageCacheDir));let n={jsglobals:globalThis,stdin:globalThis.prompt?()=>globalThis.prompt():void 0,args:[],env:{},packages:[],packageCacheDir:e.packageBaseUrl,enableRunUntilComplete:!0,checkAPIVersion:!0,BUILD_ID:`1e170351f97e56f0814b6a94f77bf4f6ec7d8835c8b8b26c6b5282c473979fc3`},r=Object.assign(n,e);return r.env.HOME??=`/home/pyodide`,r.env.PYTHONINSPECT??=`1`,r}function nt(e){let t=K(e),n=t.API;return n.lockFilePromise=Promise.resolve(e.lockFileContents),t}async function rt(e){return e.createPyodideModule?e.createPyodideModule:(await oe(`${e.indexURL}pyodide.asm.mjs`)).default}async function it(e,t){if(!e._loadSnapshot)return;let n=await e._loadSnapshot,r=ArrayBuffer.isView(n)?n:new Uint8Array(n);return t.noInitialRun=!0,t.INITIAL_MEMORY=r.length,r}async function at(e,t){let n=await e(t);if(t.exitCode!==void 0)throw new n.ExitStatus(t.exitCode);return n}function ot(e,t){let n=e.API;if(t.pyproxyToStringRepr&&n.setPyProxyToStringMethod(!0),t.convertNullToNone&&n.setCompatNullToNone(!0),t.toJsLiteralMap&&n.setCompatToJsLiteralMap(!0),n.version!==`314.0.8`&&t.checkAPIVersion)throw Error(`Pyodide version does not match: '${et}' <==> '${n.version}'. If you updated the Pyodide version, make sure you also updated the 'indexURL' parameter passed to loadPyodide.`);e.locateFile=e=>{throw e.endsWith(`.so`)?/* @__PURE__ */ Error(`Failed to find dynamic library "${e}"`):/* @__PURE__ */ Error(`Unexpected call to locateFile("${e}")`)}}function st(e,t,n){let r=e.API,i;return t&&(i=r.restoreSnapshot(t)),r.finalizeBootstrap(i,n._snapshotDeserializer)}async function ct(e,t){let n=e._api;return n.sys.path.insert(0,``),n._pyodide.set_excepthook(),await n.packageIndexReady,n.initializeStreams(t.stdin,t.stdout,t.stderr),e}async function lt(e={}){let t=await tt(e),n=nt(t),r=await rt(t),i=await it(t,n),a=await at(r,n);return ot(a,t),await ct(st(a,i,t),t)}u(tt,`initializeConfiguration`),u(nt,`createEmscriptenSettings`),u(rt,`loadWasmScript`),u(it,`prepareSnapshot`),u(at,`instantiatePyodideModule`),u(ot,`configureAPI`),u(st,`bootstrapPyodide`),u(ct,`finalizeSetup`),u(lt,`loadPyodide`);var ut=`"""Runs the learner's program and its checks inside the browser's Python.

Waiting is imitated: sleep() moves a clock forward instead of stopping, so checks are fast and give the same result every time.
"""
import ast, asyncio, builtins, concurrent.futures as cf, contextlib, gc, heapq, importlib, io, json, linecache, logging, os, random, re, shutil, sys, threading, time, traceback, types, warnings

HOME = '/home/you/work'
sys.dont_write_bytecode = True


# ---------- The clock ----------
class Clock:
    extra = 0.0

def _forward(to):
    Clock.extra = max(Clock.extra, to)

for _n in ('time', 'monotonic', 'perf_counter'):
    setattr(time, _n, lambda f=getattr(time, _n): f() + Clock.extra)

def _sleep(seconds):
    if seconds < 0: raise ValueError('sleep length must be non-negative')
    Clock.extra += seconds
time.sleep = _sleep

class _Selector:
    def select(self, timeout=None):
        if timeout is None: raise RuntimeError('Every task is waiting, and nothing can wake them up (a deadlock).')
        Clock.extra += max(0, timeout)
        return []
    def close(self): pass

class Loop(asyncio.BaseEventLoop):
    def __init__(self):
        super().__init__(); self._selector = _Selector()
    def _process_events(self, events): pass
    def _write_to_self(self): pass
    def run_in_executor(self, executor, func, *args):
        future, start = self.create_future(), Clock.extra
        try: done, value = future.set_result, func(*args)
        except Exception as e: done, value = future.set_exception, e
        took, Clock.extra = Clock.extra - start, start
        self.call_later(took, lambda: future.done() or done(value))
        return future

def _arun(main, *, debug=None, loop_factory=None):
    old = asyncio._get_running_loop()
    if isinstance(old, Loop): main.close(); raise RuntimeError('asyncio.run() cannot be called from a running event loop')
    asyncio._set_running_loop(None)
    try:
        with asyncio.Runner(debug=debug, loop_factory=Loop) as runner: return runner.run(main)
    finally: asyncio._set_running_loop(old)
asyncio.run = asyncio.runners.run = _arun


# ---------- Threads: the browser has none, so each one runs at once and only its time counts as parallel ----------
class _Late(cf.Future):
    at = 0.0
    def result(self, timeout=None): _forward(self.at); return super().result(0)
    def exception(self, timeout=None): _forward(self.at); return super().exception(0)

class Pool(cf.Executor):
    def __init__(self, max_workers=None, *_, **__):
        self.free, self.last = [Clock.extra] * (max_workers or 8), 0.0
    def submit(self, fn, /, *args, **kwargs):
        here, future = Clock.extra, _Late(); Clock.extra = max(here, heapq.heappop(self.free))
        try: future.set_result(fn(*args, **kwargs))
        except Exception as e: future.set_exception(e)
        future.at = Clock.extra; self.last = max(self.last, future.at); heapq.heappush(self.free, future.at); Clock.extra = here
        return future
    def shutdown(self, wait=True, *, cancel_futures=False):
        if wait: _forward(self.last)

def _completed(futures, timeout=None):
    for f in sorted(futures, key=lambda f: f.at): _forward(f.at); yield f
cf.ThreadPoolExecutor = Pool; cf.as_completed = _completed

def _tstart(self):
    here = Clock.extra; self._started.set(); self.run(); self._at = Clock.extra; Clock.extra = here
threading.Thread.start = _tstart
threading.Thread.join = lambda self, timeout=None: _forward(self._at)
threading.Thread.is_alive = lambda self: getattr(self, '_at', 0) > Clock.extra


# ---------- Output ----------
class TooMuch(BaseException): pass

class Out(io.TextIOBase):
    def __init__(self, store, kind): self.store, self.kind = store, kind
    def writable(self): return True
    def write(self, text):
        if self.store and self.store[-1][0] == self.kind: self.store[-1][1].append(text)
        else: self.store.append((self.kind, [text]))
        self.store.size = getattr(self.store, 'size', 0) + text.count('\\n') + len(text) / 400
        if self.store.size > 1500: self.store.size = 0; raise TooMuch('Your program printed more than 1,500 lines. Does its loop ever end?')
        return len(text)
class Store(list): size = 0
def _text(store, *kinds): return ''.join(''.join(t) for k, t in store if k in kinds)

def explain(e):
    """The traceback as Python prints it, without the parts that belong to the game. Also the line in the main file."""
    if isinstance(e, TooMuch): return str(e), 0
    te = traceback.TracebackException.from_exception(e); line, todo, seen = 0, [te], set()
    while todo:
        t = todo.pop()
        if t is None or id(t) in seen: continue
        seen.add(id(t)); t.stack[:] = [f for f in t.stack if f.filename.startswith(HOME)]
        todo += [t.__cause__, t.__context__, *(t.exceptions or [])]
    mine = [f for f in te.stack if f.filename == State.main]
    if isinstance(e, SyntaxError) and e.filename == State.main: line = e.lineno or 0
    elif mine: line = mine[-1].lineno or 0
    return ''.join(te.format()).replace(HOME + '/', '').rstrip(), line

def short(e):
    if isinstance(e, TooMuch): return str(e)
    if isinstance(e, SystemExit): return f'The program stopped itself with exit code {e.code}.'
    _, line = explain(e); name = type(e).__name__
    text = f'{name}: {e.msg if isinstance(e, SyntaxError) else e}'.rstrip(': ')
    if isinstance(e, ModuleNotFoundError) and not line: text += '. Do the file names match?'
    return f'Line {line}: {text}' if line else text


# ---------- Running a program ----------
class State:
    main = ''; job = None

def _clean():
    os.chdir('/'); shutil.rmtree(HOME, ignore_errors=True); os.makedirs(HOME); os.chdir(HOME)
    for k, m in list(sys.modules.items()):
        if (getattr(m, '__file__', None) or '').startswith(HOME): del sys.modules[k]
    linecache.clearcache(); importlib.invalidate_caches(); warnings.resetwarnings(); random.seed()
    root = logging.getLogger(); root.setLevel(logging.WARNING)
    for h in root.handlers[:]: root.removeHandler(h)
    for n in list(root.manager.loggerDict): logging.Logger.manager.loggerDict.pop(n)
    if HOME not in sys.path: sys.path.insert(0, HOME)

_env, _input = dict(os.environ), builtins.input
def _write(files):
    for name, body in files.items():
        path = os.path.join(HOME, name); os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'w', encoding='utf-8') as f: f.write(body)

def play(files, main, argv=(), env=None, typed=None):
    """Runs the main file in a clean folder. Returns its module and what it printed. Raises what it raises."""
    _clean(); _write(files); State.main = f'{HOME}/{main}'; store = Store(); os.environ.clear(); os.environ.update(_env | (env or {})); sys.argv = [main, *argv]
    mod = types.ModuleType('__main__'); mod.__file__ = State.main; answers = iter((typed if typed is not None else files.get('input.txt', '')).splitlines())
    def ask(prompt=''):
        line = next(answers, None)
        if line is None: raise EOFError('The program asked for more input than there is in input.txt')
        store.append(('in', [f'{prompt}{line}\\n'])); return line
    before = sys.modules.get('__main__'); sys.modules['__main__'] = mod; builtins.input = ask; mod.shown = store
    try:
        with contextlib.redirect_stdout(Out(store, 'log')), contextlib.redirect_stderr(Out(store, 'warn')):
            if main.endswith('.sh'):
                import shell; mod.sh = shell.Shell({k: v for k, v in files.items() if k != main}); mod.sh.play(files[main], store)
            elif main.startswith('test_'): mod.report = _pytest(HOME)
            else: exec(compile(files[main], State.main, 'exec', dont_inherit=True), mod.__dict__)
    except BaseException as e: e.store = store; raise
    finally: sys.modules['__main__'] = before; builtins.input = _input
    return mod, store

def _pytest(folder):
    import pytest
    class Plugin:
        results = {}
        def __init__(self): self.results = {}
        def pytest_runtest_logreport(self, report):
            if report.when == 'call' or report.outcome != 'passed': self.results[report.nodeid.split('::', 1)[1]] = report.outcome
        def pytest_collectreport(self, report):
            if report.failed: self.results['collect'] = str(report.longrepr).strip().split('\\n')[-1]
    p = Plugin(); pytest.main(['-q', '--no-header', '--color=no', '--tb=short', '--capture=sys', '-p', 'no:cacheprovider', '-p', 'no:faulthandler', '-p', 'no:threadexception', '-p', 'no:unraisableexception', '--rootdir', folder, folder], plugins=[p]); return p.results


# ---------- Tools for the checks ----------
def _show(v):
    t = v if isinstance(v, type) else repr(v); t = str(t); return t if len(t) < 220 else t[:210] + '...'
def ok(cond, msg='This is not true yet'):
    if not cond: raise AssertionError(msg)
def eq(got, want, msg=''):
    same = got == want
    if type(same).__module__.startswith(('numpy', 'pandas')): same = bool(getattr(same, 'all', lambda: same)()) if getattr(same, 'ndim', 0) < 2 else bool(same.all(axis=None))
    if same and isinstance(want, bool) != isinstance(got, bool) and not type(got).__module__.startswith('numpy'): same = False
    if not same: raise AssertionError(f'{msg + ": expected" if msg else "Expected"} {_show(want)}, got {_show(got)}')
def near(got, want, msg='', by=1e-6):
    if not (isinstance(got, (int, float)) or hasattr(got, '__float__')) or abs(got - want) > by: raise AssertionError(f'{msg + ": expected" if msg else "Expected"} about {want}, got {_show(got)}')
def raises(kind, fn, *a, **k):
    try: got = fn(*a, **k)
    except kind as e: return e
    except Exception as e: raise AssertionError(f'Expected {kind.__name__}, but {type(e).__name__} was raised: {e}') from None
    raise AssertionError(f'Expected {kind.__name__}, but nothing was raised. The result was {_show(got)}')
def printed(fn, *a, **k):
    store = Store()
    with contextlib.redirect_stdout(Out(store, 'log')): fn(*a, **k)
    return _text(store, 'log').strip()
def took(fn, *a, **k):
    start = Clock.extra; fn(*a, **k); return round(Clock.extra - start, 3)

def _tools(job, mod, store):
    main = job['files'][job['main']]; tree = None if job['main'].endswith('.sh') else ast.parse(main); names = set()
    for n in ast.walk(tree) if tree else ():
        names.add(type(n).__name__)
        if isinstance(n, ast.Call): names.add((n.func.attr if isinstance(n.func, ast.Attribute) else getattr(n.func, 'id', '')) + '()')
    def again(files=None, **k): m, s = play(job['files'] | (files or {}), job['main'], **k); return types.SimpleNamespace(me=m, shown=_text(s, 'log').strip(), warned=_text(s, 'warn').strip())
    def suite(**files): return _pytest_fresh({**job['files'], **{k + '.py': v for k, v in files.items()}})
    return dict(ok=ok, eq=eq, near=near, raises=raises, printed=printed, took=took, again=again, suite=suite, me=mod, src=main, uses=lambda *w: all(x in names for x in w), shown=_text(store, 'log', 'cmd', 'crash').strip(), warned=_text(store, 'warn').strip(), text=lambda p: open(os.path.join(HOME, p), encoding='utf-8').read(), arun=_arun, time=time, asyncio=asyncio, json=json, re=re, os=os)

def _pytest_fresh(files):
    _clean(); _write(files); store = Store()
    with contextlib.redirect_stdout(Out(store, 'log')), contextlib.redirect_stderr(Out(store, 'log')): return _pytest(HOME)

def run(text):
    """The entry point. Takes and gives JSON."""
    job = json.loads(text)
    if 'tests' not in job:
        end, line = '', 0
        try: _, store = play(job['files'], job['main'])
        except BaseException as e:
            store = e.store
            if not isinstance(e, SystemExit): end, line = explain(e)
            elif e.code: end = str(e.code) if isinstance(e.code, str) else f'The program ended with exit code {e.code}.'
        return json.dumps({'out': [{'kind': k, 'text': ''.join(t).rstrip('\\n')} for k, t in store if ''.join(t)] + ([{'kind': 'crash', 'text': end}] if end else []), 'line': line, 'error': end.split('\\n')[-1]})
    results, line = [], 0
    for t in job['tests']:
        error = ''
        try:
            mod, store = play(job['files'], job['main']); env = {**mod.__dict__, **_tools(job, mod, store)}
            with contextlib.redirect_stdout(Out(Store(), 'log')), contextlib.redirect_stderr(Out(Store(), 'log')): exec(compile(t['code'], '<check>', 'exec'), env)
        except AssertionError as e:
            _, mine = explain(e); error = short(e) if mine else str(e) or 'This is not true yet.'; line = line or mine
        except NameError as e:
            _, mine = explain(e); error = short(e) if mine or not e.name else f'I cannot find \`{e.name}\`. Check that the name matches exactly.'; line = line or mine
        except BaseException as e: error = short(e); line = line or explain(e)[1]
        results.append({'name': t['name'], 'error': error.replace(HOME + '/', '')})
    gc.collect(); return json.dumps({'results': results, 'line': line})
`,dt=`"""A practice terminal. It imitates the commands of the lessons: files, python, venv, pip and uv. Nothing is really installed.

The answers follow the real tools (uv 0.8, pip 25). The package list is a small part of PyPI, with real names, versions and dependencies.
\`ropekit\`, \`oldmap\` and \`newmap\` are made up to show a conflict.
"""
import ast, contextlib, io, json, re, shlex, sys, tomllib, types

INDEX = {  # name: (versions, newest first; dependencies)
    'rich': ('15.0.0 14.1.0 13.9.4', 'markdown-it-py>=2.2.0 pygments>=2.13.0'), 'markdown-it-py': ('4.4.0 3.0.0', 'mdurl~=0.1'), 'mdurl': ('0.1.2', ''), 'pygments': ('2.21.1 2.19.2', ''),
    'requests': ('2.34.2 2.32.3 2.31.0', 'certifi>=2017.4.17 charset-normalizer>=2,<4 idna>=2.5,<4 urllib3>=1.21.1,<3'), 'certifi': ('2026.11.20 2025.8.3', ''), 'charset-normalizer': ('3.5.3 3.4.3', ''), 'idna': ('3.22 3.10', ''), 'urllib3': ('2.6.2 2.5.0', ''),
    'flask': ('3.1.3 3.0.3', 'blinker>=1.9.0 click>=8.1.3 itsdangerous>=2.2.0 jinja2>=3.1.2 markupsafe>=2.1.1 werkzeug>=3.1.0'), 'blinker': ('1.9.0', ''), 'click': ('8.5.1 8.2.1', ''), 'itsdangerous': ('2.2.0', ''), 'jinja2': ('3.1.6', 'markupsafe>=2.0'), 'markupsafe': ('3.0.4', ''), 'werkzeug': ('3.1.5', 'markupsafe>=2.1.1'),
    'numpy': ('2.6.0 2.3.2 1.26.4', ''), 'pandas': ('3.1.2 2.3.1', 'numpy>=1.26.0 python-dateutil>=2.8.2'), 'python-dateutil': ('2.9.0', 'six>=1.5'), 'six': ('1.17.0 1.16.0', ''),
    'pytest': ('9.2.0 8.4.1', 'iniconfig>=1.0.1 packaging>=22 pluggy>=1.5,<2 pygments>=2.7.2'), 'iniconfig': ('2.3.1', ''), 'packaging': ('26.4 25.0', ''), 'pluggy': ('1.7.0', ''), 'ruff': ('0.17.8 0.12.9', ''), 'mypy': ('2.5.0', 'mypy-extensions>=1.0.0 typing-extensions>=4.6.0'), 'mypy-extensions': ('1.2.0', ''), 'typing-extensions': ('4.16.0', ''), 'cowsay': ('6.1', ''),
    'ropekit': ('2.0.0 1.5.0', ''), 'oldmap': ('1.0.0', 'ropekit<2'), 'newmap': ('1.0.0', 'ropekit>=2'),
}
MODULES = {'dateutil': 'python-dateutil', 'jinja2': 'jinja2', 'yaml': 'pyyaml', 'bs4': 'beautifulsoup4'}
TOOLS = {'pytest', 'ruff', 'mypy', 'cowsay', 'flask'}
ROOT, PYTHONS = '/home/you/work', ['3.14', '3.13', '3.12', '3.11']
MANAGED = '''error: externally-managed-environment

× This environment is externally managed
╰─> To install Python packages system-wide, try apt install
    python3-xyz, where xyz is the package you are trying to
    install.

    If you wish to install a non-Debian-packaged Python package,
    create a virtual environment using python3 -m venv path/to/venv.'''

class Fail(Exception): pass
num = lambda v: tuple(int(x) for x in re.findall(r'\\d+', v))
norm = lambda n: re.sub(r'[-_.]+', '-', n).lower()

def req(text):
    m = re.fullmatch(r'\\s*([\\w.-]+)(?:\\[[\\w,-]*\\])?\\s*((?:[<>=!~]=?=?\\s*[\\w.*]+\\s*,?\\s*)*)\\s*(?:;.*)?', text)
    if not m: raise Fail(f'error: Failed to parse: \`{text}\`')
    return norm(m[1]), m[2].replace(' ', '')
def fits(version, spec):
    v = num(version); pad = lambda a, n: a + (0,) * (n - len(a))
    for op, want in re.findall(r'([<>=!~]=?=?)([\\w.]+)', spec):
        w = num(want); n = max(len(v), len(w)); a, b = pad(v, n), pad(w, n)
        if not {'==': a == b, '>=': a >= b, '<=': a <= b, '>': a > b, '<': a < b, '!=': a != b, '~=': a >= b and v[:len(w) - 1] == w[:-1]}[op]: return False
    return True

def resolve(reqs, prefer=None, root='your project'):
    """Finds one version for each package that suits everybody. Keeps the preferred (locked) versions where it can."""
    prefer, chosen = prefer or {}, {}
    for _ in range(9):
        wants, todo, seen = {}, [(req(r), root) for r in reqs], set()
        while todo:
            (n, spec), who = todo.pop(0); wants.setdefault(n, []).append((spec, who))
            if n not in INDEX: raise Fail(f'''  × No solution found when resolving dependencies:
  ╰─▶ Because {n} was not found in the package registry and {who} depends on {n}, we can conclude that {who}'s requirements are unsatisfiable.''')
            if n in seen: continue
            seen.add(n); todo += [(req(d), n) for d in INDEX[n][1].split()]
        new = {}
        for n, w in wants.items():
            good = [v for v in INDEX[n][0].split() if all(fits(v, s) for s, _ in w)]
            if not good:
                a = [f'{who} depends on {n}{s}' for s, who in w if s]
                raise Fail(f'''  × No solution found when resolving dependencies:
  ╰─▶ Because {' and '.join(a)}, we can conclude that {root}'s requirements are unsatisfiable.''')
            new[n] = prefer[n] if prefer.get(n) in good else good[0]
        if new == chosen: break
        chosen = new
    return dict(sorted(chosen.items()))

class Shell:
    def __init__(self, files):
        self.files = {f'{ROOT}/{k}': v for k, v in files.items() if k != 'setup.json'}; self.cwd, self.dirs, self.active, self.python = ROOT, {ROOT}, None, '3.13'
        self.envs, self.system, self.tools, self.log, self.failed = {}, {'pip': '25.1'}, {}, [], []
        setup = json.loads(files.get('setup.json', '{}'))  # A folder that has been used before
        for path, e in setup.get('envs', {}).items(): self.envs[f'{ROOT}/{path}'.rstrip('/')] = {'python': e.get('python', '3.13'), 'packages': dict(e['packages']), 'pip': e.get('pip', True)}

    # ----- For the checks -----
    def ran(self, pattern): return any(re.search(pattern, c) for c in self.log)
    def file(self, path): return self.files.get(self.path(path))
    def packages(self, env='.venv'): e = self.envs.get(self.path(env)); return None if e is None else e['packages']
    def project(self, folder='.'): t = self.file(folder + '/pyproject.toml'); return tomllib.loads(t) if t else None
    def lock(self, folder='.'): t = self.file(folder + '/uv.lock'); return {p['name']: p['version'] for p in tomllib.loads(t)['package'] if 'registry' in p['source']} if t else None

    # ----- The terminal -----
    def path(self, p):
        p = p.replace('~', '/home/you', 1) if p.startswith('~') else p; out = []
        for part in (p if p.startswith('/') else f'{self.cwd}/{p}').split('/'):
            if part == '..': out = out[:-1]
            elif part not in ('', '.'): out.append(part)
        return '/' + '/'.join(out)
    def is_dir(self, p): return p in self.dirs or p in self.envs or any(f.startswith(p + '/') for f in [*self.files, *self.envs, *self.dirs])
    def play(self, text, store):
        for line in text.replace('\\\\\\n', ' ').split('\\n'):
            line = line.strip()
            if not line or line.startswith('#'): continue
            where = '' if self.cwd == ROOT else self.cwd.removeprefix(ROOT + '/') + ' '
            env = f'({self.active.rsplit("/", 1)[1]}) ' if self.active else ''; store.append(('cmd', [f'{env}{where}$ {line}\\n']))
            for part in line.split('&&'):
                self.log.append(part.strip())
                try: out = self.one(part.strip()); 
                except Fail as e: self.failed.append(part.strip()); store.append(('warn', [f'{e}\\n'])); break
                if out: store.append(('log', [out.rstrip('\\n') + '\\n']))
    def one(self, line):
        try: words = shlex.split(line, comments=True)
        except ValueError: raise Fail('A quote is missing its partner.')
        target, mode = None, ''
        for op in ('>>', '>'):
            if op in words: i = words.index(op); target, mode = (words[i + 1:] or [None])[0], op; words = words[:i]; break
        if mode and not target: raise Fail('A file name is missing after >')
        name, args = words[0], words[1:]; name = name.removeprefix('./')
        if '=' in name: return ''
        if '/bin/' in name: env, name = name.split('/bin/'); out = self.inside(self.path(env), name, args)
        else:
            f = getattr(self, 'do_' + name.replace('3', '').replace('.', '_'), None); tool = self.where().get('packages', {}) if self.active else {}
            if f: out = f(args)
            elif name in TOOLS and name in tool or name in self.tools: out = self.tool(name, args, tool)
            else: raise Fail(f'bash: {name}: command not found')
        if target: p = self.path(target); self.files[p] = (self.files.get(p, '') if mode == '>>' else '') + (out.rstrip('\\n') + '\\n' if out else ''); return ''
        return out
    def inside(self, env, name, args):
        if env not in self.envs: raise Fail(f'bash: {name}: No such file or directory')
        old, self.active = self.active, env
        try: return self.one(shlex.join([name, *args]))
        finally: self.active = old
    def where(self): return self.envs.get(self.active) or {'python': '3.13', 'packages': self.system, 'pip': True}

    def do_echo(self, a): return ' '.join(a) + '\\n'
    def do_pwd(self, a): return self.cwd
    def do_cd(self, a):
        p = self.path(a[0] if a else '~/work')
        if not self.is_dir(p): raise Fail(f'bash: cd: {a[0]}: No such file or directory')
        self.cwd = p; self.dirs.add(p)
    def do_mkdir(self, a): self.dirs |= {self.path(x) for x in a if x != '-p'}
    def do_touch(self, a):
        for x in a: self.files.setdefault(self.path(x), '')
    def do_cat(self, a):
        for x in a:
            if self.path(x) not in self.files: raise Fail(f'cat: {x}: No such file or directory')
        return ''.join(self.files[self.path(x)].rstrip('\\n') + '\\n' for x in a)
    def do_ls(self, a):
        flags = ''.join(x for x in a if x.startswith('-')); rest = [x for x in a if not x.startswith('-')]; p = self.path(rest[0]) if rest else self.cwd
        if not self.is_dir(p): raise Fail(f'ls: cannot access {rest[0]!r}: No such file or directory')
        names = {x[len(p) + 1:].split('/')[0] for x in [*self.files, *self.envs, *self.dirs] if x.startswith(p + '/')}
        return '\\n'.join(n for n in sorted(names) if flags or not n.startswith('.'))
    def do_rm(self, a):
        flags = ''.join(x for x in a if x.startswith('-'))
        for x in (x for x in a if not x.startswith('-')):
            p = self.path(x)
            if p in self.files: del self.files[p]; continue
            if not self.is_dir(p): 
                if 'f' in flags: continue
                raise Fail(f"rm: cannot remove '{x}': No such file or directory")
            if 'r' not in flags: raise Fail(f"rm: cannot remove '{x}': Is a directory")
            for d in (self.files, self.envs):
                for k in [k for k in d if k == p or k.startswith(p + '/')]: del d[k]
            self.dirs = {d for d in self.dirs if d != p and not d.startswith(p + '/')}
    def do_source(self, a):
        p = self.path(a[0]) if a else ''; env = p.removesuffix('/bin/activate')
        if env == p or env not in self.envs: raise Fail(f'bash: {a[0] if a else ""}: No such file or directory')
        self.active = env
    do__ = do_source
    def do_deactivate(self, a):
        if not self.active: raise Fail('bash: deactivate: command not found')
        self.active = None
    def do_which(self, a):
        n = a[0] if a else ''; e = self.envs.get(self.active)
        if e and (n.startswith('python') or n == 'pip' and e['pip'] or n in e['packages'] and n in TOOLS): return f'{self.active}/bin/{n}'
        if n in ('python', 'python3', 'pip'): return f'/usr/bin/{n}'
        if n in ('uv', 'uvx') or n in self.tools: return f'/home/you/.local/bin/{n}'
        raise Fail(f'{n} not found')

    # ----- python and pip -----
    def do_python(self, a):
        e = self.where()
        if not a: return f'Python {e["python"]} (type a file name after python to run it)'
        if a[0] in ('--version', '-V'): return f'Python {self.full(e["python"])}'
        if a[0] == '-m':
            if a[1:2] == ['venv']:
                if len(a) < 3: raise Fail('usage: venv [-h] ENV_DIR [ENV_DIR ...]\\nvenv: error: the following arguments are required: ENV_DIR')
                self.envs[self.path(a[2])] = {'python': e['python'], 'packages': {}, 'pip': True}; return ''
            if a[1:2] == ['pip']: return self.do_pip(a[2:])
            if a[1:] and a[1] in TOOLS and a[1] in e['packages']: return self.tool(a[1], a[2:], e['packages'])
            raise Fail(f'/usr/bin/python: No module named {a[1] if a[1:] else ""}')
        return self.execute(a, e['packages'])
    full = staticmethod(lambda v: {'3.14': '3.14.2', '3.13': '3.13.11', '3.12': '3.12.12', '3.11': '3.11.13'}[v])
    def execute(self, a, packages):
        if a[0] == '-c': code, name = a[1], '<string>'
        else:
            name = a[0]; code = self.files.get(self.path(name))
            if code is None: raise Fail(f"python: can't open file '{self.path(name)}': [Errno 2] No such file or directory")
        out, stubs, base = io.StringIO(), {}, self.path(name).rsplit('/', 1)[0]
        def load(source, scope):
            for n in ast.walk(ast.parse(source)):
                for m in [x.name for x in n.names] if isinstance(n, ast.Import) else [n.module or ''] if isinstance(n, ast.ImportFrom) else []:
                    top = m.split('.')[0]; dist = norm(MODULES.get(top, top))
                    if top in sys.stdlib_module_names or top in stubs: continue
                    if f'{base}/{top}.py' in self.files: mod = stubs[top] = types.ModuleType(top); load(self.files[f'{base}/{top}.py'], mod.__dict__); continue
                    if dist not in packages:
                        line = source.split('\\n')[n.lineno - 1]; raise Fail(f'Traceback (most recent call last):\\n  File "{self.path(name)}", line {n.lineno}, in <module>\\n    {line.strip()}\\nModuleNotFoundError: No module named {top!r}')
                    stubs[top] = _stub(top, packages[dist])
            old = {k: sys.modules.get(k) for k in stubs}; sys.modules.update(stubs)
            try: exec(compile(source, name, 'exec', dont_inherit=True), scope)
            except Exception as e: raise Fail(f'Traceback (most recent call last):\\n{type(e).__name__}: {e}')
            finally:
                for k, v in old.items(): sys.modules.pop(k, None) if v is None else sys.modules.update({k: v})
        with contextlib.redirect_stdout(out): load(code, {'__name__': '__main__'})
        return out.getvalue()
    def do_pip(self, a):
        e = self.where(); own = self.active and e['pip']; pk = e['packages'] if own else self.system; cmd = a[0] if a else 'help'; rest = [x for x in a[1:] if not x.startswith('-')]
        if cmd in ('--version', '-V'): return f'pip 25.1 from {self.active + "/lib" if own else "/usr/lib"}/python3 (python {e["python"]})'
        if cmd in ('list', 'freeze'): return '\\n'.join(f'{n}=={v}' for n, v in sorted(pk.items()) if n != 'pip') if cmd == 'freeze' else self.table(({'pip': '25.1'} if own else {}) | pk)
        if cmd == 'show':
            if not rest or norm(rest[0]) not in pk: raise Fail(f'WARNING: Package(s) not found: {" ".join(rest)}')
            n = norm(rest[0]); return f'Name: {n}\\nVersion: {pk[n]}\\nRequires: {", ".join(req(d)[0] for d in INDEX[n][1].split())}\\nRequired-by: {", ".join(k for k in pk if k in INDEX and n in [req(d)[0] for d in INDEX[k][1].split()])}'
        if cmd == 'install':
            if not own: raise Fail(MANAGED)
            want = self.listed(a[1:]); new = self.solve_pip(want, pk); add = {n: v for n, v in new.items() if pk.get(n) != v}
            pk.update(add); return '\\n'.join([f'Requirement already satisfied: {r}' for r in want if req(r)[0] not in add] + [f'Collecting {n}' for n in add] + ([f'Successfully installed {" ".join(f"{n}-{v}" for n, v in add.items())}'] if add else []))
        if cmd == 'uninstall':
            if not own: raise Fail(MANAGED)
            gone = [norm(x) for x in rest if norm(x) in pk]
            for n in gone: del pk[n]
            return '\\n'.join(f'Successfully uninstalled {n}' for n in gone) or f'WARNING: Skipping {" ".join(rest)} as it is not installed.'
        raise Fail(f'ERROR: unknown command "{cmd}"')
    def solve_pip(self, want, have):
        try: return resolve(want, {n: v for n, v in have.items()}, 'the request')
        except Fail as e:
            m = re.search(r'Because (\\S+) was not found', str(e))
            if m: raise Fail(f'ERROR: Could not find a version that satisfies the requirement {m[1]} (from versions: none)\\nERROR: No matching distribution found for {m[1]}')
            raise Fail(f'ERROR: Cannot install {" and ".join(want)} because these package versions have conflicting dependencies.\\nERROR: ResolutionImpossible')
    def listed(self, a):
        out, i = [], 0
        while i < len(a):
            if a[i] in ('-r', '--requirement', '--requirements'):
                p = self.path((a[i + 1:] or [''])[0]); i += 2
                if p not in self.files: raise Fail(f"ERROR: Could not open requirements file: [Errno 2] No such file or directory: '{a[i - 1] if i <= len(a) else ''}'")
                out += [l.split('#')[0].strip() for l in self.files[p].split('\\n') if l.split('#')[0].strip()]; continue
            if not a[i].startswith('-'): out.append(a[i])
            i += 1
        if not out: raise Fail('ERROR: You must give at least one requirement to install')
        return out
    @staticmethod
    def table(pk): w = max([7, *map(len, pk)]); v = max([7, *map(len, pk.values())]); return '\\n'.join([f'{"Package":<{w}} Version', '-' * w + ' ' + '-' * v] + [f'{n:<{w}} {x}' for n, x in sorted(pk.items())])
    def tool(self, name, args, packages):
        if name == 'pytest':
            n = sum(len(re.findall(r'^def test_', t, re.M)) for f, t in self.files.items() if f.startswith(self.cwd + '/') and re.search(r'/test_[^/]*\\.py$', f))
            if not n: raise Fail('no tests ran in 0.01s')
            return f'{"." * n}\\n{n} passed in 0.02s'
        if name == 'ruff': return 'ruff 0.17.8' if '--version' in args else '1 file left unchanged' if args[:1] == ['format'] else 'All checks passed!'
        if name == 'mypy': return 'Success: no issues found in 1 source file'
        if name == 'cowsay': t = args[-1] if args else 'Moo'; return f'  {"_" * len(t)}\\n| {t} |\\n  {"=" * len(t)}\\n    \\\\\\n     \\\\\\n       ^__^\\n       (oo)\\\\_______\\n       (__)\\\\       )\\\\/\\\\\\n           ||----w |\\n           ||     ||'
        return f'{name} started'

    # ----- uv -----
    def do_uv(self, a):
        if not a: return 'An extremely fast Python package manager.\\n\\nUsage: uv [OPTIONS] <COMMAND>'
        if a[0] in ('--version', '-V'): return 'uv 0.8.12'
        f = getattr(self, 'uv_' + a[0], None)
        if not f: raise Fail(f"error: unrecognized subcommand '{a[0]}'")
        return f(a[1:])
    def do_uvx(self, a):
        a = [x for x in a if x != '--from']
        if not a: raise Fail('error: Provide a command to run with \`uvx <command>\`.')
        n, _, v = a[0].partition('@'); n = norm(n)
        if n not in INDEX: raise Fail(f'  × No solution found when resolving tool dependencies:\\n  ╰─▶ Because {n} was not found in the package registry and you require {n}, we can conclude that your requirements are unsatisfiable.')
        return f'Installed {len(resolve([n]))} package{"s" * (len(resolve([n])) > 1)} in 4ms\\n' + self.tool(n, a[1:], {n: 1})
    def home(self):
        p = self.cwd
        while p != '/home':
            if p + '/pyproject.toml' in self.files: return p
            p = p.rsplit('/', 1)[0]
        raise Fail('error: No \`pyproject.toml\` found in current directory or any parent directory')
    def uv_init(self, a):
        names = [x for i, x in enumerate(a) if not x.startswith('-') and a[i - 1 if i else 0] not in ('--python', '-p')]; folder = self.path(names[0]) if names else self.cwd; name = norm(folder.rsplit('/', 1)[1]); lib = '--package' in a or '--lib' in a
        py = next((a[i + 1] for i, x in enumerate(a[:-1]) if x in ('--python', '-p')), self.python)
        if folder + '/pyproject.toml' in self.files: raise Fail(f'error: Project is already initialized in \`{folder}\` (\`pyproject.toml\` file exists)')
        mod = name.replace('-', '_'); new = {'.python-version': py + '\\n', 'README.md': '', '.gitignore': '# Python-generated files\\n__pycache__/\\n*.py[oc]\\nbuild/\\ndist/\\nwheels/\\n*.egg-info\\n\\n# Virtual environments\\n.venv\\n',
            'pyproject.toml': f'[project]\\nname = "{name}"\\nversion = "0.1.0"\\ndescription = "Add your description here"\\nreadme = "README.md"\\nrequires-python = ">={py}"\\ndependencies = []\\n' + (f'\\n[project.scripts]\\n{name} = "{mod}:main"\\n\\n[build-system]\\nrequires = ["uv_build>=0.8.12,<0.9.0"]\\nbuild-backend = "uv_build"\\n' if lib else '')}
        code = f'def main() -> None:\\n    print("Hello from {name}!")\\n'; new |= {f'src/{mod}/__init__.py': code} if lib else {'main.py': code.replace(' -> None', '') + '\\n\\nif __name__ == "__main__":\\n    main()\\n'}
        for f, t in new.items(): self.files.setdefault(f'{folder}/{f}', t)
        self.dirs.add(folder); return f'Initialized project \`{name}\`' + (f' at \`{folder}\`' if names else '')
    def config(self): return tomllib.loads(self.files[self.home() + '/pyproject.toml'])
    def groups(self, c=None): return {'': list((c or self.config())['project'].get('dependencies', [])), **{g: list(v) for g, v in (c or self.config()).get('dependency-groups', {}).items()}}
    def save(self, groups):
        """Writes the dependency lists back and leaves the rest of the file as it is."""
        p = self.home() + '/pyproject.toml'; t = self.files[p]; show = lambda l: '[]' if not l else '[\\n' + ''.join(f'    "{x}",\\n' for x in l) + ']'
        t = re.sub(r'^dependencies = \\[.*?\\]$', lambda m: 'dependencies = ' + show(groups['']), t, flags=re.M | re.S) if re.search(r'^dependencies = ', t, re.M) else t.replace('[project]\\n', '[project]\\ndependencies = ' + show(groups['']) + '\\n', 1)
        t = re.sub(r'\\n*^\\[dependency-groups\\]\\n(?:(?!\\n?\\[[a-z]).*\\n?)*', '\\n', t, flags=re.M).rstrip() + '\\n'; more = {g: l for g, l in groups.items() if g}
        self.files[p] = t + ('\\n[dependency-groups]\\n' + ''.join(f'{g} = {show(l)}\\n' for g, l in more.items()) if more else '')
    def locked(self): t = self.files.get(self.home() + '/uv.lock'); return tomllib.loads(t) if t else None
    def spec(self, groups): return {g: sorted([list(req(r)) for r in l]) for g, l in groups.items() if l or not g}
    def stale(self):
        l = self.locked()
        if not l: return True
        root = next(p for p in l['package'] if 'virtual' in p['source'])['metadata']; f = lambda x: sorted([p['name'], p.get('specifier', '')] for p in x)
        return {'': f(root.get('requires-dist', [])), **{g: f(v) for g, v in root.get('requires-dev', {}).items()}} != self.spec(self.groups()) or l.get('requires-python') != self.config()['project'].get('requires-python')
    def relock(self, upgrade=()):
        c, g = self.config(), self.groups(); l = self.locked(); old = {p['name']: p['version'] for p in l['package'] if 'registry' in p['source']} if l else {}
        new = resolve([r for v in g.values() for r in v], {} if upgrade is True else {n: v for n, v in old.items() if n not in upgrade}, c['project']['name']); one = lambda n, s: f'{{ name = "{n}", specifier = "{s}" }}' if s else f'{{ name = "{n}" }}'; many = lambda l: '[' + ', '.join(one(*x) for x in l) + ']'; spec = self.spec(g)
        text = f'version = 1\\nrevision = 3\\nrequires-python = "{c["project"].get("requires-python", "")}"\\n\\n[[package]]\\nname = "{c["project"]["name"]}"\\nversion = "{c["project"].get("version", "0.1.0")}"\\nsource = {{ virtual = "." }}\\n\\n[package.metadata]\\nrequires-dist = {many(spec[""])}\\n' + (('\\n[package.metadata.requires-dev]\\n' + ''.join(f'{k} = {many(v)}\\n' for k, v in spec.items() if k)) if len(spec) > 1 else '')
        for n, v in new.items():
            deps = [req(d)[0] for d in INDEX[n][1].split()]; text += f'\\n[[package]]\\nname = "{n}"\\nversion = "{v}"\\nsource = {{ registry = "https://pypi.org/simple" }}\\n' + ('dependencies = [\\n' + ''.join(f'    {{ name = "{d}" }},\\n' for d in deps) + ']\\n' if deps else '')
        self.files[self.home() + '/uv.lock'] = text; return old, new
    def count(self): return len(self.locked()['package'])
    def ready(self, a, exact=True):
        """What sync does: lock if needed, then make the environment match."""
        lines = []
        if '--frozen' in a:
            if not self.locked(): raise Fail('error: Unable to find lockfile at \`uv.lock\`. To create a lockfile, run \`uv lock\` or \`uv sync\`.')
        else:
            if self.stale():
                if '--locked' in a: raise Fail('The lockfile at \`uv.lock\` needs to be updated, but \`--locked\` was provided. To update the lockfile, run \`uv lock\`.')
                self.relock()
            lines.append(f'Resolved {self.count()} packages in 8ms')
        env = self.home() + '/.venv'; pin = self.files.get(self.home() + '/.python-version', self.python).strip()
        if pin not in PYTHONS: raise Fail(f'error: No interpreter found for Python {pin} in managed installations or search path')
        low = self.config()['project'].get('requires-python', '')
        if not fits(pin, low): raise Fail(f'error: The Python request from \`.python-version\` resolved to Python {self.full(pin)}, which is incompatible with the project\\'s Python requirement: \`{low}\`')
        if env not in self.envs or self.envs[env]['python'] != pin: lines[0:0] = [f'Using CPython {self.full(pin)}', f'{"Removed virtual environment at: .venv" + chr(10) if env in self.envs else ""}Creating virtual environment at: .venv']; self.envs[env] = {'python': pin, 'packages': {}, 'pip': False}
        l = self.locked(); versions = {p['name']: p['version'] for p in l['package'] if 'registry' in p['source']}; root = next(p for p in l['package'] if 'virtual' in p['source'])['metadata']
        take = {'dev'} | {a[i + 1] for i, x in enumerate(a[:-1]) if x == '--group'} | (set(root.get('requires-dev', {})) if '--all-groups' in a else set()); take -= {'dev'} if '--no-dev' in a else set(); take -= {a[i + 1] for i, x in enumerate(a[:-1]) if x == '--no-group'}
        todo = [p['name'] for p in root.get('requires-dist', [])] + [p['name'] for g in take for p in root.get('requires-dev', {}).get(g, [])]; need = {}
        while todo:
            n = todo.pop()
            if n not in need: need[n] = versions[n]; todo += [req(d)[0] for d in INDEX[n][1].split()]
        have = self.envs[env]['packages']; gone = {n: v for n, v in have.items() if n in need and need[n] != v or exact and n not in need}; add = {n: v for n, v in need.items() if have.get(n) != v}
        for n in gone: del have[n]
        have.update(add); s = lambda d: f'{len(d)} package{"s" * (len(d) != 1)}'
        if gone: lines.append(f'Uninstalled {s(gone)} in 1ms')
        if add: lines.append(f'Installed {s(add)} in 5ms')
        if not gone and not add: lines.append(f'Audited {s(need)} in 0.05ms' if need else 'Audited in 0.01ms')
        return '\\n'.join(lines + [f' {k} {n}=={v}' for n, k, v in sorted([(n, '-', v) for n, v in gone.items()] + [(n, '+', v) for n, v in add.items()])])
    def uv_sync(self, a): self.home(); return self.ready(a)
    def uv_lock(self, a):
        self.home()
        if '--check' in a or '--locked' in a:
            if self.stale(): raise Fail('The lockfile at \`uv.lock\` needs to be updated, but \`--check\` was provided. To update the lockfile, run \`uv lock\`.')
            return f'Resolved {self.count()} packages in 0.5ms'
        one = [norm(a[i + 1]) for i, x in enumerate(a[:-1]) if x in ('--upgrade-package', '-P')]; old, new = self.relock(True if '--upgrade' in a or '-U' in a else one)
        return '\\n'.join([f'Resolved {self.count()} packages in 9ms'] + ([f'Updated {n} v{old[n]} -> v{v}' for n, v in new.items() if n in old and old[n] != v] + [f'Added {n} v{v}' for n, v in new.items() if n not in old] + [f'Removed {n} v{v}' for n, v in old.items() if n not in new] if old else []))
    def uv_add(self, a):
        if '--script' in a:
            i = a.index('--script'); f = self.path(a[i + 1]) if a[i + 1:] else ''; want = a[:i] + a[i + 2:]
            if f not in self.files: raise Fail('error: The script does not exist')
            for r in want: resolve([r])
            t = self.files[f]; m = re.match(r'# /// script\\n(?:#.*\\n)*?# ///\\n', t); old = re.findall(r'^#     "(.+)",$', m[0], re.M) if m else []
            self.files[f] = f'# /// script\\n# requires-python = ">={self.python}"\\n# dependencies = [\\n' + ''.join(f'#     "{x}",\\n' for x in sorted({*old, *want})) + '# ]\\n# ///\\n' + (t[m.end():] if m else t); return f'Updated \`{a[i + 1]}\`'
        self.home(); group = 'dev' if '--dev' in a else next((a[i + 1] for i, x in enumerate(a[:-1]) if x == '--group'), ''); want = self.listed([x for i, x in enumerate(a) if x != '--dev' and x != '--group' and (not i or a[i - 1] != '--group')])
        p = self.home(); before = self.files[p + '/pyproject.toml'], self.files.get(p + '/uv.lock'); g = self.groups(); l = g.setdefault(group, []); names = [req(r) for r in want]
        l[:] = [x for x in l if req(x)[0] not in [n for n, _ in names]] + [n + s for n, s in names]
        try: self.save(g); self.relock({n for n, _ in names})
        except Fail as e:
            self.files[p + '/pyproject.toml'] = before[0]; raise Fail(f'{e}\\n  help: If you want to add the package regardless of the failed resolution, provide the \`--frozen\` flag to skip locking and syncing.')
        v = {x['name']: x['version'] for x in self.locked()['package']}; l[:] = sorted(x if req(x)[1] else f'{x}>={v[req(x)[0]]}' for x in l); self.save(g); self.relock(); return self.ready(a, False)
    def uv_remove(self, a):
        self.home(); group = 'dev' if '--dev' in a else next((a[i + 1] for i, x in enumerate(a[:-1]) if x == '--group'), ''); names = [norm(x) for i, x in enumerate(a) if not x.startswith('-') and (not i or a[i - 1] != '--group')]; g = self.groups(); l = g.get(group, [])
        for n in names:
            if n not in [req(x)[0] for x in l]:
                other = next((k for k, v in g.items() if n in [req(x)[0] for x in v]), None); raise Fail((f'hint: \`{n}\` is in the \`{other}\` group; try calling \`uv remove --group {other}\`\\n' if other else '') + f'error: The dependency \`{n}\` could not be found in \`{f"dependency-groups.{group}" if group else "project.dependencies"}\`')
        g[group] = [x for x in l if req(x)[0] not in names]; self.save({k: v for k, v in g.items() if v or not k}); return self.ready([])
    def uv_tree(self, a):
        self.home(); 
        if self.stale(): self.relock()
        c, v, lines = self.config(), {p['name']: p['version'] for p in self.locked()['package']}, []
        def walk(items, pad):
            for i, (n, tail) in enumerate(items): end = i == len(items) - 1; lines.append(f'{pad}{"└" if end else "├"}── {n} v{v[n]}{tail}'); walk([(req(d)[0], '') for d in INDEX[n][1].split()], pad + ('    ' if end else '│   '))
        walk([(req(r)[0], f' (group: {g})' if g else '') for g, l in self.groups().items() for r in l], ''); return '\\n'.join([f'Resolved {len(v)} packages in 0.6ms', f'{c["project"]["name"]} v{c["project"].get("version", "0.1.0")}', *lines])
    def uv_run(self, a):
        opts, extra, i = [], [], 0
        while i < len(a) and a[i].startswith('-') and a[i] not in ('-m',):
            if a[i] in ('--with', '--group', '--python', '-p'): (extra if a[i] == '--with' else opts).extend(a[i + 1:i + 2] if a[i] == '--with' else a[i:i + 2]); i += 2
            else: opts.append(a[i]); i += 1
        cmd = a[i:]
        if not cmd: raise Fail('Provide a command or script to invoke with \`uv run <command>\` or \`uv run <script>.py\`.')
        t = self.files.get(self.path(cmd[0]), ''); m = re.match(r'# /// script\\n((?:#.*\\n)*?)# ///', t)
        if m: need = tomllib.loads(re.sub(r'^# ?', '', m[1], flags=re.M)).get('dependencies', []); pk = resolve(need) if need else {}; return (f'Installed {len(pk)} packages in 6ms\\n' if pk else '') + self.execute(cmd, pk)
        try: home = self.home()
        except Fail: home = None
        note, pk = '', {}
        if home:
            old = dict(self.envs.get(home + '/.venv', {}).get('packages', {})); new_env = home + '/.venv' not in self.envs; note = self.ready(opts, False); pk = self.envs[home + '/.venv']['packages']; note = note + '\\n' if new_env or pk != old else ''
        pk = pk | (resolve(extra) if extra else {})
        if cmd[0] in ('python', 'python3'):
            if cmd[1:] == ['--version']: return note + f'Python {self.full(self.envs[home + "/.venv"]["python"] if home else self.python)}'
            return note + (self.tool(cmd[2], cmd[3:], pk) if cmd[1:2] == ['-m'] and cmd[2] in pk else self.execute(cmd[1:], pk))
        if cmd[0].endswith('.py'): return note + self.execute(cmd, pk)
        if cmd[0] in TOOLS and cmd[0] in pk: return note + self.tool(cmd[0], cmd[1:], pk)
        if home and cmd[0] in self.config()['project'].get('scripts', {}): return note + self.execute(['-c', self.files[f'{home}/src/{cmd[0].replace("-", "_")}/__init__.py'] + '\\nmain()'], pk)
        raise Fail(f'{note}error: Failed to spawn: \`{cmd[0]}\`\\n  Caused by: No such file or directory (os error 2)')
    def uv_python(self, a):
        cmd, v = (a + ['', ''])[:2]
        if cmd == 'list': return '\\n'.join(f'cpython-{self.full(p)}-linux-x86_64-gnu    /home/you/.local/share/uv/python/cpython-{self.full(p)}/bin/python{p}' for p in PYTHONS)
        if v and v not in PYTHONS: raise Fail(f'error: No download found for request: cpython-{v}-linux-x86_64-gnu')
        if cmd == 'install': return f'Installed Python {self.full(v or "3.14")} in 1.20s'
        if cmd == 'pin':
            try: p = self.home()
            except Fail: p = self.cwd
            if not v: return self.files.get(p + '/.python-version', '').strip()
            old = self.files.get(p + '/.python-version', '').strip(); low = (self.config()['project'].get('requires-python', '') if p + '/pyproject.toml' in self.files else '')
            if not fits(v, low): raise Fail(f'error: The requested Python version \`{v}\` is incompatible with the project \`requires-python\` value of \`{low}\`.')
            self.files[p + '/.python-version'] = v + '\\n'; return f'Updated \`.python-version\` from \`{old}\` -> \`{v}\`' if old and old != v else f'Pinned \`.python-version\` to \`{v}\`'
        raise Fail('Usage: uv python <list|install|pin>')
    def uv_venv(self, a): p = self.path(next((x for x in a if not x.startswith('-') and x not in PYTHONS), '.venv')); py = next((x for x in a if x in PYTHONS), self.python); self.envs[p] = {'python': py, 'packages': {}, 'pip': False}; return f'Using CPython {self.full(py)}\\nCreating virtual environment at: {p.removeprefix(self.cwd + "/")}\\nActivate with: source {p.removeprefix(self.cwd + "/")}/bin/activate'
    def uv_pip(self, a):
        env = self.active or self.path('.venv'); cmd = a[0] if a else ''
        if env not in self.envs: raise Fail('error: No virtual environment found; run \`uv venv\` to create an environment, or pass \`--system\` to install into a non-virtual environment')
        pk = self.envs[env]['packages']
        if cmd == 'list': return self.table(pk) if pk else ''
        if cmd == 'freeze': return '\\n'.join(f'{n}=={v}' for n, v in sorted(pk.items()))
        if cmd == 'install': new = resolve(self.listed(a[1:]), pk, 'you'); add = {n: v for n, v in new.items() if pk.get(n) != v}; pk.update(add); return '\\n'.join([f'Resolved {len(new)} packages in 7ms', *([f'Installed {len(add)} packages in 4ms'] if add else ['Audited in 0.01ms']), *(f' + {n}=={v}' for n, v in add.items())])
        if cmd == 'uninstall': gone = [norm(x) for x in a[1:] if norm(x) in pk]; return '\\n'.join([f'Uninstalled {len(gone)} packages in 1ms'] + [f' - {n}=={pk.pop(n)}' for n in gone])
        raise Fail(f"error: unrecognized subcommand '{cmd}'")
    def uv_export(self, a):
        self.home()
        if self.stale(): self.relock()
        l = self.locked(); v = {p['name']: p['version'] for p in l['package'] if 'registry' in p['source']}; todo = [req(r)[0] for g, x in self.groups().items() if not g or g == 'dev' and '--no-dev' not in a for r in x]; need = set()
        while todo:
            n = todo.pop()
            if n not in need: need.add(n); todo += [req(d)[0] for d in INDEX[n][1].split()]
        text = '# This file was autogenerated by uv via the following command:\\n#    uv export ' + ' '.join(a) + '\\n' + ''.join(f'{n}=={v[n]}\\n' for n in sorted(need)); o = next((a[i + 1] for i, x in enumerate(a[:-1]) if x in ('-o', '--output-file')), None)
        if o: self.files[self.path(o)] = text
        return text
    def uv_version(self, a):
        p = self.home() + '/pyproject.toml'; c = self.config()['project']; old = new = c['version']
        if '--bump' in a: k = {'major': 0, 'minor': 1, 'patch': 2}[a[a.index('--bump') + 1]]; n = list(num(old)); n[k] += 1; n[k + 1:] = [0] * (2 - k); new = '.'.join(map(str, n))
        elif a and not a[0].startswith('-'): new = a[0]
        if new == old: return f'{c["name"]} {old}'
        self.files[p] = self.files[p].replace(f'version = "{old}"', f'version = "{new}"', 1); self.relock(); return f'{c["name"]} {old} => {new}'
    def uv_build(self, a):
        c, p = self.config(), self.home(); n = c['project']['name'].replace('-', '_') + '-' + c['project']['version']; made = [f'dist/{n}.tar.gz', f'dist/{n}-py3-none-any.whl']
        for f in made: self.files[f'{p}/{f}'] = '(a built package)'
        return 'Building source distribution...\\nBuilding wheel from source distribution...\\n' + '\\n'.join(f'Successfully built {f}' for f in made)
    def uv_publish(self, a): raise Fail('The practice terminal has no way to PyPI. The real command uploads the files in dist/.')
    def uv_tool(self, a):
        cmd, n = (a + ['', ''])[:2]; n = norm(n)
        if cmd == 'run': return self.do_uvx(a[1:])
        if cmd == 'list': return '\\n'.join(f'{k} v{v}\\n- {k}' for k, v in self.tools.items()) or 'No tools installed'
        if cmd == 'install' and n in INDEX: v = INDEX[n][0].split()[0]; self.tools[n] = v; return f'Resolved 1 package in 5ms\\nInstalled 1 package in 2ms\\n + {n}=={v}\\nInstalled 1 executable: {n}'
        if cmd == 'uninstall' and n in self.tools: del self.tools[n]; return f'Uninstalled 1 executable: {n}'
        raise Fail('Usage: uv tool <run|install|uninstall|list> <package>')

def _stub(name, version):
    """A stand-in for an installed package, with just enough for the lessons."""
    m = types.ModuleType(name); m.__version__ = version
    if name == 'rich': m.print = lambda *a, **k: print(*[re.sub(r'\\[/?[a-z ]*\\]', '', str(x)) for x in a])
    if name == 'requests': m.get = lambda url, **k: types.SimpleNamespace(status_code=200, ok=True, text='OK', json=lambda: {'url': url})
    if name == 'cowsay': m.cow = lambda t: print(Shell({}).tool('cowsay', [t], {}))
    return m
`;const $=(async()=>{let e=new URL(self.name).href,t=await lt({indexURL:e,packageBaseUrl:e});return t.FS.mkdirTree(`/home/you/work`),t.FS.mkdirTree(`/game`),t.FS.writeFile(`/game/run.py`,ut),t.FS.writeFile(`/game/shell.py`,dt),t.runPython(`import sys; sys.path.insert(0, "/game"); import run`),t})();$.then(()=>postMessage({kind:`ready`}),e=>postMessage({kind:`broken`,text:e.message}));let en=$;self.onmessage=e=>{en=en.then(async()=>{let t=await $;e.data.packages.length&&await t.loadPackage(e.data.packages,{messageCallback(){}}),e.data.job&&(postMessage({kind:`start`}),postMessage({kind:`done`,reply:JSON.parse(t.pyimport(`run`).run(JSON.stringify(e.data.job)))}))}).catch(e=>postMessage({kind:`failed`,text:e.message}))};export{e as t};