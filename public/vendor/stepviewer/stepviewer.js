var StepViewerBundle=(()=>{var Sf=Object.create;var oa=Object.defineProperty;var Mf=Object.getOwnPropertyDescriptor;var wf=Object.getOwnPropertyNames;var Ef=Object.getPrototypeOf,Af=Object.prototype.hasOwnProperty;var Sr=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var pl=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),Tf=(i,e)=>{for(var t in e)oa(i,t,{get:e[t],enumerable:!0})},Jc=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of wf(e))!Af.call(i,r)&&r!==t&&oa(i,r,{get:()=>e[r],enumerable:!(n=Mf(e,r))||n.enumerable});return i};var Kc=(i,e,t)=>(t=i!=null?Sf(Ef(i)):{},Jc(e||!i||!i.__esModule?oa(t,"default",{value:i,enumerable:!0}):t,i)),Cf=i=>Jc(oa({},"__esModule",{value:!0}),i);var Dc=pl((Wb,Wu)=>{Wu.exports={}});var Yu=pl((qu,Lc)=>{var Xu=(()=>{var i=typeof document<"u"?document.currentScript?.src:void 0;return typeof __filename<"u"&&(i=i||__filename),function(e={}){var t,n=e,r,s,a=new Promise((o,u)=>{r=o,s=u}),l=typeof window=="object",h=typeof importScripts=="function",c=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string"&&process.type!="renderer",p=Object.assign({},n),d=[],m="./this.program",f=(o,u)=>{throw u},_="";function v(o){return n.locateFile?n.locateFile(o,_):_+o}var x,g;if(c){var A=Dc(),w=Dc();_=__dirname+"/",g=o=>{o=ce(o)?new URL(o):w.normalize(o);var u=A.readFileSync(o);return u},x=(o,u=!0)=>(o=ce(o)?new URL(o):w.normalize(o),new Promise((y,M)=>{A.readFile(o,u?void 0:"utf8",(L,V)=>{L?M(L):y(u?V.buffer:V)})})),!n.thisProgram&&process.argv.length>1&&(m=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),f=(o,u)=>{throw process.exitCode=o,u}}else(l||h)&&(h?_=self.location.href:typeof document<"u"&&document.currentScript&&(_=document.currentScript.src),i&&(_=i),_.startsWith("blob:")?_="":_=_.substr(0,_.replace(/[?#].*/,"").lastIndexOf("/")+1),h&&(g=o=>{var u=new XMLHttpRequest;return u.open("GET",o,!1),u.responseType="arraybuffer",u.send(null),new Uint8Array(u.response)}),x=o=>ce(o)?new Promise((u,y)=>{var M=new XMLHttpRequest;M.open("GET",o,!0),M.responseType="arraybuffer",M.onload=()=>{if(M.status==200||M.status==0&&M.response){u(M.response);return}y(M.status)},M.onerror=y,M.send(null)}):fetch(o,{credentials:"same-origin"}).then(u=>u.ok?u.arrayBuffer():Promise.reject(new Error(u.status+" : "+u.url))));var D=n.print||console.log.bind(console),I=n.printErr||console.error.bind(console);Object.assign(n,p),p=null,n.arguments&&(d=n.arguments),n.thisProgram&&(m=n.thisProgram);var P=n.wasmBinary,O,H=!1,U;function S(o,u){o||N(u)}var k,b,z,j,G,ee,K,oe;function Y(){var o=O.buffer;n.HEAP8=k=new Int8Array(o),n.HEAP16=z=new Int16Array(o),n.HEAPU8=b=new Uint8Array(o),n.HEAPU16=j=new Uint16Array(o),n.HEAP32=G=new Int32Array(o),n.HEAPU32=ee=new Uint32Array(o),n.HEAPF32=K=new Float32Array(o),n.HEAPF64=oe=new Float64Array(o)}var q=[],Ae=[],Te=[],$=!1;function Ie(){var o=n.preRun;o&&(typeof o=="function"&&(o=[o]),o.forEach(fe)),je(q)}function ke(){$=!0,!n.noFSInit&&!R.initialized&&R.init(),R.ignorePermissions=!1,we.init(),je(Ae)}function se(){var o=n.postRun;o&&(typeof o=="function"&&(o=[o]),o.forEach($e)),je(Te)}function fe(o){q.unshift(o)}function Ce(o){Ae.unshift(o)}function $e(o){Te.unshift(o)}var Ye=0,ht=null,T=null;function pe(o){return o}function te(o){Ye++,n.monitorRunDependencies?.(Ye)}function E(o){if(Ye--,n.monitorRunDependencies?.(Ye),Ye==0&&(ht!==null&&(clearInterval(ht),ht=null),T)){var u=T;T=null,u()}}function N(o){n.onAbort?.(o),o="Aborted("+o+")",I(o),H=!0,o+=". Build with -sASSERTIONS for more info.",$&&Zc();var u=new WebAssembly.RuntimeError(o);throw s(u),u}var Z="data:application/octet-stream;base64,",ge=o=>o.startsWith(Z),ce=o=>o.startsWith("file://");function re(){var o="occt-import-js.wasm";return ge(o)?o:v(o)}var me;function Me(o){if(o==me&&P)return new Uint8Array(P);if(g)return g(o);throw"both async and sync fetching of the wasm failed"}function F(o){return P?Promise.resolve().then(()=>Me(o)):x(o).then(u=>new Uint8Array(u),()=>Me(o))}function C(o,u,y){return F(o).then(M=>WebAssembly.instantiate(M,u)).then(y,M=>{I(`failed to asynchronously prepare wasm: ${M}`),N(M)})}function ne(o,u,y,M){return!o&&typeof WebAssembly.instantiateStreaming=="function"&&!ge(u)&&!ce(u)&&!c&&typeof fetch=="function"?fetch(u,{credentials:"same-origin"}).then(L=>{var V=WebAssembly.instantiateStreaming(L,y);return V.then(M,function(X){return I(`wasm streaming compile failed: ${X}`),I("falling back to ArrayBuffer instantiation"),C(u,y,M)})}):C(u,y,M)}function xe(){return{a:pf}}function Ee(){var o=xe();function u(M,L){return ln=M.exports,O=ln._,Y(),Ht=ln.ba,Ce(ln.$),E("wasm-instantiate"),ln}te("wasm-instantiate");function y(M){u(M.instance)}if(n.instantiateWasm)try{return n.instantiateWasm(o,u)}catch(M){I(`Module.instantiateWasm callback failed with error: ${M}`),s(M)}return me??(me=re()),ne(P,me,o,y).catch(s),{}}var ue,Be;function Ge(o){this.name="ExitStatus",this.message=`Program terminated with exit(${o})`,this.status=o}var je=o=>{o.forEach(u=>u(n))},rt=n.noExitRuntime||!0,be={isAbs:o=>o.charAt(0)==="/",splitPath:o=>{var u=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return u.exec(o).slice(1)},normalizeArray:(o,u)=>{for(var y=0,M=o.length-1;M>=0;M--){var L=o[M];L==="."?o.splice(M,1):L===".."?(o.splice(M,1),y++):y&&(o.splice(M,1),y--)}if(u)for(;y;y--)o.unshift("..");return o},normalize:o=>{var u=be.isAbs(o),y=o.substr(-1)==="/";return o=be.normalizeArray(o.split("/").filter(M=>!!M),!u).join("/"),!o&&!u&&(o="."),o&&y&&(o+="/"),(u?"/":"")+o},dirname:o=>{var u=be.splitPath(o),y=u[0],M=u[1];return!y&&!M?".":(M&&(M=M.substr(0,M.length-1)),y+M)},basename:o=>{if(o==="/")return"/";o=be.normalize(o),o=o.replace(/\/$/,"");var u=o.lastIndexOf("/");return u===-1?o:o.substr(u+1)},join:(...o)=>be.normalize(o.join("/")),join2:(o,u)=>be.normalize(o+"/"+u)},Ne=()=>{if(typeof crypto=="object"&&typeof crypto.getRandomValues=="function")return M=>crypto.getRandomValues(M);if(c)try{var o=Sr("crypto"),u=o.randomFillSync;if(u)return M=>o.randomFillSync(M);var y=o.randomBytes;return M=>(M.set(y(M.byteLength)),M)}catch{}N("initRandomDevice")},pt=o=>(pt=Ne())(o),lt={resolve:(...o)=>{for(var u="",y=!1,M=o.length-1;M>=-1&&!y;M--){var L=M>=0?o[M]:R.cwd();if(typeof L!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!L)return"";u=L+"/"+u,y=be.isAbs(L)}return u=be.normalizeArray(u.split("/").filter(V=>!!V),!y).join("/"),(y?"/":"")+u||"."},relative:(o,u)=>{o=lt.resolve(o).substr(1),u=lt.resolve(u).substr(1);function y(Le){for(var tt=0;tt<Le.length&&Le[tt]==="";tt++);for(var st=Le.length-1;st>=0&&Le[st]==="";st--);return tt>st?[]:Le.slice(tt,st-tt+1)}for(var M=y(o.split("/")),L=y(u.split("/")),V=Math.min(M.length,L.length),X=V,Q=0;Q<V;Q++)if(M[Q]!==L[Q]){X=Q;break}for(var ve=[],Q=X;Q<M.length;Q++)ve.push("..");return ve=ve.concat(L.slice(X)),ve.join("/")}},Je=typeof TextDecoder<"u"?new TextDecoder:void 0,dt=(o,u=0,y=NaN)=>{for(var M=u+y,L=u;o[L]&&!(L>=M);)++L;if(L-u>16&&o.buffer&&Je)return Je.decode(o.subarray(u,L));for(var V="";u<L;){var X=o[u++];if(!(X&128)){V+=String.fromCharCode(X);continue}var Q=o[u++]&63;if((X&224)==192){V+=String.fromCharCode((X&31)<<6|Q);continue}var ve=o[u++]&63;if((X&240)==224?X=(X&15)<<12|Q<<6|ve:X=(X&7)<<18|Q<<12|ve<<6|o[u++]&63,X<65536)V+=String.fromCharCode(X);else{var Le=X-65536;V+=String.fromCharCode(55296|Le>>10,56320|Le&1023)}}return V},J=[],ze=o=>{for(var u=0,y=0;y<o.length;++y){var M=o.charCodeAt(y);M<=127?u++:M<=2047?u+=2:M>=55296&&M<=57343?(u+=4,++y):u+=3}return u},Oe=(o,u,y,M)=>{if(!(M>0))return 0;for(var L=y,V=y+M-1,X=0;X<o.length;++X){var Q=o.charCodeAt(X);if(Q>=55296&&Q<=57343){var ve=o.charCodeAt(++X);Q=65536+((Q&1023)<<10)|ve&1023}if(Q<=127){if(y>=V)break;u[y++]=Q}else if(Q<=2047){if(y+1>=V)break;u[y++]=192|Q>>6,u[y++]=128|Q&63}else if(Q<=65535){if(y+2>=V)break;u[y++]=224|Q>>12,u[y++]=128|Q>>6&63,u[y++]=128|Q&63}else{if(y+3>=V)break;u[y++]=240|Q>>18,u[y++]=128|Q>>12&63,u[y++]=128|Q>>6&63,u[y++]=128|Q&63}}return u[y]=0,y-L};function We(o,u,y){var M=y>0?y:ze(o)+1,L=new Array(M),V=Oe(o,L,0,L.length);return u&&(L.length=V),L}var Ue=()=>{if(!J.length){var o=null;if(c){var u=256,y=Buffer.alloc(u),M=0,L=process.stdin.fd;try{M=A.readSync(L,y,0,u)}catch(V){if(V.toString().includes("EOF"))M=0;else throw V}M>0&&(o=y.slice(0,M).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(o=window.prompt("Input: "),o!==null&&(o+=`
`));if(!o)return null;J=We(o,!0)}return J.shift()},we={ttys:[],init(){},shutdown(){},register(o,u){we.ttys[o]={input:[],output:[],ops:u},R.registerDevice(o,we.stream_ops)},stream_ops:{open(o){var u=we.ttys[o.node.rdev];if(!u)throw new R.ErrnoError(43);o.tty=u,o.seekable=!1},close(o){o.tty.ops.fsync(o.tty)},fsync(o){o.tty.ops.fsync(o.tty)},read(o,u,y,M,L){if(!o.tty||!o.tty.ops.get_char)throw new R.ErrnoError(60);for(var V=0,X=0;X<M;X++){var Q;try{Q=o.tty.ops.get_char(o.tty)}catch{throw new R.ErrnoError(29)}if(Q===void 0&&V===0)throw new R.ErrnoError(6);if(Q==null)break;V++,u[y+X]=Q}return V&&(o.node.timestamp=Date.now()),V},write(o,u,y,M,L){if(!o.tty||!o.tty.ops.put_char)throw new R.ErrnoError(60);try{for(var V=0;V<M;V++)o.tty.ops.put_char(o.tty,u[y+V])}catch{throw new R.ErrnoError(29)}return M&&(o.node.timestamp=Date.now()),V}},default_tty_ops:{get_char(o){return Ue()},put_char(o,u){u===null||u===10?(D(dt(o.output)),o.output=[]):u!=0&&o.output.push(u)},fsync(o){o.output&&o.output.length>0&&(D(dt(o.output)),o.output=[])},ioctl_tcgets(o){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(o,u,y){return 0},ioctl_tiocgwinsz(o){return[24,80]}},default_tty1_ops:{put_char(o,u){u===null||u===10?(I(dt(o.output)),o.output=[]):u!=0&&o.output.push(u)},fsync(o){o.output&&o.output.length>0&&(I(dt(o.output)),o.output=[])}}},at=(o,u)=>{b.fill(0,o,o+u)},_t=(o,u)=>Math.ceil(o/u)*u,kt=o=>{o=_t(o,65536);var u=Yc(65536,o);return u&&at(u,o),u},it={ops_table:null,mount(o){return it.createNode(null,"/",16895,0)},createNode(o,u,y,M){if(R.isBlkdev(y)||R.isFIFO(y))throw new R.ErrnoError(63);it.ops_table||(it.ops_table={dir:{node:{getattr:it.node_ops.getattr,setattr:it.node_ops.setattr,lookup:it.node_ops.lookup,mknod:it.node_ops.mknod,rename:it.node_ops.rename,unlink:it.node_ops.unlink,rmdir:it.node_ops.rmdir,readdir:it.node_ops.readdir,symlink:it.node_ops.symlink},stream:{llseek:it.stream_ops.llseek}},file:{node:{getattr:it.node_ops.getattr,setattr:it.node_ops.setattr},stream:{llseek:it.stream_ops.llseek,read:it.stream_ops.read,write:it.stream_ops.write,allocate:it.stream_ops.allocate,mmap:it.stream_ops.mmap,msync:it.stream_ops.msync}},link:{node:{getattr:it.node_ops.getattr,setattr:it.node_ops.setattr,readlink:it.node_ops.readlink},stream:{}},chrdev:{node:{getattr:it.node_ops.getattr,setattr:it.node_ops.setattr},stream:R.chrdev_stream_ops}});var L=R.createNode(o,u,y,M);return R.isDir(L.mode)?(L.node_ops=it.ops_table.dir.node,L.stream_ops=it.ops_table.dir.stream,L.contents={}):R.isFile(L.mode)?(L.node_ops=it.ops_table.file.node,L.stream_ops=it.ops_table.file.stream,L.usedBytes=0,L.contents=null):R.isLink(L.mode)?(L.node_ops=it.ops_table.link.node,L.stream_ops=it.ops_table.link.stream):R.isChrdev(L.mode)&&(L.node_ops=it.ops_table.chrdev.node,L.stream_ops=it.ops_table.chrdev.stream),L.timestamp=Date.now(),o&&(o.contents[u]=L,o.timestamp=L.timestamp),L},getFileDataAsTypedArray(o){return o.contents?o.contents.subarray?o.contents.subarray(0,o.usedBytes):new Uint8Array(o.contents):new Uint8Array(0)},expandFileStorage(o,u){var y=o.contents?o.contents.length:0;if(!(y>=u)){var M=1024*1024;u=Math.max(u,y*(y<M?2:1.125)>>>0),y!=0&&(u=Math.max(u,256));var L=o.contents;o.contents=new Uint8Array(u),o.usedBytes>0&&o.contents.set(L.subarray(0,o.usedBytes),0)}},resizeFileStorage(o,u){if(o.usedBytes!=u)if(u==0)o.contents=null,o.usedBytes=0;else{var y=o.contents;o.contents=new Uint8Array(u),y&&o.contents.set(y.subarray(0,Math.min(u,o.usedBytes))),o.usedBytes=u}},node_ops:{getattr(o){var u={};return u.dev=R.isChrdev(o.mode)?o.id:1,u.ino=o.id,u.mode=o.mode,u.nlink=1,u.uid=0,u.gid=0,u.rdev=o.rdev,R.isDir(o.mode)?u.size=4096:R.isFile(o.mode)?u.size=o.usedBytes:R.isLink(o.mode)?u.size=o.link.length:u.size=0,u.atime=new Date(o.timestamp),u.mtime=new Date(o.timestamp),u.ctime=new Date(o.timestamp),u.blksize=4096,u.blocks=Math.ceil(u.size/u.blksize),u},setattr(o,u){u.mode!==void 0&&(o.mode=u.mode),u.timestamp!==void 0&&(o.timestamp=u.timestamp),u.size!==void 0&&it.resizeFileStorage(o,u.size)},lookup(o,u){throw R.genericErrors[44]},mknod(o,u,y,M){return it.createNode(o,u,y,M)},rename(o,u,y){if(R.isDir(o.mode)){var M;try{M=R.lookupNode(u,y)}catch{}if(M)for(var L in M.contents)throw new R.ErrnoError(55)}delete o.parent.contents[o.name],o.parent.timestamp=Date.now(),o.name=y,u.contents[y]=o,u.timestamp=o.parent.timestamp},unlink(o,u){delete o.contents[u],o.timestamp=Date.now()},rmdir(o,u){var y=R.lookupNode(o,u);for(var M in y.contents)throw new R.ErrnoError(55);delete o.contents[u],o.timestamp=Date.now()},readdir(o){var u=[".",".."];for(var y of Object.keys(o.contents))u.push(y);return u},symlink(o,u,y){var M=it.createNode(o,u,41471,0);return M.link=y,M},readlink(o){if(!R.isLink(o.mode))throw new R.ErrnoError(28);return o.link}},stream_ops:{read(o,u,y,M,L){var V=o.node.contents;if(L>=o.node.usedBytes)return 0;var X=Math.min(o.node.usedBytes-L,M);if(X>8&&V.subarray)u.set(V.subarray(L,L+X),y);else for(var Q=0;Q<X;Q++)u[y+Q]=V[L+Q];return X},write(o,u,y,M,L,V){if(u.buffer===k.buffer&&(V=!1),!M)return 0;var X=o.node;if(X.timestamp=Date.now(),u.subarray&&(!X.contents||X.contents.subarray)){if(V)return X.contents=u.subarray(y,y+M),X.usedBytes=M,M;if(X.usedBytes===0&&L===0)return X.contents=u.slice(y,y+M),X.usedBytes=M,M;if(L+M<=X.usedBytes)return X.contents.set(u.subarray(y,y+M),L),M}if(it.expandFileStorage(X,L+M),X.contents.subarray&&u.subarray)X.contents.set(u.subarray(y,y+M),L);else for(var Q=0;Q<M;Q++)X.contents[L+Q]=u[y+Q];return X.usedBytes=Math.max(X.usedBytes,L+M),M},llseek(o,u,y){var M=u;if(y===1?M+=o.position:y===2&&R.isFile(o.node.mode)&&(M+=o.node.usedBytes),M<0)throw new R.ErrnoError(28);return M},allocate(o,u,y){it.expandFileStorage(o.node,u+y),o.node.usedBytes=Math.max(o.node.usedBytes,u+y)},mmap(o,u,y,M,L){if(!R.isFile(o.node.mode))throw new R.ErrnoError(43);var V,X,Q=o.node.contents;if(!(L&2)&&Q&&Q.buffer===k.buffer)X=!1,V=Q.byteOffset;else{if(X=!0,V=kt(u),!V)throw new R.ErrnoError(48);Q&&((y>0||y+u<Q.length)&&(Q.subarray?Q=Q.subarray(y,y+u):Q=Array.prototype.slice.call(Q,y,y+u)),k.set(Q,V))}return{ptr:V,allocated:X}},msync(o,u,y,M,L){return it.stream_ops.write(o,u,0,M,y,!1),0}}},wn=(o,u,y,M)=>{var L=M?"":`al ${o}`;x(o).then(V=>{u(new Uint8Array(V)),L&&E(L)},V=>{if(y)y();else throw`Loading data file "${o}" failed.`}),L&&te(L)},hn=(o,u,y,M,L,V)=>{R.createDataFile(o,u,y,M,L,V)},ei=n.preloadPlugins||[],hi=(o,u,y,M)=>{typeof Browser<"u"&&Browser.init();var L=!1;return ei.forEach(V=>{L||V.canHandle(u)&&(V.handle(o,u,y,M),L=!0)}),L},Ri=(o,u,y,M,L,V,X,Q,ve,Le)=>{var tt=u?lt.resolve(be.join2(o,u)):o,st=`cp ${tt}`;function vt(ot){function St(Lt){Le?.(),Q||hn(o,u,Lt,M,L,ve),V?.(),E(st)}hi(ot,tt,St,()=>{X?.(),E(st)})||St(ot)}te(st),typeof y=="string"?wn(y,vt,X):vt(y)},Bn=o=>{var u={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},y=u[o];if(typeof y>"u")throw new Error(`Unknown file open mode: ${o}`);return y},Wn=(o,u)=>{var y=0;return o&&(y|=365),u&&(y|=146),y},R={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,ErrnoError:class{constructor(o){this.name="ErrnoError",this.errno=o}},genericErrors:{},filesystems:null,syncFSRequests:0,readFiles:{},FSStream:class{constructor(){this.shared={}}get object(){return this.node}set object(o){this.node=o}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(o){this.shared.flags=o}get position(){return this.shared.position}set position(o){this.shared.position=o}},FSNode:class{constructor(o,u,y,M){o||(o=this),this.parent=o,this.mount=o.mount,this.mounted=null,this.id=R.nextInode++,this.name=u,this.mode=y,this.node_ops={},this.stream_ops={},this.rdev=M,this.readMode=365,this.writeMode=146}get read(){return(this.mode&this.readMode)===this.readMode}set read(o){o?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(o){o?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return R.isDir(this.mode)}get isDevice(){return R.isChrdev(this.mode)}},lookupPath(o,u={}){if(o=lt.resolve(o),!o)return{path:"",node:null};var y={follow_mount:!0,recurse_count:0};if(u=Object.assign(y,u),u.recurse_count>8)throw new R.ErrnoError(32);for(var M=o.split("/").filter(st=>!!st),L=R.root,V="/",X=0;X<M.length;X++){var Q=X===M.length-1;if(Q&&u.parent)break;if(L=R.lookupNode(L,M[X]),V=be.join2(V,M[X]),R.isMountpoint(L)&&(!Q||Q&&u.follow_mount)&&(L=L.mounted.root),!Q||u.follow)for(var ve=0;R.isLink(L.mode);){var Le=R.readlink(V);V=lt.resolve(be.dirname(V),Le);var tt=R.lookupPath(V,{recurse_count:u.recurse_count+1});if(L=tt.node,ve++>40)throw new R.ErrnoError(32)}}return{path:V,node:L}},getPath(o){for(var u;;){if(R.isRoot(o)){var y=o.mount.mountpoint;return u?y[y.length-1]!=="/"?`${y}/${u}`:y+u:y}u=u?`${o.name}/${u}`:o.name,o=o.parent}},hashName(o,u){for(var y=0,M=0;M<u.length;M++)y=(y<<5)-y+u.charCodeAt(M)|0;return(o+y>>>0)%R.nameTable.length},hashAddNode(o){var u=R.hashName(o.parent.id,o.name);o.name_next=R.nameTable[u],R.nameTable[u]=o},hashRemoveNode(o){var u=R.hashName(o.parent.id,o.name);if(R.nameTable[u]===o)R.nameTable[u]=o.name_next;else for(var y=R.nameTable[u];y;){if(y.name_next===o){y.name_next=o.name_next;break}y=y.name_next}},lookupNode(o,u){var y=R.mayLookup(o);if(y)throw new R.ErrnoError(y);for(var M=R.hashName(o.id,u),L=R.nameTable[M];L;L=L.name_next){var V=L.name;if(L.parent.id===o.id&&V===u)return L}return R.lookup(o,u)},createNode(o,u,y,M){var L=new R.FSNode(o,u,y,M);return R.hashAddNode(L),L},destroyNode(o){R.hashRemoveNode(o)},isRoot(o){return o===o.parent},isMountpoint(o){return!!o.mounted},isFile(o){return(o&61440)===32768},isDir(o){return(o&61440)===16384},isLink(o){return(o&61440)===40960},isChrdev(o){return(o&61440)===8192},isBlkdev(o){return(o&61440)===24576},isFIFO(o){return(o&61440)===4096},isSocket(o){return(o&49152)===49152},flagsToPermissionString(o){var u=["r","w","rw"][o&3];return o&512&&(u+="w"),u},nodePermissions(o,u){return R.ignorePermissions?0:u.includes("r")&&!(o.mode&292)||u.includes("w")&&!(o.mode&146)||u.includes("x")&&!(o.mode&73)?2:0},mayLookup(o){if(!R.isDir(o.mode))return 54;var u=R.nodePermissions(o,"x");return u||(o.node_ops.lookup?0:2)},mayCreate(o,u){try{var y=R.lookupNode(o,u);return 20}catch{}return R.nodePermissions(o,"wx")},mayDelete(o,u,y){var M;try{M=R.lookupNode(o,u)}catch(V){return V.errno}var L=R.nodePermissions(o,"wx");if(L)return L;if(y){if(!R.isDir(M.mode))return 54;if(R.isRoot(M)||R.getPath(M)===R.cwd())return 10}else if(R.isDir(M.mode))return 31;return 0},mayOpen(o,u){return o?R.isLink(o.mode)?32:R.isDir(o.mode)&&(R.flagsToPermissionString(u)!=="r"||u&512)?31:R.nodePermissions(o,R.flagsToPermissionString(u)):44},MAX_OPEN_FDS:4096,nextfd(){for(var o=0;o<=R.MAX_OPEN_FDS;o++)if(!R.streams[o])return o;throw new R.ErrnoError(33)},getStreamChecked(o){var u=R.getStream(o);if(!u)throw new R.ErrnoError(8);return u},getStream:o=>R.streams[o],createStream(o,u=-1){return o=Object.assign(new R.FSStream,o),u==-1&&(u=R.nextfd()),o.fd=u,R.streams[u]=o,o},closeStream(o){R.streams[o]=null},dupStream(o,u=-1){var y=R.createStream(o,u);return y.stream_ops?.dup?.(y),y},chrdev_stream_ops:{open(o){var u=R.getDevice(o.node.rdev);o.stream_ops=u.stream_ops,o.stream_ops.open?.(o)},llseek(){throw new R.ErrnoError(70)}},major:o=>o>>8,minor:o=>o&255,makedev:(o,u)=>o<<8|u,registerDevice(o,u){R.devices[o]={stream_ops:u}},getDevice:o=>R.devices[o],getMounts(o){for(var u=[],y=[o];y.length;){var M=y.pop();u.push(M),y.push(...M.mounts)}return u},syncfs(o,u){typeof o=="function"&&(u=o,o=!1),R.syncFSRequests++,R.syncFSRequests>1&&I(`warning: ${R.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var y=R.getMounts(R.root.mount),M=0;function L(X){return R.syncFSRequests--,u(X)}function V(X){if(X)return V.errored?void 0:(V.errored=!0,L(X));++M>=y.length&&L(null)}y.forEach(X=>{if(!X.type.syncfs)return V(null);X.type.syncfs(X,o,V)})},mount(o,u,y){var M=y==="/",L=!y,V;if(M&&R.root)throw new R.ErrnoError(10);if(!M&&!L){var X=R.lookupPath(y,{follow_mount:!1});if(y=X.path,V=X.node,R.isMountpoint(V))throw new R.ErrnoError(10);if(!R.isDir(V.mode))throw new R.ErrnoError(54)}var Q={type:o,opts:u,mountpoint:y,mounts:[]},ve=o.mount(Q);return ve.mount=Q,Q.root=ve,M?R.root=ve:V&&(V.mounted=Q,V.mount&&V.mount.mounts.push(Q)),ve},unmount(o){var u=R.lookupPath(o,{follow_mount:!1});if(!R.isMountpoint(u.node))throw new R.ErrnoError(28);var y=u.node,M=y.mounted,L=R.getMounts(M);Object.keys(R.nameTable).forEach(X=>{for(var Q=R.nameTable[X];Q;){var ve=Q.name_next;L.includes(Q.mount)&&R.destroyNode(Q),Q=ve}}),y.mounted=null;var V=y.mount.mounts.indexOf(M);y.mount.mounts.splice(V,1)},lookup(o,u){return o.node_ops.lookup(o,u)},mknod(o,u,y){var M=R.lookupPath(o,{parent:!0}),L=M.node,V=be.basename(o);if(!V||V==="."||V==="..")throw new R.ErrnoError(28);var X=R.mayCreate(L,V);if(X)throw new R.ErrnoError(X);if(!L.node_ops.mknod)throw new R.ErrnoError(63);return L.node_ops.mknod(L,V,u,y)},create(o,u){return u=u!==void 0?u:438,u&=4095,u|=32768,R.mknod(o,u,0)},mkdir(o,u){return u=u!==void 0?u:511,u&=1023,u|=16384,R.mknod(o,u,0)},mkdirTree(o,u){for(var y=o.split("/"),M="",L=0;L<y.length;++L)if(y[L]){M+="/"+y[L];try{R.mkdir(M,u)}catch(V){if(V.errno!=20)throw V}}},mkdev(o,u,y){return typeof y>"u"&&(y=u,u=438),u|=8192,R.mknod(o,u,y)},symlink(o,u){if(!lt.resolve(o))throw new R.ErrnoError(44);var y=R.lookupPath(u,{parent:!0}),M=y.node;if(!M)throw new R.ErrnoError(44);var L=be.basename(u),V=R.mayCreate(M,L);if(V)throw new R.ErrnoError(V);if(!M.node_ops.symlink)throw new R.ErrnoError(63);return M.node_ops.symlink(M,L,o)},rename(o,u){var y=be.dirname(o),M=be.dirname(u),L=be.basename(o),V=be.basename(u),X,Q,ve;if(X=R.lookupPath(o,{parent:!0}),Q=X.node,X=R.lookupPath(u,{parent:!0}),ve=X.node,!Q||!ve)throw new R.ErrnoError(44);if(Q.mount!==ve.mount)throw new R.ErrnoError(75);var Le=R.lookupNode(Q,L),tt=lt.relative(o,M);if(tt.charAt(0)!==".")throw new R.ErrnoError(28);if(tt=lt.relative(u,y),tt.charAt(0)!==".")throw new R.ErrnoError(55);var st;try{st=R.lookupNode(ve,V)}catch{}if(Le!==st){var vt=R.isDir(Le.mode),ot=R.mayDelete(Q,L,vt);if(ot)throw new R.ErrnoError(ot);if(ot=st?R.mayDelete(ve,V,vt):R.mayCreate(ve,V),ot)throw new R.ErrnoError(ot);if(!Q.node_ops.rename)throw new R.ErrnoError(63);if(R.isMountpoint(Le)||st&&R.isMountpoint(st))throw new R.ErrnoError(10);if(ve!==Q&&(ot=R.nodePermissions(Q,"w"),ot))throw new R.ErrnoError(ot);R.hashRemoveNode(Le);try{Q.node_ops.rename(Le,ve,V),Le.parent=ve}catch(St){throw St}finally{R.hashAddNode(Le)}}},rmdir(o){var u=R.lookupPath(o,{parent:!0}),y=u.node,M=be.basename(o),L=R.lookupNode(y,M),V=R.mayDelete(y,M,!0);if(V)throw new R.ErrnoError(V);if(!y.node_ops.rmdir)throw new R.ErrnoError(63);if(R.isMountpoint(L))throw new R.ErrnoError(10);y.node_ops.rmdir(y,M),R.destroyNode(L)},readdir(o){var u=R.lookupPath(o,{follow:!0}),y=u.node;if(!y.node_ops.readdir)throw new R.ErrnoError(54);return y.node_ops.readdir(y)},unlink(o){var u=R.lookupPath(o,{parent:!0}),y=u.node;if(!y)throw new R.ErrnoError(44);var M=be.basename(o),L=R.lookupNode(y,M),V=R.mayDelete(y,M,!1);if(V)throw new R.ErrnoError(V);if(!y.node_ops.unlink)throw new R.ErrnoError(63);if(R.isMountpoint(L))throw new R.ErrnoError(10);y.node_ops.unlink(y,M),R.destroyNode(L)},readlink(o){var u=R.lookupPath(o),y=u.node;if(!y)throw new R.ErrnoError(44);if(!y.node_ops.readlink)throw new R.ErrnoError(28);return lt.resolve(R.getPath(y.parent),y.node_ops.readlink(y))},stat(o,u){var y=R.lookupPath(o,{follow:!u}),M=y.node;if(!M)throw new R.ErrnoError(44);if(!M.node_ops.getattr)throw new R.ErrnoError(63);return M.node_ops.getattr(M)},lstat(o){return R.stat(o,!0)},chmod(o,u,y){var M;if(typeof o=="string"){var L=R.lookupPath(o,{follow:!y});M=L.node}else M=o;if(!M.node_ops.setattr)throw new R.ErrnoError(63);M.node_ops.setattr(M,{mode:u&4095|M.mode&-4096,timestamp:Date.now()})},lchmod(o,u){R.chmod(o,u,!0)},fchmod(o,u){var y=R.getStreamChecked(o);R.chmod(y.node,u)},chown(o,u,y,M){var L;if(typeof o=="string"){var V=R.lookupPath(o,{follow:!M});L=V.node}else L=o;if(!L.node_ops.setattr)throw new R.ErrnoError(63);L.node_ops.setattr(L,{timestamp:Date.now()})},lchown(o,u,y){R.chown(o,u,y,!0)},fchown(o,u,y){var M=R.getStreamChecked(o);R.chown(M.node,u,y)},truncate(o,u){if(u<0)throw new R.ErrnoError(28);var y;if(typeof o=="string"){var M=R.lookupPath(o,{follow:!0});y=M.node}else y=o;if(!y.node_ops.setattr)throw new R.ErrnoError(63);if(R.isDir(y.mode))throw new R.ErrnoError(31);if(!R.isFile(y.mode))throw new R.ErrnoError(28);var L=R.nodePermissions(y,"w");if(L)throw new R.ErrnoError(L);y.node_ops.setattr(y,{size:u,timestamp:Date.now()})},ftruncate(o,u){var y=R.getStreamChecked(o);if(!(y.flags&2097155))throw new R.ErrnoError(28);R.truncate(y.node,u)},utime(o,u,y){var M=R.lookupPath(o,{follow:!0}),L=M.node;L.node_ops.setattr(L,{timestamp:Math.max(u,y)})},open(o,u,y){if(o==="")throw new R.ErrnoError(44);u=typeof u=="string"?Bn(u):u,u&64?(y=typeof y>"u"?438:y,y=y&4095|32768):y=0;var M;if(typeof o=="object")M=o;else{o=be.normalize(o);try{var L=R.lookupPath(o,{follow:!(u&131072)});M=L.node}catch{}}var V=!1;if(u&64)if(M){if(u&128)throw new R.ErrnoError(20)}else M=R.mknod(o,y,0),V=!0;if(!M)throw new R.ErrnoError(44);if(R.isChrdev(M.mode)&&(u&=-513),u&65536&&!R.isDir(M.mode))throw new R.ErrnoError(54);if(!V){var X=R.mayOpen(M,u);if(X)throw new R.ErrnoError(X)}u&512&&!V&&R.truncate(M,0),u&=-131713;var Q=R.createStream({node:M,path:R.getPath(M),flags:u,seekable:!0,position:0,stream_ops:M.stream_ops,ungotten:[],error:!1});return Q.stream_ops.open&&Q.stream_ops.open(Q),n.logReadFiles&&!(u&1)&&(o in R.readFiles||(R.readFiles[o]=1)),Q},close(o){if(R.isClosed(o))throw new R.ErrnoError(8);o.getdents&&(o.getdents=null);try{o.stream_ops.close&&o.stream_ops.close(o)}catch(u){throw u}finally{R.closeStream(o.fd)}o.fd=null},isClosed(o){return o.fd===null},llseek(o,u,y){if(R.isClosed(o))throw new R.ErrnoError(8);if(!o.seekable||!o.stream_ops.llseek)throw new R.ErrnoError(70);if(y!=0&&y!=1&&y!=2)throw new R.ErrnoError(28);return o.position=o.stream_ops.llseek(o,u,y),o.ungotten=[],o.position},read(o,u,y,M,L){if(M<0||L<0)throw new R.ErrnoError(28);if(R.isClosed(o))throw new R.ErrnoError(8);if((o.flags&2097155)===1)throw new R.ErrnoError(8);if(R.isDir(o.node.mode))throw new R.ErrnoError(31);if(!o.stream_ops.read)throw new R.ErrnoError(28);var V=typeof L<"u";if(!V)L=o.position;else if(!o.seekable)throw new R.ErrnoError(70);var X=o.stream_ops.read(o,u,y,M,L);return V||(o.position+=X),X},write(o,u,y,M,L,V){if(M<0||L<0)throw new R.ErrnoError(28);if(R.isClosed(o))throw new R.ErrnoError(8);if(!(o.flags&2097155))throw new R.ErrnoError(8);if(R.isDir(o.node.mode))throw new R.ErrnoError(31);if(!o.stream_ops.write)throw new R.ErrnoError(28);o.seekable&&o.flags&1024&&R.llseek(o,0,2);var X=typeof L<"u";if(!X)L=o.position;else if(!o.seekable)throw new R.ErrnoError(70);var Q=o.stream_ops.write(o,u,y,M,L,V);return X||(o.position+=Q),Q},allocate(o,u,y){if(R.isClosed(o))throw new R.ErrnoError(8);if(u<0||y<=0)throw new R.ErrnoError(28);if(!(o.flags&2097155))throw new R.ErrnoError(8);if(!R.isFile(o.node.mode)&&!R.isDir(o.node.mode))throw new R.ErrnoError(43);if(!o.stream_ops.allocate)throw new R.ErrnoError(138);o.stream_ops.allocate(o,u,y)},mmap(o,u,y,M,L){if(M&2&&!(L&2)&&(o.flags&2097155)!==2)throw new R.ErrnoError(2);if((o.flags&2097155)===1)throw new R.ErrnoError(2);if(!o.stream_ops.mmap)throw new R.ErrnoError(43);if(!u)throw new R.ErrnoError(28);return o.stream_ops.mmap(o,u,y,M,L)},msync(o,u,y,M,L){return o.stream_ops.msync?o.stream_ops.msync(o,u,y,M,L):0},ioctl(o,u,y){if(!o.stream_ops.ioctl)throw new R.ErrnoError(59);return o.stream_ops.ioctl(o,u,y)},readFile(o,u={}){if(u.flags=u.flags||0,u.encoding=u.encoding||"binary",u.encoding!=="utf8"&&u.encoding!=="binary")throw new Error(`Invalid encoding type "${u.encoding}"`);var y,M=R.open(o,u.flags),L=R.stat(o),V=L.size,X=new Uint8Array(V);return R.read(M,X,0,V,0),u.encoding==="utf8"?y=dt(X):u.encoding==="binary"&&(y=X),R.close(M),y},writeFile(o,u,y={}){y.flags=y.flags||577;var M=R.open(o,y.flags,y.mode);if(typeof u=="string"){var L=new Uint8Array(ze(u)+1),V=Oe(u,L,0,L.length);R.write(M,L,0,V,void 0,y.canOwn)}else if(ArrayBuffer.isView(u))R.write(M,u,0,u.byteLength,void 0,y.canOwn);else throw new Error("Unsupported data type");R.close(M)},cwd:()=>R.currentPath,chdir(o){var u=R.lookupPath(o,{follow:!0});if(u.node===null)throw new R.ErrnoError(44);if(!R.isDir(u.node.mode))throw new R.ErrnoError(54);var y=R.nodePermissions(u.node,"x");if(y)throw new R.ErrnoError(y);R.currentPath=u.path},createDefaultDirectories(){R.mkdir("/tmp"),R.mkdir("/home"),R.mkdir("/home/web_user")},createDefaultDevices(){R.mkdir("/dev"),R.registerDevice(R.makedev(1,3),{read:()=>0,write:(M,L,V,X,Q)=>X}),R.mkdev("/dev/null",R.makedev(1,3)),we.register(R.makedev(5,0),we.default_tty_ops),we.register(R.makedev(6,0),we.default_tty1_ops),R.mkdev("/dev/tty",R.makedev(5,0)),R.mkdev("/dev/tty1",R.makedev(6,0));var o=new Uint8Array(1024),u=0,y=()=>(u===0&&(u=pt(o).byteLength),o[--u]);R.createDevice("/dev","random",y),R.createDevice("/dev","urandom",y),R.mkdir("/dev/shm"),R.mkdir("/dev/shm/tmp")},createSpecialDirectories(){R.mkdir("/proc");var o=R.mkdir("/proc/self");R.mkdir("/proc/self/fd"),R.mount({mount(){var u=R.createNode(o,"fd",16895,73);return u.node_ops={lookup(y,M){var L=+M,V=R.getStreamChecked(L),X={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>V.path}};return X.parent=X,X}},u}},{},"/proc/self/fd")},createStandardStreams(o,u,y){o?R.createDevice("/dev","stdin",o):R.symlink("/dev/tty","/dev/stdin"),u?R.createDevice("/dev","stdout",null,u):R.symlink("/dev/tty","/dev/stdout"),y?R.createDevice("/dev","stderr",null,y):R.symlink("/dev/tty1","/dev/stderr");var M=R.open("/dev/stdin",0),L=R.open("/dev/stdout",1),V=R.open("/dev/stderr",1)},staticInit(){[44].forEach(o=>{R.genericErrors[o]=new R.ErrnoError(o),R.genericErrors[o].stack="<generic error, no stack>"}),R.nameTable=new Array(4096),R.mount(it,{},"/"),R.createDefaultDirectories(),R.createDefaultDevices(),R.createSpecialDirectories(),R.filesystems={MEMFS:it}},init(o,u,y){R.initialized=!0,o??(o=n.stdin),u??(u=n.stdout),y??(y=n.stderr),R.createStandardStreams(o,u,y)},quit(){R.initialized=!1;for(var o=0;o<R.streams.length;o++){var u=R.streams[o];u&&R.close(u)}},findObject(o,u){var y=R.analyzePath(o,u);return y.exists?y.object:null},analyzePath(o,u){try{var y=R.lookupPath(o,{follow:!u});o=y.path}catch{}var M={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var y=R.lookupPath(o,{parent:!0});M.parentExists=!0,M.parentPath=y.path,M.parentObject=y.node,M.name=be.basename(o),y=R.lookupPath(o,{follow:!u}),M.exists=!0,M.path=y.path,M.object=y.node,M.name=y.node.name,M.isRoot=y.path==="/"}catch(L){M.error=L.errno}return M},createPath(o,u,y,M){o=typeof o=="string"?o:R.getPath(o);for(var L=u.split("/").reverse();L.length;){var V=L.pop();if(V){var X=be.join2(o,V);try{R.mkdir(X)}catch{}o=X}}return X},createFile(o,u,y,M,L){var V=be.join2(typeof o=="string"?o:R.getPath(o),u),X=Wn(M,L);return R.create(V,X)},createDataFile(o,u,y,M,L,V){var X=u;o&&(o=typeof o=="string"?o:R.getPath(o),X=u?be.join2(o,u):o);var Q=Wn(M,L),ve=R.create(X,Q);if(y){if(typeof y=="string"){for(var Le=new Array(y.length),tt=0,st=y.length;tt<st;++tt)Le[tt]=y.charCodeAt(tt);y=Le}R.chmod(ve,Q|146);var vt=R.open(ve,577);R.write(vt,y,0,y.length,0,V),R.close(vt),R.chmod(ve,Q)}},createDevice(o,u,y,M){var Q;var L=be.join2(typeof o=="string"?o:R.getPath(o),u),V=Wn(!!y,!!M);(Q=R.createDevice).major??(Q.major=64);var X=R.makedev(R.createDevice.major++,0);return R.registerDevice(X,{open(ve){ve.seekable=!1},close(ve){M?.buffer?.length&&M(10)},read(ve,Le,tt,st,vt){for(var ot=0,St=0;St<st;St++){var Lt;try{Lt=y()}catch{throw new R.ErrnoError(29)}if(Lt===void 0&&ot===0)throw new R.ErrnoError(6);if(Lt==null)break;ot++,Le[tt+St]=Lt}return ot&&(ve.node.timestamp=Date.now()),ot},write(ve,Le,tt,st,vt){for(var ot=0;ot<st;ot++)try{M(Le[tt+ot])}catch{throw new R.ErrnoError(29)}return st&&(ve.node.timestamp=Date.now()),ot}}),R.mkdev(L,V,X)},forceLoadFile(o){if(o.isDevice||o.isFolder||o.link||o.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{o.contents=g(o.url),o.usedBytes=o.contents.length}catch{throw new R.ErrnoError(29)}},createLazyFile(o,u,y,M,L){class V{constructor(){this.lengthKnown=!1,this.chunks=[]}get(ot){if(!(ot>this.length-1||ot<0)){var St=ot%this.chunkSize,Lt=ot/this.chunkSize|0;return this.getter(Lt)[St]}}setDataGetter(ot){this.getter=ot}cacheLength(){var ot=new XMLHttpRequest;if(ot.open("HEAD",y,!1),ot.send(null),!(ot.status>=200&&ot.status<300||ot.status===304))throw new Error("Couldn't load "+y+". Status: "+ot.status);var St=Number(ot.getResponseHeader("Content-length")),Lt,un=(Lt=ot.getResponseHeader("Accept-Ranges"))&&Lt==="bytes",Kt=(Lt=ot.getResponseHeader("Content-Encoding"))&&Lt==="gzip",Yn=1024*1024;un||(Yn=St);var Zn=(ni,br)=>{if(ni>br)throw new Error("invalid range ("+ni+", "+br+") or no bytes requested!");if(br>St-1)throw new Error("only "+St+" bytes available! programmer error!");var dn=new XMLHttpRequest;if(dn.open("GET",y,!1),St!==Yn&&dn.setRequestHeader("Range","bytes="+ni+"-"+br),dn.responseType="arraybuffer",dn.overrideMimeType&&dn.overrideMimeType("text/plain; charset=x-user-defined"),dn.send(null),!(dn.status>=200&&dn.status<300||dn.status===304))throw new Error("Couldn't load "+y+". Status: "+dn.status);return dn.response!==void 0?new Uint8Array(dn.response||[]):We(dn.responseText||"",!0)},cs=this;cs.setDataGetter(ni=>{var br=ni*Yn,dn=(ni+1)*Yn-1;if(dn=Math.min(dn,St-1),typeof cs.chunks[ni]>"u"&&(cs.chunks[ni]=Zn(br,dn)),typeof cs.chunks[ni]>"u")throw new Error("doXHR failed!");return cs.chunks[ni]}),(Kt||!St)&&(Yn=St=1,St=this.getter(0).length,Yn=St,D("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=St,this._chunkSize=Yn,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!h)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var X=new V,Q={isDevice:!1,contents:X}}else var Q={isDevice:!1,url:y};var ve=R.createFile(o,u,Q,M,L);Q.contents?ve.contents=Q.contents:Q.url&&(ve.contents=null,ve.url=Q.url),Object.defineProperties(ve,{usedBytes:{get:function(){return this.contents.length}}});var Le={},tt=Object.keys(ve.stream_ops);tt.forEach(vt=>{var ot=ve.stream_ops[vt];Le[vt]=(...St)=>(R.forceLoadFile(ve),ot(...St))});function st(vt,ot,St,Lt,un){var Kt=vt.node.contents;if(un>=Kt.length)return 0;var Yn=Math.min(Kt.length-un,Lt);if(Kt.slice)for(var Zn=0;Zn<Yn;Zn++)ot[St+Zn]=Kt[un+Zn];else for(var Zn=0;Zn<Yn;Zn++)ot[St+Zn]=Kt.get(un+Zn);return Yn}return Le.read=(vt,ot,St,Lt,un)=>(R.forceLoadFile(ve),st(vt,ot,St,Lt,un)),Le.mmap=(vt,ot,St,Lt,un)=>{R.forceLoadFile(ve);var Kt=kt(ot);if(!Kt)throw new R.ErrnoError(48);return st(vt,k,Kt,ot,St),{ptr:Kt,allocated:!0}},ve.stream_ops=Le,ve}},ti=(o,u)=>o?dt(b,o,u):"",Ct={DEFAULT_POLLMASK:5,calculateAt(o,u,y){if(be.isAbs(u))return u;var M;if(o===-100)M=R.cwd();else{var L=Ct.getStreamFromFD(o);M=L.path}if(u.length==0){if(!y)throw new R.ErrnoError(44);return M}return be.join2(M,u)},doStat(o,u,y){var M=o(u);G[y>>2]=M.dev,G[y+4>>2]=M.mode,ee[y+8>>2]=M.nlink,G[y+12>>2]=M.uid,G[y+16>>2]=M.gid,G[y+20>>2]=M.rdev,Be=[M.size>>>0,(ue=M.size,+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],G[y+24>>2]=Be[0],G[y+28>>2]=Be[1],G[y+32>>2]=4096,G[y+36>>2]=M.blocks;var L=M.atime.getTime(),V=M.mtime.getTime(),X=M.ctime.getTime();return Be=[Math.floor(L/1e3)>>>0,(ue=Math.floor(L/1e3),+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],G[y+40>>2]=Be[0],G[y+44>>2]=Be[1],ee[y+48>>2]=L%1e3*1e3*1e3,Be=[Math.floor(V/1e3)>>>0,(ue=Math.floor(V/1e3),+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],G[y+56>>2]=Be[0],G[y+60>>2]=Be[1],ee[y+64>>2]=V%1e3*1e3*1e3,Be=[Math.floor(X/1e3)>>>0,(ue=Math.floor(X/1e3),+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],G[y+72>>2]=Be[0],G[y+76>>2]=Be[1],ee[y+80>>2]=X%1e3*1e3*1e3,Be=[M.ino>>>0,(ue=M.ino,+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],G[y+88>>2]=Be[0],G[y+92>>2]=Be[1],0},doMsync(o,u,y,M,L){if(!R.isFile(u.node.mode))throw new R.ErrnoError(43);if(M&2)return 0;var V=b.slice(o,o+y);R.msync(u,V,L,y,M)},getStreamFromFD(o){var u=R.getStreamChecked(o);return u},varargs:void 0,getStr(o){var u=ti(o);return u}};function Xn(o,u){try{return o=Ct.getStr(o),R.chmod(o,u),0}catch(y){if(typeof R>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}function ui(o,u,y,M){try{if(u=Ct.getStr(u),u=Ct.calculateAt(o,u),y&-8)return-28;var L=R.lookupPath(u,{follow:!0}),V=L.node;if(!V)return-44;var X="";return y&4&&(X+="r"),y&2&&(X+="w"),y&1&&(X+="x"),X&&R.nodePermissions(V,X)?-2:0}catch(Q){if(typeof R>"u"||Q.name!=="ErrnoError")throw Q;return-Q.errno}}function di(){var o=G[+Ct.varargs>>2];return Ct.varargs+=4,o}var qn=di;function Zi(o,u,y){Ct.varargs=y;try{var M=Ct.getStreamFromFD(o);switch(u){case 0:{var L=di();if(L<0)return-28;for(;R.streams[L];)L++;var V;return V=R.dupStream(M,L),V.fd}case 1:case 2:return 0;case 3:return M.flags;case 4:{var L=di();return M.flags|=L,0}case 12:{var L=qn(),X=0;return z[L+X>>1]=2,0}case 13:case 14:return 0}return-28}catch(Q){if(typeof R>"u"||Q.name!=="ErrnoError")throw Q;return-Q.errno}}function is(o,u){try{var y=Ct.getStreamFromFD(o);return Ct.doStat(R.stat,y.path,u)}catch(M){if(typeof R>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}function Ii(o,u,y){Ct.varargs=y;try{var M=Ct.getStreamFromFD(o);switch(u){case 21509:return M.tty?0:-59;case 21505:{if(!M.tty)return-59;if(M.tty.ops.ioctl_tcgets){var L=M.tty.ops.ioctl_tcgets(M),V=qn();G[V>>2]=L.c_iflag||0,G[V+4>>2]=L.c_oflag||0,G[V+8>>2]=L.c_cflag||0,G[V+12>>2]=L.c_lflag||0;for(var X=0;X<32;X++)k[V+X+17]=L.c_cc[X]||0;return 0}return 0}case 21510:case 21511:case 21512:return M.tty?0:-59;case 21506:case 21507:case 21508:{if(!M.tty)return-59;if(M.tty.ops.ioctl_tcsets){for(var V=qn(),Q=G[V>>2],ve=G[V+4>>2],Le=G[V+8>>2],tt=G[V+12>>2],st=[],X=0;X<32;X++)st.push(k[V+X+17]);return M.tty.ops.ioctl_tcsets(M.tty,u,{c_iflag:Q,c_oflag:ve,c_cflag:Le,c_lflag:tt,c_cc:st})}return 0}case 21519:{if(!M.tty)return-59;var V=qn();return G[V>>2]=0,0}case 21520:return M.tty?-28:-59;case 21531:{var V=qn();return R.ioctl(M,u,V)}case 21523:{if(!M.tty)return-59;if(M.tty.ops.ioctl_tiocgwinsz){var vt=M.tty.ops.ioctl_tiocgwinsz(M.tty),V=qn();z[V>>1]=vt[0],z[V+2>>1]=vt[1]}return 0}case 21524:return M.tty?0:-59;case 21515:return M.tty?0:-59;default:return-28}}catch(ot){if(typeof R>"u"||ot.name!=="ErrnoError")throw ot;return-ot.errno}}function gr(o,u){try{return o=Ct.getStr(o),Ct.doStat(R.lstat,o,u)}catch(y){if(typeof R>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}function xr(o,u,y,M){try{u=Ct.getStr(u);var L=M&256,V=M&4096;return M=M&-6401,u=Ct.calculateAt(o,u,V),Ct.doStat(L?R.lstat:R.stat,u,y)}catch(X){if(typeof R>"u"||X.name!=="ErrnoError")throw X;return-X.errno}}function rs(o,u,y,M){Ct.varargs=M;try{u=Ct.getStr(u),u=Ct.calculateAt(o,u);var L=M?di():0;return R.open(u,y,L).fd}catch(V){if(typeof R>"u"||V.name!=="ErrnoError")throw V;return-V.errno}}function B(o){try{return o=Ct.getStr(o),R.rmdir(o),0}catch(u){if(typeof R>"u"||u.name!=="ErrnoError")throw u;return-u.errno}}function he(o,u){try{return o=Ct.getStr(o),Ct.doStat(R.stat,o,u)}catch(y){if(typeof R>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}function _e(o,u,y){try{return u=Ct.getStr(u),u=Ct.calculateAt(o,u),y===0?R.unlink(u):y===512?R.rmdir(u):N("Invalid flags passed to unlinkat"),0}catch(M){if(typeof R>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}var ye=()=>{N("")},de=(o,u,y,M,L)=>{},Ve=()=>{for(var o=new Array(256),u=0;u<256;++u)o[u]=String.fromCharCode(u);Qe=o},Qe,Ke=o=>{for(var u="",y=o;b[y];)u+=Qe[b[y++]];return u},et={},ut={},mt={},ft,gt=o=>{throw new ft(o)},Ut,Xt=o=>{throw new Ut(o)},Yt=(o,u,y)=>{o.forEach(Q=>mt[Q]=u);function M(Q){var ve=y(Q);ve.length!==o.length&&Xt("Mismatched type converter count");for(var Le=0;Le<o.length;++Le)ct(o[Le],ve[Le])}var L=new Array(u.length),V=[],X=0;u.forEach((Q,ve)=>{ut.hasOwnProperty(Q)?L[ve]=ut[Q]:(V.push(Q),et.hasOwnProperty(Q)||(et[Q]=[]),et[Q].push(()=>{L[ve]=ut[Q],++X,X===V.length&&M(L)}))}),V.length===0&&M(L)};function Bt(o,u,y={}){var M=u.name;if(o||gt(`type "${M}" must have a positive integer typeid pointer`),ut.hasOwnProperty(o)){if(y.ignoreDuplicateRegistrations)return;gt(`Cannot register type '${M}' twice`)}if(ut[o]=u,delete mt[o],et.hasOwnProperty(o)){var L=et[o];delete et[o],L.forEach(V=>V())}}function ct(o,u,y={}){return Bt(o,u,y)}var Nt=8,Dt=(o,u,y,M)=>{u=Ke(u),ct(o,{name:u,fromWireType:function(L){return!!L},toWireType:function(L,V){return V?y:M},argPackAdvance:Nt,readValueFromPointer:function(L){return this.fromWireType(b[L])},destructorFunction:null})},en=[],on=[],W=o=>{o>9&&--on[o+1]===0&&(on[o]=void 0,en.push(o))},ae=()=>on.length/2-5-en.length,le=()=>{on.push(0,1,void 0,1,null,1,!0,1,!1,1),n.count_emval_handles=ae},Se={toValue:o=>(o||gt("Cannot use deleted val. handle = "+o),on[o]),toHandle:o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let u=en.pop()||on.length;return on[u]=o,on[u+1]=1,u}}}};function Re(o){return this.fromWireType(ee[o>>2])}var De={name:"emscripten::val",fromWireType:o=>{var u=Se.toValue(o);return W(o),u},toWireType:(o,u)=>Se.toHandle(u),argPackAdvance:Nt,readValueFromPointer:Re,destructorFunction:null},Pe=o=>ct(o,De),Fe=(o,u)=>{switch(u){case 4:return function(y){return this.fromWireType(K[y>>2])};case 8:return function(y){return this.fromWireType(oe[y>>3])};default:throw new TypeError(`invalid float width (${u}): ${o}`)}},Ze=(o,u,y)=>{u=Ke(u),ct(o,{name:u,fromWireType:M=>M,toWireType:(M,L)=>L,argPackAdvance:Nt,readValueFromPointer:Fe(u,y),destructorFunction:null})},qe=(o,u)=>Object.defineProperty(u,"name",{value:o}),Xe=o=>{for(;o.length;){var u=o.pop(),y=o.pop();y(u)}};function He(o){for(var u=1;u<o.length;++u)if(o[u]!==null&&o[u].destructorFunction===void 0)return!0;return!1}function xt(o,u){if(!(o instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof o} which is not a function`);var y=qe(o.name||"unknownFunctionName",function(){});y.prototype=o.prototype;var M=new y,L=o.apply(M,u);return L instanceof Object?L:M}function Mt(o,u,y,M){var L=He(o),V=o.length-2,X=[],Q=["fn"];u&&Q.push("thisWired");for(var ve=0;ve<V;++ve)X.push(`arg${ve}`),Q.push(`arg${ve}Wired`);X=X.join(","),Q=Q.join(",");var Le=`return function (${X}) {
`;L&&(Le+=`var destructors = [];
`);var tt=L?"destructors":"null",st=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];u&&(Le+=`var thisWired = classParam['toWireType'](${tt}, this);
`);for(var ve=0;ve<V;++ve)Le+=`var arg${ve}Wired = argType${ve}['toWireType'](${tt}, arg${ve});
`,st.push(`argType${ve}`);if(Le+=(y||M?"var rv = ":"")+`invoker(${Q});
`,L)Le+=`runDestructors(destructors);
`;else for(var ve=u?1:2;ve<o.length;++ve){var vt=ve===1?"thisWired":"arg"+(ve-2)+"Wired";o[ve].destructorFunction!==null&&(Le+=`${vt}_dtor(${vt});
`,st.push(`${vt}_dtor`))}return y&&(Le+=`var ret = retType['fromWireType'](rv);
return ret;
`),Le+=`}
`,[st,Le]}function Ft(o,u,y,M,L,V){var X=u.length;X<2&&gt("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var Q=u[1]!==null&&y!==null,ve=He(u),Le=u[0].name!=="void",tt=[o,gt,M,L,Xe,u[0],u[1]],st=0;st<X-2;++st)tt.push(u[st+2]);if(!ve)for(var st=Q?1:2;st<u.length;++st)u[st].destructorFunction!==null&&tt.push(u[st].destructorFunction);let[vt,ot]=Mt(u,Q,Le,V);vt.push(ot);var St=xt(Function,vt)(...tt);return qe(o,St)}var Rt=(o,u,y)=>{if(o[u].overloadTable===void 0){var M=o[u];o[u]=function(...L){return o[u].overloadTable.hasOwnProperty(L.length)||gt(`Function '${y}' called with an invalid number of arguments (${L.length}) - expects one of (${o[u].overloadTable})!`),o[u].overloadTable[L.length].apply(this,L)},o[u].overloadTable=[],o[u].overloadTable[M.argCount]=M}},Zt=(o,u,y)=>{n.hasOwnProperty(o)?((y===void 0||n[o].overloadTable!==void 0&&n[o].overloadTable[y]!==void 0)&&gt(`Cannot register public name '${o}' twice`),Rt(n,o,o),n.hasOwnProperty(y)&&gt(`Cannot register multiple overloads of a function with the same number of arguments (${y})!`),n[o].overloadTable[y]=u):(n[o]=u,y!==void 0&&(n[o].numArguments=y))},qt=(o,u)=>{for(var y=[],M=0;M<o;M++)y.push(ee[u+M*4>>2]);return y},Et=(o,u,y)=>{n.hasOwnProperty(o)||Xt("Replacing nonexistent public symbol"),n[o].overloadTable!==void 0&&y!==void 0?n[o].overloadTable[y]=u:(n[o]=u,n[o].argCount=y)},jt=(o,u,y)=>{o=o.replace(/p/g,"i");var M=n["dynCall_"+o];return M(u,...y)},yn=[],Ht,tn=o=>{var u=yn[o];return u||(o>=yn.length&&(yn.length=o+1),yn[o]=u=Ht.get(o)),u},Pn=(o,u,y=[])=>{if(o.includes("j"))return jt(o,u,y);var M=tn(u)(...y);return M},Dn=(o,u)=>(...y)=>Pn(o,u,y),Zs=(o,u)=>{o=Ke(o);function y(){return o.includes("j")?Dn(o,u):tn(u)}var M=y();return typeof M!="function"&&gt(`unknown function pointer with signature ${o}: ${u}`),M},ss=(o,u)=>{var y=qe(u,function(M){this.name=u,this.message=M;var L=new Error(M).stack;L!==void 0&&(this.stack=this.toString()+`
`+L.replace(/^Error(:[^\n]*)?\n/,""))});return y.prototype=Object.create(o.prototype),y.prototype.constructor=y,y.prototype.toString=function(){return this.message===void 0?this.name:`${this.name}: ${this.message}`},y},_r,vr=o=>{var u=Xc(o),y=Ke(u);return pi(u),y},$s=(o,u)=>{var y=[],M={};function L(V){if(!M[V]&&!ut[V]){if(mt[V]){mt[V].forEach(L);return}y.push(V),M[V]=!0}}throw u.forEach(L),new _r(`${o}: `+y.map(vr).join([", "]))},js=o=>{o=o.trim();let u=o.indexOf("(");return u!==-1?o.substr(0,u):o},Js=(o,u,y,M,L,V,X,Q)=>{var ve=qt(u,y);o=Ke(o),o=js(o),L=Zs(M,L),Zt(o,function(){$s(`Cannot call ${o} due to unbound types`,ve)},u-1),Yt([],ve,Le=>{var tt=[Le[0],null].concat(Le.slice(1));return Et(o,Ft(o,tt,null,L,V,X),u-1),[]})},Ks=(o,u,y)=>{switch(u){case 1:return y?M=>k[M]:M=>b[M];case 2:return y?M=>z[M>>1]:M=>j[M>>1];case 4:return y?M=>G[M>>2]:M=>ee[M>>2];default:throw new TypeError(`invalid integer width (${u}): ${o}`)}},Qs=(o,u,y,M,L)=>{u=Ke(u),L===-1&&(L=4294967295);var V=tt=>tt;if(M===0){var X=32-8*y;V=tt=>tt<<X>>>X}var Q=u.includes("unsigned"),ve=(tt,st)=>{},Le;Q?Le=function(tt,st){return ve(st,this.name),st>>>0}:Le=function(tt,st){return ve(st,this.name),st},ct(o,{name:u,fromWireType:V,toWireType:Le,argPackAdvance:Nt,readValueFromPointer:Ks(u,y,M!==0),destructorFunction:null})},ea=(o,u,y)=>{var M=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],L=M[u];function V(X){var Q=ee[X>>2],ve=ee[X+4>>2];return new L(k.buffer,ve,Q)}y=Ke(y),ct(o,{name:y,fromWireType:V,argPackAdvance:Nt,readValueFromPointer:V},{ignoreDuplicateRegistrations:!0})},fi=(o,u,y)=>Oe(o,b,u,y),ta=(o,u)=>{u=Ke(u);var y=u==="std::string";ct(o,{name:u,fromWireType(M){var L=ee[M>>2],V=M+4,X;if(y)for(var Q=V,ve=0;ve<=L;++ve){var Le=V+ve;if(ve==L||b[Le]==0){var tt=Le-Q,st=ti(Q,tt);X===void 0?X=st:(X+="\0",X+=st),Q=Le+1}}else{for(var vt=new Array(L),ve=0;ve<L;++ve)vt[ve]=String.fromCharCode(b[V+ve]);X=vt.join("")}return pi(M),X},toWireType(M,L){L instanceof ArrayBuffer&&(L=new Uint8Array(L));var V,X=typeof L=="string";X||L instanceof Uint8Array||L instanceof Uint8ClampedArray||L instanceof Int8Array||gt("Cannot pass non-string to std::string"),y&&X?V=ze(L):V=L.length;var Q=fl(4+V+1),ve=Q+4;if(ee[Q>>2]=V,y&&X)fi(L,ve,V+1);else if(X)for(var Le=0;Le<V;++Le){var tt=L.charCodeAt(Le);tt>255&&(pi(ve),gt("String has UTF-16 code units that do not fit in 8 bits")),b[ve+Le]=tt}else for(var Le=0;Le<V;++Le)b[ve+Le]=L[Le];return M!==null&&M.push(pi,Q),Q},argPackAdvance:Nt,readValueFromPointer:Re,destructorFunction(M){pi(M)}})},as=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,na=(o,u)=>{for(var y=o,M=y>>1,L=M+u/2;!(M>=L)&&j[M];)++M;if(y=M<<1,y-o>32&&as)return as.decode(b.subarray(o,y));for(var V="",X=0;!(X>=u/2);++X){var Q=z[o+X*2>>1];if(Q==0)break;V+=String.fromCharCode(Q)}return V},ia=(o,u,y)=>{if(y??(y=2147483647),y<2)return 0;y-=2;for(var M=u,L=y<o.length*2?y/2:o.length,V=0;V<L;++V){var X=o.charCodeAt(V);z[u>>1]=X,u+=2}return z[u>>1]=0,u-M},ra=o=>o.length*2,os=(o,u)=>{for(var y=0,M="";!(y>=u/4);){var L=G[o+y*4>>2];if(L==0)break;if(++y,L>=65536){var V=L-65536;M+=String.fromCharCode(55296|V>>10,56320|V&1023)}else M+=String.fromCharCode(L)}return M},pd=(o,u,y)=>{if(y??(y=2147483647),y<4)return 0;for(var M=u,L=M+y-4,V=0;V<o.length;++V){var X=o.charCodeAt(V);if(X>=55296&&X<=57343){var Q=o.charCodeAt(++V);X=65536+((X&1023)<<10)|Q&1023}if(G[u>>2]=X,u+=4,u+4>L)break}return G[u>>2]=0,u-M},md=o=>{for(var u=0,y=0;y<o.length;++y){var M=o.charCodeAt(y);M>=55296&&M<=57343&&++y,u+=4}return u},gd=(o,u,y)=>{y=Ke(y);var M,L,V,X;u===2?(M=na,L=ia,X=ra,V=Q=>j[Q>>1]):u===4&&(M=os,L=pd,X=md,V=Q=>ee[Q>>2]),ct(o,{name:y,fromWireType:Q=>{for(var ve=ee[Q>>2],Le,tt=Q+4,st=0;st<=ve;++st){var vt=Q+4+st*u;if(st==ve||V(vt)==0){var ot=vt-tt,St=M(tt,ot);Le===void 0?Le=St:(Le+="\0",Le+=St),tt=vt+u}}return pi(Q),Le},toWireType:(Q,ve)=>{typeof ve!="string"&&gt(`Cannot pass non-string to C++ string type ${y}`);var Le=X(ve),tt=fl(4+Le+u);return ee[tt>>2]=Le/u,L(ve,tt+4,Le+u),Q!==null&&Q.push(pi,tt),tt},argPackAdvance:Nt,readValueFromPointer:Re,destructorFunction(Q){pi(Q)}})},xd=(o,u)=>{u=Ke(u),ct(o,{isVoid:!0,name:u,argPackAdvance:0,fromWireType:()=>{},toWireType:(y,M)=>{}})},_d=1,vd=()=>_d,Vc=o=>{for(var u=o.split("."),y=0;y<4;y++){var M=Number(u[y]);if(isNaN(M))return null;u[y]=M}return(u[0]|u[1]<<8|u[2]<<16|u[3]<<24)>>>0},sa=o=>parseInt(o),yd=o=>{var u,y,M,L,V=/^((?=.*::)(?!.*::.+::)(::)?([\dA-F]{1,4}:(:|\b)|){5}|([\dA-F]{1,4}:){6})((([\dA-F]{1,4}((?!\3)::|:\b|$))|(?!\2\3)){2}|(((2[0-4]|1\d|[1-9])?\d|25[0-5])\.?\b){4})$/i,X=[];if(!V.test(o))return null;if(o==="::")return[0,0,0,0,0,0,0,0];for(o.startsWith("::")?o=o.replace("::","Z:"):o=o.replace("::",":Z:"),o.indexOf(".")>0?(o=o.replace(new RegExp("[.]","g"),":"),u=o.split(":"),u[u.length-4]=sa(u[u.length-4])+sa(u[u.length-3])*256,u[u.length-3]=sa(u[u.length-2])+sa(u[u.length-1])*256,u=u.slice(0,u.length-2)):u=o.split(":"),M=0,L=0,y=0;y<u.length;y++)if(typeof u[y]=="string")if(u[y]==="Z"){for(L=0;L<8-u.length+1;L++)X[y+L]=0;M=L-1}else X[y+M]=qc(parseInt(u[y],16));else X[y+M]=u[y];return[X[1]<<16|X[0],X[3]<<16|X[2],X[5]<<16|X[4],X[7]<<16|X[6]]},Pi={address_map:{id:1,addrs:{},names:{}},lookup_name(o){var u=Vc(o);if(u!==null||(u=yd(o),u!==null))return o;var y;if(Pi.address_map.addrs[o])y=Pi.address_map.addrs[o];else{var M=Pi.address_map.id++;S(M<65535,"exceeded max address mappings of 65535"),y="172.29."+(M&255)+"."+(M&65280),Pi.address_map.names[y]=o,Pi.address_map.addrs[o]=y}return y},lookup_addr(o){return Pi.address_map.names[o]?Pi.address_map.names[o]:null}},bd=o=>{var u=ti(o);return Vc(Pi.lookup_name(u))},Sd=(o,u,y)=>b.copyWithin(o,u,u+y),ll=(o,u)=>{var y=ut[o];return y===void 0&&gt(`${u} has unknown type ${vr(o)}`),y},Hc=(o,u,y)=>{var M=[],L=o.toWireType(M,y);return M.length&&(ee[u>>2]=Se.toHandle(M)),L},Md=(o,u,y)=>(o=Se.toValue(o),u=ll(u,"emval::as"),Hc(u,y,o)),wd={},cl=o=>{var u=wd[o];return u===void 0?Ke(o):u},hl=[],Ed=(o,u,y,M,L)=>(o=hl[o],u=Se.toValue(u),y=cl(y),o(u,u[y],M,L)),Gc=()=>typeof globalThis=="object"?globalThis:function(){return Function}()("return this")(),Ad=o=>o===0?Se.toHandle(Gc()):(o=cl(o),Se.toHandle(Gc()[o])),Td=o=>{var u=hl.length;return hl.push(o),u},Cd=(o,u)=>{for(var y=new Array(o),M=0;M<o;++M)y[M]=ll(ee[u+M*4>>2],"parameter "+M);return y},w_=Reflect.construct,Rd=(o,u,y)=>{var M=Cd(o,u),L=M.shift();o--;var V=`return function (obj, func, destructorsRef, args) {
`,X=0,Q=[];y===0&&Q.push("obj");for(var ve=["retType"],Le=[L],tt=0;tt<o;++tt)Q.push("arg"+tt),ve.push("argType"+tt),Le.push(M[tt]),V+=`  var arg${tt} = argType${tt}.readValueFromPointer(args${X?"+"+X:""});
`,X+=M[tt].argPackAdvance;var st=y===1?"new func":"func.call";V+=`  var rv = ${st}(${Q.join(", ")});
`,L.isVoid||(ve.push("emval_returnValue"),Le.push(Hc),V+=`  return emval_returnValue(retType, destructorsRef, rv);
`),V+=`};
`,ve.push(V);var vt=xt(Function,ve)(...Le),ot=`methodCaller<(${M.map(St=>St.name).join(", ")}) => ${L.name}>`;return Td(qe(ot,vt))},Id=(o,u)=>(o=Se.toValue(o),u=Se.toValue(u),Se.toHandle(o[u])),Pd=o=>{o>9&&(on[o+1]+=1)},Dd=()=>Se.toHandle([]),Ld=o=>Se.toHandle(cl(o)),Fd=()=>Se.toHandle({}),Ud=o=>{var u=Se.toValue(o);Xe(u),W(o)},Nd=(o,u,y)=>{o=Se.toValue(o),u=Se.toValue(u),y=Se.toValue(y),o[u]=y},Od=(o,u)=>{o=ll(o,"_emval_take_value");var y=o.readValueFromPointer(u);return Se.toHandle(y)},kd=o=>o%4===0&&(o%100!==0||o%400===0),Bd=[0,31,60,91,121,152,182,213,244,274,305,335],zd=[0,31,59,90,120,151,181,212,243,273,304,334],Vd=o=>{var u=kd(o.getFullYear()),y=u?Bd:zd,M=y[o.getMonth()]+o.getDate()-1;return M},ul=(o,u)=>u+2097152>>>0<4194305-!!o?(o>>>0)+u*4294967296:NaN;function Hd(o,u,y){var M=ul(o,u),L=new Date(M*1e3);G[y>>2]=L.getSeconds(),G[y+4>>2]=L.getMinutes(),G[y+8>>2]=L.getHours(),G[y+12>>2]=L.getDate(),G[y+16>>2]=L.getMonth(),G[y+20>>2]=L.getFullYear()-1900,G[y+24>>2]=L.getDay();var V=Vd(L)|0;G[y+28>>2]=V,G[y+36>>2]=-(L.getTimezoneOffset()*60);var X=new Date(L.getFullYear(),0,1),Q=new Date(L.getFullYear(),6,1).getTimezoneOffset(),ve=X.getTimezoneOffset(),Le=(Q!=ve&&L.getTimezoneOffset()==Math.min(ve,Q))|0;G[y+32>>2]=Le}function Gd(o,u,y,M,L,V,X){var Q=ul(V,X);try{var ve=Ct.getStreamFromFD(L);y&2&&Ct.doMsync(o,ve,u,M,Q)}catch(Le){if(typeof R>"u"||Le.name!=="ErrnoError")throw Le;return-Le.errno}}var Wd=(o,u,y,M)=>{var L=new Date().getFullYear(),V=new Date(L,0,1),X=new Date(L,6,1),Q=V.getTimezoneOffset(),ve=X.getTimezoneOffset(),Le=Math.max(Q,ve);ee[o>>2]=Le*60,G[u>>2]=+(Q!=ve);var tt=ot=>{var St=ot>=0?"-":"+",Lt=Math.abs(ot),un=String(Math.floor(Lt/60)).padStart(2,"0"),Kt=String(Lt%60).padStart(2,"0");return`UTC${St}${un}${Kt}`},st=tt(Q),vt=tt(ve);ve<Q?(fi(st,y,17),fi(vt,M,17)):(fi(st,M,17),fi(vt,y,17))},Xd=()=>Date.now();function qd(){return new Error().stack.toString()}var yr=o=>{yr.shown||(yr.shown={}),yr.shown[o]||(yr.shown[o]=1,c&&(o="warning: "+o),I(o))};function Yd(o){var u=qd(),y=u.lastIndexOf("_emscripten_log"),M=u.lastIndexOf("_emscripten_get_callstack"),L=u.indexOf(`
`,Math.max(y,M))+1;u=u.slice(L),o&8&&typeof emscripten_source_map>"u"&&(yr('Source map information is not available, emscripten_log with EM_LOG_C_STACK will be ignored. Build with "--pre-js $EMSCRIPTEN/src/emscripten-source-map.min.js" linker flag to add source map loading to code.'),o^=8,o|=16);var V=u.split(`
`);u="";var X=new RegExp("\\s*(.*?)@(.*?):([0-9]+):([0-9]+)"),Q=new RegExp("\\s*(.*?)@(.*):(.*)(:(.*))?"),ve=new RegExp("\\s*at (.*?) \\((.*):(.*):(.*)\\)");for(var Le in V){var tt=V[Le],st="",vt="",ot=0,St=0,Lt=ve.exec(tt);if(Lt&&Lt.length==5)st=Lt[1],vt=Lt[2],ot=Lt[3],St=Lt[4];else if(Lt=X.exec(tt)||Q.exec(tt),Lt&&Lt.length>=4)st=Lt[1],vt=Lt[2],ot=Lt[3],St=Lt[4]|0;else{u+=tt+`
`;continue}var un=!1;if(o&8){var Kt=emscripten_source_map.originalPositionFor({line:ot,column:St});un=Kt?.source,un&&(o&64&&(Kt.source=Kt.source.substring(Kt.source.replace(/\\/g,"/").lastIndexOf("/")+1)),u+=`    at ${st} (${Kt.source}:${Kt.line}:${Kt.column})
`)}(o&16||!un)&&(o&64&&(vt=vt.substring(vt.replace(/\\/g,"/").lastIndexOf("/")+1)),u+=(un?`     = ${st}`:`    at ${st}`)+` (${vt}:${ot}:${St})
`)}return u=u.replace(/\s+$/,""),u}function Zd(o,u,y){var M=Yd(o);if(!u||y<=0)return ze(M)+1;var L=fi(M,u,y);return L+1}var Wc=()=>2147483648,$d=()=>Wc(),jd=o=>{var u=O.buffer,y=(o-u.byteLength+65535)/65536|0;try{return O.grow(y),Y(),1}catch{}},Jd=o=>{var u=b.length;o>>>=0;var y=Wc();if(o>y)return!1;for(var M=1;M<=4;M*=2){var L=u*(1+.2/M);L=Math.min(L,o+100663296);var V=Math.min(y,_t(Math.max(o,L),65536)),X=jd(V);if(X)return!0}return!1},dl={},Kd=()=>m||"./this.program",ls=()=>{if(!ls.strings){var o=(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",u={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:o,_:Kd()};for(var y in dl)dl[y]===void 0?delete u[y]:u[y]=dl[y];var M=[];for(var y in u)M.push(`${y}=${u[y]}`);ls.strings=M}return ls.strings},Qd=(o,u)=>{for(var y=0;y<o.length;++y)k[u++]=o.charCodeAt(y);k[u]=0},ef=(o,u)=>{var y=0;return ls().forEach((M,L)=>{var V=u+y;ee[o+L*4>>2]=V,Qd(M,V),y+=M.length+1}),0},tf=(o,u)=>{var y=ls();ee[o>>2]=y.length;var M=0;return y.forEach(L=>M+=L.length+1),ee[u>>2]=M,0},nf=0,rf=()=>rt||nf>0,sf=o=>{U=o,rf()||(n.onExit?.(o),H=!0),f(o,new Ge(o))},af=(o,u)=>{U=o,sf(o)},of=af;function lf(o){try{var u=Ct.getStreamFromFD(o);return R.close(u),0}catch(y){if(typeof R>"u"||y.name!=="ErrnoError")throw y;return y.errno}}var cf=(o,u,y,M)=>{for(var L=0,V=0;V<y;V++){var X=ee[u>>2],Q=ee[u+4>>2];u+=8;var ve=R.read(o,k,X,Q,M);if(ve<0)return-1;if(L+=ve,ve<Q)break;typeof M<"u"&&(M+=ve)}return L};function hf(o,u,y,M){try{var L=Ct.getStreamFromFD(o),V=cf(L,u,y);return ee[M>>2]=V,0}catch(X){if(typeof R>"u"||X.name!=="ErrnoError")throw X;return X.errno}}function uf(o,u,y,M,L){var V=ul(u,y);try{if(isNaN(V))return 61;var X=Ct.getStreamFromFD(o);return R.llseek(X,V,M),Be=[X.position>>>0,(ue=X.position,+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],G[L>>2]=Be[0],G[L+4>>2]=Be[1],X.getdents&&V===0&&M===0&&(X.getdents=null),0}catch(Q){if(typeof R>"u"||Q.name!=="ErrnoError")throw Q;return Q.errno}}var df=(o,u,y,M)=>{for(var L=0,V=0;V<y;V++){var X=ee[u>>2],Q=ee[u+4>>2];u+=8;var ve=R.write(o,k,X,Q,M);if(ve<0)return-1;if(L+=ve,ve<Q)break;typeof M<"u"&&(M+=ve)}return L};function ff(o,u,y,M){try{var L=Ct.getStreamFromFD(o),V=df(L,u,y);return ee[M>>2]=V,0}catch(X){if(typeof R>"u"||X.name!=="ErrnoError")throw X;return X.errno}}R.createPreloadedFile=Ri,R.staticInit(),Ve(),ft=n.BindingError=class extends Error{constructor(u){super(u),this.name="BindingError"}},Ut=n.InternalError=class extends Error{constructor(u){super(u),this.name="InternalError"}},le(),_r=n.UnboundTypeError=ss(Error,"UnboundTypeError");var pf={M:Xn,N:ui,h:Zi,I:is,Q:Ii,F:gr,G:xr,j:rs,B,H:he,C:_e,A:ye,w:de,V:Dt,U:Pe,n:Ze,f:Js,b:Qs,a:ea,m:ta,i:gd,W:xd,J:vd,x:bd,L:Sd,e:Md,q:Ed,T:W,u:Ad,p:Rd,k:Id,Y:Pd,X:Dd,r:Ld,Z:Fd,o:Ud,c:Nd,d:Od,t:Hd,s:Gd,O:Wd,K:Xd,R:Zd,z:$d,y:Jd,D:ef,E:tf,S:of,g:lf,P:hf,v:uf,l:ff},ln=Ee(),mf=()=>(mf=ln.$)(),Xc=o=>(Xc=ln.aa)(o),fl=o=>(fl=ln.ca)(o),pi=o=>(pi=ln.da)(o),qc=o=>(qc=ln.ea)(o),Yc=(o,u)=>(Yc=ln.fa)(o,u),Zc=()=>(Zc=ln.ga)(),gf=n.dynCall_viijii=(o,u,y,M,L,V,X)=>(gf=n.dynCall_viijii=ln.ha)(o,u,y,M,L,V,X),xf=n.dynCall_viiiiji=(o,u,y,M,L,V,X,Q)=>(xf=n.dynCall_viiiiji=ln.ia)(o,u,y,M,L,V,X,Q),_f=n.dynCall_jiji=(o,u,y,M,L)=>(_f=n.dynCall_jiji=ln.ja)(o,u,y,M,L),vf=n.dynCall_iiiiij=(o,u,y,M,L,V,X)=>(vf=n.dynCall_iiiiij=ln.ka)(o,u,y,M,L,V,X),yf=n.dynCall_iiiiijj=(o,u,y,M,L,V,X,Q,ve)=>(yf=n.dynCall_iiiiijj=ln.la)(o,u,y,M,L,V,X,Q,ve),bf=n.dynCall_iiiiiijj=(o,u,y,M,L,V,X,Q,ve,Le)=>(bf=n.dynCall_iiiiiijj=ln.ma)(o,u,y,M,L,V,X,Q,ve,Le),aa,$c;T=function o(){aa||jc(),aa||(T=o)};function jc(){if(Ye>0||!$c&&($c=1,Ie(),Ye>0))return;function o(){aa||(aa=1,n.calledRun=1,!H&&(ke(),r(n),n.onRuntimeInitialized?.(),se()))}n.setStatus?(n.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>n.setStatus(""),1),o()},1)):o()}if(n.preInit)for(typeof n.preInit=="function"&&(n.preInit=[n.preInit]);n.preInit.length>0;)n.preInit.pop()();return jc(),t=a,t}})();typeof qu=="object"&&typeof Lc=="object"?Lc.exports=Xu:typeof define=="function"&&define.amd&&define([],()=>Xu)});var ed=pl((Qu,Uc)=>{(function(i){typeof Qu=="object"&&typeof Uc<"u"?Uc.exports=i():typeof define=="function"&&define.amd?define([],i):(typeof window<"u"||typeof window<"u"?window:typeof self<"u"?self:this).JSZip=i()})(function(){return function i(e,t,n){function r(l,h){if(!t[l]){if(!e[l]){var c=typeof Sr=="function"&&Sr;if(!h&&c)return c(l,!0);if(s)return s(l,!0);var p=new Error("Cannot find module '"+l+"'");throw p.code="MODULE_NOT_FOUND",p}var d=t[l]={exports:{}};e[l][0].call(d.exports,function(m){var f=e[l][1][m];return r(f||m)},d,d.exports,i,e,t,n)}return t[l].exports}for(var s=typeof Sr=="function"&&Sr,a=0;a<n.length;a++)r(n[a]);return r}({1:[function(i,e,t){"use strict";var n=i("./utils"),r=i("./support"),s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";t.encode=function(a){for(var l,h,c,p,d,m,f,_=[],v=0,x=a.length,g=x,A=n.getTypeOf(a)!=="string";v<a.length;)g=x-v,c=A?(l=a[v++],h=v<x?a[v++]:0,v<x?a[v++]:0):(l=a.charCodeAt(v++),h=v<x?a.charCodeAt(v++):0,v<x?a.charCodeAt(v++):0),p=l>>2,d=(3&l)<<4|h>>4,m=1<g?(15&h)<<2|c>>6:64,f=2<g?63&c:64,_.push(s.charAt(p)+s.charAt(d)+s.charAt(m)+s.charAt(f));return _.join("")},t.decode=function(a){var l,h,c,p,d,m,f=0,_=0,v="data:";if(a.substr(0,v.length)===v)throw new Error("Invalid base64 input, it looks like a data url.");var x,g=3*(a=a.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(a.charAt(a.length-1)===s.charAt(64)&&g--,a.charAt(a.length-2)===s.charAt(64)&&g--,g%1!=0)throw new Error("Invalid base64 input, bad content length.");for(x=r.uint8array?new Uint8Array(0|g):new Array(0|g);f<a.length;)l=s.indexOf(a.charAt(f++))<<2|(p=s.indexOf(a.charAt(f++)))>>4,h=(15&p)<<4|(d=s.indexOf(a.charAt(f++)))>>2,c=(3&d)<<6|(m=s.indexOf(a.charAt(f++))),x[_++]=l,d!==64&&(x[_++]=h),m!==64&&(x[_++]=c);return x}},{"./support":30,"./utils":32}],2:[function(i,e,t){"use strict";var n=i("./external"),r=i("./stream/DataWorker"),s=i("./stream/Crc32Probe"),a=i("./stream/DataLengthProbe");function l(h,c,p,d,m){this.compressedSize=h,this.uncompressedSize=c,this.crc32=p,this.compression=d,this.compressedContent=m}l.prototype={getContentWorker:function(){var h=new r(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")),c=this;return h.on("end",function(){if(this.streamInfo.data_length!==c.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),h},getCompressedWorker:function(){return new r(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},l.createWorkerFrom=function(h,c,p){return h.pipe(new s).pipe(new a("uncompressedSize")).pipe(c.compressWorker(p)).pipe(new a("compressedSize")).withStreamInfo("compression",c)},e.exports=l},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(i,e,t){"use strict";var n=i("./stream/GenericWorker");t.STORE={magic:"\0\0",compressWorker:function(){return new n("STORE compression")},uncompressWorker:function(){return new n("STORE decompression")}},t.DEFLATE=i("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(i,e,t){"use strict";var n=i("./utils"),r=function(){for(var s,a=[],l=0;l<256;l++){s=l;for(var h=0;h<8;h++)s=1&s?3988292384^s>>>1:s>>>1;a[l]=s}return a}();e.exports=function(s,a){return s!==void 0&&s.length?n.getTypeOf(s)!=="string"?function(l,h,c,p){var d=r,m=p+c;l^=-1;for(var f=p;f<m;f++)l=l>>>8^d[255&(l^h[f])];return-1^l}(0|a,s,s.length,0):function(l,h,c,p){var d=r,m=p+c;l^=-1;for(var f=p;f<m;f++)l=l>>>8^d[255&(l^h.charCodeAt(f))];return-1^l}(0|a,s,s.length,0):0}},{"./utils":32}],5:[function(i,e,t){"use strict";t.base64=!1,t.binary=!1,t.dir=!1,t.createFolders=!0,t.date=null,t.compression=null,t.compressionOptions=null,t.comment=null,t.unixPermissions=null,t.dosPermissions=null},{}],6:[function(i,e,t){"use strict";var n=null;n=typeof Promise<"u"?Promise:i("lie"),e.exports={Promise:n}},{lie:37}],7:[function(i,e,t){"use strict";var n=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",r=i("pako"),s=i("./utils"),a=i("./stream/GenericWorker"),l=n?"uint8array":"array";function h(c,p){a.call(this,"FlateWorker/"+c),this._pako=null,this._pakoAction=c,this._pakoOptions=p,this.meta={}}t.magic="\b\0",s.inherits(h,a),h.prototype.processChunk=function(c){this.meta=c.meta,this._pako===null&&this._createPako(),this._pako.push(s.transformTo(l,c.data),!1)},h.prototype.flush=function(){a.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},h.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this._pako=null},h.prototype._createPako=function(){this._pako=new r[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var c=this;this._pako.onData=function(p){c.push({data:p,meta:c.meta})}},t.compressWorker=function(c){return new h("Deflate",c)},t.uncompressWorker=function(){return new h("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(i,e,t){"use strict";function n(d,m){var f,_="";for(f=0;f<m;f++)_+=String.fromCharCode(255&d),d>>>=8;return _}function r(d,m,f,_,v,x){var g,A,w=d.file,D=d.compression,I=x!==l.utf8encode,P=s.transformTo("string",x(w.name)),O=s.transformTo("string",l.utf8encode(w.name)),H=w.comment,U=s.transformTo("string",x(H)),S=s.transformTo("string",l.utf8encode(H)),k=O.length!==w.name.length,b=S.length!==H.length,z="",j="",G="",ee=w.dir,K=w.date,oe={crc32:0,compressedSize:0,uncompressedSize:0};m&&!f||(oe.crc32=d.crc32,oe.compressedSize=d.compressedSize,oe.uncompressedSize=d.uncompressedSize);var Y=0;m&&(Y|=8),I||!k&&!b||(Y|=2048);var q=0,Ae=0;ee&&(q|=16),v==="UNIX"?(Ae=798,q|=function($,Ie){var ke=$;return $||(ke=Ie?16893:33204),(65535&ke)<<16}(w.unixPermissions,ee)):(Ae=20,q|=function($){return 63&($||0)}(w.dosPermissions)),g=K.getUTCHours(),g<<=6,g|=K.getUTCMinutes(),g<<=5,g|=K.getUTCSeconds()/2,A=K.getUTCFullYear()-1980,A<<=4,A|=K.getUTCMonth()+1,A<<=5,A|=K.getUTCDate(),k&&(j=n(1,1)+n(h(P),4)+O,z+="up"+n(j.length,2)+j),b&&(G=n(1,1)+n(h(U),4)+S,z+="uc"+n(G.length,2)+G);var Te="";return Te+=`
\0`,Te+=n(Y,2),Te+=D.magic,Te+=n(g,2),Te+=n(A,2),Te+=n(oe.crc32,4),Te+=n(oe.compressedSize,4),Te+=n(oe.uncompressedSize,4),Te+=n(P.length,2),Te+=n(z.length,2),{fileRecord:c.LOCAL_FILE_HEADER+Te+P+z,dirRecord:c.CENTRAL_FILE_HEADER+n(Ae,2)+Te+n(U.length,2)+"\0\0\0\0"+n(q,4)+n(_,4)+P+z+U}}var s=i("../utils"),a=i("../stream/GenericWorker"),l=i("../utf8"),h=i("../crc32"),c=i("../signature");function p(d,m,f,_){a.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=m,this.zipPlatform=f,this.encodeFileName=_,this.streamFiles=d,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}s.inherits(p,a),p.prototype.push=function(d){var m=d.meta.percent||0,f=this.entriesCount,_=this._sources.length;this.accumulate?this.contentBuffer.push(d):(this.bytesWritten+=d.data.length,a.prototype.push.call(this,{data:d.data,meta:{currentFile:this.currentFile,percent:f?(m+100*(f-_-1))/f:100}}))},p.prototype.openedSource=function(d){this.currentSourceOffset=this.bytesWritten,this.currentFile=d.file.name;var m=this.streamFiles&&!d.file.dir;if(m){var f=r(d,m,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:f.fileRecord,meta:{percent:0}})}else this.accumulate=!0},p.prototype.closedSource=function(d){this.accumulate=!1;var m=this.streamFiles&&!d.file.dir,f=r(d,m,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(f.dirRecord),m)this.push({data:function(_){return c.DATA_DESCRIPTOR+n(_.crc32,4)+n(_.compressedSize,4)+n(_.uncompressedSize,4)}(d),meta:{percent:100}});else for(this.push({data:f.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},p.prototype.flush=function(){for(var d=this.bytesWritten,m=0;m<this.dirRecords.length;m++)this.push({data:this.dirRecords[m],meta:{percent:100}});var f=this.bytesWritten-d,_=function(v,x,g,A,w){var D=s.transformTo("string",w(A));return c.CENTRAL_DIRECTORY_END+"\0\0\0\0"+n(v,2)+n(v,2)+n(x,4)+n(g,4)+n(D.length,2)+D}(this.dirRecords.length,f,d,this.zipComment,this.encodeFileName);this.push({data:_,meta:{percent:100}})},p.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},p.prototype.registerPrevious=function(d){this._sources.push(d);var m=this;return d.on("data",function(f){m.processChunk(f)}),d.on("end",function(){m.closedSource(m.previous.streamInfo),m._sources.length?m.prepareNextSource():m.end()}),d.on("error",function(f){m.error(f)}),this},p.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},p.prototype.error=function(d){var m=this._sources;if(!a.prototype.error.call(this,d))return!1;for(var f=0;f<m.length;f++)try{m[f].error(d)}catch{}return!0},p.prototype.lock=function(){a.prototype.lock.call(this);for(var d=this._sources,m=0;m<d.length;m++)d[m].lock()},e.exports=p},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(i,e,t){"use strict";var n=i("../compressions"),r=i("./ZipFileWorker");t.generateWorker=function(s,a,l){var h=new r(a.streamFiles,l,a.platform,a.encodeFileName),c=0;try{s.forEach(function(p,d){c++;var m=function(x,g){var A=x||g,w=n[A];if(!w)throw new Error(A+" is not a valid compression method !");return w}(d.options.compression,a.compression),f=d.options.compressionOptions||a.compressionOptions||{},_=d.dir,v=d.date;d._compressWorker(m,f).withStreamInfo("file",{name:p,dir:_,date:v,comment:d.comment||"",unixPermissions:d.unixPermissions,dosPermissions:d.dosPermissions}).pipe(h)}),h.entriesCount=c}catch(p){h.error(p)}return h}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(i,e,t){"use strict";function n(){if(!(this instanceof n))return new n;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var r=new n;for(var s in this)typeof this[s]!="function"&&(r[s]=this[s]);return r}}(n.prototype=i("./object")).loadAsync=i("./load"),n.support=i("./support"),n.defaults=i("./defaults"),n.version="3.10.1",n.loadAsync=function(r,s){return new n().loadAsync(r,s)},n.external=i("./external"),e.exports=n},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(i,e,t){"use strict";var n=i("./utils"),r=i("./external"),s=i("./utf8"),a=i("./zipEntries"),l=i("./stream/Crc32Probe"),h=i("./nodejsUtils");function c(p){return new r.Promise(function(d,m){var f=p.decompressed.getContentWorker().pipe(new l);f.on("error",function(_){m(_)}).on("end",function(){f.streamInfo.crc32!==p.decompressed.crc32?m(new Error("Corrupted zip : CRC32 mismatch")):d()}).resume()})}e.exports=function(p,d){var m=this;return d=n.extend(d||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:s.utf8decode}),h.isNode&&h.isStream(p)?r.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):n.prepareContent("the loaded zip file",p,!0,d.optimizedBinaryString,d.base64).then(function(f){var _=new a(d);return _.load(f),_}).then(function(f){var _=[r.Promise.resolve(f)],v=f.files;if(d.checkCRC32)for(var x=0;x<v.length;x++)_.push(c(v[x]));return r.Promise.all(_)}).then(function(f){for(var _=f.shift(),v=_.files,x=0;x<v.length;x++){var g=v[x],A=g.fileNameStr,w=n.resolve(g.fileNameStr);m.file(w,g.decompressed,{binary:!0,optimizedBinaryString:!0,date:g.date,dir:g.dir,comment:g.fileCommentStr.length?g.fileCommentStr:null,unixPermissions:g.unixPermissions,dosPermissions:g.dosPermissions,createFolders:d.createFolders}),g.dir||(m.file(w).unsafeOriginalName=A)}return _.zipComment.length&&(m.comment=_.zipComment),m})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(i,e,t){"use strict";var n=i("../utils"),r=i("../stream/GenericWorker");function s(a,l){r.call(this,"Nodejs stream input adapter for "+a),this._upstreamEnded=!1,this._bindStream(l)}n.inherits(s,r),s.prototype._bindStream=function(a){var l=this;(this._stream=a).pause(),a.on("data",function(h){l.push({data:h,meta:{percent:0}})}).on("error",function(h){l.isPaused?this.generatedError=h:l.error(h)}).on("end",function(){l.isPaused?l._upstreamEnded=!0:l.end()})},s.prototype.pause=function(){return!!r.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!r.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},e.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(i,e,t){"use strict";var n=i("readable-stream").Readable;function r(s,a,l){n.call(this,a),this._helper=s;var h=this;s.on("data",function(c,p){h.push(c)||h._helper.pause(),l&&l(p)}).on("error",function(c){h.emit("error",c)}).on("end",function(){h.push(null)})}i("../utils").inherits(r,n),r.prototype._read=function(){this._helper.resume()},e.exports=r},{"../utils":32,"readable-stream":16}],14:[function(i,e,t){"use strict";e.exports={isNode:typeof Buffer<"u",newBufferFrom:function(n,r){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(n,r);if(typeof n=="number")throw new Error('The "data" argument must not be a number');return new Buffer(n,r)},allocBuffer:function(n){if(Buffer.alloc)return Buffer.alloc(n);var r=new Buffer(n);return r.fill(0),r},isBuffer:function(n){return Buffer.isBuffer(n)},isStream:function(n){return n&&typeof n.on=="function"&&typeof n.pause=="function"&&typeof n.resume=="function"}}},{}],15:[function(i,e,t){"use strict";function n(w,D,I){var P,O=s.getTypeOf(D),H=s.extend(I||{},h);H.date=H.date||new Date,H.compression!==null&&(H.compression=H.compression.toUpperCase()),typeof H.unixPermissions=="string"&&(H.unixPermissions=parseInt(H.unixPermissions,8)),H.unixPermissions&&16384&H.unixPermissions&&(H.dir=!0),H.dosPermissions&&16&H.dosPermissions&&(H.dir=!0),H.dir&&(w=v(w)),H.createFolders&&(P=_(w))&&x.call(this,P,!0);var U=O==="string"&&H.binary===!1&&H.base64===!1;I&&I.binary!==void 0||(H.binary=!U),(D instanceof c&&D.uncompressedSize===0||H.dir||!D||D.length===0)&&(H.base64=!1,H.binary=!0,D="",H.compression="STORE",O="string");var S=null;S=D instanceof c||D instanceof a?D:m.isNode&&m.isStream(D)?new f(w,D):s.prepareContent(w,D,H.binary,H.optimizedBinaryString,H.base64);var k=new p(w,S,H);this.files[w]=k}var r=i("./utf8"),s=i("./utils"),a=i("./stream/GenericWorker"),l=i("./stream/StreamHelper"),h=i("./defaults"),c=i("./compressedObject"),p=i("./zipObject"),d=i("./generate"),m=i("./nodejsUtils"),f=i("./nodejs/NodejsStreamInputAdapter"),_=function(w){w.slice(-1)==="/"&&(w=w.substring(0,w.length-1));var D=w.lastIndexOf("/");return 0<D?w.substring(0,D):""},v=function(w){return w.slice(-1)!=="/"&&(w+="/"),w},x=function(w,D){return D=D!==void 0?D:h.createFolders,w=v(w),this.files[w]||n.call(this,w,null,{dir:!0,createFolders:D}),this.files[w]};function g(w){return Object.prototype.toString.call(w)==="[object RegExp]"}var A={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(w){var D,I,P;for(D in this.files)P=this.files[D],(I=D.slice(this.root.length,D.length))&&D.slice(0,this.root.length)===this.root&&w(I,P)},filter:function(w){var D=[];return this.forEach(function(I,P){w(I,P)&&D.push(P)}),D},file:function(w,D,I){if(arguments.length!==1)return w=this.root+w,n.call(this,w,D,I),this;if(g(w)){var P=w;return this.filter(function(H,U){return!U.dir&&P.test(H)})}var O=this.files[this.root+w];return O&&!O.dir?O:null},folder:function(w){if(!w)return this;if(g(w))return this.filter(function(O,H){return H.dir&&w.test(O)});var D=this.root+w,I=x.call(this,D),P=this.clone();return P.root=I.name,P},remove:function(w){w=this.root+w;var D=this.files[w];if(D||(w.slice(-1)!=="/"&&(w+="/"),D=this.files[w]),D&&!D.dir)delete this.files[w];else for(var I=this.filter(function(O,H){return H.name.slice(0,w.length)===w}),P=0;P<I.length;P++)delete this.files[I[P].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(w){var D,I={};try{if((I=s.extend(w||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:r.utf8encode})).type=I.type.toLowerCase(),I.compression=I.compression.toUpperCase(),I.type==="binarystring"&&(I.type="string"),!I.type)throw new Error("No output type specified.");s.checkSupport(I.type),I.platform!=="darwin"&&I.platform!=="freebsd"&&I.platform!=="linux"&&I.platform!=="sunos"||(I.platform="UNIX"),I.platform==="win32"&&(I.platform="DOS");var P=I.comment||this.comment||"";D=d.generateWorker(this,I,P)}catch(O){(D=new a("error")).error(O)}return new l(D,I.type||"string",I.mimeType)},generateAsync:function(w,D){return this.generateInternalStream(w).accumulate(D)},generateNodeStream:function(w,D){return(w=w||{}).type||(w.type="nodebuffer"),this.generateInternalStream(w).toNodejsStream(D)}};e.exports=A},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(i,e,t){"use strict";e.exports=i("stream")},{stream:void 0}],17:[function(i,e,t){"use strict";var n=i("./DataReader");function r(s){n.call(this,s);for(var a=0;a<this.data.length;a++)s[a]=255&s[a]}i("../utils").inherits(r,n),r.prototype.byteAt=function(s){return this.data[this.zero+s]},r.prototype.lastIndexOfSignature=function(s){for(var a=s.charCodeAt(0),l=s.charCodeAt(1),h=s.charCodeAt(2),c=s.charCodeAt(3),p=this.length-4;0<=p;--p)if(this.data[p]===a&&this.data[p+1]===l&&this.data[p+2]===h&&this.data[p+3]===c)return p-this.zero;return-1},r.prototype.readAndCheckSignature=function(s){var a=s.charCodeAt(0),l=s.charCodeAt(1),h=s.charCodeAt(2),c=s.charCodeAt(3),p=this.readData(4);return a===p[0]&&l===p[1]&&h===p[2]&&c===p[3]},r.prototype.readData=function(s){if(this.checkOffset(s),s===0)return[];var a=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,a},e.exports=r},{"../utils":32,"./DataReader":18}],18:[function(i,e,t){"use strict";var n=i("../utils");function r(s){this.data=s,this.length=s.length,this.index=0,this.zero=0}r.prototype={checkOffset:function(s){this.checkIndex(this.index+s)},checkIndex:function(s){if(this.length<this.zero+s||s<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+s+"). Corrupted zip ?")},setIndex:function(s){this.checkIndex(s),this.index=s},skip:function(s){this.setIndex(this.index+s)},byteAt:function(){},readInt:function(s){var a,l=0;for(this.checkOffset(s),a=this.index+s-1;a>=this.index;a--)l=(l<<8)+this.byteAt(a);return this.index+=s,l},readString:function(s){return n.transformTo("string",this.readData(s))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var s=this.readInt(4);return new Date(Date.UTC(1980+(s>>25&127),(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(31&s)<<1))}},e.exports=r},{"../utils":32}],19:[function(i,e,t){"use strict";var n=i("./Uint8ArrayReader");function r(s){n.call(this,s)}i("../utils").inherits(r,n),r.prototype.readData=function(s){this.checkOffset(s);var a=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,a},e.exports=r},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(i,e,t){"use strict";var n=i("./DataReader");function r(s){n.call(this,s)}i("../utils").inherits(r,n),r.prototype.byteAt=function(s){return this.data.charCodeAt(this.zero+s)},r.prototype.lastIndexOfSignature=function(s){return this.data.lastIndexOf(s)-this.zero},r.prototype.readAndCheckSignature=function(s){return s===this.readData(4)},r.prototype.readData=function(s){this.checkOffset(s);var a=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,a},e.exports=r},{"../utils":32,"./DataReader":18}],21:[function(i,e,t){"use strict";var n=i("./ArrayReader");function r(s){n.call(this,s)}i("../utils").inherits(r,n),r.prototype.readData=function(s){if(this.checkOffset(s),s===0)return new Uint8Array(0);var a=this.data.subarray(this.zero+this.index,this.zero+this.index+s);return this.index+=s,a},e.exports=r},{"../utils":32,"./ArrayReader":17}],22:[function(i,e,t){"use strict";var n=i("../utils"),r=i("../support"),s=i("./ArrayReader"),a=i("./StringReader"),l=i("./NodeBufferReader"),h=i("./Uint8ArrayReader");e.exports=function(c){var p=n.getTypeOf(c);return n.checkSupport(p),p!=="string"||r.uint8array?p==="nodebuffer"?new l(c):r.uint8array?new h(n.transformTo("uint8array",c)):new s(n.transformTo("array",c)):new a(c)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(i,e,t){"use strict";t.LOCAL_FILE_HEADER="PK",t.CENTRAL_FILE_HEADER="PK",t.CENTRAL_DIRECTORY_END="PK",t.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",t.ZIP64_CENTRAL_DIRECTORY_END="PK",t.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(i,e,t){"use strict";var n=i("./GenericWorker"),r=i("../utils");function s(a){n.call(this,"ConvertWorker to "+a),this.destType=a}r.inherits(s,n),s.prototype.processChunk=function(a){this.push({data:r.transformTo(this.destType,a.data),meta:a.meta})},e.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(i,e,t){"use strict";var n=i("./GenericWorker"),r=i("../crc32");function s(){n.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}i("../utils").inherits(s,n),s.prototype.processChunk=function(a){this.streamInfo.crc32=r(a.data,this.streamInfo.crc32||0),this.push(a)},e.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(i,e,t){"use strict";var n=i("../utils"),r=i("./GenericWorker");function s(a){r.call(this,"DataLengthProbe for "+a),this.propName=a,this.withStreamInfo(a,0)}n.inherits(s,r),s.prototype.processChunk=function(a){if(a){var l=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=l+a.data.length}r.prototype.processChunk.call(this,a)},e.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(i,e,t){"use strict";var n=i("../utils"),r=i("./GenericWorker");function s(a){r.call(this,"DataWorker");var l=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,a.then(function(h){l.dataIsReady=!0,l.data=h,l.max=h&&h.length||0,l.type=n.getTypeOf(h),l.isPaused||l._tickAndRepeat()},function(h){l.error(h)})}n.inherits(s,r),s.prototype.cleanUp=function(){r.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!r.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,n.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(n.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var a=null,l=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":a=this.data.substring(this.index,l);break;case"uint8array":a=this.data.subarray(this.index,l);break;case"array":case"nodebuffer":a=this.data.slice(this.index,l)}return this.index=l,this.push({data:a,meta:{percent:this.max?this.index/this.max*100:0}})},e.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(i,e,t){"use strict";function n(r){this.name=r||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}n.prototype={push:function(r){this.emit("data",r)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(r){this.emit("error",r)}return!0},error:function(r){return!this.isFinished&&(this.isPaused?this.generatedError=r:(this.isFinished=!0,this.emit("error",r),this.previous&&this.previous.error(r),this.cleanUp()),!0)},on:function(r,s){return this._listeners[r].push(s),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(r,s){if(this._listeners[r])for(var a=0;a<this._listeners[r].length;a++)this._listeners[r][a].call(this,s)},pipe:function(r){return r.registerPrevious(this)},registerPrevious:function(r){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=r.streamInfo,this.mergeStreamInfo(),this.previous=r;var s=this;return r.on("data",function(a){s.processChunk(a)}),r.on("end",function(){s.end()}),r.on("error",function(a){s.error(a)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var r=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),r=!0),this.previous&&this.previous.resume(),!r},flush:function(){},processChunk:function(r){this.push(r)},withStreamInfo:function(r,s){return this.extraStreamInfo[r]=s,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var r in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,r)&&(this.streamInfo[r]=this.extraStreamInfo[r])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var r="Worker "+this.name;return this.previous?this.previous+" -> "+r:r}},e.exports=n},{}],29:[function(i,e,t){"use strict";var n=i("../utils"),r=i("./ConvertWorker"),s=i("./GenericWorker"),a=i("../base64"),l=i("../support"),h=i("../external"),c=null;if(l.nodestream)try{c=i("../nodejs/NodejsStreamOutputAdapter")}catch{}function p(m,f){return new h.Promise(function(_,v){var x=[],g=m._internalType,A=m._outputType,w=m._mimeType;m.on("data",function(D,I){x.push(D),f&&f(I)}).on("error",function(D){x=[],v(D)}).on("end",function(){try{var D=function(I,P,O){switch(I){case"blob":return n.newBlob(n.transformTo("arraybuffer",P),O);case"base64":return a.encode(P);default:return n.transformTo(I,P)}}(A,function(I,P){var O,H=0,U=null,S=0;for(O=0;O<P.length;O++)S+=P[O].length;switch(I){case"string":return P.join("");case"array":return Array.prototype.concat.apply([],P);case"uint8array":for(U=new Uint8Array(S),O=0;O<P.length;O++)U.set(P[O],H),H+=P[O].length;return U;case"nodebuffer":return Buffer.concat(P);default:throw new Error("concat : unsupported type '"+I+"'")}}(g,x),w);_(D)}catch(I){v(I)}x=[]}).resume()})}function d(m,f,_){var v=f;switch(f){case"blob":case"arraybuffer":v="uint8array";break;case"base64":v="string"}try{this._internalType=v,this._outputType=f,this._mimeType=_,n.checkSupport(v),this._worker=m.pipe(new r(v)),m.lock()}catch(x){this._worker=new s("error"),this._worker.error(x)}}d.prototype={accumulate:function(m){return p(this,m)},on:function(m,f){var _=this;return m==="data"?this._worker.on(m,function(v){f.call(_,v.data,v.meta)}):this._worker.on(m,function(){n.delay(f,arguments,_)}),this},resume:function(){return n.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(m){if(n.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new c(this,{objectMode:this._outputType!=="nodebuffer"},m)}},e.exports=d},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(i,e,t){"use strict";if(t.base64=!0,t.array=!0,t.string=!0,t.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",t.nodebuffer=typeof Buffer<"u",t.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")t.blob=!1;else{var n=new ArrayBuffer(0);try{t.blob=new Blob([n],{type:"application/zip"}).size===0}catch{try{var r=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);r.append(n),t.blob=r.getBlob("application/zip").size===0}catch{t.blob=!1}}}try{t.nodestream=!!i("readable-stream").Readable}catch{t.nodestream=!1}},{"readable-stream":16}],31:[function(i,e,t){"use strict";for(var n=i("./utils"),r=i("./support"),s=i("./nodejsUtils"),a=i("./stream/GenericWorker"),l=new Array(256),h=0;h<256;h++)l[h]=252<=h?6:248<=h?5:240<=h?4:224<=h?3:192<=h?2:1;l[254]=l[254]=1;function c(){a.call(this,"utf-8 decode"),this.leftOver=null}function p(){a.call(this,"utf-8 encode")}t.utf8encode=function(d){return r.nodebuffer?s.newBufferFrom(d,"utf-8"):function(m){var f,_,v,x,g,A=m.length,w=0;for(x=0;x<A;x++)(64512&(_=m.charCodeAt(x)))==55296&&x+1<A&&(64512&(v=m.charCodeAt(x+1)))==56320&&(_=65536+(_-55296<<10)+(v-56320),x++),w+=_<128?1:_<2048?2:_<65536?3:4;for(f=r.uint8array?new Uint8Array(w):new Array(w),x=g=0;g<w;x++)(64512&(_=m.charCodeAt(x)))==55296&&x+1<A&&(64512&(v=m.charCodeAt(x+1)))==56320&&(_=65536+(_-55296<<10)+(v-56320),x++),_<128?f[g++]=_:(_<2048?f[g++]=192|_>>>6:(_<65536?f[g++]=224|_>>>12:(f[g++]=240|_>>>18,f[g++]=128|_>>>12&63),f[g++]=128|_>>>6&63),f[g++]=128|63&_);return f}(d)},t.utf8decode=function(d){return r.nodebuffer?n.transformTo("nodebuffer",d).toString("utf-8"):function(m){var f,_,v,x,g=m.length,A=new Array(2*g);for(f=_=0;f<g;)if((v=m[f++])<128)A[_++]=v;else if(4<(x=l[v]))A[_++]=65533,f+=x-1;else{for(v&=x===2?31:x===3?15:7;1<x&&f<g;)v=v<<6|63&m[f++],x--;1<x?A[_++]=65533:v<65536?A[_++]=v:(v-=65536,A[_++]=55296|v>>10&1023,A[_++]=56320|1023&v)}return A.length!==_&&(A.subarray?A=A.subarray(0,_):A.length=_),n.applyFromCharCode(A)}(d=n.transformTo(r.uint8array?"uint8array":"array",d))},n.inherits(c,a),c.prototype.processChunk=function(d){var m=n.transformTo(r.uint8array?"uint8array":"array",d.data);if(this.leftOver&&this.leftOver.length){if(r.uint8array){var f=m;(m=new Uint8Array(f.length+this.leftOver.length)).set(this.leftOver,0),m.set(f,this.leftOver.length)}else m=this.leftOver.concat(m);this.leftOver=null}var _=function(x,g){var A;for((g=g||x.length)>x.length&&(g=x.length),A=g-1;0<=A&&(192&x[A])==128;)A--;return A<0||A===0?g:A+l[x[A]]>g?A:g}(m),v=m;_!==m.length&&(r.uint8array?(v=m.subarray(0,_),this.leftOver=m.subarray(_,m.length)):(v=m.slice(0,_),this.leftOver=m.slice(_,m.length))),this.push({data:t.utf8decode(v),meta:d.meta})},c.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:t.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},t.Utf8DecodeWorker=c,n.inherits(p,a),p.prototype.processChunk=function(d){this.push({data:t.utf8encode(d.data),meta:d.meta})},t.Utf8EncodeWorker=p},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(i,e,t){"use strict";var n=i("./support"),r=i("./base64"),s=i("./nodejsUtils"),a=i("./external");function l(f){return f}function h(f,_){for(var v=0;v<f.length;++v)_[v]=255&f.charCodeAt(v);return _}i("setimmediate"),t.newBlob=function(f,_){t.checkSupport("blob");try{return new Blob([f],{type:_})}catch{try{var v=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return v.append(f),v.getBlob(_)}catch{throw new Error("Bug : can't construct the Blob.")}}};var c={stringifyByChunk:function(f,_,v){var x=[],g=0,A=f.length;if(A<=v)return String.fromCharCode.apply(null,f);for(;g<A;)_==="array"||_==="nodebuffer"?x.push(String.fromCharCode.apply(null,f.slice(g,Math.min(g+v,A)))):x.push(String.fromCharCode.apply(null,f.subarray(g,Math.min(g+v,A)))),g+=v;return x.join("")},stringifyByChar:function(f){for(var _="",v=0;v<f.length;v++)_+=String.fromCharCode(f[v]);return _},applyCanBeUsed:{uint8array:function(){try{return n.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}}(),nodebuffer:function(){try{return n.nodebuffer&&String.fromCharCode.apply(null,s.allocBuffer(1)).length===1}catch{return!1}}()}};function p(f){var _=65536,v=t.getTypeOf(f),x=!0;if(v==="uint8array"?x=c.applyCanBeUsed.uint8array:v==="nodebuffer"&&(x=c.applyCanBeUsed.nodebuffer),x)for(;1<_;)try{return c.stringifyByChunk(f,v,_)}catch{_=Math.floor(_/2)}return c.stringifyByChar(f)}function d(f,_){for(var v=0;v<f.length;v++)_[v]=f[v];return _}t.applyFromCharCode=p;var m={};m.string={string:l,array:function(f){return h(f,new Array(f.length))},arraybuffer:function(f){return m.string.uint8array(f).buffer},uint8array:function(f){return h(f,new Uint8Array(f.length))},nodebuffer:function(f){return h(f,s.allocBuffer(f.length))}},m.array={string:p,array:l,arraybuffer:function(f){return new Uint8Array(f).buffer},uint8array:function(f){return new Uint8Array(f)},nodebuffer:function(f){return s.newBufferFrom(f)}},m.arraybuffer={string:function(f){return p(new Uint8Array(f))},array:function(f){return d(new Uint8Array(f),new Array(f.byteLength))},arraybuffer:l,uint8array:function(f){return new Uint8Array(f)},nodebuffer:function(f){return s.newBufferFrom(new Uint8Array(f))}},m.uint8array={string:p,array:function(f){return d(f,new Array(f.length))},arraybuffer:function(f){return f.buffer},uint8array:l,nodebuffer:function(f){return s.newBufferFrom(f)}},m.nodebuffer={string:p,array:function(f){return d(f,new Array(f.length))},arraybuffer:function(f){return m.nodebuffer.uint8array(f).buffer},uint8array:function(f){return d(f,new Uint8Array(f.length))},nodebuffer:l},t.transformTo=function(f,_){if(_=_||"",!f)return _;t.checkSupport(f);var v=t.getTypeOf(_);return m[v][f](_)},t.resolve=function(f){for(var _=f.split("/"),v=[],x=0;x<_.length;x++){var g=_[x];g==="."||g===""&&x!==0&&x!==_.length-1||(g===".."?v.pop():v.push(g))}return v.join("/")},t.getTypeOf=function(f){return typeof f=="string"?"string":Object.prototype.toString.call(f)==="[object Array]"?"array":n.nodebuffer&&s.isBuffer(f)?"nodebuffer":n.uint8array&&f instanceof Uint8Array?"uint8array":n.arraybuffer&&f instanceof ArrayBuffer?"arraybuffer":void 0},t.checkSupport=function(f){if(!n[f.toLowerCase()])throw new Error(f+" is not supported by this platform")},t.MAX_VALUE_16BITS=65535,t.MAX_VALUE_32BITS=-1,t.pretty=function(f){var _,v,x="";for(v=0;v<(f||"").length;v++)x+="\\x"+((_=f.charCodeAt(v))<16?"0":"")+_.toString(16).toUpperCase();return x},t.delay=function(f,_,v){setImmediate(function(){f.apply(v||null,_||[])})},t.inherits=function(f,_){function v(){}v.prototype=_.prototype,f.prototype=new v},t.extend=function(){var f,_,v={};for(f=0;f<arguments.length;f++)for(_ in arguments[f])Object.prototype.hasOwnProperty.call(arguments[f],_)&&v[_]===void 0&&(v[_]=arguments[f][_]);return v},t.prepareContent=function(f,_,v,x,g){return a.Promise.resolve(_).then(function(A){return n.blob&&(A instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(A))!==-1)&&typeof FileReader<"u"?new a.Promise(function(w,D){var I=new FileReader;I.onload=function(P){w(P.target.result)},I.onerror=function(P){D(P.target.error)},I.readAsArrayBuffer(A)}):A}).then(function(A){var w=t.getTypeOf(A);return w?(w==="arraybuffer"?A=t.transformTo("uint8array",A):w==="string"&&(g?A=r.decode(A):v&&x!==!0&&(A=function(D){return h(D,n.uint8array?new Uint8Array(D.length):new Array(D.length))}(A))),A):a.Promise.reject(new Error("Can't read the data of '"+f+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(i,e,t){"use strict";var n=i("./reader/readerFor"),r=i("./utils"),s=i("./signature"),a=i("./zipEntry"),l=i("./support");function h(c){this.files=[],this.loadOptions=c}h.prototype={checkSignature:function(c){if(!this.reader.readAndCheckSignature(c)){this.reader.index-=4;var p=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+r.pretty(p)+", expected "+r.pretty(c)+")")}},isSignature:function(c,p){var d=this.reader.index;this.reader.setIndex(c);var m=this.reader.readString(4)===p;return this.reader.setIndex(d),m},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var c=this.reader.readData(this.zipCommentLength),p=l.uint8array?"uint8array":"array",d=r.transformTo(p,c);this.zipComment=this.loadOptions.decodeFileName(d)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var c,p,d,m=this.zip64EndOfCentralSize-44;0<m;)c=this.reader.readInt(2),p=this.reader.readInt(4),d=this.reader.readData(p),this.zip64ExtensibleData[c]={id:c,length:p,value:d}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var c,p;for(c=0;c<this.files.length;c++)p=this.files[c],this.reader.setIndex(p.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),p.readLocalPart(this.reader),p.handleUTF8(),p.processAttributes()},readCentralDir:function(){var c;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(c=new a({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(c);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var c=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(c<0)throw this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(c);var p=c;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===r.MAX_VALUE_16BITS||this.diskWithCentralDirStart===r.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===r.MAX_VALUE_16BITS||this.centralDirRecords===r.MAX_VALUE_16BITS||this.centralDirSize===r.MAX_VALUE_32BITS||this.centralDirOffset===r.MAX_VALUE_32BITS){if(this.zip64=!0,(c=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(c),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var d=this.centralDirOffset+this.centralDirSize;this.zip64&&(d+=20,d+=12+this.zip64EndOfCentralSize);var m=p-d;if(0<m)this.isSignature(p,s.CENTRAL_FILE_HEADER)||(this.reader.zero=m);else if(m<0)throw new Error("Corrupted zip: missing "+Math.abs(m)+" bytes.")},prepareReader:function(c){this.reader=n(c)},load:function(c){this.prepareReader(c),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},e.exports=h},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(i,e,t){"use strict";var n=i("./reader/readerFor"),r=i("./utils"),s=i("./compressedObject"),a=i("./crc32"),l=i("./utf8"),h=i("./compressions"),c=i("./support");function p(d,m){this.options=d,this.loadOptions=m}p.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(d){var m,f;if(d.skip(22),this.fileNameLength=d.readInt(2),f=d.readInt(2),this.fileName=d.readData(this.fileNameLength),d.skip(f),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((m=function(_){for(var v in h)if(Object.prototype.hasOwnProperty.call(h,v)&&h[v].magic===_)return h[v];return null}(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+r.pretty(this.compressionMethod)+" unknown (inner file : "+r.transformTo("string",this.fileName)+")");this.decompressed=new s(this.compressedSize,this.uncompressedSize,this.crc32,m,d.readData(this.compressedSize))},readCentralPart:function(d){this.versionMadeBy=d.readInt(2),d.skip(2),this.bitFlag=d.readInt(2),this.compressionMethod=d.readString(2),this.date=d.readDate(),this.crc32=d.readInt(4),this.compressedSize=d.readInt(4),this.uncompressedSize=d.readInt(4);var m=d.readInt(2);if(this.extraFieldsLength=d.readInt(2),this.fileCommentLength=d.readInt(2),this.diskNumberStart=d.readInt(2),this.internalFileAttributes=d.readInt(2),this.externalFileAttributes=d.readInt(4),this.localHeaderOffset=d.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");d.skip(m),this.readExtraFields(d),this.parseZIP64ExtraField(d),this.fileComment=d.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var d=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),d==0&&(this.dosPermissions=63&this.externalFileAttributes),d==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var d=n(this.extraFields[1].value);this.uncompressedSize===r.MAX_VALUE_32BITS&&(this.uncompressedSize=d.readInt(8)),this.compressedSize===r.MAX_VALUE_32BITS&&(this.compressedSize=d.readInt(8)),this.localHeaderOffset===r.MAX_VALUE_32BITS&&(this.localHeaderOffset=d.readInt(8)),this.diskNumberStart===r.MAX_VALUE_32BITS&&(this.diskNumberStart=d.readInt(4))}},readExtraFields:function(d){var m,f,_,v=d.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});d.index+4<v;)m=d.readInt(2),f=d.readInt(2),_=d.readData(f),this.extraFields[m]={id:m,length:f,value:_};d.setIndex(v)},handleUTF8:function(){var d=c.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=l.utf8decode(this.fileName),this.fileCommentStr=l.utf8decode(this.fileComment);else{var m=this.findExtraFieldUnicodePath();if(m!==null)this.fileNameStr=m;else{var f=r.transformTo(d,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(f)}var _=this.findExtraFieldUnicodeComment();if(_!==null)this.fileCommentStr=_;else{var v=r.transformTo(d,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(v)}}},findExtraFieldUnicodePath:function(){var d=this.extraFields[28789];if(d){var m=n(d.value);return m.readInt(1)!==1||a(this.fileName)!==m.readInt(4)?null:l.utf8decode(m.readData(d.length-5))}return null},findExtraFieldUnicodeComment:function(){var d=this.extraFields[25461];if(d){var m=n(d.value);return m.readInt(1)!==1||a(this.fileComment)!==m.readInt(4)?null:l.utf8decode(m.readData(d.length-5))}return null}},e.exports=p},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(i,e,t){"use strict";function n(m,f,_){this.name=m,this.dir=_.dir,this.date=_.date,this.comment=_.comment,this.unixPermissions=_.unixPermissions,this.dosPermissions=_.dosPermissions,this._data=f,this._dataBinary=_.binary,this.options={compression:_.compression,compressionOptions:_.compressionOptions}}var r=i("./stream/StreamHelper"),s=i("./stream/DataWorker"),a=i("./utf8"),l=i("./compressedObject"),h=i("./stream/GenericWorker");n.prototype={internalStream:function(m){var f=null,_="string";try{if(!m)throw new Error("No output type specified.");var v=(_=m.toLowerCase())==="string"||_==="text";_!=="binarystring"&&_!=="text"||(_="string"),f=this._decompressWorker();var x=!this._dataBinary;x&&!v&&(f=f.pipe(new a.Utf8EncodeWorker)),!x&&v&&(f=f.pipe(new a.Utf8DecodeWorker))}catch(g){(f=new h("error")).error(g)}return new r(f,_,"")},async:function(m,f){return this.internalStream(m).accumulate(f)},nodeStream:function(m,f){return this.internalStream(m||"nodebuffer").toNodejsStream(f)},_compressWorker:function(m,f){if(this._data instanceof l&&this._data.compression.magic===m.magic)return this._data.getCompressedWorker();var _=this._decompressWorker();return this._dataBinary||(_=_.pipe(new a.Utf8EncodeWorker)),l.createWorkerFrom(_,m,f)},_decompressWorker:function(){return this._data instanceof l?this._data.getContentWorker():this._data instanceof h?this._data:new s(this._data)}};for(var c=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],p=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},d=0;d<c.length;d++)n.prototype[c[d]]=p;e.exports=n},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(i,e,t){(function(n){"use strict";var r,s,a=n.MutationObserver||n.WebKitMutationObserver;if(a){var l=0,h=new a(m),c=n.document.createTextNode("");h.observe(c,{characterData:!0}),r=function(){c.data=l=++l%2}}else if(n.setImmediate||n.MessageChannel===void 0)r="document"in n&&"onreadystatechange"in n.document.createElement("script")?function(){var f=n.document.createElement("script");f.onreadystatechange=function(){m(),f.onreadystatechange=null,f.parentNode.removeChild(f),f=null},n.document.documentElement.appendChild(f)}:function(){setTimeout(m,0)};else{var p=new n.MessageChannel;p.port1.onmessage=m,r=function(){p.port2.postMessage(0)}}var d=[];function m(){var f,_;s=!0;for(var v=d.length;v;){for(_=d,d=[],f=-1;++f<v;)_[f]();v=d.length}s=!1}e.exports=function(f){d.push(f)!==1||s||r()}}).call(this,typeof window<"u"?window:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(i,e,t){"use strict";var n=i("immediate");function r(){}var s={},a=["REJECTED"],l=["FULFILLED"],h=["PENDING"];function c(v){if(typeof v!="function")throw new TypeError("resolver must be a function");this.state=h,this.queue=[],this.outcome=void 0,v!==r&&f(this,v)}function p(v,x,g){this.promise=v,typeof x=="function"&&(this.onFulfilled=x,this.callFulfilled=this.otherCallFulfilled),typeof g=="function"&&(this.onRejected=g,this.callRejected=this.otherCallRejected)}function d(v,x,g){n(function(){var A;try{A=x(g)}catch(w){return s.reject(v,w)}A===v?s.reject(v,new TypeError("Cannot resolve promise with itself")):s.resolve(v,A)})}function m(v){var x=v&&v.then;if(v&&(typeof v=="object"||typeof v=="function")&&typeof x=="function")return function(){x.apply(v,arguments)}}function f(v,x){var g=!1;function A(I){g||(g=!0,s.reject(v,I))}function w(I){g||(g=!0,s.resolve(v,I))}var D=_(function(){x(w,A)});D.status==="error"&&A(D.value)}function _(v,x){var g={};try{g.value=v(x),g.status="success"}catch(A){g.status="error",g.value=A}return g}(e.exports=c).prototype.finally=function(v){if(typeof v!="function")return this;var x=this.constructor;return this.then(function(g){return x.resolve(v()).then(function(){return g})},function(g){return x.resolve(v()).then(function(){throw g})})},c.prototype.catch=function(v){return this.then(null,v)},c.prototype.then=function(v,x){if(typeof v!="function"&&this.state===l||typeof x!="function"&&this.state===a)return this;var g=new this.constructor(r);return this.state!==h?d(g,this.state===l?v:x,this.outcome):this.queue.push(new p(g,v,x)),g},p.prototype.callFulfilled=function(v){s.resolve(this.promise,v)},p.prototype.otherCallFulfilled=function(v){d(this.promise,this.onFulfilled,v)},p.prototype.callRejected=function(v){s.reject(this.promise,v)},p.prototype.otherCallRejected=function(v){d(this.promise,this.onRejected,v)},s.resolve=function(v,x){var g=_(m,x);if(g.status==="error")return s.reject(v,g.value);var A=g.value;if(A)f(v,A);else{v.state=l,v.outcome=x;for(var w=-1,D=v.queue.length;++w<D;)v.queue[w].callFulfilled(x)}return v},s.reject=function(v,x){v.state=a,v.outcome=x;for(var g=-1,A=v.queue.length;++g<A;)v.queue[g].callRejected(x);return v},c.resolve=function(v){return v instanceof this?v:s.resolve(new this(r),v)},c.reject=function(v){var x=new this(r);return s.reject(x,v)},c.all=function(v){var x=this;if(Object.prototype.toString.call(v)!=="[object Array]")return this.reject(new TypeError("must be an array"));var g=v.length,A=!1;if(!g)return this.resolve([]);for(var w=new Array(g),D=0,I=-1,P=new this(r);++I<g;)O(v[I],I);return P;function O(H,U){x.resolve(H).then(function(S){w[U]=S,++D!==g||A||(A=!0,s.resolve(P,w))},function(S){A||(A=!0,s.reject(P,S))})}},c.race=function(v){var x=this;if(Object.prototype.toString.call(v)!=="[object Array]")return this.reject(new TypeError("must be an array"));var g=v.length,A=!1;if(!g)return this.resolve([]);for(var w=-1,D=new this(r);++w<g;)I=v[w],x.resolve(I).then(function(P){A||(A=!0,s.resolve(D,P))},function(P){A||(A=!0,s.reject(D,P))});var I;return D}},{immediate:36}],38:[function(i,e,t){"use strict";var n={};(0,i("./lib/utils/common").assign)(n,i("./lib/deflate"),i("./lib/inflate"),i("./lib/zlib/constants")),e.exports=n},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(i,e,t){"use strict";var n=i("./zlib/deflate"),r=i("./utils/common"),s=i("./utils/strings"),a=i("./zlib/messages"),l=i("./zlib/zstream"),h=Object.prototype.toString,c=0,p=-1,d=0,m=8;function f(v){if(!(this instanceof f))return new f(v);this.options=r.assign({level:p,method:m,chunkSize:16384,windowBits:15,memLevel:8,strategy:d,to:""},v||{});var x=this.options;x.raw&&0<x.windowBits?x.windowBits=-x.windowBits:x.gzip&&0<x.windowBits&&x.windowBits<16&&(x.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new l,this.strm.avail_out=0;var g=n.deflateInit2(this.strm,x.level,x.method,x.windowBits,x.memLevel,x.strategy);if(g!==c)throw new Error(a[g]);if(x.header&&n.deflateSetHeader(this.strm,x.header),x.dictionary){var A;if(A=typeof x.dictionary=="string"?s.string2buf(x.dictionary):h.call(x.dictionary)==="[object ArrayBuffer]"?new Uint8Array(x.dictionary):x.dictionary,(g=n.deflateSetDictionary(this.strm,A))!==c)throw new Error(a[g]);this._dict_set=!0}}function _(v,x){var g=new f(x);if(g.push(v,!0),g.err)throw g.msg||a[g.err];return g.result}f.prototype.push=function(v,x){var g,A,w=this.strm,D=this.options.chunkSize;if(this.ended)return!1;A=x===~~x?x:x===!0?4:0,typeof v=="string"?w.input=s.string2buf(v):h.call(v)==="[object ArrayBuffer]"?w.input=new Uint8Array(v):w.input=v,w.next_in=0,w.avail_in=w.input.length;do{if(w.avail_out===0&&(w.output=new r.Buf8(D),w.next_out=0,w.avail_out=D),(g=n.deflate(w,A))!==1&&g!==c)return this.onEnd(g),!(this.ended=!0);w.avail_out!==0&&(w.avail_in!==0||A!==4&&A!==2)||(this.options.to==="string"?this.onData(s.buf2binstring(r.shrinkBuf(w.output,w.next_out))):this.onData(r.shrinkBuf(w.output,w.next_out)))}while((0<w.avail_in||w.avail_out===0)&&g!==1);return A===4?(g=n.deflateEnd(this.strm),this.onEnd(g),this.ended=!0,g===c):A!==2||(this.onEnd(c),!(w.avail_out=0))},f.prototype.onData=function(v){this.chunks.push(v)},f.prototype.onEnd=function(v){v===c&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=r.flattenChunks(this.chunks)),this.chunks=[],this.err=v,this.msg=this.strm.msg},t.Deflate=f,t.deflate=_,t.deflateRaw=function(v,x){return(x=x||{}).raw=!0,_(v,x)},t.gzip=function(v,x){return(x=x||{}).gzip=!0,_(v,x)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(i,e,t){"use strict";var n=i("./zlib/inflate"),r=i("./utils/common"),s=i("./utils/strings"),a=i("./zlib/constants"),l=i("./zlib/messages"),h=i("./zlib/zstream"),c=i("./zlib/gzheader"),p=Object.prototype.toString;function d(f){if(!(this instanceof d))return new d(f);this.options=r.assign({chunkSize:16384,windowBits:0,to:""},f||{});var _=this.options;_.raw&&0<=_.windowBits&&_.windowBits<16&&(_.windowBits=-_.windowBits,_.windowBits===0&&(_.windowBits=-15)),!(0<=_.windowBits&&_.windowBits<16)||f&&f.windowBits||(_.windowBits+=32),15<_.windowBits&&_.windowBits<48&&!(15&_.windowBits)&&(_.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new h,this.strm.avail_out=0;var v=n.inflateInit2(this.strm,_.windowBits);if(v!==a.Z_OK)throw new Error(l[v]);this.header=new c,n.inflateGetHeader(this.strm,this.header)}function m(f,_){var v=new d(_);if(v.push(f,!0),v.err)throw v.msg||l[v.err];return v.result}d.prototype.push=function(f,_){var v,x,g,A,w,D,I=this.strm,P=this.options.chunkSize,O=this.options.dictionary,H=!1;if(this.ended)return!1;x=_===~~_?_:_===!0?a.Z_FINISH:a.Z_NO_FLUSH,typeof f=="string"?I.input=s.binstring2buf(f):p.call(f)==="[object ArrayBuffer]"?I.input=new Uint8Array(f):I.input=f,I.next_in=0,I.avail_in=I.input.length;do{if(I.avail_out===0&&(I.output=new r.Buf8(P),I.next_out=0,I.avail_out=P),(v=n.inflate(I,a.Z_NO_FLUSH))===a.Z_NEED_DICT&&O&&(D=typeof O=="string"?s.string2buf(O):p.call(O)==="[object ArrayBuffer]"?new Uint8Array(O):O,v=n.inflateSetDictionary(this.strm,D)),v===a.Z_BUF_ERROR&&H===!0&&(v=a.Z_OK,H=!1),v!==a.Z_STREAM_END&&v!==a.Z_OK)return this.onEnd(v),!(this.ended=!0);I.next_out&&(I.avail_out!==0&&v!==a.Z_STREAM_END&&(I.avail_in!==0||x!==a.Z_FINISH&&x!==a.Z_SYNC_FLUSH)||(this.options.to==="string"?(g=s.utf8border(I.output,I.next_out),A=I.next_out-g,w=s.buf2string(I.output,g),I.next_out=A,I.avail_out=P-A,A&&r.arraySet(I.output,I.output,g,A,0),this.onData(w)):this.onData(r.shrinkBuf(I.output,I.next_out)))),I.avail_in===0&&I.avail_out===0&&(H=!0)}while((0<I.avail_in||I.avail_out===0)&&v!==a.Z_STREAM_END);return v===a.Z_STREAM_END&&(x=a.Z_FINISH),x===a.Z_FINISH?(v=n.inflateEnd(this.strm),this.onEnd(v),this.ended=!0,v===a.Z_OK):x!==a.Z_SYNC_FLUSH||(this.onEnd(a.Z_OK),!(I.avail_out=0))},d.prototype.onData=function(f){this.chunks.push(f)},d.prototype.onEnd=function(f){f===a.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=r.flattenChunks(this.chunks)),this.chunks=[],this.err=f,this.msg=this.strm.msg},t.Inflate=d,t.inflate=m,t.inflateRaw=function(f,_){return(_=_||{}).raw=!0,m(f,_)},t.ungzip=m},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(i,e,t){"use strict";var n=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";t.assign=function(a){for(var l=Array.prototype.slice.call(arguments,1);l.length;){var h=l.shift();if(h){if(typeof h!="object")throw new TypeError(h+"must be non-object");for(var c in h)h.hasOwnProperty(c)&&(a[c]=h[c])}}return a},t.shrinkBuf=function(a,l){return a.length===l?a:a.subarray?a.subarray(0,l):(a.length=l,a)};var r={arraySet:function(a,l,h,c,p){if(l.subarray&&a.subarray)a.set(l.subarray(h,h+c),p);else for(var d=0;d<c;d++)a[p+d]=l[h+d]},flattenChunks:function(a){var l,h,c,p,d,m;for(l=c=0,h=a.length;l<h;l++)c+=a[l].length;for(m=new Uint8Array(c),l=p=0,h=a.length;l<h;l++)d=a[l],m.set(d,p),p+=d.length;return m}},s={arraySet:function(a,l,h,c,p){for(var d=0;d<c;d++)a[p+d]=l[h+d]},flattenChunks:function(a){return[].concat.apply([],a)}};t.setTyped=function(a){a?(t.Buf8=Uint8Array,t.Buf16=Uint16Array,t.Buf32=Int32Array,t.assign(t,r)):(t.Buf8=Array,t.Buf16=Array,t.Buf32=Array,t.assign(t,s))},t.setTyped(n)},{}],42:[function(i,e,t){"use strict";var n=i("./common"),r=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch{r=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{s=!1}for(var a=new n.Buf8(256),l=0;l<256;l++)a[l]=252<=l?6:248<=l?5:240<=l?4:224<=l?3:192<=l?2:1;function h(c,p){if(p<65537&&(c.subarray&&s||!c.subarray&&r))return String.fromCharCode.apply(null,n.shrinkBuf(c,p));for(var d="",m=0;m<p;m++)d+=String.fromCharCode(c[m]);return d}a[254]=a[254]=1,t.string2buf=function(c){var p,d,m,f,_,v=c.length,x=0;for(f=0;f<v;f++)(64512&(d=c.charCodeAt(f)))==55296&&f+1<v&&(64512&(m=c.charCodeAt(f+1)))==56320&&(d=65536+(d-55296<<10)+(m-56320),f++),x+=d<128?1:d<2048?2:d<65536?3:4;for(p=new n.Buf8(x),f=_=0;_<x;f++)(64512&(d=c.charCodeAt(f)))==55296&&f+1<v&&(64512&(m=c.charCodeAt(f+1)))==56320&&(d=65536+(d-55296<<10)+(m-56320),f++),d<128?p[_++]=d:(d<2048?p[_++]=192|d>>>6:(d<65536?p[_++]=224|d>>>12:(p[_++]=240|d>>>18,p[_++]=128|d>>>12&63),p[_++]=128|d>>>6&63),p[_++]=128|63&d);return p},t.buf2binstring=function(c){return h(c,c.length)},t.binstring2buf=function(c){for(var p=new n.Buf8(c.length),d=0,m=p.length;d<m;d++)p[d]=c.charCodeAt(d);return p},t.buf2string=function(c,p){var d,m,f,_,v=p||c.length,x=new Array(2*v);for(d=m=0;d<v;)if((f=c[d++])<128)x[m++]=f;else if(4<(_=a[f]))x[m++]=65533,d+=_-1;else{for(f&=_===2?31:_===3?15:7;1<_&&d<v;)f=f<<6|63&c[d++],_--;1<_?x[m++]=65533:f<65536?x[m++]=f:(f-=65536,x[m++]=55296|f>>10&1023,x[m++]=56320|1023&f)}return h(x,m)},t.utf8border=function(c,p){var d;for((p=p||c.length)>c.length&&(p=c.length),d=p-1;0<=d&&(192&c[d])==128;)d--;return d<0||d===0?p:d+a[c[d]]>p?d:p}},{"./common":41}],43:[function(i,e,t){"use strict";e.exports=function(n,r,s,a){for(var l=65535&n|0,h=n>>>16&65535|0,c=0;s!==0;){for(s-=c=2e3<s?2e3:s;h=h+(l=l+r[a++]|0)|0,--c;);l%=65521,h%=65521}return l|h<<16|0}},{}],44:[function(i,e,t){"use strict";e.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(i,e,t){"use strict";var n=function(){for(var r,s=[],a=0;a<256;a++){r=a;for(var l=0;l<8;l++)r=1&r?3988292384^r>>>1:r>>>1;s[a]=r}return s}();e.exports=function(r,s,a,l){var h=n,c=l+a;r^=-1;for(var p=l;p<c;p++)r=r>>>8^h[255&(r^s[p])];return-1^r}},{}],46:[function(i,e,t){"use strict";var n,r=i("../utils/common"),s=i("./trees"),a=i("./adler32"),l=i("./crc32"),h=i("./messages"),c=0,p=4,d=0,m=-2,f=-1,_=4,v=2,x=8,g=9,A=286,w=30,D=19,I=2*A+1,P=15,O=3,H=258,U=H+O+1,S=42,k=113,b=1,z=2,j=3,G=4;function ee(T,pe){return T.msg=h[pe],pe}function K(T){return(T<<1)-(4<T?9:0)}function oe(T){for(var pe=T.length;0<=--pe;)T[pe]=0}function Y(T){var pe=T.state,te=pe.pending;te>T.avail_out&&(te=T.avail_out),te!==0&&(r.arraySet(T.output,pe.pending_buf,pe.pending_out,te,T.next_out),T.next_out+=te,pe.pending_out+=te,T.total_out+=te,T.avail_out-=te,pe.pending-=te,pe.pending===0&&(pe.pending_out=0))}function q(T,pe){s._tr_flush_block(T,0<=T.block_start?T.block_start:-1,T.strstart-T.block_start,pe),T.block_start=T.strstart,Y(T.strm)}function Ae(T,pe){T.pending_buf[T.pending++]=pe}function Te(T,pe){T.pending_buf[T.pending++]=pe>>>8&255,T.pending_buf[T.pending++]=255&pe}function $(T,pe){var te,E,N=T.max_chain_length,Z=T.strstart,ge=T.prev_length,ce=T.nice_match,re=T.strstart>T.w_size-U?T.strstart-(T.w_size-U):0,me=T.window,Me=T.w_mask,F=T.prev,C=T.strstart+H,ne=me[Z+ge-1],xe=me[Z+ge];T.prev_length>=T.good_match&&(N>>=2),ce>T.lookahead&&(ce=T.lookahead);do if(me[(te=pe)+ge]===xe&&me[te+ge-1]===ne&&me[te]===me[Z]&&me[++te]===me[Z+1]){Z+=2,te++;do;while(me[++Z]===me[++te]&&me[++Z]===me[++te]&&me[++Z]===me[++te]&&me[++Z]===me[++te]&&me[++Z]===me[++te]&&me[++Z]===me[++te]&&me[++Z]===me[++te]&&me[++Z]===me[++te]&&Z<C);if(E=H-(C-Z),Z=C-H,ge<E){if(T.match_start=pe,ce<=(ge=E))break;ne=me[Z+ge-1],xe=me[Z+ge]}}while((pe=F[pe&Me])>re&&--N!=0);return ge<=T.lookahead?ge:T.lookahead}function Ie(T){var pe,te,E,N,Z,ge,ce,re,me,Me,F=T.w_size;do{if(N=T.window_size-T.lookahead-T.strstart,T.strstart>=F+(F-U)){for(r.arraySet(T.window,T.window,F,F,0),T.match_start-=F,T.strstart-=F,T.block_start-=F,pe=te=T.hash_size;E=T.head[--pe],T.head[pe]=F<=E?E-F:0,--te;);for(pe=te=F;E=T.prev[--pe],T.prev[pe]=F<=E?E-F:0,--te;);N+=F}if(T.strm.avail_in===0)break;if(ge=T.strm,ce=T.window,re=T.strstart+T.lookahead,me=N,Me=void 0,Me=ge.avail_in,me<Me&&(Me=me),te=Me===0?0:(ge.avail_in-=Me,r.arraySet(ce,ge.input,ge.next_in,Me,re),ge.state.wrap===1?ge.adler=a(ge.adler,ce,Me,re):ge.state.wrap===2&&(ge.adler=l(ge.adler,ce,Me,re)),ge.next_in+=Me,ge.total_in+=Me,Me),T.lookahead+=te,T.lookahead+T.insert>=O)for(Z=T.strstart-T.insert,T.ins_h=T.window[Z],T.ins_h=(T.ins_h<<T.hash_shift^T.window[Z+1])&T.hash_mask;T.insert&&(T.ins_h=(T.ins_h<<T.hash_shift^T.window[Z+O-1])&T.hash_mask,T.prev[Z&T.w_mask]=T.head[T.ins_h],T.head[T.ins_h]=Z,Z++,T.insert--,!(T.lookahead+T.insert<O)););}while(T.lookahead<U&&T.strm.avail_in!==0)}function ke(T,pe){for(var te,E;;){if(T.lookahead<U){if(Ie(T),T.lookahead<U&&pe===c)return b;if(T.lookahead===0)break}if(te=0,T.lookahead>=O&&(T.ins_h=(T.ins_h<<T.hash_shift^T.window[T.strstart+O-1])&T.hash_mask,te=T.prev[T.strstart&T.w_mask]=T.head[T.ins_h],T.head[T.ins_h]=T.strstart),te!==0&&T.strstart-te<=T.w_size-U&&(T.match_length=$(T,te)),T.match_length>=O)if(E=s._tr_tally(T,T.strstart-T.match_start,T.match_length-O),T.lookahead-=T.match_length,T.match_length<=T.max_lazy_match&&T.lookahead>=O){for(T.match_length--;T.strstart++,T.ins_h=(T.ins_h<<T.hash_shift^T.window[T.strstart+O-1])&T.hash_mask,te=T.prev[T.strstart&T.w_mask]=T.head[T.ins_h],T.head[T.ins_h]=T.strstart,--T.match_length!=0;);T.strstart++}else T.strstart+=T.match_length,T.match_length=0,T.ins_h=T.window[T.strstart],T.ins_h=(T.ins_h<<T.hash_shift^T.window[T.strstart+1])&T.hash_mask;else E=s._tr_tally(T,0,T.window[T.strstart]),T.lookahead--,T.strstart++;if(E&&(q(T,!1),T.strm.avail_out===0))return b}return T.insert=T.strstart<O-1?T.strstart:O-1,pe===p?(q(T,!0),T.strm.avail_out===0?j:G):T.last_lit&&(q(T,!1),T.strm.avail_out===0)?b:z}function se(T,pe){for(var te,E,N;;){if(T.lookahead<U){if(Ie(T),T.lookahead<U&&pe===c)return b;if(T.lookahead===0)break}if(te=0,T.lookahead>=O&&(T.ins_h=(T.ins_h<<T.hash_shift^T.window[T.strstart+O-1])&T.hash_mask,te=T.prev[T.strstart&T.w_mask]=T.head[T.ins_h],T.head[T.ins_h]=T.strstart),T.prev_length=T.match_length,T.prev_match=T.match_start,T.match_length=O-1,te!==0&&T.prev_length<T.max_lazy_match&&T.strstart-te<=T.w_size-U&&(T.match_length=$(T,te),T.match_length<=5&&(T.strategy===1||T.match_length===O&&4096<T.strstart-T.match_start)&&(T.match_length=O-1)),T.prev_length>=O&&T.match_length<=T.prev_length){for(N=T.strstart+T.lookahead-O,E=s._tr_tally(T,T.strstart-1-T.prev_match,T.prev_length-O),T.lookahead-=T.prev_length-1,T.prev_length-=2;++T.strstart<=N&&(T.ins_h=(T.ins_h<<T.hash_shift^T.window[T.strstart+O-1])&T.hash_mask,te=T.prev[T.strstart&T.w_mask]=T.head[T.ins_h],T.head[T.ins_h]=T.strstart),--T.prev_length!=0;);if(T.match_available=0,T.match_length=O-1,T.strstart++,E&&(q(T,!1),T.strm.avail_out===0))return b}else if(T.match_available){if((E=s._tr_tally(T,0,T.window[T.strstart-1]))&&q(T,!1),T.strstart++,T.lookahead--,T.strm.avail_out===0)return b}else T.match_available=1,T.strstart++,T.lookahead--}return T.match_available&&(E=s._tr_tally(T,0,T.window[T.strstart-1]),T.match_available=0),T.insert=T.strstart<O-1?T.strstart:O-1,pe===p?(q(T,!0),T.strm.avail_out===0?j:G):T.last_lit&&(q(T,!1),T.strm.avail_out===0)?b:z}function fe(T,pe,te,E,N){this.good_length=T,this.max_lazy=pe,this.nice_length=te,this.max_chain=E,this.func=N}function Ce(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=x,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new r.Buf16(2*I),this.dyn_dtree=new r.Buf16(2*(2*w+1)),this.bl_tree=new r.Buf16(2*(2*D+1)),oe(this.dyn_ltree),oe(this.dyn_dtree),oe(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new r.Buf16(P+1),this.heap=new r.Buf16(2*A+1),oe(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new r.Buf16(2*A+1),oe(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function $e(T){var pe;return T&&T.state?(T.total_in=T.total_out=0,T.data_type=v,(pe=T.state).pending=0,pe.pending_out=0,pe.wrap<0&&(pe.wrap=-pe.wrap),pe.status=pe.wrap?S:k,T.adler=pe.wrap===2?0:1,pe.last_flush=c,s._tr_init(pe),d):ee(T,m)}function Ye(T){var pe=$e(T);return pe===d&&function(te){te.window_size=2*te.w_size,oe(te.head),te.max_lazy_match=n[te.level].max_lazy,te.good_match=n[te.level].good_length,te.nice_match=n[te.level].nice_length,te.max_chain_length=n[te.level].max_chain,te.strstart=0,te.block_start=0,te.lookahead=0,te.insert=0,te.match_length=te.prev_length=O-1,te.match_available=0,te.ins_h=0}(T.state),pe}function ht(T,pe,te,E,N,Z){if(!T)return m;var ge=1;if(pe===f&&(pe=6),E<0?(ge=0,E=-E):15<E&&(ge=2,E-=16),N<1||g<N||te!==x||E<8||15<E||pe<0||9<pe||Z<0||_<Z)return ee(T,m);E===8&&(E=9);var ce=new Ce;return(T.state=ce).strm=T,ce.wrap=ge,ce.gzhead=null,ce.w_bits=E,ce.w_size=1<<ce.w_bits,ce.w_mask=ce.w_size-1,ce.hash_bits=N+7,ce.hash_size=1<<ce.hash_bits,ce.hash_mask=ce.hash_size-1,ce.hash_shift=~~((ce.hash_bits+O-1)/O),ce.window=new r.Buf8(2*ce.w_size),ce.head=new r.Buf16(ce.hash_size),ce.prev=new r.Buf16(ce.w_size),ce.lit_bufsize=1<<N+6,ce.pending_buf_size=4*ce.lit_bufsize,ce.pending_buf=new r.Buf8(ce.pending_buf_size),ce.d_buf=1*ce.lit_bufsize,ce.l_buf=3*ce.lit_bufsize,ce.level=pe,ce.strategy=Z,ce.method=te,Ye(T)}n=[new fe(0,0,0,0,function(T,pe){var te=65535;for(te>T.pending_buf_size-5&&(te=T.pending_buf_size-5);;){if(T.lookahead<=1){if(Ie(T),T.lookahead===0&&pe===c)return b;if(T.lookahead===0)break}T.strstart+=T.lookahead,T.lookahead=0;var E=T.block_start+te;if((T.strstart===0||T.strstart>=E)&&(T.lookahead=T.strstart-E,T.strstart=E,q(T,!1),T.strm.avail_out===0)||T.strstart-T.block_start>=T.w_size-U&&(q(T,!1),T.strm.avail_out===0))return b}return T.insert=0,pe===p?(q(T,!0),T.strm.avail_out===0?j:G):(T.strstart>T.block_start&&(q(T,!1),T.strm.avail_out),b)}),new fe(4,4,8,4,ke),new fe(4,5,16,8,ke),new fe(4,6,32,32,ke),new fe(4,4,16,16,se),new fe(8,16,32,32,se),new fe(8,16,128,128,se),new fe(8,32,128,256,se),new fe(32,128,258,1024,se),new fe(32,258,258,4096,se)],t.deflateInit=function(T,pe){return ht(T,pe,x,15,8,0)},t.deflateInit2=ht,t.deflateReset=Ye,t.deflateResetKeep=$e,t.deflateSetHeader=function(T,pe){return T&&T.state?T.state.wrap!==2?m:(T.state.gzhead=pe,d):m},t.deflate=function(T,pe){var te,E,N,Z;if(!T||!T.state||5<pe||pe<0)return T?ee(T,m):m;if(E=T.state,!T.output||!T.input&&T.avail_in!==0||E.status===666&&pe!==p)return ee(T,T.avail_out===0?-5:m);if(E.strm=T,te=E.last_flush,E.last_flush=pe,E.status===S)if(E.wrap===2)T.adler=0,Ae(E,31),Ae(E,139),Ae(E,8),E.gzhead?(Ae(E,(E.gzhead.text?1:0)+(E.gzhead.hcrc?2:0)+(E.gzhead.extra?4:0)+(E.gzhead.name?8:0)+(E.gzhead.comment?16:0)),Ae(E,255&E.gzhead.time),Ae(E,E.gzhead.time>>8&255),Ae(E,E.gzhead.time>>16&255),Ae(E,E.gzhead.time>>24&255),Ae(E,E.level===9?2:2<=E.strategy||E.level<2?4:0),Ae(E,255&E.gzhead.os),E.gzhead.extra&&E.gzhead.extra.length&&(Ae(E,255&E.gzhead.extra.length),Ae(E,E.gzhead.extra.length>>8&255)),E.gzhead.hcrc&&(T.adler=l(T.adler,E.pending_buf,E.pending,0)),E.gzindex=0,E.status=69):(Ae(E,0),Ae(E,0),Ae(E,0),Ae(E,0),Ae(E,0),Ae(E,E.level===9?2:2<=E.strategy||E.level<2?4:0),Ae(E,3),E.status=k);else{var ge=x+(E.w_bits-8<<4)<<8;ge|=(2<=E.strategy||E.level<2?0:E.level<6?1:E.level===6?2:3)<<6,E.strstart!==0&&(ge|=32),ge+=31-ge%31,E.status=k,Te(E,ge),E.strstart!==0&&(Te(E,T.adler>>>16),Te(E,65535&T.adler)),T.adler=1}if(E.status===69)if(E.gzhead.extra){for(N=E.pending;E.gzindex<(65535&E.gzhead.extra.length)&&(E.pending!==E.pending_buf_size||(E.gzhead.hcrc&&E.pending>N&&(T.adler=l(T.adler,E.pending_buf,E.pending-N,N)),Y(T),N=E.pending,E.pending!==E.pending_buf_size));)Ae(E,255&E.gzhead.extra[E.gzindex]),E.gzindex++;E.gzhead.hcrc&&E.pending>N&&(T.adler=l(T.adler,E.pending_buf,E.pending-N,N)),E.gzindex===E.gzhead.extra.length&&(E.gzindex=0,E.status=73)}else E.status=73;if(E.status===73)if(E.gzhead.name){N=E.pending;do{if(E.pending===E.pending_buf_size&&(E.gzhead.hcrc&&E.pending>N&&(T.adler=l(T.adler,E.pending_buf,E.pending-N,N)),Y(T),N=E.pending,E.pending===E.pending_buf_size)){Z=1;break}Z=E.gzindex<E.gzhead.name.length?255&E.gzhead.name.charCodeAt(E.gzindex++):0,Ae(E,Z)}while(Z!==0);E.gzhead.hcrc&&E.pending>N&&(T.adler=l(T.adler,E.pending_buf,E.pending-N,N)),Z===0&&(E.gzindex=0,E.status=91)}else E.status=91;if(E.status===91)if(E.gzhead.comment){N=E.pending;do{if(E.pending===E.pending_buf_size&&(E.gzhead.hcrc&&E.pending>N&&(T.adler=l(T.adler,E.pending_buf,E.pending-N,N)),Y(T),N=E.pending,E.pending===E.pending_buf_size)){Z=1;break}Z=E.gzindex<E.gzhead.comment.length?255&E.gzhead.comment.charCodeAt(E.gzindex++):0,Ae(E,Z)}while(Z!==0);E.gzhead.hcrc&&E.pending>N&&(T.adler=l(T.adler,E.pending_buf,E.pending-N,N)),Z===0&&(E.status=103)}else E.status=103;if(E.status===103&&(E.gzhead.hcrc?(E.pending+2>E.pending_buf_size&&Y(T),E.pending+2<=E.pending_buf_size&&(Ae(E,255&T.adler),Ae(E,T.adler>>8&255),T.adler=0,E.status=k)):E.status=k),E.pending!==0){if(Y(T),T.avail_out===0)return E.last_flush=-1,d}else if(T.avail_in===0&&K(pe)<=K(te)&&pe!==p)return ee(T,-5);if(E.status===666&&T.avail_in!==0)return ee(T,-5);if(T.avail_in!==0||E.lookahead!==0||pe!==c&&E.status!==666){var ce=E.strategy===2?function(re,me){for(var Me;;){if(re.lookahead===0&&(Ie(re),re.lookahead===0)){if(me===c)return b;break}if(re.match_length=0,Me=s._tr_tally(re,0,re.window[re.strstart]),re.lookahead--,re.strstart++,Me&&(q(re,!1),re.strm.avail_out===0))return b}return re.insert=0,me===p?(q(re,!0),re.strm.avail_out===0?j:G):re.last_lit&&(q(re,!1),re.strm.avail_out===0)?b:z}(E,pe):E.strategy===3?function(re,me){for(var Me,F,C,ne,xe=re.window;;){if(re.lookahead<=H){if(Ie(re),re.lookahead<=H&&me===c)return b;if(re.lookahead===0)break}if(re.match_length=0,re.lookahead>=O&&0<re.strstart&&(F=xe[C=re.strstart-1])===xe[++C]&&F===xe[++C]&&F===xe[++C]){ne=re.strstart+H;do;while(F===xe[++C]&&F===xe[++C]&&F===xe[++C]&&F===xe[++C]&&F===xe[++C]&&F===xe[++C]&&F===xe[++C]&&F===xe[++C]&&C<ne);re.match_length=H-(ne-C),re.match_length>re.lookahead&&(re.match_length=re.lookahead)}if(re.match_length>=O?(Me=s._tr_tally(re,1,re.match_length-O),re.lookahead-=re.match_length,re.strstart+=re.match_length,re.match_length=0):(Me=s._tr_tally(re,0,re.window[re.strstart]),re.lookahead--,re.strstart++),Me&&(q(re,!1),re.strm.avail_out===0))return b}return re.insert=0,me===p?(q(re,!0),re.strm.avail_out===0?j:G):re.last_lit&&(q(re,!1),re.strm.avail_out===0)?b:z}(E,pe):n[E.level].func(E,pe);if(ce!==j&&ce!==G||(E.status=666),ce===b||ce===j)return T.avail_out===0&&(E.last_flush=-1),d;if(ce===z&&(pe===1?s._tr_align(E):pe!==5&&(s._tr_stored_block(E,0,0,!1),pe===3&&(oe(E.head),E.lookahead===0&&(E.strstart=0,E.block_start=0,E.insert=0))),Y(T),T.avail_out===0))return E.last_flush=-1,d}return pe!==p?d:E.wrap<=0?1:(E.wrap===2?(Ae(E,255&T.adler),Ae(E,T.adler>>8&255),Ae(E,T.adler>>16&255),Ae(E,T.adler>>24&255),Ae(E,255&T.total_in),Ae(E,T.total_in>>8&255),Ae(E,T.total_in>>16&255),Ae(E,T.total_in>>24&255)):(Te(E,T.adler>>>16),Te(E,65535&T.adler)),Y(T),0<E.wrap&&(E.wrap=-E.wrap),E.pending!==0?d:1)},t.deflateEnd=function(T){var pe;return T&&T.state?(pe=T.state.status)!==S&&pe!==69&&pe!==73&&pe!==91&&pe!==103&&pe!==k&&pe!==666?ee(T,m):(T.state=null,pe===k?ee(T,-3):d):m},t.deflateSetDictionary=function(T,pe){var te,E,N,Z,ge,ce,re,me,Me=pe.length;if(!T||!T.state||(Z=(te=T.state).wrap)===2||Z===1&&te.status!==S||te.lookahead)return m;for(Z===1&&(T.adler=a(T.adler,pe,Me,0)),te.wrap=0,Me>=te.w_size&&(Z===0&&(oe(te.head),te.strstart=0,te.block_start=0,te.insert=0),me=new r.Buf8(te.w_size),r.arraySet(me,pe,Me-te.w_size,te.w_size,0),pe=me,Me=te.w_size),ge=T.avail_in,ce=T.next_in,re=T.input,T.avail_in=Me,T.next_in=0,T.input=pe,Ie(te);te.lookahead>=O;){for(E=te.strstart,N=te.lookahead-(O-1);te.ins_h=(te.ins_h<<te.hash_shift^te.window[E+O-1])&te.hash_mask,te.prev[E&te.w_mask]=te.head[te.ins_h],te.head[te.ins_h]=E,E++,--N;);te.strstart=E,te.lookahead=O-1,Ie(te)}return te.strstart+=te.lookahead,te.block_start=te.strstart,te.insert=te.lookahead,te.lookahead=0,te.match_length=te.prev_length=O-1,te.match_available=0,T.next_in=ce,T.input=re,T.avail_in=ge,te.wrap=Z,d},t.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(i,e,t){"use strict";e.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(i,e,t){"use strict";e.exports=function(n,r){var s,a,l,h,c,p,d,m,f,_,v,x,g,A,w,D,I,P,O,H,U,S,k,b,z;s=n.state,a=n.next_in,b=n.input,l=a+(n.avail_in-5),h=n.next_out,z=n.output,c=h-(r-n.avail_out),p=h+(n.avail_out-257),d=s.dmax,m=s.wsize,f=s.whave,_=s.wnext,v=s.window,x=s.hold,g=s.bits,A=s.lencode,w=s.distcode,D=(1<<s.lenbits)-1,I=(1<<s.distbits)-1;e:do{g<15&&(x+=b[a++]<<g,g+=8,x+=b[a++]<<g,g+=8),P=A[x&D];t:for(;;){if(x>>>=O=P>>>24,g-=O,(O=P>>>16&255)===0)z[h++]=65535&P;else{if(!(16&O)){if(!(64&O)){P=A[(65535&P)+(x&(1<<O)-1)];continue t}if(32&O){s.mode=12;break e}n.msg="invalid literal/length code",s.mode=30;break e}H=65535&P,(O&=15)&&(g<O&&(x+=b[a++]<<g,g+=8),H+=x&(1<<O)-1,x>>>=O,g-=O),g<15&&(x+=b[a++]<<g,g+=8,x+=b[a++]<<g,g+=8),P=w[x&I];n:for(;;){if(x>>>=O=P>>>24,g-=O,!(16&(O=P>>>16&255))){if(!(64&O)){P=w[(65535&P)+(x&(1<<O)-1)];continue n}n.msg="invalid distance code",s.mode=30;break e}if(U=65535&P,g<(O&=15)&&(x+=b[a++]<<g,(g+=8)<O&&(x+=b[a++]<<g,g+=8)),d<(U+=x&(1<<O)-1)){n.msg="invalid distance too far back",s.mode=30;break e}if(x>>>=O,g-=O,(O=h-c)<U){if(f<(O=U-O)&&s.sane){n.msg="invalid distance too far back",s.mode=30;break e}if(k=v,(S=0)===_){if(S+=m-O,O<H){for(H-=O;z[h++]=v[S++],--O;);S=h-U,k=z}}else if(_<O){if(S+=m+_-O,(O-=_)<H){for(H-=O;z[h++]=v[S++],--O;);if(S=0,_<H){for(H-=O=_;z[h++]=v[S++],--O;);S=h-U,k=z}}}else if(S+=_-O,O<H){for(H-=O;z[h++]=v[S++],--O;);S=h-U,k=z}for(;2<H;)z[h++]=k[S++],z[h++]=k[S++],z[h++]=k[S++],H-=3;H&&(z[h++]=k[S++],1<H&&(z[h++]=k[S++]))}else{for(S=h-U;z[h++]=z[S++],z[h++]=z[S++],z[h++]=z[S++],2<(H-=3););H&&(z[h++]=z[S++],1<H&&(z[h++]=z[S++]))}break}}break}}while(a<l&&h<p);a-=H=g>>3,x&=(1<<(g-=H<<3))-1,n.next_in=a,n.next_out=h,n.avail_in=a<l?l-a+5:5-(a-l),n.avail_out=h<p?p-h+257:257-(h-p),s.hold=x,s.bits=g}},{}],49:[function(i,e,t){"use strict";var n=i("../utils/common"),r=i("./adler32"),s=i("./crc32"),a=i("./inffast"),l=i("./inftrees"),h=1,c=2,p=0,d=-2,m=1,f=852,_=592;function v(S){return(S>>>24&255)+(S>>>8&65280)+((65280&S)<<8)+((255&S)<<24)}function x(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new n.Buf16(320),this.work=new n.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function g(S){var k;return S&&S.state?(k=S.state,S.total_in=S.total_out=k.total=0,S.msg="",k.wrap&&(S.adler=1&k.wrap),k.mode=m,k.last=0,k.havedict=0,k.dmax=32768,k.head=null,k.hold=0,k.bits=0,k.lencode=k.lendyn=new n.Buf32(f),k.distcode=k.distdyn=new n.Buf32(_),k.sane=1,k.back=-1,p):d}function A(S){var k;return S&&S.state?((k=S.state).wsize=0,k.whave=0,k.wnext=0,g(S)):d}function w(S,k){var b,z;return S&&S.state?(z=S.state,k<0?(b=0,k=-k):(b=1+(k>>4),k<48&&(k&=15)),k&&(k<8||15<k)?d:(z.window!==null&&z.wbits!==k&&(z.window=null),z.wrap=b,z.wbits=k,A(S))):d}function D(S,k){var b,z;return S?(z=new x,(S.state=z).window=null,(b=w(S,k))!==p&&(S.state=null),b):d}var I,P,O=!0;function H(S){if(O){var k;for(I=new n.Buf32(512),P=new n.Buf32(32),k=0;k<144;)S.lens[k++]=8;for(;k<256;)S.lens[k++]=9;for(;k<280;)S.lens[k++]=7;for(;k<288;)S.lens[k++]=8;for(l(h,S.lens,0,288,I,0,S.work,{bits:9}),k=0;k<32;)S.lens[k++]=5;l(c,S.lens,0,32,P,0,S.work,{bits:5}),O=!1}S.lencode=I,S.lenbits=9,S.distcode=P,S.distbits=5}function U(S,k,b,z){var j,G=S.state;return G.window===null&&(G.wsize=1<<G.wbits,G.wnext=0,G.whave=0,G.window=new n.Buf8(G.wsize)),z>=G.wsize?(n.arraySet(G.window,k,b-G.wsize,G.wsize,0),G.wnext=0,G.whave=G.wsize):(z<(j=G.wsize-G.wnext)&&(j=z),n.arraySet(G.window,k,b-z,j,G.wnext),(z-=j)?(n.arraySet(G.window,k,b-z,z,0),G.wnext=z,G.whave=G.wsize):(G.wnext+=j,G.wnext===G.wsize&&(G.wnext=0),G.whave<G.wsize&&(G.whave+=j))),0}t.inflateReset=A,t.inflateReset2=w,t.inflateResetKeep=g,t.inflateInit=function(S){return D(S,15)},t.inflateInit2=D,t.inflate=function(S,k){var b,z,j,G,ee,K,oe,Y,q,Ae,Te,$,Ie,ke,se,fe,Ce,$e,Ye,ht,T,pe,te,E,N=0,Z=new n.Buf8(4),ge=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!S||!S.state||!S.output||!S.input&&S.avail_in!==0)return d;(b=S.state).mode===12&&(b.mode=13),ee=S.next_out,j=S.output,oe=S.avail_out,G=S.next_in,z=S.input,K=S.avail_in,Y=b.hold,q=b.bits,Ae=K,Te=oe,pe=p;e:for(;;)switch(b.mode){case m:if(b.wrap===0){b.mode=13;break}for(;q<16;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}if(2&b.wrap&&Y===35615){Z[b.check=0]=255&Y,Z[1]=Y>>>8&255,b.check=s(b.check,Z,2,0),q=Y=0,b.mode=2;break}if(b.flags=0,b.head&&(b.head.done=!1),!(1&b.wrap)||(((255&Y)<<8)+(Y>>8))%31){S.msg="incorrect header check",b.mode=30;break}if((15&Y)!=8){S.msg="unknown compression method",b.mode=30;break}if(q-=4,T=8+(15&(Y>>>=4)),b.wbits===0)b.wbits=T;else if(T>b.wbits){S.msg="invalid window size",b.mode=30;break}b.dmax=1<<T,S.adler=b.check=1,b.mode=512&Y?10:12,q=Y=0;break;case 2:for(;q<16;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}if(b.flags=Y,(255&b.flags)!=8){S.msg="unknown compression method",b.mode=30;break}if(57344&b.flags){S.msg="unknown header flags set",b.mode=30;break}b.head&&(b.head.text=Y>>8&1),512&b.flags&&(Z[0]=255&Y,Z[1]=Y>>>8&255,b.check=s(b.check,Z,2,0)),q=Y=0,b.mode=3;case 3:for(;q<32;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}b.head&&(b.head.time=Y),512&b.flags&&(Z[0]=255&Y,Z[1]=Y>>>8&255,Z[2]=Y>>>16&255,Z[3]=Y>>>24&255,b.check=s(b.check,Z,4,0)),q=Y=0,b.mode=4;case 4:for(;q<16;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}b.head&&(b.head.xflags=255&Y,b.head.os=Y>>8),512&b.flags&&(Z[0]=255&Y,Z[1]=Y>>>8&255,b.check=s(b.check,Z,2,0)),q=Y=0,b.mode=5;case 5:if(1024&b.flags){for(;q<16;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}b.length=Y,b.head&&(b.head.extra_len=Y),512&b.flags&&(Z[0]=255&Y,Z[1]=Y>>>8&255,b.check=s(b.check,Z,2,0)),q=Y=0}else b.head&&(b.head.extra=null);b.mode=6;case 6:if(1024&b.flags&&(K<($=b.length)&&($=K),$&&(b.head&&(T=b.head.extra_len-b.length,b.head.extra||(b.head.extra=new Array(b.head.extra_len)),n.arraySet(b.head.extra,z,G,$,T)),512&b.flags&&(b.check=s(b.check,z,$,G)),K-=$,G+=$,b.length-=$),b.length))break e;b.length=0,b.mode=7;case 7:if(2048&b.flags){if(K===0)break e;for($=0;T=z[G+$++],b.head&&T&&b.length<65536&&(b.head.name+=String.fromCharCode(T)),T&&$<K;);if(512&b.flags&&(b.check=s(b.check,z,$,G)),K-=$,G+=$,T)break e}else b.head&&(b.head.name=null);b.length=0,b.mode=8;case 8:if(4096&b.flags){if(K===0)break e;for($=0;T=z[G+$++],b.head&&T&&b.length<65536&&(b.head.comment+=String.fromCharCode(T)),T&&$<K;);if(512&b.flags&&(b.check=s(b.check,z,$,G)),K-=$,G+=$,T)break e}else b.head&&(b.head.comment=null);b.mode=9;case 9:if(512&b.flags){for(;q<16;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}if(Y!==(65535&b.check)){S.msg="header crc mismatch",b.mode=30;break}q=Y=0}b.head&&(b.head.hcrc=b.flags>>9&1,b.head.done=!0),S.adler=b.check=0,b.mode=12;break;case 10:for(;q<32;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}S.adler=b.check=v(Y),q=Y=0,b.mode=11;case 11:if(b.havedict===0)return S.next_out=ee,S.avail_out=oe,S.next_in=G,S.avail_in=K,b.hold=Y,b.bits=q,2;S.adler=b.check=1,b.mode=12;case 12:if(k===5||k===6)break e;case 13:if(b.last){Y>>>=7&q,q-=7&q,b.mode=27;break}for(;q<3;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}switch(b.last=1&Y,q-=1,3&(Y>>>=1)){case 0:b.mode=14;break;case 1:if(H(b),b.mode=20,k!==6)break;Y>>>=2,q-=2;break e;case 2:b.mode=17;break;case 3:S.msg="invalid block type",b.mode=30}Y>>>=2,q-=2;break;case 14:for(Y>>>=7&q,q-=7&q;q<32;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}if((65535&Y)!=(Y>>>16^65535)){S.msg="invalid stored block lengths",b.mode=30;break}if(b.length=65535&Y,q=Y=0,b.mode=15,k===6)break e;case 15:b.mode=16;case 16:if($=b.length){if(K<$&&($=K),oe<$&&($=oe),$===0)break e;n.arraySet(j,z,G,$,ee),K-=$,G+=$,oe-=$,ee+=$,b.length-=$;break}b.mode=12;break;case 17:for(;q<14;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}if(b.nlen=257+(31&Y),Y>>>=5,q-=5,b.ndist=1+(31&Y),Y>>>=5,q-=5,b.ncode=4+(15&Y),Y>>>=4,q-=4,286<b.nlen||30<b.ndist){S.msg="too many length or distance symbols",b.mode=30;break}b.have=0,b.mode=18;case 18:for(;b.have<b.ncode;){for(;q<3;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}b.lens[ge[b.have++]]=7&Y,Y>>>=3,q-=3}for(;b.have<19;)b.lens[ge[b.have++]]=0;if(b.lencode=b.lendyn,b.lenbits=7,te={bits:b.lenbits},pe=l(0,b.lens,0,19,b.lencode,0,b.work,te),b.lenbits=te.bits,pe){S.msg="invalid code lengths set",b.mode=30;break}b.have=0,b.mode=19;case 19:for(;b.have<b.nlen+b.ndist;){for(;fe=(N=b.lencode[Y&(1<<b.lenbits)-1])>>>16&255,Ce=65535&N,!((se=N>>>24)<=q);){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}if(Ce<16)Y>>>=se,q-=se,b.lens[b.have++]=Ce;else{if(Ce===16){for(E=se+2;q<E;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}if(Y>>>=se,q-=se,b.have===0){S.msg="invalid bit length repeat",b.mode=30;break}T=b.lens[b.have-1],$=3+(3&Y),Y>>>=2,q-=2}else if(Ce===17){for(E=se+3;q<E;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}q-=se,T=0,$=3+(7&(Y>>>=se)),Y>>>=3,q-=3}else{for(E=se+7;q<E;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}q-=se,T=0,$=11+(127&(Y>>>=se)),Y>>>=7,q-=7}if(b.have+$>b.nlen+b.ndist){S.msg="invalid bit length repeat",b.mode=30;break}for(;$--;)b.lens[b.have++]=T}}if(b.mode===30)break;if(b.lens[256]===0){S.msg="invalid code -- missing end-of-block",b.mode=30;break}if(b.lenbits=9,te={bits:b.lenbits},pe=l(h,b.lens,0,b.nlen,b.lencode,0,b.work,te),b.lenbits=te.bits,pe){S.msg="invalid literal/lengths set",b.mode=30;break}if(b.distbits=6,b.distcode=b.distdyn,te={bits:b.distbits},pe=l(c,b.lens,b.nlen,b.ndist,b.distcode,0,b.work,te),b.distbits=te.bits,pe){S.msg="invalid distances set",b.mode=30;break}if(b.mode=20,k===6)break e;case 20:b.mode=21;case 21:if(6<=K&&258<=oe){S.next_out=ee,S.avail_out=oe,S.next_in=G,S.avail_in=K,b.hold=Y,b.bits=q,a(S,Te),ee=S.next_out,j=S.output,oe=S.avail_out,G=S.next_in,z=S.input,K=S.avail_in,Y=b.hold,q=b.bits,b.mode===12&&(b.back=-1);break}for(b.back=0;fe=(N=b.lencode[Y&(1<<b.lenbits)-1])>>>16&255,Ce=65535&N,!((se=N>>>24)<=q);){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}if(fe&&!(240&fe)){for($e=se,Ye=fe,ht=Ce;fe=(N=b.lencode[ht+((Y&(1<<$e+Ye)-1)>>$e)])>>>16&255,Ce=65535&N,!($e+(se=N>>>24)<=q);){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}Y>>>=$e,q-=$e,b.back+=$e}if(Y>>>=se,q-=se,b.back+=se,b.length=Ce,fe===0){b.mode=26;break}if(32&fe){b.back=-1,b.mode=12;break}if(64&fe){S.msg="invalid literal/length code",b.mode=30;break}b.extra=15&fe,b.mode=22;case 22:if(b.extra){for(E=b.extra;q<E;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}b.length+=Y&(1<<b.extra)-1,Y>>>=b.extra,q-=b.extra,b.back+=b.extra}b.was=b.length,b.mode=23;case 23:for(;fe=(N=b.distcode[Y&(1<<b.distbits)-1])>>>16&255,Ce=65535&N,!((se=N>>>24)<=q);){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}if(!(240&fe)){for($e=se,Ye=fe,ht=Ce;fe=(N=b.distcode[ht+((Y&(1<<$e+Ye)-1)>>$e)])>>>16&255,Ce=65535&N,!($e+(se=N>>>24)<=q);){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}Y>>>=$e,q-=$e,b.back+=$e}if(Y>>>=se,q-=se,b.back+=se,64&fe){S.msg="invalid distance code",b.mode=30;break}b.offset=Ce,b.extra=15&fe,b.mode=24;case 24:if(b.extra){for(E=b.extra;q<E;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}b.offset+=Y&(1<<b.extra)-1,Y>>>=b.extra,q-=b.extra,b.back+=b.extra}if(b.offset>b.dmax){S.msg="invalid distance too far back",b.mode=30;break}b.mode=25;case 25:if(oe===0)break e;if($=Te-oe,b.offset>$){if(($=b.offset-$)>b.whave&&b.sane){S.msg="invalid distance too far back",b.mode=30;break}Ie=$>b.wnext?($-=b.wnext,b.wsize-$):b.wnext-$,$>b.length&&($=b.length),ke=b.window}else ke=j,Ie=ee-b.offset,$=b.length;for(oe<$&&($=oe),oe-=$,b.length-=$;j[ee++]=ke[Ie++],--$;);b.length===0&&(b.mode=21);break;case 26:if(oe===0)break e;j[ee++]=b.length,oe--,b.mode=21;break;case 27:if(b.wrap){for(;q<32;){if(K===0)break e;K--,Y|=z[G++]<<q,q+=8}if(Te-=oe,S.total_out+=Te,b.total+=Te,Te&&(S.adler=b.check=b.flags?s(b.check,j,Te,ee-Te):r(b.check,j,Te,ee-Te)),Te=oe,(b.flags?Y:v(Y))!==b.check){S.msg="incorrect data check",b.mode=30;break}q=Y=0}b.mode=28;case 28:if(b.wrap&&b.flags){for(;q<32;){if(K===0)break e;K--,Y+=z[G++]<<q,q+=8}if(Y!==(4294967295&b.total)){S.msg="incorrect length check",b.mode=30;break}q=Y=0}b.mode=29;case 29:pe=1;break e;case 30:pe=-3;break e;case 31:return-4;case 32:default:return d}return S.next_out=ee,S.avail_out=oe,S.next_in=G,S.avail_in=K,b.hold=Y,b.bits=q,(b.wsize||Te!==S.avail_out&&b.mode<30&&(b.mode<27||k!==4))&&U(S,S.output,S.next_out,Te-S.avail_out)?(b.mode=31,-4):(Ae-=S.avail_in,Te-=S.avail_out,S.total_in+=Ae,S.total_out+=Te,b.total+=Te,b.wrap&&Te&&(S.adler=b.check=b.flags?s(b.check,j,Te,S.next_out-Te):r(b.check,j,Te,S.next_out-Te)),S.data_type=b.bits+(b.last?64:0)+(b.mode===12?128:0)+(b.mode===20||b.mode===15?256:0),(Ae==0&&Te===0||k===4)&&pe===p&&(pe=-5),pe)},t.inflateEnd=function(S){if(!S||!S.state)return d;var k=S.state;return k.window&&(k.window=null),S.state=null,p},t.inflateGetHeader=function(S,k){var b;return S&&S.state&&2&(b=S.state).wrap?((b.head=k).done=!1,p):d},t.inflateSetDictionary=function(S,k){var b,z=k.length;return S&&S.state?(b=S.state).wrap!==0&&b.mode!==11?d:b.mode===11&&r(1,k,z,0)!==b.check?-3:U(S,k,z,z)?(b.mode=31,-4):(b.havedict=1,p):d},t.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(i,e,t){"use strict";var n=i("../utils/common"),r=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],s=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],a=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],l=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];e.exports=function(h,c,p,d,m,f,_,v){var x,g,A,w,D,I,P,O,H,U=v.bits,S=0,k=0,b=0,z=0,j=0,G=0,ee=0,K=0,oe=0,Y=0,q=null,Ae=0,Te=new n.Buf16(16),$=new n.Buf16(16),Ie=null,ke=0;for(S=0;S<=15;S++)Te[S]=0;for(k=0;k<d;k++)Te[c[p+k]]++;for(j=U,z=15;1<=z&&Te[z]===0;z--);if(z<j&&(j=z),z===0)return m[f++]=20971520,m[f++]=20971520,v.bits=1,0;for(b=1;b<z&&Te[b]===0;b++);for(j<b&&(j=b),S=K=1;S<=15;S++)if(K<<=1,(K-=Te[S])<0)return-1;if(0<K&&(h===0||z!==1))return-1;for($[1]=0,S=1;S<15;S++)$[S+1]=$[S]+Te[S];for(k=0;k<d;k++)c[p+k]!==0&&(_[$[c[p+k]]++]=k);if(I=h===0?(q=Ie=_,19):h===1?(q=r,Ae-=257,Ie=s,ke-=257,256):(q=a,Ie=l,-1),S=b,D=f,ee=k=Y=0,A=-1,w=(oe=1<<(G=j))-1,h===1&&852<oe||h===2&&592<oe)return 1;for(;;){for(P=S-ee,H=_[k]<I?(O=0,_[k]):_[k]>I?(O=Ie[ke+_[k]],q[Ae+_[k]]):(O=96,0),x=1<<S-ee,b=g=1<<G;m[D+(Y>>ee)+(g-=x)]=P<<24|O<<16|H|0,g!==0;);for(x=1<<S-1;Y&x;)x>>=1;if(x!==0?(Y&=x-1,Y+=x):Y=0,k++,--Te[S]==0){if(S===z)break;S=c[p+_[k]]}if(j<S&&(Y&w)!==A){for(ee===0&&(ee=j),D+=b,K=1<<(G=S-ee);G+ee<z&&!((K-=Te[G+ee])<=0);)G++,K<<=1;if(oe+=1<<G,h===1&&852<oe||h===2&&592<oe)return 1;m[A=Y&w]=j<<24|G<<16|D-f|0}}return Y!==0&&(m[D+Y]=S-ee<<24|64<<16|0),v.bits=j,0}},{"../utils/common":41}],51:[function(i,e,t){"use strict";e.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(i,e,t){"use strict";var n=i("../utils/common"),r=0,s=1;function a(N){for(var Z=N.length;0<=--Z;)N[Z]=0}var l=0,h=29,c=256,p=c+1+h,d=30,m=19,f=2*p+1,_=15,v=16,x=7,g=256,A=16,w=17,D=18,I=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],P=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],O=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],H=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],U=new Array(2*(p+2));a(U);var S=new Array(2*d);a(S);var k=new Array(512);a(k);var b=new Array(256);a(b);var z=new Array(h);a(z);var j,G,ee,K=new Array(d);function oe(N,Z,ge,ce,re){this.static_tree=N,this.extra_bits=Z,this.extra_base=ge,this.elems=ce,this.max_length=re,this.has_stree=N&&N.length}function Y(N,Z){this.dyn_tree=N,this.max_code=0,this.stat_desc=Z}function q(N){return N<256?k[N]:k[256+(N>>>7)]}function Ae(N,Z){N.pending_buf[N.pending++]=255&Z,N.pending_buf[N.pending++]=Z>>>8&255}function Te(N,Z,ge){N.bi_valid>v-ge?(N.bi_buf|=Z<<N.bi_valid&65535,Ae(N,N.bi_buf),N.bi_buf=Z>>v-N.bi_valid,N.bi_valid+=ge-v):(N.bi_buf|=Z<<N.bi_valid&65535,N.bi_valid+=ge)}function $(N,Z,ge){Te(N,ge[2*Z],ge[2*Z+1])}function Ie(N,Z){for(var ge=0;ge|=1&N,N>>>=1,ge<<=1,0<--Z;);return ge>>>1}function ke(N,Z,ge){var ce,re,me=new Array(_+1),Me=0;for(ce=1;ce<=_;ce++)me[ce]=Me=Me+ge[ce-1]<<1;for(re=0;re<=Z;re++){var F=N[2*re+1];F!==0&&(N[2*re]=Ie(me[F]++,F))}}function se(N){var Z;for(Z=0;Z<p;Z++)N.dyn_ltree[2*Z]=0;for(Z=0;Z<d;Z++)N.dyn_dtree[2*Z]=0;for(Z=0;Z<m;Z++)N.bl_tree[2*Z]=0;N.dyn_ltree[2*g]=1,N.opt_len=N.static_len=0,N.last_lit=N.matches=0}function fe(N){8<N.bi_valid?Ae(N,N.bi_buf):0<N.bi_valid&&(N.pending_buf[N.pending++]=N.bi_buf),N.bi_buf=0,N.bi_valid=0}function Ce(N,Z,ge,ce){var re=2*Z,me=2*ge;return N[re]<N[me]||N[re]===N[me]&&ce[Z]<=ce[ge]}function $e(N,Z,ge){for(var ce=N.heap[ge],re=ge<<1;re<=N.heap_len&&(re<N.heap_len&&Ce(Z,N.heap[re+1],N.heap[re],N.depth)&&re++,!Ce(Z,ce,N.heap[re],N.depth));)N.heap[ge]=N.heap[re],ge=re,re<<=1;N.heap[ge]=ce}function Ye(N,Z,ge){var ce,re,me,Me,F=0;if(N.last_lit!==0)for(;ce=N.pending_buf[N.d_buf+2*F]<<8|N.pending_buf[N.d_buf+2*F+1],re=N.pending_buf[N.l_buf+F],F++,ce===0?$(N,re,Z):($(N,(me=b[re])+c+1,Z),(Me=I[me])!==0&&Te(N,re-=z[me],Me),$(N,me=q(--ce),ge),(Me=P[me])!==0&&Te(N,ce-=K[me],Me)),F<N.last_lit;);$(N,g,Z)}function ht(N,Z){var ge,ce,re,me=Z.dyn_tree,Me=Z.stat_desc.static_tree,F=Z.stat_desc.has_stree,C=Z.stat_desc.elems,ne=-1;for(N.heap_len=0,N.heap_max=f,ge=0;ge<C;ge++)me[2*ge]!==0?(N.heap[++N.heap_len]=ne=ge,N.depth[ge]=0):me[2*ge+1]=0;for(;N.heap_len<2;)me[2*(re=N.heap[++N.heap_len]=ne<2?++ne:0)]=1,N.depth[re]=0,N.opt_len--,F&&(N.static_len-=Me[2*re+1]);for(Z.max_code=ne,ge=N.heap_len>>1;1<=ge;ge--)$e(N,me,ge);for(re=C;ge=N.heap[1],N.heap[1]=N.heap[N.heap_len--],$e(N,me,1),ce=N.heap[1],N.heap[--N.heap_max]=ge,N.heap[--N.heap_max]=ce,me[2*re]=me[2*ge]+me[2*ce],N.depth[re]=(N.depth[ge]>=N.depth[ce]?N.depth[ge]:N.depth[ce])+1,me[2*ge+1]=me[2*ce+1]=re,N.heap[1]=re++,$e(N,me,1),2<=N.heap_len;);N.heap[--N.heap_max]=N.heap[1],function(xe,Ee){var ue,Be,Ge,je,rt,be,Ne=Ee.dyn_tree,pt=Ee.max_code,lt=Ee.stat_desc.static_tree,Je=Ee.stat_desc.has_stree,dt=Ee.stat_desc.extra_bits,J=Ee.stat_desc.extra_base,ze=Ee.stat_desc.max_length,Oe=0;for(je=0;je<=_;je++)xe.bl_count[je]=0;for(Ne[2*xe.heap[xe.heap_max]+1]=0,ue=xe.heap_max+1;ue<f;ue++)ze<(je=Ne[2*Ne[2*(Be=xe.heap[ue])+1]+1]+1)&&(je=ze,Oe++),Ne[2*Be+1]=je,pt<Be||(xe.bl_count[je]++,rt=0,J<=Be&&(rt=dt[Be-J]),be=Ne[2*Be],xe.opt_len+=be*(je+rt),Je&&(xe.static_len+=be*(lt[2*Be+1]+rt)));if(Oe!==0){do{for(je=ze-1;xe.bl_count[je]===0;)je--;xe.bl_count[je]--,xe.bl_count[je+1]+=2,xe.bl_count[ze]--,Oe-=2}while(0<Oe);for(je=ze;je!==0;je--)for(Be=xe.bl_count[je];Be!==0;)pt<(Ge=xe.heap[--ue])||(Ne[2*Ge+1]!==je&&(xe.opt_len+=(je-Ne[2*Ge+1])*Ne[2*Ge],Ne[2*Ge+1]=je),Be--)}}(N,Z),ke(me,ne,N.bl_count)}function T(N,Z,ge){var ce,re,me=-1,Me=Z[1],F=0,C=7,ne=4;for(Me===0&&(C=138,ne=3),Z[2*(ge+1)+1]=65535,ce=0;ce<=ge;ce++)re=Me,Me=Z[2*(ce+1)+1],++F<C&&re===Me||(F<ne?N.bl_tree[2*re]+=F:re!==0?(re!==me&&N.bl_tree[2*re]++,N.bl_tree[2*A]++):F<=10?N.bl_tree[2*w]++:N.bl_tree[2*D]++,me=re,ne=(F=0)===Me?(C=138,3):re===Me?(C=6,3):(C=7,4))}function pe(N,Z,ge){var ce,re,me=-1,Me=Z[1],F=0,C=7,ne=4;for(Me===0&&(C=138,ne=3),ce=0;ce<=ge;ce++)if(re=Me,Me=Z[2*(ce+1)+1],!(++F<C&&re===Me)){if(F<ne)for(;$(N,re,N.bl_tree),--F!=0;);else re!==0?(re!==me&&($(N,re,N.bl_tree),F--),$(N,A,N.bl_tree),Te(N,F-3,2)):F<=10?($(N,w,N.bl_tree),Te(N,F-3,3)):($(N,D,N.bl_tree),Te(N,F-11,7));me=re,ne=(F=0)===Me?(C=138,3):re===Me?(C=6,3):(C=7,4)}}a(K);var te=!1;function E(N,Z,ge,ce){Te(N,(l<<1)+(ce?1:0),3),function(re,me,Me,F){fe(re),F&&(Ae(re,Me),Ae(re,~Me)),n.arraySet(re.pending_buf,re.window,me,Me,re.pending),re.pending+=Me}(N,Z,ge,!0)}t._tr_init=function(N){te||(function(){var Z,ge,ce,re,me,Me=new Array(_+1);for(re=ce=0;re<h-1;re++)for(z[re]=ce,Z=0;Z<1<<I[re];Z++)b[ce++]=re;for(b[ce-1]=re,re=me=0;re<16;re++)for(K[re]=me,Z=0;Z<1<<P[re];Z++)k[me++]=re;for(me>>=7;re<d;re++)for(K[re]=me<<7,Z=0;Z<1<<P[re]-7;Z++)k[256+me++]=re;for(ge=0;ge<=_;ge++)Me[ge]=0;for(Z=0;Z<=143;)U[2*Z+1]=8,Z++,Me[8]++;for(;Z<=255;)U[2*Z+1]=9,Z++,Me[9]++;for(;Z<=279;)U[2*Z+1]=7,Z++,Me[7]++;for(;Z<=287;)U[2*Z+1]=8,Z++,Me[8]++;for(ke(U,p+1,Me),Z=0;Z<d;Z++)S[2*Z+1]=5,S[2*Z]=Ie(Z,5);j=new oe(U,I,c+1,p,_),G=new oe(S,P,0,d,_),ee=new oe(new Array(0),O,0,m,x)}(),te=!0),N.l_desc=new Y(N.dyn_ltree,j),N.d_desc=new Y(N.dyn_dtree,G),N.bl_desc=new Y(N.bl_tree,ee),N.bi_buf=0,N.bi_valid=0,se(N)},t._tr_stored_block=E,t._tr_flush_block=function(N,Z,ge,ce){var re,me,Me=0;0<N.level?(N.strm.data_type===2&&(N.strm.data_type=function(F){var C,ne=4093624447;for(C=0;C<=31;C++,ne>>>=1)if(1&ne&&F.dyn_ltree[2*C]!==0)return r;if(F.dyn_ltree[18]!==0||F.dyn_ltree[20]!==0||F.dyn_ltree[26]!==0)return s;for(C=32;C<c;C++)if(F.dyn_ltree[2*C]!==0)return s;return r}(N)),ht(N,N.l_desc),ht(N,N.d_desc),Me=function(F){var C;for(T(F,F.dyn_ltree,F.l_desc.max_code),T(F,F.dyn_dtree,F.d_desc.max_code),ht(F,F.bl_desc),C=m-1;3<=C&&F.bl_tree[2*H[C]+1]===0;C--);return F.opt_len+=3*(C+1)+5+5+4,C}(N),re=N.opt_len+3+7>>>3,(me=N.static_len+3+7>>>3)<=re&&(re=me)):re=me=ge+5,ge+4<=re&&Z!==-1?E(N,Z,ge,ce):N.strategy===4||me===re?(Te(N,2+(ce?1:0),3),Ye(N,U,S)):(Te(N,4+(ce?1:0),3),function(F,C,ne,xe){var Ee;for(Te(F,C-257,5),Te(F,ne-1,5),Te(F,xe-4,4),Ee=0;Ee<xe;Ee++)Te(F,F.bl_tree[2*H[Ee]+1],3);pe(F,F.dyn_ltree,C-1),pe(F,F.dyn_dtree,ne-1)}(N,N.l_desc.max_code+1,N.d_desc.max_code+1,Me+1),Ye(N,N.dyn_ltree,N.dyn_dtree)),se(N),ce&&fe(N)},t._tr_tally=function(N,Z,ge){return N.pending_buf[N.d_buf+2*N.last_lit]=Z>>>8&255,N.pending_buf[N.d_buf+2*N.last_lit+1]=255&Z,N.pending_buf[N.l_buf+N.last_lit]=255&ge,N.last_lit++,Z===0?N.dyn_ltree[2*ge]++:(N.matches++,Z--,N.dyn_ltree[2*(b[ge]+c+1)]++,N.dyn_dtree[2*q(Z)]++),N.last_lit===N.lit_bufsize-1},t._tr_align=function(N){Te(N,2,3),$(N,g,U),function(Z){Z.bi_valid===16?(Ae(Z,Z.bi_buf),Z.bi_buf=0,Z.bi_valid=0):8<=Z.bi_valid&&(Z.pending_buf[Z.pending++]=255&Z.bi_buf,Z.bi_buf>>=8,Z.bi_valid-=8)}(N)}},{"../utils/common":41}],53:[function(i,e,t){"use strict";e.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(i,e,t){(function(n){(function(r,s){"use strict";if(!r.setImmediate){var a,l,h,c,p=1,d={},m=!1,f=r.document,_=Object.getPrototypeOf&&Object.getPrototypeOf(r);_=_&&_.setTimeout?_:r,a={}.toString.call(r.process)==="[object process]"?function(A){process.nextTick(function(){x(A)})}:function(){if(r.postMessage&&!r.importScripts){var A=!0,w=r.onmessage;return r.onmessage=function(){A=!1},r.postMessage("","*"),r.onmessage=w,A}}()?(c="setImmediate$"+Math.random()+"$",r.addEventListener?r.addEventListener("message",g,!1):r.attachEvent("onmessage",g),function(A){r.postMessage(c+A,"*")}):r.MessageChannel?((h=new MessageChannel).port1.onmessage=function(A){x(A.data)},function(A){h.port2.postMessage(A)}):f&&"onreadystatechange"in f.createElement("script")?(l=f.documentElement,function(A){var w=f.createElement("script");w.onreadystatechange=function(){x(A),w.onreadystatechange=null,l.removeChild(w),w=null},l.appendChild(w)}):function(A){setTimeout(x,0,A)},_.setImmediate=function(A){typeof A!="function"&&(A=new Function(""+A));for(var w=new Array(arguments.length-1),D=0;D<w.length;D++)w[D]=arguments[D+1];var I={callback:A,args:w};return d[p]=I,a(p),p++},_.clearImmediate=v}function v(A){delete d[A]}function x(A){if(m)setTimeout(x,0,A);else{var w=d[A];if(w){m=!0;try{(function(D){var I=D.callback,P=D.args;switch(P.length){case 0:I();break;case 1:I(P[0]);break;case 2:I(P[0],P[1]);break;case 3:I(P[0],P[1],P[2]);break;default:I.apply(s,P)}})(w)}finally{v(A),m=!1}}}}function g(A){A.source===r&&typeof A.data=="string"&&A.data.indexOf(c)===0&&x(+A.data.slice(c.length))}})(typeof self>"u"?n===void 0?this:n:self)}).call(this,typeof window<"u"?window:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})});var M_={};Tf(M_,{default:()=>S_});var so="181",Gi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Eh=0,Zl=1,Ah=2;var $l=1,Th=2,ai=3,Si=0,Mn=1,Rn=2,oi=0,er=1,jl=2,Jl=3,Kl=4,Ch=5,ki=100,Rh=101,Ih=102,Ph=103,Dh=104,Lh=200,Fh=201,Uh=202,Nh=203,Da=204,La=205,Oh=206,kh=207,Bh=208,zh=209,Vh=210,Hh=211,Gh=212,Wh=213,Xh=214,ao=0,oo=1,lo=2,tr=3,co=4,ho=5,uo=6,fo=7,Ql=0,qh=1,Yh=2,Ei=0,Zh=1,$h=2,jh=3,Jh=4,Kh=5,Qh=6,eu=7;var ec=300,or=301,lr=302,po=303,mo=304,Bs=306,Fa=1e3,ii=1001,Ua=1002,An=1003,tu=1004;var zs=1005;var Nn=1006,go=1007;var Xi=1008;var Qn=1009,tc=1010,nc=1011,jr=1012,xo=1013,qi=1014,li=1015,cr=1016,_o=1017,vo=1018,Jr=1020,ic=35902,rc=35899,sc=1021,ac=1022,Gn=1023,kr=1026,Kr=1027,oc=1028,yo=1029,bo=1030,So=1031;var Mo=1033,Vs=33776,Hs=33777,Gs=33778,Ws=33779,wo=35840,Eo=35841,Ao=35842,To=35843,Co=36196,Ro=37492,Io=37496,Po=37808,Do=37809,Lo=37810,Fo=37811,Uo=37812,No=37813,Oo=37814,ko=37815,Bo=37816,zo=37817,Vo=37818,Ho=37819,Go=37820,Wo=37821,Xo=36492,qo=36494,Yo=36495,Zo=36283,$o=36284,jo=36285,Jo=36286;var gs=2300,Na=2301,Pa=2302,Bl=2400,zl=2401,Vl=2402;var nu=3200,iu=3201;var lc=0,ru=1,Ai="",Un="srgb",nr="srgb-linear",xs="linear",zt="srgb";var Qi=7680;var Hl=519,su=512,au=513,ou=514,cc=515,lu=516,cu=517,hu=518,uu=519,Gl=35044;var hc="300 es",Kn=2e3,_s=2001;function uc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function du(){let i=vs("canvas");return i.style.display="block",i}var Qc={},Br=null;function dc(...i){let e="THREE."+i.shift();Br?Br("log",e,...i):console.log(e,...i)}function yt(...i){let e="THREE."+i.shift();Br?Br("warn",e,...i):console.warn(e,...i)}function It(...i){let e="THREE."+i.shift();Br?Br("error",e,...i):console.error(e,...i)}function zr(...i){let e=i.join(" ");e in Qc||(Qc[e]=!0,yt(...i))}function fu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eh=1234567,Nr=Math.PI/180,Vr=180/Math.PI;function Qr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function fc(i,e){return(i%e+e)%e}function Rf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function If(i,e,t){return i!==e?(t-i)/(e-i):0}function ms(i,e,t){return(1-t)*i+t*e}function Pf(i,e,t,n){return ms(i,e,1-Math.exp(-t*n))}function Df(i,e=1){return e-Math.abs(fc(i,e*2)-e)}function Lf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ff(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Uf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nf(i,e){return i+Math.random()*(e-i)}function Of(i){return i*(.5-Math.random())}function kf(i){i!==void 0&&(eh=i);let e=eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bf(i){return i*Nr}function zf(i){return i*Vr}function Vf(i){return(i&i-1)===0&&i!==0}function Hf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wf(i,e,t,n,r){let s=Math.cos,a=Math.sin,l=s(t/2),h=a(t/2),c=s((e+n)/2),p=a((e+n)/2),d=s((e-n)/2),m=a((e-n)/2),f=s((n-e)/2),_=a((n-e)/2);switch(r){case"XYX":i.set(l*p,h*d,h*m,l*c);break;case"YZY":i.set(h*m,l*p,h*d,l*c);break;case"ZXZ":i.set(h*d,h*m,l*p,l*c);break;case"XZX":i.set(l*p,h*_,h*f,l*c);break;case"YXY":i.set(h*f,l*p,h*_,l*c);break;case"ZYZ":i.set(h*_,h*f,l*p,l*c);break;default:yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ur(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hr={DEG2RAD:Nr,RAD2DEG:Vr,generateUUID:Qr,clamp:Pt,euclideanModulo:fc,mapLinear:Rf,inverseLerp:If,lerp:ms,damp:Pf,pingpong:Df,smoothstep:Lf,smootherstep:Ff,randInt:Uf,randFloat:Nf,randFloatSpread:Of,seededRandom:kf,degToRad:Bf,radToDeg:zf,isPowerOfTwo:Vf,ceilPowerOfTwo:Hf,floorPowerOfTwo:Gf,setQuaternionFromProperEuler:Wf,normalize:bn,denormalize:Ur},bt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,l){let h=n[r+0],c=n[r+1],p=n[r+2],d=n[r+3],m=s[a+0],f=s[a+1],_=s[a+2],v=s[a+3];if(l<=0){e[t+0]=h,e[t+1]=c,e[t+2]=p,e[t+3]=d;return}if(l>=1){e[t+0]=m,e[t+1]=f,e[t+2]=_,e[t+3]=v;return}if(d!==v||h!==m||c!==f||p!==_){let x=h*m+c*f+p*_+d*v;x<0&&(m=-m,f=-f,_=-_,v=-v,x=-x);let g=1-l;if(x<.9995){let A=Math.acos(x),w=Math.sin(A);g=Math.sin(g*A)/w,l=Math.sin(l*A)/w,h=h*g+m*l,c=c*g+f*l,p=p*g+_*l,d=d*g+v*l}else{h=h*g+m*l,c=c*g+f*l,p=p*g+_*l,d=d*g+v*l;let A=1/Math.sqrt(h*h+c*c+p*p+d*d);h*=A,c*=A,p*=A,d*=A}}e[t]=h,e[t+1]=c,e[t+2]=p,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let l=n[r],h=n[r+1],c=n[r+2],p=n[r+3],d=s[a],m=s[a+1],f=s[a+2],_=s[a+3];return e[t]=l*_+p*d+h*f-c*m,e[t+1]=h*_+p*m+c*d-l*f,e[t+2]=c*_+p*f+l*m-h*d,e[t+3]=p*_-l*d-h*m-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,h=Math.sin,c=l(n/2),p=l(r/2),d=l(s/2),m=h(n/2),f=h(r/2),_=h(s/2);switch(a){case"XYZ":this._x=m*p*d+c*f*_,this._y=c*f*d-m*p*_,this._z=c*p*_+m*f*d,this._w=c*p*d-m*f*_;break;case"YXZ":this._x=m*p*d+c*f*_,this._y=c*f*d-m*p*_,this._z=c*p*_-m*f*d,this._w=c*p*d+m*f*_;break;case"ZXY":this._x=m*p*d-c*f*_,this._y=c*f*d+m*p*_,this._z=c*p*_+m*f*d,this._w=c*p*d-m*f*_;break;case"ZYX":this._x=m*p*d-c*f*_,this._y=c*f*d+m*p*_,this._z=c*p*_-m*f*d,this._w=c*p*d+m*f*_;break;case"YZX":this._x=m*p*d+c*f*_,this._y=c*f*d+m*p*_,this._z=c*p*_-m*f*d,this._w=c*p*d-m*f*_;break;case"XZY":this._x=m*p*d-c*f*_,this._y=c*f*d-m*p*_,this._z=c*p*_+m*f*d,this._w=c*p*d+m*f*_;break;default:yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],l=t[5],h=t[9],c=t[2],p=t[6],d=t[10],m=n+l+d;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(p-h)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>l&&n>d){let f=2*Math.sqrt(1+n-l-d);this._w=(p-h)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(l>d){let f=2*Math.sqrt(1+l-n-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(h+p)/f}else{let f=2*Math.sqrt(1+d-n-l);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(h+p)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,l=t._x,h=t._y,c=t._z,p=t._w;return this._x=n*p+a*l+r*c-s*h,this._y=r*p+a*h+s*l-n*c,this._z=s*p+a*c+n*h-r*l,this._w=a*p-n*l-r*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,s=-s,a=-a,l=-l);let h=1-t;if(l<.9995){let c=Math.acos(l),p=Math.sin(c);h=Math.sin(h*c)/p,t=Math.sin(t*c)/p,this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ie=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,l=e.z,h=e.w,c=2*(a*r-l*n),p=2*(l*t-s*r),d=2*(s*n-a*t);return this.x=t+h*c+a*d-l*p,this.y=n+h*p+l*c-s*d,this.z=r+h*d+s*p-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,l=t.y,h=t.z;return this.x=r*h-s*l,this.y=s*a-n*h,this.z=n*l-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ml.copy(this).projectOnVector(e),this.sub(ml)}reflect(e){return this.sub(ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new ie,th=new fn,wt=class i{constructor(e,t,n,r,s,a,l,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,h,c)}set(e,t,n,r,s,a,l,h,c){let p=this.elements;return p[0]=e,p[1]=r,p[2]=l,p[3]=t,p[4]=s,p[5]=h,p[6]=n,p[7]=a,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[3],h=n[6],c=n[1],p=n[4],d=n[7],m=n[2],f=n[5],_=n[8],v=r[0],x=r[3],g=r[6],A=r[1],w=r[4],D=r[7],I=r[2],P=r[5],O=r[8];return s[0]=a*v+l*A+h*I,s[3]=a*x+l*w+h*P,s[6]=a*g+l*D+h*O,s[1]=c*v+p*A+d*I,s[4]=c*x+p*w+d*P,s[7]=c*g+p*D+d*O,s[2]=m*v+f*A+_*I,s[5]=m*x+f*w+_*P,s[8]=m*g+f*D+_*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8];return t*a*p-t*l*c-n*s*p+n*l*h+r*s*c-r*a*h}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=p*a-l*c,m=l*h-p*s,f=c*s-a*h,_=t*d+n*m+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=d*v,e[1]=(r*c-p*n)*v,e[2]=(l*n-r*a)*v,e[3]=m*v,e[4]=(p*t-r*h)*v,e[5]=(r*s-l*t)*v,e[6]=f*v,e[7]=(n*h-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,l){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*a+c*l)+a+e,-r*c,r*h,-r*(-c*a+h*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gl=new wt,nh=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let i={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===zt&&(r.r=bi(r.r),r.g=bi(r.g),r.b=bi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ai?xs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return zr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return zr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nr]:{primaries:e,whitePoint:n,transfer:xs,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}var Ot=Xf();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mr===void 0&&(Mr=vs("canvas")),Mr.width=e.width,Mr.height=e.height;let r=Mr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=bi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qf=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(xl(r[a].image)):s.push(xl(r[a]))}else s=xl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(yt("Texture: Unable to serialize Texture."),{})}var Yf=0,_l=new ie,Tn=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,r=ii,s=Nn,a=Xi,l=Gn,h=Qn,c=i.DEFAULT_ANISOTROPY,p=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Qr(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=h,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){yt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){yt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fa:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fa:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=ec;Tn.DEFAULT_ANISOTROPY=1;var Jt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,h=e.elements,c=h[0],p=h[4],d=h[8],m=h[1],f=h[5],_=h[9],v=h[2],x=h[6],g=h[10];if(Math.abs(p-m)<.01&&Math.abs(d-v)<.01&&Math.abs(_-x)<.01){if(Math.abs(p+m)<.1&&Math.abs(d+v)<.1&&Math.abs(_+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,D=(f+1)/2,I=(g+1)/2,P=(p+m)/4,O=(d+v)/4,H=(_+x)/4;return w>D&&w>I?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=P/n,s=O/n):D>I?D<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(D),n=P/r,s=H/r):I<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),n=O/s,r=H/s),this.set(n,r,s,t),this}let A=Math.sqrt((x-_)*(x-_)+(d-v)*(d-v)+(m-p)*(m-p));return Math.abs(A)<.001&&(A=1),this.x=(x-_)/A,this.y=(d-v)/A,this.z=(m-p)/A,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Tn(r);this.textures=[];let a=n.count;for(let l=0;l<a;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ys=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(s,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),ca.subVectors(this.max,hs),wr.subVectors(e.a,hs),Er.subVectors(e.b,hs),Ar.subVectors(e.c,hs),Di.subVectors(Er,wr),Li.subVectors(Ar,Er),$i.subVectors(wr,Ar);let t=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-$i.z,$i.y,Di.z,0,-Di.x,Li.z,0,-Li.x,$i.z,0,-$i.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-$i.y,$i.x,0];return!vl(t,wr,Er,Ar,ca)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,wr,Er,Ar,ca))?!1:(ha.crossVectors(Di,Li),t=[ha.x,ha.y,ha.z],vl(t,wr,Er,Ar,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],$n=new ie,la=new Cn,wr=new ie,Er=new ie,Ar=new ie,Di=new ie,Li=new ie,$i=new ie,hs=new ie,ca=new ie,ha=new ie,ji=new ie;function vl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ji.fromArray(i,s);let l=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),h=e.dot(ji),c=t.dot(ji),p=n.dot(ji);if(Math.max(-Math.max(h,c,p),Math.min(h,c,p))>l)return!1}return!0}var Zf=new Cn,us=new ie,yl=new ie,ir=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);let t=us.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(us,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(yl)),this.expandByPoint(us.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gi=new ie,bl=new ie,ua=new ie,Fi=new ie,Sl=new ie,da=new ie,Ml=new ie,Bi=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bl.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(bl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ua),l=Fi.dot(this.direction),h=-Fi.dot(ua),c=Fi.lengthSq(),p=Math.abs(1-a*a),d,m,f,_;if(p>0)if(d=a*h-l,m=a*l-h,_=s*p,d>=0)if(m>=-_)if(m<=_){let v=1/p;d*=v,m*=v,f=d*(d+a*m+2*l)+m*(a*d+m+2*h)+c}else m=s,d=Math.max(0,-(a*m+l)),f=-d*d+m*(m+2*h)+c;else m=-s,d=Math.max(0,-(a*m+l)),f=-d*d+m*(m+2*h)+c;else m<=-_?(d=Math.max(0,-(-a*s+l)),m=d>0?-s:Math.min(Math.max(-s,-h),s),f=-d*d+m*(m+2*h)+c):m<=_?(d=0,m=Math.min(Math.max(-s,-h),s),f=m*(m+2*h)+c):(d=Math.max(0,-(a*s+l)),m=d>0?s:Math.min(Math.max(-s,-h),s),f=-d*d+m*(m+2*h)+c);else m=a>0?-s:s,d=Math.max(0,-(a*m+l)),f=-d*d+m*(m+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(bl).addScaledVector(ua,m),f}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),r=gi.dot(gi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,l,h,c=1/this.direction.x,p=1/this.direction.y,d=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),p>=0?(s=(e.min.y-m.y)*p,a=(e.max.y-m.y)*p):(s=(e.max.y-m.y)*p,a=(e.min.y-m.y)*p),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(l=(e.min.z-m.z)*d,h=(e.max.z-m.z)*d):(l=(e.max.z-m.z)*d,h=(e.min.z-m.z)*d),n>h||l>r)||((l>n||n!==n)&&(n=l),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,r,s){Sl.subVectors(t,e),da.subVectors(n,e),Ml.crossVectors(Sl,da);let a=this.direction.dot(Ml),l;if(a>0){if(r)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Fi.subVectors(this.origin,e);let h=l*this.direction.dot(da.crossVectors(Fi,da));if(h<0)return null;let c=l*this.direction.dot(Sl.cross(Fi));if(c<0||h+c>a)return null;let p=-l*Fi.dot(Ml);return p<0?null:this.at(p/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class i{constructor(e,t,n,r,s,a,l,h,c,p,d,m,f,_,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,h,c,p,d,m,f,_,v,x)}set(e,t,n,r,s,a,l,h,c,p,d,m,f,_,v,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=l,g[13]=h,g[2]=c,g[6]=p,g[10]=d,g[14]=m,g[3]=f,g[7]=_,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Tr.setFromMatrixColumn(e,0).length(),s=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(r),c=Math.sin(r),p=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let m=a*p,f=a*d,_=l*p,v=l*d;t[0]=h*p,t[4]=-h*d,t[8]=c,t[1]=f+_*c,t[5]=m-v*c,t[9]=-l*h,t[2]=v-m*c,t[6]=_+f*c,t[10]=a*h}else if(e.order==="YXZ"){let m=h*p,f=h*d,_=c*p,v=c*d;t[0]=m+v*l,t[4]=_*l-f,t[8]=a*c,t[1]=a*d,t[5]=a*p,t[9]=-l,t[2]=f*l-_,t[6]=v+m*l,t[10]=a*h}else if(e.order==="ZXY"){let m=h*p,f=h*d,_=c*p,v=c*d;t[0]=m-v*l,t[4]=-a*d,t[8]=_+f*l,t[1]=f+_*l,t[5]=a*p,t[9]=v-m*l,t[2]=-a*c,t[6]=l,t[10]=a*h}else if(e.order==="ZYX"){let m=a*p,f=a*d,_=l*p,v=l*d;t[0]=h*p,t[4]=_*c-f,t[8]=m*c+v,t[1]=h*d,t[5]=v*c+m,t[9]=f*c-_,t[2]=-c,t[6]=l*h,t[10]=a*h}else if(e.order==="YZX"){let m=a*h,f=a*c,_=l*h,v=l*c;t[0]=h*p,t[4]=v-m*d,t[8]=_*d+f,t[1]=d,t[5]=a*p,t[9]=-l*p,t[2]=-c*p,t[6]=f*d+_,t[10]=m-v*d}else if(e.order==="XZY"){let m=a*h,f=a*c,_=l*h,v=l*c;t[0]=h*p,t[4]=-d,t[8]=c*p,t[1]=m*d+v,t[5]=a*p,t[9]=f*d-_,t[2]=_*d-f,t[6]=l*p,t[10]=v*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($f,e,jf)}lookAt(e,t,n){let r=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ui.crossVectors(n,Ln),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ui.crossVectors(n,Ln)),Ui.normalize(),fa.crossVectors(Ln,Ui),r[0]=Ui.x,r[4]=fa.x,r[8]=Ln.x,r[1]=Ui.y,r[5]=fa.y,r[9]=Ln.y,r[2]=Ui.z,r[6]=fa.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[4],h=n[8],c=n[12],p=n[1],d=n[5],m=n[9],f=n[13],_=n[2],v=n[6],x=n[10],g=n[14],A=n[3],w=n[7],D=n[11],I=n[15],P=r[0],O=r[4],H=r[8],U=r[12],S=r[1],k=r[5],b=r[9],z=r[13],j=r[2],G=r[6],ee=r[10],K=r[14],oe=r[3],Y=r[7],q=r[11],Ae=r[15];return s[0]=a*P+l*S+h*j+c*oe,s[4]=a*O+l*k+h*G+c*Y,s[8]=a*H+l*b+h*ee+c*q,s[12]=a*U+l*z+h*K+c*Ae,s[1]=p*P+d*S+m*j+f*oe,s[5]=p*O+d*k+m*G+f*Y,s[9]=p*H+d*b+m*ee+f*q,s[13]=p*U+d*z+m*K+f*Ae,s[2]=_*P+v*S+x*j+g*oe,s[6]=_*O+v*k+x*G+g*Y,s[10]=_*H+v*b+x*ee+g*q,s[14]=_*U+v*z+x*K+g*Ae,s[3]=A*P+w*S+D*j+I*oe,s[7]=A*O+w*k+D*G+I*Y,s[11]=A*H+w*b+D*ee+I*q,s[15]=A*U+w*z+D*K+I*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],l=e[5],h=e[9],c=e[13],p=e[2],d=e[6],m=e[10],f=e[14],_=e[3],v=e[7],x=e[11],g=e[15];return _*(+s*h*d-r*c*d-s*l*m+n*c*m+r*l*f-n*h*f)+v*(+t*h*f-t*c*m+s*a*m-r*a*f+r*c*p-s*h*p)+x*(+t*c*d-t*l*f-s*a*d+n*a*f+s*l*p-n*c*p)+g*(-r*l*p-t*h*d+t*l*m+r*a*d-n*a*m+n*h*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=e[9],m=e[10],f=e[11],_=e[12],v=e[13],x=e[14],g=e[15],A=d*x*c-v*m*c+v*h*f-l*x*f-d*h*g+l*m*g,w=_*m*c-p*x*c-_*h*f+a*x*f+p*h*g-a*m*g,D=p*v*c-_*d*c+_*l*f-a*v*f-p*l*g+a*d*g,I=_*d*h-p*v*h-_*l*m+a*v*m+p*l*x-a*d*x,P=t*A+n*w+r*D+s*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return e[0]=A*O,e[1]=(v*m*s-d*x*s-v*r*f+n*x*f+d*r*g-n*m*g)*O,e[2]=(l*x*s-v*h*s+v*r*c-n*x*c-l*r*g+n*h*g)*O,e[3]=(d*h*s-l*m*s-d*r*c+n*m*c+l*r*f-n*h*f)*O,e[4]=w*O,e[5]=(p*x*s-_*m*s+_*r*f-t*x*f-p*r*g+t*m*g)*O,e[6]=(_*h*s-a*x*s-_*r*c+t*x*c+a*r*g-t*h*g)*O,e[7]=(a*m*s-p*h*s+p*r*c-t*m*c-a*r*f+t*h*f)*O,e[8]=D*O,e[9]=(_*d*s-p*v*s-_*n*f+t*v*f+p*n*g-t*d*g)*O,e[10]=(a*v*s-_*l*s+_*n*c-t*v*c-a*n*g+t*l*g)*O,e[11]=(p*l*s-a*d*s-p*n*c+t*d*c+a*n*f-t*l*f)*O,e[12]=I*O,e[13]=(p*v*r-_*d*r+_*n*m-t*v*m-p*n*x+t*d*x)*O,e[14]=(_*l*r-a*v*r-_*n*h+t*v*h+a*n*x-t*l*x)*O,e[15]=(a*d*r-p*l*r+p*n*h-t*d*h-a*n*m+t*l*m)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,l=e.y,h=e.z,c=s*a,p=s*l;return this.set(c*a+n,c*l-r*h,c*h+r*l,0,c*l+r*h,p*l+n,p*h-r*a,0,c*h-r*l,p*h+r*a,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,l=t._z,h=t._w,c=s+s,p=a+a,d=l+l,m=s*c,f=s*p,_=s*d,v=a*p,x=a*d,g=l*d,A=h*c,w=h*p,D=h*d,I=n.x,P=n.y,O=n.z;return r[0]=(1-(v+g))*I,r[1]=(f+D)*I,r[2]=(_-w)*I,r[3]=0,r[4]=(f-D)*P,r[5]=(1-(m+g))*P,r[6]=(x+A)*P,r[7]=0,r[8]=(_+w)*O,r[9]=(x-A)*O,r[10]=(1-(m+v))*O,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Tr.set(r[0],r[1],r[2]).length(),a=Tr.set(r[4],r[5],r[6]).length(),l=Tr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],jn.copy(this);let c=1/s,p=1/a,d=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=p,jn.elements[5]*=p,jn.elements[6]*=p,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,t.setFromRotationMatrix(jn),n.x=s,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,a,l=Kn,h=!1){let c=this.elements,p=2*s/(t-e),d=2*s/(n-r),m=(t+e)/(t-e),f=(n+r)/(n-r),_,v;if(h)_=s/(a-s),v=a*s/(a-s);else if(l===Kn)_=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(l===_s)_=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=p,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,l=Kn,h=!1){let c=this.elements,p=2/(t-e),d=2/(n-r),m=-(t+e)/(t-e),f=-(n+r)/(n-r),_,v;if(h)_=1/(a-s),v=a/(a-s);else if(l===Kn)_=-2/(a-s),v=-(a+s)/(a-s);else if(l===_s)_=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=p,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tr=new ie,jn=new Gt,$f=new ie(0,0,0),jf=new ie(1,1,1),Ui=new ie,fa=new ie,Ln=new ie,rh=new Gt,sh=new fn,On=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],l=r[8],h=r[1],c=r[5],p=r[9],d=r[2],m=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-p,f),this._y=0);break;default:yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sh.setFromEuler(this),this.setFromQuaternion(sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jf=0,ah=new ie,Cr=new fn,xi=new Gt,pa=new ie,ds=new ie,Kf=new ie,Qf=new fn,oh=new ie(1,0,0),lh=new ie(0,1,0),ch=new ie(0,0,1),hh={type:"added"},ep={type:"removed"},Rr={type:"childadded",child:null},wl={type:"childremoved",child:null},pn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ie,t=new On,n=new fn,r=new ie(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Gt},normalMatrix:{value:new wt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(lh,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,t){return ah.copy(e).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(lh,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(ds,pa,this.up):xi.lookAt(pa,ds,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(xi),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(It("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,Kf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let c=0,p=h.length;c<p;c++){let d=h[c];s(e.shapes,d)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,c=this.material.length;h<c;h++)l.push(s(e.materials,this.material[h]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];r.animations.push(s(e.animations,h))}}if(t){let l=a(e.geometries),h=a(e.materials),c=a(e.textures),p=a(e.images),d=a(e.shapes),m=a(e.skeletons),f=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(l){let h=[];for(let c in l){let p=l[c];delete p.metadata,h.push(p)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};pn.DEFAULT_UP=new ie(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new ie,_i=new ie,El=new ie,vi=new ie,Ir=new ie,Pr=new ie,uh=new ie,Al=new ie,Tl=new ie,Cl=new ie,Rl=new Jt,Il=new Jt,Pl=new Jt,yi=class i{constructor(e=new ie,t=new ie,n=new ie){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Jn.subVectors(e,t),r.cross(Jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Jn.subVectors(r,t),_i.subVectors(n,t),El.subVectors(e,t);let a=Jn.dot(Jn),l=Jn.dot(_i),h=Jn.dot(El),c=_i.dot(_i),p=_i.dot(El),d=a*c-l*l;if(d===0)return s.set(0,0,0),null;let m=1/d,f=(c*h-l*p)*m,_=(a*p-l*h)*m;return s.set(1-f-_,_,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,r,s,a,l,h){return this.getBarycoord(e,t,n,r,vi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,vi.x),h.addScaledVector(a,vi.y),h.addScaledVector(l,vi.z),h)}static getInterpolatedAttribute(e,t,n,r,s,a){return Rl.setScalar(0),Il.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Rl,s.x),a.addScaledVector(Il,s.y),a.addScaledVector(Pl,s.z),a}static isFrontFacing(e,t,n,r){return Jn.subVectors(n,t),_i.subVectors(e,t),Jn.cross(_i).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Jn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,l;Ir.subVectors(r,n),Pr.subVectors(s,n),Al.subVectors(e,n);let h=Ir.dot(Al),c=Pr.dot(Al);if(h<=0&&c<=0)return t.copy(n);Tl.subVectors(e,r);let p=Ir.dot(Tl),d=Pr.dot(Tl);if(p>=0&&d<=p)return t.copy(r);let m=h*d-p*c;if(m<=0&&h>=0&&p<=0)return a=h/(h-p),t.copy(n).addScaledVector(Ir,a);Cl.subVectors(e,s);let f=Ir.dot(Cl),_=Pr.dot(Cl);if(_>=0&&f<=_)return t.copy(s);let v=f*c-h*_;if(v<=0&&c>=0&&_<=0)return l=c/(c-_),t.copy(n).addScaledVector(Pr,l);let x=p*_-f*d;if(x<=0&&d-p>=0&&f-_>=0)return uh.subVectors(s,r),l=(d-p)/(d-p+(f-_)),t.copy(r).addScaledVector(uh,l);let g=1/(x+v+m);return a=v*g,l=m*g,t.copy(n).addScaledVector(Ir,a).addScaledVector(Pr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var At=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ot.workingColorSpace){if(e=fc(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Dl(a,s,e+1/3),this.g=Dl(a,s,e),this.b=Dl(a,s,e-1/3)}return Ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Un){function n(s){s!==void 0&&parseFloat(s)<1&&yt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:yt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);yt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let n=pu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):yt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Ot.workingToColorSpace(xn.copy(this),e),Math.round(Pt(xn.r*255,0,255))*65536+Math.round(Pt(xn.g*255,0,255))*256+Math.round(Pt(xn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(xn.copy(this),t);let n=xn.r,r=xn.g,s=xn.b,a=Math.max(n,r,s),l=Math.min(n,r,s),h,c,p=(l+a)/2;if(l===a)h=0,c=0;else{let d=a-l;switch(c=p<=.5?d/(a+l):d/(2-a-l),a){case n:h=(r-s)/d+(r<s?6:0);break;case r:h=(s-n)/d+2;break;case s:h=(n-r)/d+4;break}h/=6}return e.h=h,e.s=c,e.l=p,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Un){Ot.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,r=xn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(ma);let n=ms(Ni.h,ma.h,t),r=ms(Ni.s,ma.s,t),s=ms(Ni.l,ma.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new At;At.NAMES=pu;var tp=0,Mi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=er,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=La,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){yt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){yt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let l in s){let h=s[l];delete h.metadata,a.push(h)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wi=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new ie,ga=new bt,np=0,Sn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gl,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ur(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ur(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ur(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ur(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ur(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),r=bn(r,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}};var bs=class extends Sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ss=class extends Sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vt=class extends Sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ip=0,zn=new Gt,Ll=new pn,Dr=new ie,Fn=new Cn,fs=new Cn,cn=new ie,nn=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uc(e)?Ss:bs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new wt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Ll.lookAt(e),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let l=t[s];fs.setFromBufferAttribute(l),this.morphTargetsRelative?(cn.addVectors(Fn.min,fs.min),Fn.expandByPoint(cn),cn.addVectors(Fn.max,fs.max),Fn.expandByPoint(cn)):(Fn.expandByPoint(fs.min),Fn.expandByPoint(fs.max))}Fn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(cn));if(t)for(let s=0,a=t.length;s<a;s++){let l=t[s],h=this.morphTargetsRelative;for(let c=0,p=l.count;c<p;c++)cn.fromBufferAttribute(l,c),h&&(Dr.fromBufferAttribute(e,c),cn.add(Dr)),r=Math.max(r,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),l=[],h=[];for(let H=0;H<n.count;H++)l[H]=new ie,h[H]=new ie;let c=new ie,p=new ie,d=new ie,m=new bt,f=new bt,_=new bt,v=new ie,x=new ie;function g(H,U,S){c.fromBufferAttribute(n,H),p.fromBufferAttribute(n,U),d.fromBufferAttribute(n,S),m.fromBufferAttribute(s,H),f.fromBufferAttribute(s,U),_.fromBufferAttribute(s,S),p.sub(c),d.sub(c),f.sub(m),_.sub(m);let k=1/(f.x*_.y-_.x*f.y);isFinite(k)&&(v.copy(p).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(k),x.copy(d).multiplyScalar(f.x).addScaledVector(p,-_.x).multiplyScalar(k),l[H].add(v),l[U].add(v),l[S].add(v),h[H].add(x),h[U].add(x),h[S].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let H=0,U=A.length;H<U;++H){let S=A[H],k=S.start,b=S.count;for(let z=k,j=k+b;z<j;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let w=new ie,D=new ie,I=new ie,P=new ie;function O(H){I.fromBufferAttribute(r,H),P.copy(I);let U=l[H];w.copy(U),w.sub(I.multiplyScalar(I.dot(U))).normalize(),D.crossVectors(P,U);let k=D.dot(h[H])<0?-1:1;a.setXYZW(H,w.x,w.y,w.z,k)}for(let H=0,U=A.length;H<U;++H){let S=A[H],k=S.start,b=S.count;for(let z=k,j=k+b;z<j;z+=3)O(e.getX(z+0)),O(e.getX(z+1)),O(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);let r=new ie,s=new ie,a=new ie,l=new ie,h=new ie,c=new ie,p=new ie,d=new ie;if(e)for(let m=0,f=e.count;m<f;m+=3){let _=e.getX(m+0),v=e.getX(m+1),x=e.getX(m+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),p.subVectors(a,s),d.subVectors(r,s),p.cross(d),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),l.add(p),h.add(p),c.add(p),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let m=0,f=t.count;m<f;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),p.subVectors(a,s),d.subVectors(r,s),p.cross(d),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(l,h){let c=l.array,p=l.itemSize,d=l.normalized,m=new c.constructor(h.length*p),f=0,_=0;for(let v=0,x=h.length;v<x;v++){l.isInterleavedBufferAttribute?f=h[v]*l.data.stride+l.offset:f=h[v]*p;for(let g=0;g<p;g++)m[_++]=c[f++]}return new Sn(m,p,d)}if(this.index===null)return yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let l in r){let h=r[l],c=e(h,n);t.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let h=[],c=s[l];for(let p=0,d=c.length;p<d;p++){let m=c[p],f=e(m,n);h.push(f)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let r={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],p=[];for(let d=0,m=c.length;d<m;d++){let f=c[d];p.push(f.toJSON(e.data))}p.length>0&&(r[h]=p,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let p=r[c];this.setAttribute(c,p.clone(t))}let s=e.morphAttributes;for(let c in s){let p=[],d=s[c];for(let m=0,f=d.length;m<f;m++)p.push(d[m].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,p=a.length;c<p;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new Gt,Ji=new Bi,xa=new ir,fh=new ie,_a=new ie,va=new ie,ya=new ie,Fl=new ie,ba=new ie,ph=new ie,Sa=new ie,mn=class extends pn{constructor(e=new nn,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(s&&l){ba.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let p=l[h],d=s[h];p!==0&&(Fl.fromBufferAttribute(d,e),a?ba.addScaledVector(Fl,p):ba.addScaledVector(Fl.sub(t),p))}t.add(ba)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),Ji.copy(e.ray).recast(e.near),!(xa.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(xa,fh)===null||Ji.origin.distanceToSquared(fh)>(e.far-e.near)**2))&&(dh.copy(s).invert(),Ji.copy(e.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,l=s.index,h=s.attributes.position,c=s.attributes.uv,p=s.attributes.uv1,d=s.attributes.normal,m=s.groups,f=s.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,v=m.length;_<v;_++){let x=m[_],g=a[x.materialIndex],A=Math.max(x.start,f.start),w=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let D=A,I=w;D<I;D+=3){let P=l.getX(D),O=l.getX(D+1),H=l.getX(D+2);r=Ma(this,g,e,n,c,p,d,P,O,H),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let x=_,g=v;x<g;x+=3){let A=l.getX(x),w=l.getX(x+1),D=l.getX(x+2);r=Ma(this,a,e,n,c,p,d,A,w,D),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(a))for(let _=0,v=m.length;_<v;_++){let x=m[_],g=a[x.materialIndex],A=Math.max(x.start,f.start),w=Math.min(h.count,Math.min(x.start+x.count,f.start+f.count));for(let D=A,I=w;D<I;D+=3){let P=D,O=D+1,H=D+2;r=Ma(this,g,e,n,c,p,d,P,O,H),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let _=Math.max(0,f.start),v=Math.min(h.count,f.start+f.count);for(let x=_,g=v;x<g;x+=3){let A=x,w=x+1,D=x+2;r=Ma(this,a,e,n,c,p,d,A,w,D),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function rp(i,e,t,n,r,s,a,l){let h;if(e.side===Mn?h=n.intersectTriangle(a,s,r,!0,l):h=n.intersectTriangle(r,s,a,e.side===Si,l),h===null)return null;Sa.copy(l),Sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:i}}function Ma(i,e,t,n,r,s,a,l,h,c){i.getVertexPosition(l,_a),i.getVertexPosition(h,va),i.getVertexPosition(c,ya);let p=rp(i,e,t,n,_a,va,ya,ph);if(p){let d=new ie;yi.getBarycoord(ph,_a,va,ya,d),r&&(p.uv=yi.getInterpolatedAttribute(r,l,h,c,d,new bt)),s&&(p.uv1=yi.getInterpolatedAttribute(s,l,h,c,d,new bt)),a&&(p.normal=yi.getInterpolatedAttribute(a,l,h,c,d,new ie),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let m={a:l,b:h,c,normal:new ie,materialIndex:0};yi.getNormal(_a,va,ya,m.normal),p.face=m,p.barycoord=d}return p}var Wr=class i extends nn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let h=[],c=[],p=[],d=[],m=0,f=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(d,2));function _(v,x,g,A,w,D,I,P,O,H,U){let S=D/O,k=I/H,b=D/2,z=I/2,j=P/2,G=O+1,ee=H+1,K=0,oe=0,Y=new ie;for(let q=0;q<ee;q++){let Ae=q*k-z;for(let Te=0;Te<G;Te++){let $=Te*S-b;Y[v]=$*A,Y[x]=Ae*w,Y[g]=j,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[x]=0,Y[g]=P>0?1:-1,p.push(Y.x,Y.y,Y.z),d.push(Te/O),d.push(1-q/H),K+=1}}for(let q=0;q<H;q++)for(let Ae=0;Ae<O;Ae++){let Te=m+Ae+G*q,$=m+Ae+G*(q+1),Ie=m+(Ae+1)+G*(q+1),ke=m+(Ae+1)+G*q;h.push(Te,$,ke),h.push($,Ie,ke),oe+=6}l.addGroup(f,oe,U),f+=oe,m+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=ur(i[t]);for(let r in n)e[r]=n[r]}return e}function sp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var mu={clone:ur,merge:vn},ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ms=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new ie,mh=new bt,gh=new bt,_n=class extends Ms{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,mh,gh),t.subVectors(gh,mh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/h,t-=a.offsetY*n/c,r*=a.width/h,n*=a.height/c}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lr=-90,Fr=1,za=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _n(Lr,Fr,e,t);r.layers=this.layers,this.add(r);let s=new _n(Lr,Fr,e,t);s.layers=this.layers,this.add(s);let a=new _n(Lr,Fr,e,t);a.layers=this.layers,this.add(a);let l=new _n(Lr,Fr,e,t);l.layers=this.layers,this.add(l);let h=new _n(Lr,Fr,e,t);h.layers=this.layers,this.add(h);let c=new _n(Lr,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,l,h]=t;for(let c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,h,c,p]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,l),e.setRenderTarget(n,3,r),e.render(t,h),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,p),e.setRenderTarget(d,m,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ws=class extends Tn{constructor(e=[],t=or,n,r,s,a,l,h,c,p){super(e,t,n,r,s,a,l,h,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Va=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ws(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wr(5,5,5),s=new Hn({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:oi});s.uniforms.tEquirect.value=t;let a=new mn(r,s),l=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Nn),new za(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Vn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,l=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),g=this._getHandJoint(c,v);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let p=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],m=p.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&m>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return l!==null&&(l.visible=r!==null),h!==null&&(h.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Es=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ha=class extends Tn{constructor(e=null,t=1,n=1,r,s,a,l,h,c=An,p=An,d,m){super(null,a,l,h,c,p,r,s,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ul=new ie,cp=new ie,hp=new wt,En=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ul.subVectors(n,t).cross(cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ul),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hp.getNormalMatrix(e),r=this.coplanarPoint(Ul).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new ir,up=new bt(.5,.5),wa=new ie,qr=class{constructor(e=new En,t=new En,n=new En,r=new En,s=new En,a=new En){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let r=this.planes,s=e.elements,a=s[0],l=s[1],h=s[2],c=s[3],p=s[4],d=s[5],m=s[6],f=s[7],_=s[8],v=s[9],x=s[10],g=s[11],A=s[12],w=s[13],D=s[14],I=s[15];if(r[0].setComponents(c-a,f-p,g-_,I-A).normalize(),r[1].setComponents(c+a,f+p,g+_,I+A).normalize(),r[2].setComponents(c+l,f+d,g+v,I+w).normalize(),r[3].setComponents(c-l,f-d,g-v,I-w).normalize(),n)r[4].setComponents(h,m,x,D).normalize(),r[5].setComponents(c-h,f-m,g-x,I-D).normalize();else if(r[4].setComponents(c-h,f-m,g-x,I-D).normalize(),t===Kn)r[5].setComponents(c+h,f+m,g+x,I+D).normalize();else if(t===_s)r[5].setComponents(h,m,x,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=up.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wa.x=r.normal.x>0?e.max.x:e.min.x,wa.y=r.normal.y>0?e.max.y:e.min.y,wa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zi=class extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new ie,Wa=new ie,xh=new Gt,ps=new Bi,Ea=new ir,Nl=new ie,_h=new ie,Xa=class extends pn{constructor(e=new nn,t=new zi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ga.fromBufferAttribute(t,r-1),Wa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ga.distanceTo(Wa);e.setAttribute("lineDistance",new Vt(n,1))}else yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ea.radius+=s,e.ray.intersectsSphere(Ea)===!1)return;xh.copy(r).invert(),ps.copy(e.ray).applyMatrix4(xh);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,c=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){let f=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let v=f,x=_-1;v<x;v+=c){let g=p.getX(v),A=p.getX(v+1),w=Aa(this,e,ps,h,g,A,v);w&&t.push(w)}if(this.isLineLoop){let v=p.getX(_-1),x=p.getX(f),g=Aa(this,e,ps,h,v,x,_-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let v=f,x=_-1;v<x;v+=c){let g=Aa(this,e,ps,h,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Aa(this,e,ps,h,_-1,f,_-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Aa(i,e,t,n,r,s,a){let l=i.geometry.attributes.position;if(Ga.fromBufferAttribute(l,r),Wa.fromBufferAttribute(l,s),t.distanceSqToSegment(Ga,Wa,Nl,_h)>n)return;Nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nl);if(!(c<e.near||c>e.far))return{distance:c,point:_h.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var vh=new ie,yh=new ie,rr=class extends Xa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)vh.fromBufferAttribute(t,r),yh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+vh.distanceTo(yh);e.setAttribute("lineDistance",new Vt(n,1))}else yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var As=class extends Tn{constructor(e,t,n=qi,r,s,a,l=An,h=An,c,p=kr,d=1){if(p!==kr&&p!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:d};super(m,r,s,a,l,h,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ts=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var qa=class i extends nn{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:h};let c=this;r=Math.floor(r),s=Math.floor(s);let p=[],d=[],m=[],f=[],_=0,v=[],x=n/2,g=0;A(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(p),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(f,2));function A(){let D=new ie,I=new ie,P=0,O=(t-e)/n;for(let H=0;H<=s;H++){let U=[],S=H/s,k=S*(t-e)+e;for(let b=0;b<=r;b++){let z=b/r,j=z*h+l,G=Math.sin(j),ee=Math.cos(j);I.x=k*G,I.y=-S*n+x,I.z=k*ee,d.push(I.x,I.y,I.z),D.set(G,O,ee).normalize(),m.push(D.x,D.y,D.z),f.push(z,1-S),U.push(_++)}v.push(U)}for(let H=0;H<r;H++)for(let U=0;U<s;U++){let S=v[U][H],k=v[U+1][H],b=v[U+1][H+1],z=v[U][H+1];(e>0||U!==0)&&(p.push(S,k,z),P+=3),(t>0||U!==s-1)&&(p.push(k,b,z),P+=3)}c.addGroup(g,P,0),g+=P}function w(D){let I=_,P=new bt,O=new ie,H=0,U=D===!0?e:t,S=D===!0?1:-1;for(let b=1;b<=r;b++)d.push(0,x*S,0),m.push(0,S,0),f.push(.5,.5),_++;let k=_;for(let b=0;b<=r;b++){let j=b/r*h+l,G=Math.cos(j),ee=Math.sin(j);O.x=U*ee,O.y=x*S,O.z=U*G,d.push(O.x,O.y,O.z),m.push(0,S,0),P.x=G*.5+.5,P.y=ee*.5*S+.5,f.push(P.x,P.y),_++}for(let b=0;b<r;b++){let z=I+b,j=k+b;D===!0?p.push(j,j+1,z):p.push(j+1,j,z),H+=3}c.addGroup(g,H,D===!0?1:2),g+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class i extends qa{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,l=Math.PI*2){super(0,e,t,n,r,s,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ta=new ie,Ca=new ie,Ol=new ie,Ra=new yi,Yr=class extends nn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Nr*t),a=e.getIndex(),l=e.getAttribute("position"),h=a?a.count:l.count,c=[0,0,0],p=["a","b","c"],d=new Array(3),m={},f=[];for(let _=0;_<h;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:v,b:x,c:g}=Ra;if(v.fromBufferAttribute(l,c[0]),x.fromBufferAttribute(l,c[1]),g.fromBufferAttribute(l,c[2]),Ra.getNormal(Ol),d[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[1]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,d[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let A=0;A<3;A++){let w=(A+1)%3,D=d[A],I=d[w],P=Ra[p[A]],O=Ra[p[w]],H=`${D}_${I}`,U=`${I}_${D}`;U in m&&m[U]?(Ol.dot(m[U].normal)<=s&&(f.push(P.x,P.y,P.z),f.push(O.x,O.y,O.z)),m[U]=null):H in m||(m[H]={index0:c[A],index1:c[w],normal:Ol.clone()})}}for(let _ in m)if(m[_]){let{index0:v,index1:x}=m[_];Ta.fromBufferAttribute(l,v),Ca.fromBufferAttribute(l,x),f.push(Ta.x,Ta.y,Ta.z),f.push(Ca.x,Ca.y,Ca.z)}this.setAttribute("position",new Vt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Rs=class i extends nn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,l=Math.floor(n),h=Math.floor(r),c=l+1,p=h+1,d=e/l,m=t/h,f=[],_=[],v=[],x=[];for(let g=0;g<p;g++){let A=g*m-a;for(let w=0;w<c;w++){let D=w*d-s;_.push(D,-A,0),v.push(0,0,1),x.push(w/l),x.push(1-g/h)}}for(let g=0;g<h;g++)for(let A=0;A<l;A++){let w=A+c*g,D=A+c*(g+1),I=A+1+c*(g+1),P=A+1+c*g;f.push(w,D,P),f.push(D,I,P)}this.setIndex(f),this.setAttribute("position",new Vt(_,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Is=class i extends nn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),c=0,p=[],d=new ie,m=new ie,f=[],_=[],v=[],x=[];for(let g=0;g<=n;g++){let A=[],w=g/n,D=0;g===0&&a===0?D=.5/t:g===n&&h===Math.PI&&(D=-.5/t);for(let I=0;I<=t;I++){let P=I/t;d.x=-e*Math.cos(r+P*s)*Math.sin(a+w*l),d.y=e*Math.cos(a+w*l),d.z=e*Math.sin(r+P*s)*Math.sin(a+w*l),_.push(d.x,d.y,d.z),m.copy(d).normalize(),v.push(m.x,m.y,m.z),x.push(P+D,1-w),A.push(c++)}p.push(A)}for(let g=0;g<n;g++)for(let A=0;A<t;A++){let w=p[g][A+1],D=p[g][A],I=p[g+1][A],P=p[g+1][A+1];(g!==0||a>0)&&f.push(w,D,P),(g!==n-1||h<Math.PI)&&f.push(D,I,P)}this.setIndex(f),this.setAttribute("position",new Vt(_,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ya=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ia(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let l=t[1];e<l&&(n=2,s=l);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$a=class extends sr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,l=r[s],h=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case zl:s=e,l=2*t-n;break;case Vl:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case zl:a=e,h=2*n-t;break;case Vl:a=1,h=n+r[1]-r[0];break;default:a=e-1,h=t}let c=(n-t)*.5,p=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(h-n),this._offsetPrev=s*p,this._offsetNext=a*p}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,p=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,f=this._weightNext,_=(n-t)/(r-t),v=_*_,x=v*_,g=-m*x+2*m*v-m*_,A=(1+m)*x+(-1.5-2*m)*v+(-.5+m)*_+1,w=(-1-f)*x+(1.5+f)*v+.5*_,D=f*x-f*v;for(let I=0;I!==l;++I)s[I]=g*a[p+I]+A*a[c+I]+w*a[h+I]+D*a[d+I];return s}},ja=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,p=(n-t)/(r-t),d=1-p;for(let m=0;m!==l;++m)s[m]=a[c+m]*d+a[h+m]*p;return s}},Ja=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $a(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gs:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return yt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(It("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){It("KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(a!==null&&a>h){It("KeyframeTrack: Out of order keys.",this,l,h,a),e=!1;break}a=h}if(r!==void 0&&dp(r))for(let l=0,h=r.length;l!==h;++l){let c=r[l];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pa,s=e.length-1,a=1;for(let l=1;l<s;++l){let h=!1,c=e[l],p=e[l+1];if(c!==p&&(l!==1||c!==e[0]))if(r)h=!0;else{let d=l*n,m=d-n,f=d+n;for(let _=0;_!==n;++_){let v=t[d+_];if(v!==t[m+_]||v!==t[f+_]){h=!0;break}}}if(h){if(l!==a){e[a]=e[l];let d=l*n,m=a*n;for(let f=0;f!==n;++f)t[m+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let l=s*n,h=a*n,c=0;c!==n;++c)t[h+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Na;var Vi=class extends kn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=gs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends kn{constructor(e,t,n,r){super(e,t,n,r)}};Ka.prototype.ValueTypeName="color";var Qa=class extends kn{constructor(e,t,n,r){super(e,t,n,r)}};Qa.prototype.ValueTypeName="number";var eo=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-t)/(r-t),c=e*l;for(let p=c+l;c!==p;c+=4)fn.slerpFlat(s,0,a,c-l,a,c,h);return s}},Ds=class extends kn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new eo(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends kn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=gs;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends kn{constructor(e,t,n,r){super(e,t,n,r)}};to.prototype.ValueTypeName="vector";var no=class{constructor(e,t,n){let r=this,s=!1,a=0,l=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,s===!1&&r.onStart!==void 0&&r.onStart(p,a,l),s=!0},this.itemEnd=function(p){a++,r.onProgress!==void 0&&r.onProgress(p,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,d){return c.push(p,d),this},this.removeHandler=function(p){let d=c.indexOf(p);return d!==-1&&c.splice(d,2),this},this.getHandler=function(p){for(let d=0,m=c.length;d<m;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gu=new no,io=class{constructor(e){this.manager=e!==void 0?e:gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ls=class extends Zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kl=new Gt,bh=new ie,Sh=new ie,Wl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(bh),Sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sh),t.updateMatrixWorld(),kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Fs=class extends Ms{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,l=r+t,h=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,l-=p*this.view.offsetY,h=l-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xl=class extends Wl{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Us=class extends Zr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ro=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var mc="\\[\\]\\.:\\/",fp=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",pp="[^"+mc.replace("\\.","")+"]",mp=/((?:WC+[\/:])*)/.source.replace("WC",gc),gp=/(WCOD+)?/.source.replace("WCOD",pp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),_p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),vp=new RegExp("^"+mp+gp+xp+_p+"$"),yp=["material","materials","bones","map"],ql=class{constructor(e,t,n){let r=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(e){let t=vp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);yp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===c){c=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=ql;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);var Mh=new Gt,Ns=class{constructor(e,t,n=0,r=1/0){this.ray=new Bi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):It("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mh),this}intersectObject(e,t=!0,n=[]){return Yl(e,this,n,t),n.sort(wh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Yl(e[r],this,n,t);return n.sort(wh),n}};function wh(i,e){return i.distance-e.distance}function Yl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,l=s.length;a<l;a++)Yl(s[a],e,t,!0)}}var $r=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Os=class extends rr{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new nn;r.setAttribute("position",new Vt(t,3)),r.setAttribute("color",new Vt(n,3));let s=new zi({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,t,n){let r=new At,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(n),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};var ks=class extends ri{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){yt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function xc(i,e,t,n){let r=bp(n);switch(t){case sc:return i*e;case oc:return i*e/r.components*r.byteLength;case yo:return i*e/r.components*r.byteLength;case bo:return i*e*2/r.components*r.byteLength;case So:return i*e*2/r.components*r.byteLength;case ac:return i*e*3/r.components*r.byteLength;case Gn:return i*e*4/r.components*r.byteLength;case Mo:return i*e*4/r.components*r.byteLength;case Vs:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case To:return Math.max(i,16)*Math.max(e,8)/4;case wo:case Ao:return Math.max(i,8)*Math.max(e,8)/2;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xo:case qo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jo:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bp(i){switch(i){case Qn:case tc:return{byteLength:1,components:1};case jr:case nc:case cr:return{byteLength:2,components:1};case _o:case vo:return{byteLength:2,components:4};case qi:case xo:case li:return{byteLength:4,components:1};case ic:case rc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:so}}));typeof window<"u"&&(window.__THREE__?yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=so);function Bu(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Sp(i){let e=new WeakMap;function t(l,h){let c=l.array,p=l.usage,d=c.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,c,p),l.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,h,c){let p=h.array,d=h.updateRanges;if(i.bindBuffer(c,l),d.length===0)i.bufferSubData(c,0,p);else{d.sort((f,_)=>f.start-_.start);let m=0;for(let f=1;f<d.length;f++){let _=d[m],v=d[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++m,d[m]=v)}d.length=m+1;for(let f=0,_=d.length;f<_;f++){let v=d[f];i.bufferSubData(c,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:s,update:a}}var Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Np=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#endif`,mm=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,bm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Sm=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,I0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,G0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,$0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Mp,alphahash_pars_fragment:wp,alphamap_fragment:Ep,alphamap_pars_fragment:Ap,alphatest_fragment:Tp,alphatest_pars_fragment:Cp,aomap_fragment:Rp,aomap_pars_fragment:Ip,batching_pars_vertex:Pp,batching_vertex:Dp,begin_vertex:Lp,beginnormal_vertex:Fp,bsdfs:Up,iridescence_fragment:Np,bumpmap_pars_fragment:Op,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Vp,color_fragment:Hp,color_pars_fragment:Gp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:$p,displacementmap_vertex:jp,emissivemap_fragment:Jp,emissivemap_pars_fragment:Kp,colorspace_fragment:Qp,colorspace_pars_fragment:em,envmap_fragment:tm,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:rm,envmap_physical_pars_fragment:mm,envmap_vertex:sm,fog_vertex:am,fog_pars_vertex:om,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:dm,lights_lambert_pars_fragment:fm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:_m,lights_phong_pars_fragment:vm,lights_physical_fragment:ym,lights_physical_pars_fragment:bm,lights_fragment_begin:Sm,lights_fragment_maps:Mm,lights_fragment_end:wm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Cm,map_fragment:Rm,map_pars_fragment:Im,map_particle_fragment:Pm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Um,morphcolor_vertex:Nm,morphnormal_vertex:Om,morphtarget_pars_vertex:km,morphtarget_vertex:Bm,normal_fragment_begin:zm,normal_fragment_maps:Vm,normal_pars_fragment:Hm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:$m,opaque_fragment:jm,packing:Jm,premultiplied_alpha_fragment:Km,project_vertex:Qm,dithering_fragment:e0,dithering_pars_fragment:t0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:s0,shadowmap_vertex:a0,shadowmask_pars_fragment:o0,skinbase_vertex:l0,skinning_pars_vertex:c0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:d0,specularmap_pars_fragment:f0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:x0,uv_pars_fragment:_0,uv_pars_vertex:v0,uv_vertex:y0,worldpos_vertex:b0,background_vert:S0,background_frag:M0,backgroundCube_vert:w0,backgroundCube_frag:E0,cube_vert:A0,cube_frag:T0,depth_vert:C0,depth_frag:R0,distanceRGBA_vert:I0,distanceRGBA_frag:P0,equirect_vert:D0,equirect_frag:L0,linedashed_vert:F0,linedashed_frag:U0,meshbasic_vert:N0,meshbasic_frag:O0,meshlambert_vert:k0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:V0,meshnormal_vert:H0,meshnormal_frag:G0,meshphong_vert:W0,meshphong_frag:X0,meshphysical_vert:q0,meshphysical_frag:Y0,meshtoon_vert:Z0,meshtoon_frag:$0,points_vert:j0,points_frag:J0,shadow_vert:K0,shadow_frag:Q0,sprite_vert:eg,sprite_frag:tg},nt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},ci={basic:{uniforms:vn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:vn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new At(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:vn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:vn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:vn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new At(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:vn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:vn([nt.points,nt.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:vn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:vn([nt.common,nt.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:vn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:vn([nt.sprite,nt.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:vn([nt.common,nt.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:vn([nt.lights,nt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};ci.physical={uniforms:vn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Ko={r:0,b:0,g:0},dr=new On,ng=new Gt;function ig(i,e,t,n,r,s,a){let l=new At(0),h=s===!0?0:1,c,p,d=null,m=0,f=null;function _(w){let D=w.isScene===!0?w.background:null;return D&&D.isTexture&&(D=(w.backgroundBlurriness>0?t:e).get(D)),D}function v(w){let D=!1,I=_(w);I===null?g(l,h):I&&I.isColor&&(g(I,1),D=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,D){let I=_(D);I&&(I.isCubeTexture||I.mapping===Bs)?(p===void 0&&(p=new mn(new Wr(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:ur(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(P,O,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),dr.copy(D.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),p.material.uniforms.envMap.value=I,p.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(dr)),p.material.toneMapped=Ot.getTransfer(I.colorSpace)!==zt,(d!==I||m!==I.version||f!==i.toneMapping)&&(p.material.needsUpdate=!0,d=I,m=I.version,f=i.toneMapping),p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new mn(new Rs(2,2),new Hn({name:"BackgroundMaterial",uniforms:ur(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(I.colorSpace)!==zt,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||m!==I.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=I,m=I.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function g(w,D){w.getRGB(Ko,pc(i)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,D,a)}function A(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(w,D=1){l.set(w),h=D,g(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(w){h=w,g(l,h)},render:v,addToRenderList:x,dispose:A}}function rg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,a=!1;function l(S,k,b,z,j){let G=!1,ee=d(z,b,k);s!==ee&&(s=ee,c(s.object)),G=f(S,z,b,j),G&&_(S,z,b,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,D(S,k,b,z),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function h(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function p(S){return i.deleteVertexArray(S)}function d(S,k,b){let z=b.wireframe===!0,j=n[S.id];j===void 0&&(j={},n[S.id]=j);let G=j[k.id];G===void 0&&(G={},j[k.id]=G);let ee=G[z];return ee===void 0&&(ee=m(h()),G[z]=ee),ee}function m(S){let k=[],b=[],z=[];for(let j=0;j<t;j++)k[j]=0,b[j]=0,z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:b,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,k,b,z){let j=s.attributes,G=k.attributes,ee=0,K=b.getAttributes();for(let oe in K)if(K[oe].location>=0){let q=j[oe],Ae=G[oe];if(Ae===void 0&&(oe==="instanceMatrix"&&S.instanceMatrix&&(Ae=S.instanceMatrix),oe==="instanceColor"&&S.instanceColor&&(Ae=S.instanceColor)),q===void 0||q.attribute!==Ae||Ae&&q.data!==Ae.data)return!0;ee++}return s.attributesNum!==ee||s.index!==z}function _(S,k,b,z){let j={},G=k.attributes,ee=0,K=b.getAttributes();for(let oe in K)if(K[oe].location>=0){let q=G[oe];q===void 0&&(oe==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),oe==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));let Ae={};Ae.attribute=q,q&&q.data&&(Ae.data=q.data),j[oe]=Ae,ee++}s.attributes=j,s.attributesNum=ee,s.index=z}function v(){let S=s.newAttributes;for(let k=0,b=S.length;k<b;k++)S[k]=0}function x(S){g(S,0)}function g(S,k){let b=s.newAttributes,z=s.enabledAttributes,j=s.attributeDivisors;b[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),j[S]!==k&&(i.vertexAttribDivisor(S,k),j[S]=k)}function A(){let S=s.newAttributes,k=s.enabledAttributes;for(let b=0,z=k.length;b<z;b++)k[b]!==S[b]&&(i.disableVertexAttribArray(b),k[b]=0)}function w(S,k,b,z,j,G,ee){ee===!0?i.vertexAttribIPointer(S,k,b,j,G):i.vertexAttribPointer(S,k,b,z,j,G)}function D(S,k,b,z){v();let j=z.attributes,G=b.getAttributes(),ee=k.defaultAttributeValues;for(let K in G){let oe=G[K];if(oe.location>=0){let Y=j[K];if(Y===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){let q=Y.normalized,Ae=Y.itemSize,Te=e.get(Y);if(Te===void 0)continue;let $=Te.buffer,Ie=Te.type,ke=Te.bytesPerElement,se=Ie===i.INT||Ie===i.UNSIGNED_INT||Y.gpuType===xo;if(Y.isInterleavedBufferAttribute){let fe=Y.data,Ce=fe.stride,$e=Y.offset;if(fe.isInstancedInterleavedBuffer){for(let Ye=0;Ye<oe.locationSize;Ye++)g(oe.location+Ye,fe.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ye=0;Ye<oe.locationSize;Ye++)x(oe.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ye=0;Ye<oe.locationSize;Ye++)w(oe.location+Ye,Ae/oe.locationSize,Ie,q,Ce*ke,($e+Ae/oe.locationSize*Ye)*ke,se)}else{if(Y.isInstancedBufferAttribute){for(let fe=0;fe<oe.locationSize;fe++)g(oe.location+fe,Y.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let fe=0;fe<oe.locationSize;fe++)x(oe.location+fe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let fe=0;fe<oe.locationSize;fe++)w(oe.location+fe,Ae/oe.locationSize,Ie,q,Ae*ke,Ae/oe.locationSize*fe*ke,se)}}else if(ee!==void 0){let q=ee[K];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(oe.location,q);break;case 3:i.vertexAttrib3fv(oe.location,q);break;case 4:i.vertexAttrib4fv(oe.location,q);break;default:i.vertexAttrib1fv(oe.location,q)}}}}A()}function I(){H();for(let S in n){let k=n[S];for(let b in k){let z=k[b];for(let j in z)p(z[j].object),delete z[j];delete k[b]}delete n[S]}}function P(S){if(n[S.id]===void 0)return;let k=n[S.id];for(let b in k){let z=k[b];for(let j in z)p(z[j].object),delete z[j];delete k[b]}delete n[S.id]}function O(S){for(let k in n){let b=n[k];if(b[S.id]===void 0)continue;let z=b[S.id];for(let j in z)p(z[j].object),delete z[j];delete b[S.id]}}function H(){U(),a=!0,s!==r&&(s=r,c(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:H,resetDefaultState:U,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:O,initAttributes:v,enableAttribute:x,disableUnusedAttributes:A}}function sg(i,e,t){let n;function r(c){n=c}function s(c,p){i.drawArrays(n,c,p),t.update(p,n,1)}function a(c,p,d){d!==0&&(i.drawArraysInstanced(n,c,p,d),t.update(p,n,d))}function l(c,p,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,p,0,d);let f=0;for(let _=0;_<d;_++)f+=p[_];t.update(f,n,1)}function h(c,p,d,m){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)a(c[_],p[_],m[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,p,0,m,0,d);let _=0;for(let v=0;v<d;v++)_+=p[v]*m[v];t.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function ag(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let O=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(O){return!(O!==Gn&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(O){let H=O===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Qn&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==li&&!H)}function h(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",p=h(c);p!==c&&(yt("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let d=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:D,vertexTextures:I,maxSamples:P}}function og(i){let e=this,t=null,n=0,r=!1,s=!1,a=new En,l=new wt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let f=d.length!==0||m||n!==0||r;return r=m,n=d.length,f},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,m){t=p(d,m,0)},this.setState=function(d,m,f){let _=d.clippingPlanes,v=d.clipIntersection,x=d.clipShadows,g=i.get(d);if(!r||_===null||_.length===0||s&&!x)s?p(null):c();else{let A=s?0:n,w=A*4,D=g.clippingState||null;h.value=D,D=p(_,m,w,f);for(let I=0;I!==w;++I)D[I]=t[I];g.clippingState=D,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(d,m,f,_){let v=d!==null?d.length:0,x=null;if(v!==0){if(x=h.value,_!==!0||x===null){let g=f+v*4,A=m.matrixWorldInverse;l.getNormalMatrix(A),(x===null||x.length<g)&&(x=new Float32Array(g));for(let w=0,D=f;w!==v;++w,D+=4)a.copy(d[w]).applyMatrix4(A,l),a.normal.toArray(x,D),x[D+3]=a.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function lg(i){let e=new WeakMap;function t(a,l){return l===po?a.mapping=or:l===mo&&(a.mapping=lr),a}function n(a){if(a&&a.isTexture){let l=a.mapping;if(l===po||l===mo)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new Va(h.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Yi=4,xu=[.125,.215,.35,.446,.526,.582],pr=20,cg=256,Xs=new Fs,_u=new At,_c=null,vc=0,yc=0,bc=!1,hg=new ie,el=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:l=hg}=s;_c=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,r,h,l),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(_c,vc,yc),this._renderer.xr.enabled=bc,e.scissorTest=!1,es(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_c=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:cr,format:Gn,colorSpace:nr,depthBuffer:!1},r=vu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vu(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ug(s)),this._blurMaterial=fg(s,e,t),this._ggxMaterial=dg(s,e,t)}return r}_compileMaterial(e){let t=new mn(new nn,e);this._renderer.compile(t,Xs)}_sceneToCubeUV(e,t,n,r,s){let h=new _n(90,1,t,n),c=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],d=this._renderer,m=d.autoClear,f=d.toneMapping;d.getClearColor(_u),d.toneMapping=Ei,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new mn(new Wr,new wi({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,x=v.material,g=!1,A=e.background;A?A.isColor&&(x.color.copy(A),e.background=null,g=!0):(x.color.copy(_u),g=!0);for(let w=0;w<6;w++){let D=w%3;D===0?(h.up.set(0,c[w],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+p[w],s.y,s.z)):D===1?(h.up.set(0,0,c[w]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+p[w],s.z)):(h.up.set(0,c[w],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+p[w]));let I=this._cubeSize;es(r,D*I,w>2?I:0,I,I),d.setRenderTarget(r),g&&d.render(v,h),d.render(e,h)}d.toneMapping=f,d.autoClear=m,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===or||e.mapping===lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let l=s.uniforms;l.envMap.value=e;let h=this._cubeSize;es(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Xs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[n];l.material=a;let h=a.uniforms,c=n/(this._lodMeshes.length-1),p=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-p*p),m=.05+c*.95,f=d*m,{_lodMax:_}=this,v=this._sizeLods[n],x=3*v*(n>_-Yi?n-_+Yi:0),g=4*(this._cubeSize-v);h.envMap.value=e.texture,h.roughness.value=f,h.mipInt.value=_-t,es(s,x,g,3*v,2*v),r.setRenderTarget(s),r.render(l,Xs),h.envMap.value=s.texture,h.roughness.value=0,h.mipInt.value=_-n,es(e,x,g,3*v,2*v),r.setRenderTarget(e),r.render(l,Xs)}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,l){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&It("blur direction must be either latitudinal or longitudinal!");let p=3,d=this._lodMeshes[r];d.material=c;let m=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*pr-1),v=s/_,x=isFinite(s)?1+Math.floor(p*v):pr;x>pr&&yt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${pr}`);let g=[],A=0;for(let O=0;O<pr;++O){let H=O/v,U=Math.exp(-H*H/2);g.push(U),O===0?A+=U:O<x&&(A+=2*U)}for(let O=0;O<g.length;O++)g[O]=g[O]/A;m.envMap.value=e.texture,m.samples.value=x,m.weights.value=g,m.latitudinal.value=a==="latitudinal",l&&(m.poleAxis.value=l);let{_lodMax:w}=this;m.dTheta.value=_,m.mipInt.value=w-n;let D=this._sizeLods[r],I=3*D*(r>w-Yi?r-w+Yi:0),P=4*(this._cubeSize-D);es(t,I,P,3*D,2*D),h.setRenderTarget(t),h.render(d,Xs)}};function ug(i){let e=[],t=[],n=[],r=i,s=i-Yi+1+xu.length;for(let a=0;a<s;a++){let l=Math.pow(2,r);e.push(l);let h=1/l;a>i-Yi?h=xu[a-i+Yi-1]:a===0&&(h=0),t.push(h);let c=1/(l-2),p=-c,d=1+c,m=[p,p,d,p,d,d,p,p,d,d,p,d],f=6,_=6,v=3,x=2,g=1,A=new Float32Array(v*_*f),w=new Float32Array(x*_*f),D=new Float32Array(g*_*f);for(let P=0;P<f;P++){let O=P%3*2/3-1,H=P>2?0:-1,U=[O,H,0,O+2/3,H,0,O+2/3,H+1,0,O,H,0,O+2/3,H+1,0,O,H+1,0];A.set(U,v*_*P),w.set(m,x*_*P);let S=[P,P,P,P,P,P];D.set(S,g*_*P)}let I=new nn;I.setAttribute("position",new Sn(A,v)),I.setAttribute("uv",new Sn(w,x)),I.setAttribute("faceIndex",new Sn(D,g)),n.push(new mn(I,null)),r>Yi&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function vu(i,e,t){let n=new si(i,e,t);return n.texture.mapping=Bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function es(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function dg(i,e,t){return new Hn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:nl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function fg(i,e,t){let n=new Float32Array(pr),r=new ie(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:nl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function yu(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function bu(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function nl(){return`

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
	`}function pg(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){let h=l.mapping,c=h===po||h===mo,p=h===or||h===lr;if(c||p){let d=e.get(l),m=d!==void 0?d.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==m)return t===null&&(t=new el(i)),d=c?t.fromEquirectangular(l,d):t.fromCubemap(l,d),d.texture.pmremVersion=l.pmremVersion,e.set(l,d),d.texture;if(d!==void 0)return d.texture;{let f=l.image;return c&&f&&f.height>0||p&&f&&r(f)?(t===null&&(t=new el(i)),d=c?t.fromEquirectangular(l):t.fromCubemap(l),d.texture.pmremVersion=l.pmremVersion,e.set(l,d),l.addEventListener("dispose",s),d.texture):null}}}return l}function r(l){let h=0,c=6;for(let p=0;p<c;p++)l[p]!==void 0&&h++;return h===c}function s(l){let h=l.target;h.removeEventListener("dispose",s);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function mg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&zr("WebGLRenderer: "+n+" extension not supported."),r}}}function gg(i,e,t,n){let r={},s=new WeakMap;function a(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",a),delete r[m.id];let f=s.get(m);f&&(e.remove(f),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(d,m){return r[m.id]===!0||(m.addEventListener("dispose",a),r[m.id]=!0,t.memory.geometries++),m}function h(d){let m=d.attributes;for(let f in m)e.update(m[f],i.ARRAY_BUFFER)}function c(d){let m=[],f=d.index,_=d.attributes.position,v=0;if(f!==null){let A=f.array;v=f.version;for(let w=0,D=A.length;w<D;w+=3){let I=A[w+0],P=A[w+1],O=A[w+2];m.push(I,P,P,O,O,I)}}else if(_!==void 0){let A=_.array;v=_.version;for(let w=0,D=A.length/3-1;w<D;w+=3){let I=w+0,P=w+1,O=w+2;m.push(I,P,P,O,O,I)}}else return;let x=new(uc(m)?Ss:bs)(m,1);x.version=v;let g=s.get(d);g&&e.remove(g),s.set(d,x)}function p(d){let m=s.get(d);if(m){let f=d.index;f!==null&&m.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:l,update:h,getWireframeAttribute:p}}function xg(i,e,t){let n;function r(m){n=m}let s,a;function l(m){s=m.type,a=m.bytesPerElement}function h(m,f){i.drawElements(n,f,s,m*a),t.update(f,n,1)}function c(m,f,_){_!==0&&(i.drawElementsInstanced(n,f,s,m*a,_),t.update(f,n,_))}function p(m,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,m,0,_);let x=0;for(let g=0;g<_;g++)x+=f[g];t.update(x,n,1)}function d(m,f,_,v){if(_===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<m.length;g++)c(m[g]/a,f[g],v[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,s,m,0,v,0,_);let g=0;for(let A=0;A<_;A++)g+=f[A]*v[A];t.update(g,n,1)}}this.setMode=r,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=d}function _g(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(s/3);break;case i.LINES:t.lines+=l*(s/2);break;case i.LINE_STRIP:t.lines+=l*(s-1);break;case i.LINE_LOOP:t.lines+=l*s;break;case i.POINTS:t.points+=l*s;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function vg(i,e,t){let n=new WeakMap,r=new Jt;function s(a,l,h){let c=a.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=p!==void 0?p.length:0,m=n.get(l);if(m===void 0||m.count!==d){let U=function(){O.dispose(),n.delete(l),l.removeEventListener("dispose",U)};m!==void 0&&m.texture.dispose();let f=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],w=0;f===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let D=l.attributes.position.count*w,I=1;D>e.maxTextureSize&&(I=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let P=new Float32Array(D*I*4*d),O=new ys(P,D,I,d);O.type=li,O.needsUpdate=!0;let H=w*4;for(let S=0;S<d;S++){let k=x[S],b=g[S],z=A[S],j=D*I*4*S;for(let G=0;G<k.count;G++){let ee=G*H;f===!0&&(r.fromBufferAttribute(k,G),P[j+ee+0]=r.x,P[j+ee+1]=r.y,P[j+ee+2]=r.z,P[j+ee+3]=0),_===!0&&(r.fromBufferAttribute(b,G),P[j+ee+4]=r.x,P[j+ee+5]=r.y,P[j+ee+6]=r.z,P[j+ee+7]=0),v===!0&&(r.fromBufferAttribute(z,G),P[j+ee+8]=r.x,P[j+ee+9]=r.y,P[j+ee+10]=r.z,P[j+ee+11]=z.itemSize===4?r.w:1)}}m={count:d,texture:O,size:new bt(D,I)},n.set(l,m),l.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let _=l.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function yg(i,e,t,n){let r=new WeakMap;function s(h){let c=n.render.frame,p=h.geometry,d=e.get(h,p);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return d}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var zu=new Tn,Su=new As(1,1),Vu=new ys,Hu=new Ba,Gu=new ws,Mu=[],wu=[],Eu=new Float32Array(16),Au=new Float32Array(9),Tu=new Float32Array(4);function ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Mu[r];if(s===void 0&&(s=new Float32Array(r),Mu[r]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(s,l)}return s}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=wu[e];t===void 0&&(t=new Int32Array(e),wu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;Tu.set(n),i.uniformMatrix2fv(this.addr,!1,Tu),sn(t,n)}}function Ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),sn(t,n)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),sn(t,n)}}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function Dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Ng(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Su.compareFunction=cc,s=Su):s=zu,t.setTexture2D(e||s,r)}function Og(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Hu,r)}function kg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Gu,r)}function Bg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Vu,r)}function zg(i){switch(i){case 5126:return bg;case 35664:return Sg;case 35665:return Mg;case 35666:return wg;case 35674:return Eg;case 35675:return Ag;case 35676:return Tg;case 5124:case 35670:return Cg;case 35667:case 35671:return Rg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Dg;case 36294:return Lg;case 36295:return Fg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Bg}}function Vg(i,e){i.uniform1fv(this.addr,e)}function Hg(i,e){let t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function Gg(i,e){let t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function Wg(i,e){let t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function Xg(i,e){let t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qg(i,e){let t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yg(i,e){let t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zg(i,e){i.uniform1iv(this.addr,e)}function $g(i,e){i.uniform2iv(this.addr,e)}function jg(i,e){i.uniform3iv(this.addr,e)}function Jg(i,e){i.uniform4iv(this.addr,e)}function Kg(i,e){i.uniform1uiv(this.addr,e)}function Qg(i,e){i.uniform2uiv(this.addr,e)}function ex(i,e){i.uniform3uiv(this.addr,e)}function tx(i,e){i.uniform4uiv(this.addr,e)}function nx(i,e,t){let n=this.cache,r=e.length,s=il(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||zu,s[a])}function ix(i,e,t){let n=this.cache,r=e.length,s=il(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Hu,s[a])}function rx(i,e,t){let n=this.cache,r=e.length,s=il(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Gu,s[a])}function sx(i,e,t){let n=this.cache,r=e.length,s=il(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Vu,s[a])}function ax(i){switch(i){case 5126:return Vg;case 35664:return Hg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return $g;case 35668:case 35672:return jg;case 35669:case 35673:return Jg;case 5125:return Kg;case 36294:return Qg;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return sx}}var Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zg(t.type)}},wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ax(t.type)}},Ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let l=r[s];l.setValue(e,t[l.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Cu(i,e){i.seq.push(e),i.map[e.id]=e}function ox(i,e,t){let n=i.name,r=n.length;for(Sc.lastIndex=0;;){let s=Sc.exec(n),a=Sc.lastIndex,l=s[1],h=s[2]==="]",c=s[3];if(h&&(l=l|0),c===void 0||c==="["&&a+2===r){Cu(t,c===void 0?new Mc(l,i,e):new wc(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new Ec(l),Cu(t,d)),t=d}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ox(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let l=t[s],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Ru(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lx=37297,cx=0;function hx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Iu=new wt;function ux(i){Ot._getMatrix(Iu,Ot.workingColorSpace,i);let e=`mat3( ${Iu.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case xs:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return yt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+hx(i.getShaderSource(e),l)}else return s}function dx(i,e){let t=ux(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fx(i,e){let t;switch(e){case Zh:t="Linear";break;case $h:t="Reinhard";break;case jh:t="Cineon";break;case Jh:t="ACESFilmic";break;case Qh:t="AgX";break;case eu:t="Neutral";break;case Kh:t="Custom";break;default:yt("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qo=new ie;function px(){Ot.getLuminanceCoefficients(Qo);let i=Qo.x.toFixed(4),e=Qo.y.toFixed(4),t=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function gx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function qs(i){return i!==""}function Du(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(i){return i.replace(_x,yx)}var vx=new Map;function yx(i,e){let t=Tt[e];if(t===void 0){let n=vx.get(e);if(n!==void 0)t=Tt[n],yt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ac(t)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(i){return i.replace(bx,Sx)}function Sx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Uu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Mx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Th?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function wx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case lr:e="ENVMAP_TYPE_CUBE";break;case Bs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ex(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function Ax(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:e="ENVMAP_BLENDING_MULTIPLY";break;case qh:e="ENVMAP_BLENDING_MIX";break;case Yh:e="ENVMAP_BLENDING_ADD";break}return e}function Tx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Cx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,l=t.fragmentShader,h=Mx(t),c=wx(t),p=Ex(t),d=Ax(t),m=Tx(t),f=mx(t),_=gx(s),v=r.createProgram(),x,g,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(qs).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(qs).join(`
`),g.length>0&&(g+=`
`)):(x=[Uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),g=[Uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?fx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,dx("linearToOutputTexel",t.outputColorSpace),px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),a=Ac(a),a=Du(a,t),a=Lu(a,t),l=Ac(l),l=Du(l,t),l=Lu(l,t),a=Fu(a),l=Fu(l),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=A+x+a,D=A+g+l,I=Ru(r,r.VERTEX_SHADER,w),P=Ru(r,r.FRAGMENT_SHADER,D);r.attachShader(v,I),r.attachShader(v,P),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function O(k){if(i.debug.checkShaderErrors){let b=r.getProgramInfoLog(v)||"",z=r.getShaderInfoLog(I)||"",j=r.getShaderInfoLog(P)||"",G=b.trim(),ee=z.trim(),K=j.trim(),oe=!0,Y=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,I,P);else{let q=Pu(r,I,"vertex"),Ae=Pu(r,P,"fragment");It("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+G+`
`+q+`
`+Ae)}else G!==""?yt("WebGLProgram: Program Info Log:",G):(ee===""||K==="")&&(Y=!1);Y&&(k.diagnostics={runnable:oe,programLog:G,vertexShader:{log:ee,prefix:x},fragmentShader:{log:K,prefix:g}})}r.deleteShader(I),r.deleteShader(P),H=new ts(r,v),U=xx(r,v)}let H;this.getUniforms=function(){return H===void 0&&O(this),H};let U;this.getAttributes=function(){return U===void 0&&O(this),U};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,lx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=P,this}var Rx=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cc(e),t.set(e,n)),n}},Cc=class{constructor(e){this.id=Rx++,this.code=e,this.usedTimes=0}};function Ix(i,e,t,n,r,s,a){let l=new Gr,h=new Tc,c=new Set,p=[],d=r.logarithmicDepthBuffer,m=r.vertexTextures,f=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(U){return c.add(U),U===0?"uv":`uv${U}`}function x(U,S,k,b,z){let j=b.fog,G=z.geometry,ee=U.isMeshStandardMaterial?b.environment:null,K=(U.isMeshStandardMaterial?t:e).get(U.envMap||ee),oe=K&&K.mapping===Bs?K.image.height:null,Y=_[U.type];U.precision!==null&&(f=r.getMaxPrecision(U.precision),f!==U.precision&&yt("WebGLProgram.getParameters:",U.precision,"not supported, using",f,"instead."));let q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ae=q!==void 0?q.length:0,Te=0;G.morphAttributes.position!==void 0&&(Te=1),G.morphAttributes.normal!==void 0&&(Te=2),G.morphAttributes.color!==void 0&&(Te=3);let $,Ie,ke,se;if(Y){let it=ci[Y];$=it.vertexShader,Ie=it.fragmentShader}else $=U.vertexShader,Ie=U.fragmentShader,h.update(U),ke=h.getVertexShaderID(U),se=h.getFragmentShaderID(U);let fe=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),$e=z.isInstancedMesh===!0,Ye=z.isBatchedMesh===!0,ht=!!U.map,T=!!U.matcap,pe=!!K,te=!!U.aoMap,E=!!U.lightMap,N=!!U.bumpMap,Z=!!U.normalMap,ge=!!U.displacementMap,ce=!!U.emissiveMap,re=!!U.metalnessMap,me=!!U.roughnessMap,Me=U.anisotropy>0,F=U.clearcoat>0,C=U.dispersion>0,ne=U.iridescence>0,xe=U.sheen>0,Ee=U.transmission>0,ue=Me&&!!U.anisotropyMap,Be=F&&!!U.clearcoatMap,Ge=F&&!!U.clearcoatNormalMap,je=F&&!!U.clearcoatRoughnessMap,rt=ne&&!!U.iridescenceMap,be=ne&&!!U.iridescenceThicknessMap,Ne=xe&&!!U.sheenColorMap,pt=xe&&!!U.sheenRoughnessMap,lt=!!U.specularMap,Je=!!U.specularColorMap,dt=!!U.specularIntensityMap,J=Ee&&!!U.transmissionMap,ze=Ee&&!!U.thicknessMap,Oe=!!U.gradientMap,We=!!U.alphaMap,Ue=U.alphaTest>0,we=!!U.alphaHash,at=!!U.extensions,_t=Ei;U.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_t=i.toneMapping);let kt={shaderID:Y,shaderType:U.type,shaderName:U.name,vertexShader:$,fragmentShader:Ie,defines:U.defines,customVertexShaderID:ke,customFragmentShaderID:se,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:f,batching:Ye,batchingColor:Ye&&z._colorsTexture!==null,instancing:$e,instancingColor:$e&&z.instanceColor!==null,instancingMorph:$e&&z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:nr,alphaToCoverage:!!U.alphaToCoverage,map:ht,matcap:T,envMap:pe,envMapMode:pe&&K.mapping,envMapCubeUVHeight:oe,aoMap:te,lightMap:E,bumpMap:N,normalMap:Z,displacementMap:m&&ge,emissiveMap:ce,normalMapObjectSpace:Z&&U.normalMapType===ru,normalMapTangentSpace:Z&&U.normalMapType===lc,metalnessMap:re,roughnessMap:me,anisotropy:Me,anisotropyMap:ue,clearcoat:F,clearcoatMap:Be,clearcoatNormalMap:Ge,clearcoatRoughnessMap:je,dispersion:C,iridescence:ne,iridescenceMap:rt,iridescenceThicknessMap:be,sheen:xe,sheenColorMap:Ne,sheenRoughnessMap:pt,specularMap:lt,specularColorMap:Je,specularIntensityMap:dt,transmission:Ee,transmissionMap:J,thicknessMap:ze,gradientMap:Oe,opaque:U.transparent===!1&&U.blending===er&&U.alphaToCoverage===!1,alphaMap:We,alphaTest:Ue,alphaHash:we,combine:U.combine,mapUv:ht&&v(U.map.channel),aoMapUv:te&&v(U.aoMap.channel),lightMapUv:E&&v(U.lightMap.channel),bumpMapUv:N&&v(U.bumpMap.channel),normalMapUv:Z&&v(U.normalMap.channel),displacementMapUv:ge&&v(U.displacementMap.channel),emissiveMapUv:ce&&v(U.emissiveMap.channel),metalnessMapUv:re&&v(U.metalnessMap.channel),roughnessMapUv:me&&v(U.roughnessMap.channel),anisotropyMapUv:ue&&v(U.anisotropyMap.channel),clearcoatMapUv:Be&&v(U.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&v(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:je&&v(U.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&v(U.iridescenceMap.channel),iridescenceThicknessMapUv:be&&v(U.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&v(U.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(U.sheenRoughnessMap.channel),specularMapUv:lt&&v(U.specularMap.channel),specularColorMapUv:Je&&v(U.specularColorMap.channel),specularIntensityMapUv:dt&&v(U.specularIntensityMap.channel),transmissionMapUv:J&&v(U.transmissionMap.channel),thicknessMapUv:ze&&v(U.thicknessMap.channel),alphaMapUv:We&&v(U.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Z||Me),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(ht||We),fog:!!j,useFog:U.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:U.flatShading===!0&&U.wireframe===!1,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ce,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Te,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:U.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:ht&&U.map.isVideoTexture===!0&&Ot.getTransfer(U.map.colorSpace)===zt,decodeVideoTextureEmissive:ce&&U.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(U.emissiveMap.colorSpace)===zt,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===Rn,flipSided:U.side===Mn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:at&&U.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&U.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function g(U){let S=[];if(U.shaderID?S.push(U.shaderID):(S.push(U.customVertexShaderID),S.push(U.customFragmentShaderID)),U.defines!==void 0)for(let k in U.defines)S.push(k),S.push(U.defines[k]);return U.isRawShaderMaterial===!1&&(A(S,U),w(S,U),S.push(i.outputColorSpace)),S.push(U.customProgramCacheKey),S.join()}function A(U,S){U.push(S.precision),U.push(S.outputColorSpace),U.push(S.envMapMode),U.push(S.envMapCubeUVHeight),U.push(S.mapUv),U.push(S.alphaMapUv),U.push(S.lightMapUv),U.push(S.aoMapUv),U.push(S.bumpMapUv),U.push(S.normalMapUv),U.push(S.displacementMapUv),U.push(S.emissiveMapUv),U.push(S.metalnessMapUv),U.push(S.roughnessMapUv),U.push(S.anisotropyMapUv),U.push(S.clearcoatMapUv),U.push(S.clearcoatNormalMapUv),U.push(S.clearcoatRoughnessMapUv),U.push(S.iridescenceMapUv),U.push(S.iridescenceThicknessMapUv),U.push(S.sheenColorMapUv),U.push(S.sheenRoughnessMapUv),U.push(S.specularMapUv),U.push(S.specularColorMapUv),U.push(S.specularIntensityMapUv),U.push(S.transmissionMapUv),U.push(S.thicknessMapUv),U.push(S.combine),U.push(S.fogExp2),U.push(S.sizeAttenuation),U.push(S.morphTargetsCount),U.push(S.morphAttributeCount),U.push(S.numDirLights),U.push(S.numPointLights),U.push(S.numSpotLights),U.push(S.numSpotLightMaps),U.push(S.numHemiLights),U.push(S.numRectAreaLights),U.push(S.numDirLightShadows),U.push(S.numPointLightShadows),U.push(S.numSpotLightShadows),U.push(S.numSpotLightShadowsWithMaps),U.push(S.numLightProbes),U.push(S.shadowMapType),U.push(S.toneMapping),U.push(S.numClippingPlanes),U.push(S.numClipIntersection),U.push(S.depthPacking)}function w(U,S){l.disableAll(),S.supportsVertexTextures&&l.enable(0),S.instancing&&l.enable(1),S.instancingColor&&l.enable(2),S.instancingMorph&&l.enable(3),S.matcap&&l.enable(4),S.envMap&&l.enable(5),S.normalMapObjectSpace&&l.enable(6),S.normalMapTangentSpace&&l.enable(7),S.clearcoat&&l.enable(8),S.iridescence&&l.enable(9),S.alphaTest&&l.enable(10),S.vertexColors&&l.enable(11),S.vertexAlphas&&l.enable(12),S.vertexUv1s&&l.enable(13),S.vertexUv2s&&l.enable(14),S.vertexUv3s&&l.enable(15),S.vertexTangents&&l.enable(16),S.anisotropy&&l.enable(17),S.alphaHash&&l.enable(18),S.batching&&l.enable(19),S.dispersion&&l.enable(20),S.batchingColor&&l.enable(21),S.gradientMap&&l.enable(22),U.push(l.mask),l.disableAll(),S.fog&&l.enable(0),S.useFog&&l.enable(1),S.flatShading&&l.enable(2),S.logarithmicDepthBuffer&&l.enable(3),S.reversedDepthBuffer&&l.enable(4),S.skinning&&l.enable(5),S.morphTargets&&l.enable(6),S.morphNormals&&l.enable(7),S.morphColors&&l.enable(8),S.premultipliedAlpha&&l.enable(9),S.shadowMapEnabled&&l.enable(10),S.doubleSided&&l.enable(11),S.flipSided&&l.enable(12),S.useDepthPacking&&l.enable(13),S.dithering&&l.enable(14),S.transmission&&l.enable(15),S.sheen&&l.enable(16),S.opaque&&l.enable(17),S.pointsUvs&&l.enable(18),S.decodeVideoTexture&&l.enable(19),S.decodeVideoTextureEmissive&&l.enable(20),S.alphaToCoverage&&l.enable(21),U.push(l.mask)}function D(U){let S=_[U.type],k;if(S){let b=ci[S];k=mu.clone(b.uniforms)}else k=U.uniforms;return k}function I(U,S){let k;for(let b=0,z=p.length;b<z;b++){let j=p[b];if(j.cacheKey===S){k=j,++k.usedTimes;break}}return k===void 0&&(k=new Cx(i,S,U,s),p.push(k)),k}function P(U){if(--U.usedTimes===0){let S=p.indexOf(U);p[S]=p[p.length-1],p.pop(),U.destroy()}}function O(U){h.remove(U)}function H(){h.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:D,acquireProgram:I,releaseProgram:P,releaseShaderCache:O,programs:p,dispose:H}}function Px(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,h){i.get(a)[l]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Dx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ou(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,m,f,_,v,x){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:f,groupOrder:_,renderOrder:d.renderOrder,z:v,group:x},i[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=f,g.groupOrder=_,g.renderOrder=d.renderOrder,g.z=v,g.group=x),e++,g}function l(d,m,f,_,v,x){let g=a(d,m,f,_,v,x);f.transmission>0?n.push(g):f.transparent===!0?r.push(g):t.push(g)}function h(d,m,f,_,v,x){let g=a(d,m,f,_,v,x);f.transmission>0?n.unshift(g):f.transparent===!0?r.unshift(g):t.unshift(g)}function c(d,m){t.length>1&&t.sort(d||Dx),n.length>1&&n.sort(m||Nu),r.length>1&&r.sort(m||Nu)}function p(){for(let d=e,m=i.length;d<m;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:h,finish:p,sort:c}}function Lx(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Ou,i.set(n,[a])):r>=s.length?(a=new Ou,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ie,color:new At};break;case"SpotLight":t={position:new ie,direction:new ie,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new At,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new At,groundColor:new At};break;case"RectAreaLight":t={color:new At,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return i[e.id]=t,t}}}function Ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Nx=0;function Ox(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kx(i){let e=new Fx,t=Ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ie);let r=new ie,s=new Gt,a=new Gt;function l(c){let p=0,d=0,m=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,_=0,v=0,x=0,g=0,A=0,w=0,D=0,I=0,P=0,O=0;c.sort(Ox);for(let U=0,S=c.length;U<S;U++){let k=c[U],b=k.color,z=k.intensity,j=k.distance,G=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)p+=b.r*z,d+=b.g*z,m+=b.b*z;else if(k.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(k.sh.coefficients[ee],z);O++}else if(k.isDirectionalLight){let ee=e.get(k);if(ee.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let K=k.shadow,oe=t.get(k);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,n.directionalShadow[f]=oe,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=k.shadow.matrix,A++}n.directional[f]=ee,f++}else if(k.isSpotLight){let ee=e.get(k);ee.position.setFromMatrixPosition(k.matrixWorld),ee.color.copy(b).multiplyScalar(z),ee.distance=j,ee.coneCos=Math.cos(k.angle),ee.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ee.decay=k.decay,n.spot[v]=ee;let K=k.shadow;if(k.map&&(n.spotLightMap[I]=k.map,I++,K.updateMatrices(k),k.castShadow&&P++),n.spotLightMatrix[v]=K.matrix,k.castShadow){let oe=t.get(k);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,n.spotShadow[v]=oe,n.spotShadowMap[v]=G,D++}v++}else if(k.isRectAreaLight){let ee=e.get(k);ee.color.copy(b).multiplyScalar(z),ee.halfWidth.set(k.width*.5,0,0),ee.halfHeight.set(0,k.height*.5,0),n.rectArea[x]=ee,x++}else if(k.isPointLight){let ee=e.get(k);if(ee.color.copy(k.color).multiplyScalar(k.intensity),ee.distance=k.distance,ee.decay=k.decay,k.castShadow){let K=k.shadow,oe=t.get(k);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,oe.shadowCameraNear=K.camera.near,oe.shadowCameraFar=K.camera.far,n.pointShadow[_]=oe,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=k.shadow.matrix,w++}n.point[_]=ee,_++}else if(k.isHemisphereLight){let ee=e.get(k);ee.skyColor.copy(k.color).multiplyScalar(z),ee.groundColor.copy(k.groundColor).multiplyScalar(z),n.hemi[g]=ee,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=d,n.ambient[2]=m;let H=n.hash;(H.directionalLength!==f||H.pointLength!==_||H.spotLength!==v||H.rectAreaLength!==x||H.hemiLength!==g||H.numDirectionalShadows!==A||H.numPointShadows!==w||H.numSpotShadows!==D||H.numSpotMaps!==I||H.numLightProbes!==O)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=x,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=D,n.spotShadowMap.length=D,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=D+I-P,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=O,H.directionalLength=f,H.pointLength=_,H.spotLength=v,H.rectAreaLength=x,H.hemiLength=g,H.numDirectionalShadows=A,H.numPointShadows=w,H.numSpotShadows=D,H.numSpotMaps=I,H.numLightProbes=O,n.version=Nx++)}function h(c,p){let d=0,m=0,f=0,_=0,v=0,x=p.matrixWorldInverse;for(let g=0,A=c.length;g<A;g++){let w=c[g];if(w.isDirectionalLight){let D=n.directional[d];D.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(x),d++}else if(w.isSpotLight){let D=n.spot[f];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(x),f++}else if(w.isRectAreaLight){let D=n.rectArea[_];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(x),a.identity(),s.copy(w.matrixWorld),s.premultiply(x),a.extractRotation(s),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let D=n.point[m];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(x),m++}else if(w.isHemisphereLight){let D=n.hemi[v];D.direction.setFromMatrixPosition(w.matrixWorld),D.direction.transformDirection(x),v++}}}return{setup:l,setupView:h,state:n}}function ku(i){let e=new kx(i),t=[],n=[];function r(p){c.camera=p,t.length=0,n.length=0}function s(p){t.push(p)}function a(p){n.push(p)}function l(){e.setup(t)}function h(p){e.setupView(t,p)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:a}}function Bx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),l;return a===void 0?(l=new ku(i),e.set(r,[l])):s>=a.length?(l=new ku(i),a.push(l)):l=a[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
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
}`;function Hx(i,e,t){let n=new qr,r=new bt,s=new bt,a=new Jt,l=new Ya({depthPacking:iu}),h=new Za,c={},p=t.maxTextureSize,d={[Si]:Mn,[Mn]:Si,[Rn]:Rn},m=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:zx,fragmentShader:Vx}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let _=new nn;_.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new mn(_,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let g=this.type;this.render=function(P,O,H){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;let U=i.getRenderTarget(),S=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),b=i.state;b.setBlending(oi),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let z=g!==ai&&this.type===ai,j=g===ai&&this.type!==ai;for(let G=0,ee=P.length;G<ee;G++){let K=P[G],oe=K.shadow;if(oe===void 0){yt("WebGLShadowMap:",K,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;r.copy(oe.mapSize);let Y=oe.getFrameExtents();if(r.multiply(Y),s.copy(oe.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/Y.x),r.x=s.x*Y.x,oe.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/Y.y),r.y=s.y*Y.y,oe.mapSize.y=s.y)),oe.map===null||z===!0||j===!0){let Ae=this.type!==ai?{minFilter:An,magFilter:An}:{};oe.map!==null&&oe.map.dispose(),oe.map=new si(r.x,r.y,Ae),oe.map.texture.name=K.name+".shadowMap",oe.camera.updateProjectionMatrix()}i.setRenderTarget(oe.map),i.clear();let q=oe.getViewportCount();for(let Ae=0;Ae<q;Ae++){let Te=oe.getViewport(Ae);a.set(s.x*Te.x,s.y*Te.y,s.x*Te.z,s.y*Te.w),b.viewport(a),oe.updateMatrices(K,Ae),n=oe.getFrustum(),D(O,H,oe.camera,K,this.type)}oe.isPointLightShadow!==!0&&this.type===ai&&A(oe,H),oe.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(U,S,k)};function A(P,O){let H=e.update(v);m.defines.VSM_SAMPLES!==P.blurSamples&&(m.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new si(r.x,r.y)),m.uniforms.shadow_pass.value=P.map.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(O,null,H,m,v,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(O,null,H,f,v,null)}function w(P,O,H,U){let S=null,k=H.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(k!==void 0)S=k;else if(S=H.isPointLight===!0?h:l,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let b=S.uuid,z=O.uuid,j=c[b];j===void 0&&(j={},c[b]=j);let G=j[z];G===void 0&&(G=S.clone(),j[z]=G,O.addEventListener("dispose",I)),S=G}if(S.visible=O.visible,S.wireframe=O.wireframe,U===ai?S.side=O.shadowSide!==null?O.shadowSide:O.side:S.side=O.shadowSide!==null?O.shadowSide:d[O.side],S.alphaMap=O.alphaMap,S.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,S.map=O.map,S.clipShadows=O.clipShadows,S.clippingPlanes=O.clippingPlanes,S.clipIntersection=O.clipIntersection,S.displacementMap=O.displacementMap,S.displacementScale=O.displacementScale,S.displacementBias=O.displacementBias,S.wireframeLinewidth=O.wireframeLinewidth,S.linewidth=O.linewidth,H.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let b=i.properties.get(S);b.light=H}return S}function D(P,O,H,U,S){if(P.visible===!1)return;if(P.layers.test(O.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===ai)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,P.matrixWorld);let z=e.update(P),j=P.material;if(Array.isArray(j)){let G=z.groups;for(let ee=0,K=G.length;ee<K;ee++){let oe=G[ee],Y=j[oe.materialIndex];if(Y&&Y.visible){let q=w(P,Y,U,S);P.onBeforeShadow(i,P,O,H,z,q,oe),i.renderBufferDirect(H,null,z,q,P,oe),P.onAfterShadow(i,P,O,H,z,q,oe)}}}else if(j.visible){let G=w(P,j,U,S);P.onBeforeShadow(i,P,O,H,z,G,null),i.renderBufferDirect(H,null,z,G,P,null),P.onAfterShadow(i,P,O,H,z,G,null)}}let b=P.children;for(let z=0,j=b.length;z<j;z++)D(b[z],O,H,U,S)}function I(P){P.target.removeEventListener("dispose",I);for(let H in c){let U=c[H],S=P.target.uuid;S in U&&(U[S].dispose(),delete U[S])}}}var Gx={[ao]:oo,[lo]:uo,[co]:fo,[tr]:ho,[oo]:ao,[uo]:lo,[fo]:co,[ho]:tr};function Wx(i,e){function t(){let J=!1,ze=new Jt,Oe=null,We=new Jt(0,0,0,0);return{setMask:function(Ue){Oe!==Ue&&!J&&(i.colorMask(Ue,Ue,Ue,Ue),Oe=Ue)},setLocked:function(Ue){J=Ue},setClear:function(Ue,we,at,_t,kt){kt===!0&&(Ue*=_t,we*=_t,at*=_t),ze.set(Ue,we,at,_t),We.equals(ze)===!1&&(i.clearColor(Ue,we,at,_t),We.copy(ze))},reset:function(){J=!1,Oe=null,We.set(-1,0,0,0)}}}function n(){let J=!1,ze=!1,Oe=null,We=null,Ue=null;return{setReversed:function(we){if(ze!==we){let at=e.get("EXT_clip_control");we?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ze=we;let _t=Ue;Ue=null,this.setClear(_t)}},getReversed:function(){return ze},setTest:function(we){we?fe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(we){Oe!==we&&!J&&(i.depthMask(we),Oe=we)},setFunc:function(we){if(ze&&(we=Gx[we]),We!==we){switch(we){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}We=we}},setLocked:function(we){J=we},setClear:function(we){Ue!==we&&(ze&&(we=1-we),i.clearDepth(we),Ue=we)},reset:function(){J=!1,Oe=null,We=null,Ue=null,ze=!1}}}function r(){let J=!1,ze=null,Oe=null,We=null,Ue=null,we=null,at=null,_t=null,kt=null;return{setTest:function(it){J||(it?fe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(it){ze!==it&&!J&&(i.stencilMask(it),ze=it)},setFunc:function(it,wn,hn){(Oe!==it||We!==wn||Ue!==hn)&&(i.stencilFunc(it,wn,hn),Oe=it,We=wn,Ue=hn)},setOp:function(it,wn,hn){(we!==it||at!==wn||_t!==hn)&&(i.stencilOp(it,wn,hn),we=it,at=wn,_t=hn)},setLocked:function(it){J=it},setClear:function(it){kt!==it&&(i.clearStencil(it),kt=it)},reset:function(){J=!1,ze=null,Oe=null,We=null,Ue=null,we=null,at=null,_t=null,kt=null}}}let s=new t,a=new n,l=new r,h=new WeakMap,c=new WeakMap,p={},d={},m=new WeakMap,f=[],_=null,v=!1,x=null,g=null,A=null,w=null,D=null,I=null,P=null,O=new At(0,0,0),H=0,U=!1,S=null,k=null,b=null,z=null,j=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,K=0,oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ee=K>=1):oe.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ee=K>=2);let Y=null,q={},Ae=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),$=new Jt().fromArray(Ae),Ie=new Jt().fromArray(Te);function ke(J,ze,Oe,We){let Ue=new Uint8Array(4),we=i.createTexture();i.bindTexture(J,we),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<Oe;at++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(ze,0,i.RGBA,1,1,We,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(ze+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return we}let se={};se[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),fe(i.DEPTH_TEST),a.setFunc(tr),N(!1),Z(Zl),fe(i.CULL_FACE),te(oi);function fe(J){p[J]!==!0&&(i.enable(J),p[J]=!0)}function Ce(J){p[J]!==!1&&(i.disable(J),p[J]=!1)}function $e(J,ze){return d[J]!==ze?(i.bindFramebuffer(J,ze),d[J]=ze,J===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ze),J===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ze),!0):!1}function Ye(J,ze){let Oe=f,We=!1;if(J){Oe=m.get(ze),Oe===void 0&&(Oe=[],m.set(ze,Oe));let Ue=J.textures;if(Oe.length!==Ue.length||Oe[0]!==i.COLOR_ATTACHMENT0){for(let we=0,at=Ue.length;we<at;we++)Oe[we]=i.COLOR_ATTACHMENT0+we;Oe.length=Ue.length,We=!0}}else Oe[0]!==i.BACK&&(Oe[0]=i.BACK,We=!0);We&&i.drawBuffers(Oe)}function ht(J){return _!==J?(i.useProgram(J),_=J,!0):!1}let T={[ki]:i.FUNC_ADD,[Rh]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};T[Ph]=i.MIN,T[Dh]=i.MAX;let pe={[Lh]:i.ZERO,[Fh]:i.ONE,[Uh]:i.SRC_COLOR,[Da]:i.SRC_ALPHA,[Vh]:i.SRC_ALPHA_SATURATE,[Bh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[zh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Hh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[Wh]:i.CONSTANT_ALPHA,[Xh]:i.ONE_MINUS_CONSTANT_ALPHA};function te(J,ze,Oe,We,Ue,we,at,_t,kt,it){if(J===oi){v===!0&&(Ce(i.BLEND),v=!1);return}if(v===!1&&(fe(i.BLEND),v=!0),J!==Ch){if(J!==x||it!==U){if((g!==ki||D!==ki)&&(i.blendEquation(i.FUNC_ADD),g=ki,D=ki),it)switch(J){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",J);break}else switch(J){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",J);break}A=null,w=null,I=null,P=null,O.set(0,0,0),H=0,x=J,U=it}return}Ue=Ue||ze,we=we||Oe,at=at||We,(ze!==g||Ue!==D)&&(i.blendEquationSeparate(T[ze],T[Ue]),g=ze,D=Ue),(Oe!==A||We!==w||we!==I||at!==P)&&(i.blendFuncSeparate(pe[Oe],pe[We],pe[we],pe[at]),A=Oe,w=We,I=we,P=at),(_t.equals(O)===!1||kt!==H)&&(i.blendColor(_t.r,_t.g,_t.b,kt),O.copy(_t),H=kt),x=J,U=!1}function E(J,ze){J.side===Rn?Ce(i.CULL_FACE):fe(i.CULL_FACE);let Oe=J.side===Mn;ze&&(Oe=!Oe),N(Oe),J.blending===er&&J.transparent===!1?te(oi):te(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),s.setMask(J.colorWrite);let We=J.stencilWrite;l.setTest(We),We&&(l.setMask(J.stencilWriteMask),l.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),l.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),ce(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function N(J){S!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),S=J)}function Z(J){J!==Eh?(fe(i.CULL_FACE),J!==k&&(J===Zl?i.cullFace(i.BACK):J===Ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),k=J}function ge(J){J!==b&&(ee&&i.lineWidth(J),b=J)}function ce(J,ze,Oe){J?(fe(i.POLYGON_OFFSET_FILL),(z!==ze||j!==Oe)&&(i.polygonOffset(ze,Oe),z=ze,j=Oe)):Ce(i.POLYGON_OFFSET_FILL)}function re(J){J?fe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function me(J){J===void 0&&(J=i.TEXTURE0+G-1),Y!==J&&(i.activeTexture(J),Y=J)}function Me(J,ze,Oe){Oe===void 0&&(Y===null?Oe=i.TEXTURE0+G-1:Oe=Y);let We=q[Oe];We===void 0&&(We={type:void 0,texture:void 0},q[Oe]=We),(We.type!==J||We.texture!==ze)&&(Y!==Oe&&(i.activeTexture(Oe),Y=Oe),i.bindTexture(J,ze||se[J]),We.type=J,We.texture=ze)}function F(){let J=q[Y];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(J){J("WebGLState:",J)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(J){J("WebGLState:",J)}}function xe(){try{i.texSubImage2D(...arguments)}catch(J){J("WebGLState:",J)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(J){J("WebGLState:",J)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(J){J("WebGLState:",J)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(J){J("WebGLState:",J)}}function Ge(){try{i.texStorage2D(...arguments)}catch(J){J("WebGLState:",J)}}function je(){try{i.texStorage3D(...arguments)}catch(J){J("WebGLState:",J)}}function rt(){try{i.texImage2D(...arguments)}catch(J){J("WebGLState:",J)}}function be(){try{i.texImage3D(...arguments)}catch(J){J("WebGLState:",J)}}function Ne(J){$.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),$.copy(J))}function pt(J){Ie.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),Ie.copy(J))}function lt(J,ze){let Oe=c.get(ze);Oe===void 0&&(Oe=new WeakMap,c.set(ze,Oe));let We=Oe.get(J);We===void 0&&(We=i.getUniformBlockIndex(ze,J.name),Oe.set(J,We))}function Je(J,ze){let We=c.get(ze).get(J);h.get(ze)!==We&&(i.uniformBlockBinding(ze,We,J.__bindingPointIndex),h.set(ze,We))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},Y=null,q={},d={},m=new WeakMap,f=[],_=null,v=!1,x=null,g=null,A=null,w=null,D=null,I=null,P=null,O=new At(0,0,0),H=0,U=!1,S=null,k=null,b=null,z=null,j=null,$.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:fe,disable:Ce,bindFramebuffer:$e,drawBuffers:Ye,useProgram:ht,setBlending:te,setMaterial:E,setFlipSided:N,setCullFace:Z,setLineWidth:ge,setPolygonOffset:ce,setScissorTest:re,activeTexture:me,bindTexture:Me,unbindTexture:F,compressedTexImage2D:C,compressedTexImage3D:ne,texImage2D:rt,texImage3D:be,updateUBOMapping:lt,uniformBlockBinding:Je,texStorage2D:Ge,texStorage3D:je,texSubImage2D:xe,texSubImage3D:Ee,compressedTexSubImage2D:ue,compressedTexSubImage3D:Be,scissor:Ne,viewport:pt,reset:dt}}function Xx(i,e,t,n,r,s,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,p=new WeakMap,d,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,C){return f?new OffscreenCanvas(F,C):vs("canvas")}function v(F,C,ne){let xe=1,Ee=Me(F);if((Ee.width>ne||Ee.height>ne)&&(xe=ne/Math.max(Ee.width,Ee.height)),xe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ue=Math.floor(xe*Ee.width),Be=Math.floor(xe*Ee.height);d===void 0&&(d=_(ue,Be));let Ge=C?_(ue,Be):d;return Ge.width=ue,Ge.height=Be,Ge.getContext("2d").drawImage(F,0,0,ue,Be),yt("WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+ue+"x"+Be+")."),Ge}else return"data"in F&&yt("WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),F;return F}function x(F){return F.generateMipmaps}function g(F){i.generateMipmap(F)}function A(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(F,C,ne,xe,Ee=!1){if(F!==null){if(i[F]!==void 0)return i[F];yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ue=C;if(C===i.RED&&(ne===i.FLOAT&&(ue=i.R32F),ne===i.HALF_FLOAT&&(ue=i.R16F),ne===i.UNSIGNED_BYTE&&(ue=i.R8)),C===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.R8UI),ne===i.UNSIGNED_SHORT&&(ue=i.R16UI),ne===i.UNSIGNED_INT&&(ue=i.R32UI),ne===i.BYTE&&(ue=i.R8I),ne===i.SHORT&&(ue=i.R16I),ne===i.INT&&(ue=i.R32I)),C===i.RG&&(ne===i.FLOAT&&(ue=i.RG32F),ne===i.HALF_FLOAT&&(ue=i.RG16F),ne===i.UNSIGNED_BYTE&&(ue=i.RG8)),C===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.RG8UI),ne===i.UNSIGNED_SHORT&&(ue=i.RG16UI),ne===i.UNSIGNED_INT&&(ue=i.RG32UI),ne===i.BYTE&&(ue=i.RG8I),ne===i.SHORT&&(ue=i.RG16I),ne===i.INT&&(ue=i.RG32I)),C===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),ne===i.UNSIGNED_INT&&(ue=i.RGB32UI),ne===i.BYTE&&(ue=i.RGB8I),ne===i.SHORT&&(ue=i.RGB16I),ne===i.INT&&(ue=i.RGB32I)),C===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),ne===i.UNSIGNED_INT&&(ue=i.RGBA32UI),ne===i.BYTE&&(ue=i.RGBA8I),ne===i.SHORT&&(ue=i.RGBA16I),ne===i.INT&&(ue=i.RGBA32I)),C===i.RGB&&(ne===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),C===i.RGBA){let Be=Ee?xs:Ot.getTransfer(xe);ne===i.FLOAT&&(ue=i.RGBA32F),ne===i.HALF_FLOAT&&(ue=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(ue=Be===zt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function D(F,C){let ne;return F?C===null||C===qi||C===Jr?ne=i.DEPTH24_STENCIL8:C===li?ne=i.DEPTH32F_STENCIL8:C===jr&&(ne=i.DEPTH24_STENCIL8,yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===qi||C===Jr?ne=i.DEPTH_COMPONENT24:C===li?ne=i.DEPTH_COMPONENT32F:C===jr&&(ne=i.DEPTH_COMPONENT16),ne}function I(F,C){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==An&&F.minFilter!==Nn?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function P(F){let C=F.target;C.removeEventListener("dispose",P),H(C),C.isVideoTexture&&p.delete(C)}function O(F){let C=F.target;C.removeEventListener("dispose",O),S(C)}function H(F){let C=n.get(F);if(C.__webglInit===void 0)return;let ne=F.source,xe=m.get(ne);if(xe){let Ee=xe[C.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&U(F),Object.keys(xe).length===0&&m.delete(ne)}n.remove(F)}function U(F){let C=n.get(F);i.deleteTexture(C.__webglTexture);let ne=F.source,xe=m.get(ne);delete xe[C.__cacheKey],a.memory.textures--}function S(F){let C=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(C.__webglFramebuffer[xe]))for(let Ee=0;Ee<C.__webglFramebuffer[xe].length;Ee++)i.deleteFramebuffer(C.__webglFramebuffer[xe][Ee]);else i.deleteFramebuffer(C.__webglFramebuffer[xe]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[xe])}else{if(Array.isArray(C.__webglFramebuffer))for(let xe=0;xe<C.__webglFramebuffer.length;xe++)i.deleteFramebuffer(C.__webglFramebuffer[xe]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let xe=0;xe<C.__webglColorRenderbuffer.length;xe++)C.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[xe]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ne=F.textures;for(let xe=0,Ee=ne.length;xe<Ee;xe++){let ue=n.get(ne[xe]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(ne[xe])}n.remove(F)}let k=0;function b(){k=0}function z(){let F=k;return F>=r.maxTextures&&yt("WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),k+=1,F}function j(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function G(F,C){let ne=n.get(F);if(F.isVideoTexture&&re(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ne.__version!==F.version){let xe=F.image;if(xe===null)yt("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)yt("WebGLRenderer: Texture marked for update but image is incomplete");else{se(ne,F,C);return}}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+C)}function ee(F,C){let ne=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){se(ne,F,C);return}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+C)}function K(F,C){let ne=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){se(ne,F,C);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+C)}function oe(F,C){let ne=n.get(F);if(F.version>0&&ne.__version!==F.version){fe(ne,F,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+C)}let Y={[Fa]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},q={[An]:i.NEAREST,[tu]:i.NEAREST_MIPMAP_NEAREST,[zs]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Ae={[su]:i.NEVER,[uu]:i.ALWAYS,[au]:i.LESS,[cc]:i.LEQUAL,[ou]:i.EQUAL,[hu]:i.GEQUAL,[lu]:i.GREATER,[cu]:i.NOTEQUAL};function Te(F,C){if(C.type===li&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Nn||C.magFilter===go||C.magFilter===zs||C.magFilter===Xi||C.minFilter===Nn||C.minFilter===go||C.minFilter===zs||C.minFilter===Xi)&&yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Y[C.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Y[C.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Y[C.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,q[C.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,q[C.minFilter]),C.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Ae[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===An||C.minFilter!==zs&&C.minFilter!==Xi||C.type===li&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function $(F,C){let ne=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",P));let xe=C.source,Ee=m.get(xe);Ee===void 0&&(Ee={},m.set(xe,Ee));let ue=j(C);if(ue!==F.__cacheKey){Ee[ue]===void 0&&(Ee[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),Ee[ue].usedTimes++;let Be=Ee[F.__cacheKey];Be!==void 0&&(Ee[F.__cacheKey].usedTimes--,Be.usedTimes===0&&U(C)),F.__cacheKey=ue,F.__webglTexture=Ee[ue].texture}return ne}function Ie(F,C,ne){return Math.floor(Math.floor(F/ne)/C)}function ke(F,C,ne,xe){let ue=F.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ne,xe,C.data);else{ue.sort((be,Ne)=>be.start-Ne.start);let Be=0;for(let be=1;be<ue.length;be++){let Ne=ue[Be],pt=ue[be],lt=Ne.start+Ne.count,Je=Ie(pt.start,C.width,4),dt=Ie(Ne.start,C.width,4);pt.start<=lt+1&&Je===dt&&Ie(pt.start+pt.count-1,C.width,4)===Je?Ne.count=Math.max(Ne.count,pt.start+pt.count-Ne.start):(++Be,ue[Be]=pt)}ue.length=Be+1;let Ge=i.getParameter(i.UNPACK_ROW_LENGTH),je=i.getParameter(i.UNPACK_SKIP_PIXELS),rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let be=0,Ne=ue.length;be<Ne;be++){let pt=ue[be],lt=Math.floor(pt.start/4),Je=Math.ceil(pt.count/4),dt=lt%C.width,J=Math.floor(lt/C.width),ze=Je,Oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,dt,J,ze,Oe,ne,xe,C.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,je),i.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function se(F,C,ne){let xe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(xe=i.TEXTURE_3D);let Ee=$(F,C),ue=C.source;t.bindTexture(xe,F.__webglTexture,i.TEXTURE0+ne);let Be=n.get(ue);if(ue.version!==Be.__version||Ee===!0){t.activeTexture(i.TEXTURE0+ne);let Ge=Ot.getPrimaries(Ot.workingColorSpace),je=C.colorSpace===Ai?null:Ot.getPrimaries(C.colorSpace),rt=C.colorSpace===Ai||Ge===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let be=v(C.image,!1,r.maxTextureSize);be=me(C,be);let Ne=s.convert(C.format,C.colorSpace),pt=s.convert(C.type),lt=w(C.internalFormat,Ne,pt,C.colorSpace,C.isVideoTexture);Te(xe,C);let Je,dt=C.mipmaps,J=C.isVideoTexture!==!0,ze=Be.__version===void 0||Ee===!0,Oe=ue.dataReady,We=I(C,be);if(C.isDepthTexture)lt=D(C.format===Kr,C.type),ze&&(J?t.texStorage2D(i.TEXTURE_2D,1,lt,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,lt,be.width,be.height,0,Ne,pt,null));else if(C.isDataTexture)if(dt.length>0){J&&ze&&t.texStorage2D(i.TEXTURE_2D,We,lt,dt[0].width,dt[0].height);for(let Ue=0,we=dt.length;Ue<we;Ue++)Je=dt[Ue],J?Oe&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Je.width,Je.height,Ne,pt,Je.data):t.texImage2D(i.TEXTURE_2D,Ue,lt,Je.width,Je.height,0,Ne,pt,Je.data);C.generateMipmaps=!1}else J?(ze&&t.texStorage2D(i.TEXTURE_2D,We,lt,be.width,be.height),Oe&&ke(C,be,Ne,pt)):t.texImage2D(i.TEXTURE_2D,0,lt,be.width,be.height,0,Ne,pt,be.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){J&&ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,lt,dt[0].width,dt[0].height,be.depth);for(let Ue=0,we=dt.length;Ue<we;Ue++)if(Je=dt[Ue],C.format!==Gn)if(Ne!==null)if(J){if(Oe)if(C.layerUpdates.size>0){let at=xc(Je.width,Je.height,C.format,C.type);for(let _t of C.layerUpdates){let kt=Je.data.subarray(_t*at/Je.data.BYTES_PER_ELEMENT,(_t+1)*at/Je.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,_t,Je.width,Je.height,1,Ne,kt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,0,Je.width,Je.height,be.depth,Ne,Je.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ue,lt,Je.width,Je.height,be.depth,0,Je.data,0,0);else yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,0,Je.width,Je.height,be.depth,Ne,pt,Je.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ue,lt,Je.width,Je.height,be.depth,0,Ne,pt,Je.data)}else{J&&ze&&t.texStorage2D(i.TEXTURE_2D,We,lt,dt[0].width,dt[0].height);for(let Ue=0,we=dt.length;Ue<we;Ue++)Je=dt[Ue],C.format!==Gn?Ne!==null?J?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ue,0,0,Je.width,Je.height,Ne,Je.data):t.compressedTexImage2D(i.TEXTURE_2D,Ue,lt,Je.width,Je.height,0,Je.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Oe&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Je.width,Je.height,Ne,pt,Je.data):t.texImage2D(i.TEXTURE_2D,Ue,lt,Je.width,Je.height,0,Ne,pt,Je.data)}else if(C.isDataArrayTexture)if(J){if(ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,lt,be.width,be.height,be.depth),Oe)if(C.layerUpdates.size>0){let Ue=xc(be.width,be.height,C.format,C.type);for(let we of C.layerUpdates){let at=be.data.subarray(we*Ue/be.data.BYTES_PER_ELEMENT,(we+1)*Ue/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,be.width,be.height,1,Ne,pt,at)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ne,pt,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,be.width,be.height,be.depth,0,Ne,pt,be.data);else if(C.isData3DTexture)J?(ze&&t.texStorage3D(i.TEXTURE_3D,We,lt,be.width,be.height,be.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ne,pt,be.data)):t.texImage3D(i.TEXTURE_3D,0,lt,be.width,be.height,be.depth,0,Ne,pt,be.data);else if(C.isFramebufferTexture){if(ze)if(J)t.texStorage2D(i.TEXTURE_2D,We,lt,be.width,be.height);else{let Ue=be.width,we=be.height;for(let at=0;at<We;at++)t.texImage2D(i.TEXTURE_2D,at,lt,Ue,we,0,Ne,pt,null),Ue>>=1,we>>=1}}else if(dt.length>0){if(J&&ze){let Ue=Me(dt[0]);t.texStorage2D(i.TEXTURE_2D,We,lt,Ue.width,Ue.height)}for(let Ue=0,we=dt.length;Ue<we;Ue++)Je=dt[Ue],J?Oe&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Ne,pt,Je):t.texImage2D(i.TEXTURE_2D,Ue,lt,Ne,pt,Je);C.generateMipmaps=!1}else if(J){if(ze){let Ue=Me(be);t.texStorage2D(i.TEXTURE_2D,We,lt,Ue.width,Ue.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,pt,be)}else t.texImage2D(i.TEXTURE_2D,0,lt,Ne,pt,be);x(C)&&g(xe),Be.__version=ue.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function fe(F,C,ne){if(C.image.length!==6)return;let xe=$(F,C),Ee=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ne);let ue=n.get(Ee);if(Ee.version!==ue.__version||xe===!0){t.activeTexture(i.TEXTURE0+ne);let Be=Ot.getPrimaries(Ot.workingColorSpace),Ge=C.colorSpace===Ai?null:Ot.getPrimaries(C.colorSpace),je=C.colorSpace===Ai||Be===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let rt=C.isCompressedTexture||C.image[0].isCompressedTexture,be=C.image[0]&&C.image[0].isDataTexture,Ne=[];for(let we=0;we<6;we++)!rt&&!be?Ne[we]=v(C.image[we],!0,r.maxCubemapSize):Ne[we]=be?C.image[we].image:C.image[we],Ne[we]=me(C,Ne[we]);let pt=Ne[0],lt=s.convert(C.format,C.colorSpace),Je=s.convert(C.type),dt=w(C.internalFormat,lt,Je,C.colorSpace),J=C.isVideoTexture!==!0,ze=ue.__version===void 0||xe===!0,Oe=Ee.dataReady,We=I(C,pt);Te(i.TEXTURE_CUBE_MAP,C);let Ue;if(rt){J&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,dt,pt.width,pt.height);for(let we=0;we<6;we++){Ue=Ne[we].mipmaps;for(let at=0;at<Ue.length;at++){let _t=Ue[at];C.format!==Gn?lt!==null?J?Oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,0,0,_t.width,_t.height,lt,_t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,dt,_t.width,_t.height,0,_t.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,0,0,_t.width,_t.height,lt,Je,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,dt,_t.width,_t.height,0,lt,Je,_t.data)}}}else{if(Ue=C.mipmaps,J&&ze){Ue.length>0&&We++;let we=Me(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,dt,we.width,we.height)}for(let we=0;we<6;we++)if(be){J?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Ne[we].width,Ne[we].height,lt,Je,Ne[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,dt,Ne[we].width,Ne[we].height,0,lt,Je,Ne[we].data);for(let at=0;at<Ue.length;at++){let kt=Ue[at].image[we].image;J?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,0,0,kt.width,kt.height,lt,Je,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,dt,kt.width,kt.height,0,lt,Je,kt.data)}}else{J?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,lt,Je,Ne[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,dt,lt,Je,Ne[we]);for(let at=0;at<Ue.length;at++){let _t=Ue[at];J?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,0,0,lt,Je,_t.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,dt,lt,Je,_t.image[we])}}}x(C)&&g(i.TEXTURE_CUBE_MAP),ue.__version=Ee.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Ce(F,C,ne,xe,Ee,ue){let Be=s.convert(ne.format,ne.colorSpace),Ge=s.convert(ne.type),je=w(ne.internalFormat,Be,Ge,ne.colorSpace),rt=n.get(C),be=n.get(ne);if(be.__renderTarget=C,!rt.__hasExternalTextures){let Ne=Math.max(1,C.width>>ue),pt=Math.max(1,C.height>>ue);Ee===i.TEXTURE_3D||Ee===i.TEXTURE_2D_ARRAY?t.texImage3D(Ee,ue,je,Ne,pt,C.depth,0,Be,Ge,null):t.texImage2D(Ee,ue,je,Ne,pt,0,Be,Ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),ce(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,Ee,be.__webglTexture,0,ge(C)):(Ee===i.TEXTURE_2D||Ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,Ee,be.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(F,C,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,F),C.depthBuffer){let xe=C.depthTexture,Ee=xe&&xe.isDepthTexture?xe.type:null,ue=D(C.stencilBuffer,Ee),Be=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=ge(C);ce(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge,ue,C.width,C.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,ue,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ue,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,F)}else{let xe=C.textures;for(let Ee=0;Ee<xe.length;Ee++){let ue=xe[Ee],Be=s.convert(ue.format,ue.colorSpace),Ge=s.convert(ue.type),je=w(ue.internalFormat,Be,Ge,ue.colorSpace),rt=ge(C);ne&&ce(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,je,C.width,C.height):ce(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,je,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,je,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xe=n.get(C.depthTexture);xe.__renderTarget=C,(!xe.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),G(C.depthTexture,0);let Ee=xe.__webglTexture,ue=ge(C);if(C.depthTexture.format===kr)ce(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0);else if(C.depthTexture.format===Kr)ce(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function ht(F){let C=n.get(F),ne=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let xe=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),xe){let Ee=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,xe.removeEventListener("dispose",Ee)};xe.addEventListener("dispose",Ee),C.__depthDisposeCallback=Ee}C.__boundDepthTexture=xe}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");let xe=F.texture.mipmaps;xe&&xe.length>0?Ye(C.__webglFramebuffer[0],F):Ye(C.__webglFramebuffer,F)}else if(ne){C.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[xe]),C.__webglDepthbuffer[xe]===void 0)C.__webglDepthbuffer[xe]=i.createRenderbuffer(),$e(C.__webglDepthbuffer[xe],F,!1);else{let Ee=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=C.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,ue)}}else{let xe=F.texture.mipmaps;if(xe&&xe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),$e(C.__webglDepthbuffer,F,!1);else{let Ee=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,ue)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function T(F,C,ne){let xe=n.get(F);C!==void 0&&Ce(xe.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&ht(F)}function pe(F){let C=F.texture,ne=n.get(F),xe=n.get(C);F.addEventListener("dispose",O);let Ee=F.textures,ue=F.isWebGLCubeRenderTarget===!0,Be=Ee.length>1;if(Be||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=C.version,a.memory.textures++),ue){ne.__webglFramebuffer=[];for(let Ge=0;Ge<6;Ge++)if(C.mipmaps&&C.mipmaps.length>0){ne.__webglFramebuffer[Ge]=[];for(let je=0;je<C.mipmaps.length;je++)ne.__webglFramebuffer[Ge][je]=i.createFramebuffer()}else ne.__webglFramebuffer[Ge]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Ge=0;Ge<C.mipmaps.length;Ge++)ne.__webglFramebuffer[Ge]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Be)for(let Ge=0,je=Ee.length;Ge<je;Ge++){let rt=n.get(Ee[Ge]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&ce(F)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Ge=0;Ge<Ee.length;Ge++){let je=Ee[Ge];ne.__webglColorRenderbuffer[Ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[Ge]);let rt=s.convert(je.format,je.colorSpace),be=s.convert(je.type),Ne=w(je.internalFormat,rt,be,je.colorSpace,F.isXRRenderTarget===!0),pt=ge(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Ne,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,ne.__webglColorRenderbuffer[Ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(ne.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),Te(i.TEXTURE_CUBE_MAP,C);for(let Ge=0;Ge<6;Ge++)if(C.mipmaps&&C.mipmaps.length>0)for(let je=0;je<C.mipmaps.length;je++)Ce(ne.__webglFramebuffer[Ge][je],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,je);else Ce(ne.__webglFramebuffer[Ge],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0);x(C)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let Ge=0,je=Ee.length;Ge<je;Ge++){let rt=Ee[Ge],be=n.get(rt),Ne=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ne=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,be.__webglTexture),Te(Ne,rt),Ce(ne.__webglFramebuffer,F,rt,i.COLOR_ATTACHMENT0+Ge,Ne,0),x(rt)&&g(Ne)}t.unbindTexture()}else{let Ge=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ge=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ge,xe.__webglTexture),Te(Ge,C),C.mipmaps&&C.mipmaps.length>0)for(let je=0;je<C.mipmaps.length;je++)Ce(ne.__webglFramebuffer[je],F,C,i.COLOR_ATTACHMENT0,Ge,je);else Ce(ne.__webglFramebuffer,F,C,i.COLOR_ATTACHMENT0,Ge,0);x(C)&&g(Ge),t.unbindTexture()}F.depthBuffer&&ht(F)}function te(F){let C=F.textures;for(let ne=0,xe=C.length;ne<xe;ne++){let Ee=C[ne];if(x(Ee)){let ue=A(F),Be=n.get(Ee).__webglTexture;t.bindTexture(ue,Be),g(ue),t.unbindTexture()}}}let E=[],N=[];function Z(F){if(F.samples>0){if(ce(F)===!1){let C=F.textures,ne=F.width,xe=F.height,Ee=i.COLOR_BUFFER_BIT,ue=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(F),Ge=C.length>1;if(Ge)for(let rt=0;rt<C.length;rt++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let je=F.texture.mipmaps;je&&je.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let rt=0;rt<C.length;rt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Ee|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Ee|=i.STENCIL_BUFFER_BIT)),Ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[rt]);let be=n.get(C[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,ne,xe,0,0,ne,xe,Ee,i.NEAREST),h===!0&&(E.length=0,N.length=0,E.push(i.COLOR_ATTACHMENT0+rt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(E.push(ue),N.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,E))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ge)for(let rt=0;rt<C.length;rt++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Be.__webglColorRenderbuffer[rt]);let be=n.get(C[rt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&h){let C=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ge(F){return Math.min(r.maxSamples,F.samples)}function ce(F){let C=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function re(F){let C=a.render.frame;p.get(F)!==C&&(p.set(F,C),F.update())}function me(F,C){let ne=F.colorSpace,xe=F.format,Ee=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ne!==nr&&ne!==Ai&&(Ot.getTransfer(ne)===zt?(xe!==Gn||Ee!==Qn)&&yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",ne)),C}function Me(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=b,this.setTexture2D=G,this.setTexture2DArray=ee,this.setTexture3D=K,this.setTextureCube=oe,this.rebindTextures=T,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ce}function qx(i,e){function t(n,r=Ai){let s,a=Ot.getTransfer(r);if(n===Qn)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tc)return i.BYTE;if(n===nc)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===xo)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===sc)return i.ALPHA;if(n===ac)return i.RGB;if(n===Gn)return i.RGBA;if(n===kr)return i.DEPTH_COMPONENT;if(n===Kr)return i.DEPTH_STENCIL;if(n===oc)return i.RED;if(n===yo)return i.RED_INTEGER;if(n===bo)return i.RG;if(n===So)return i.RG_INTEGER;if(n===Mo)return i.RGBA_INTEGER;if(n===Vs||n===Hs||n===Gs||n===Ws)if(a===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Vs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Vs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ws)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Eo||n===Ao||n===To)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===wo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Ro||n===Io)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Co||n===Ro)return a===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Io)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Do||n===Lo||n===Fo||n===Uo||n===No||n===Oo||n===ko||n===Bo||n===zo||n===Vo||n===Ho||n===Go||n===Wo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Po)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===qo||n===Yo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Xo)return a===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===$o||n===jo||n===Jo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ts(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Hn({vertexShader:Yx,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mn(new Rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends ri{constructor(e,t){super();let n=this,r=null,s=1,a=null,l="local-floor",h=1,c=null,p=null,d=null,m=null,f=null,_=null,v=typeof XRWebGLBinding<"u",x=new Rc,g={},A=t.getContextAttributes(),w=null,D=null,I=[],P=[],O=new bt,H=null,U=new _n;U.viewport=new Jt;let S=new _n;S.viewport=new Jt;let k=[U,S],b=new ro,z=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let fe=I[se];return fe===void 0&&(fe=new Xr,I[se]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(se){let fe=I[se];return fe===void 0&&(fe=new Xr,I[se]=fe),fe.getGripSpace()},this.getHand=function(se){let fe=I[se];return fe===void 0&&(fe=new Xr,I[se]=fe),fe.getHandSpace()};function G(se){let fe=P.indexOf(se.inputSource);if(fe===-1)return;let Ce=I[fe];Ce!==void 0&&(Ce.update(se.inputSource,se.frame,c||a),Ce.dispatchEvent({type:se.type,data:se.inputSource}))}function ee(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",ee),r.removeEventListener("inputsourceschange",K);for(let se=0;se<I.length;se++){let fe=P[se];fe!==null&&(P[se]=null,I[se].disconnect(fe))}z=null,j=null,x.reset();for(let se in g)delete g[se];e.setRenderTarget(w),f=null,m=null,d=null,r=null,D=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(H),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,n.isPresenting===!0&&yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){l=se,n.isPresenting===!0&&yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",ee),r.addEventListener("inputsourceschange",K),A.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(O),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,$e=null,Ye=null;A.depth&&(Ye=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=A.stencil?Kr:kr,$e=A.stencil?Jr:qi);let ht={colorFormat:t.RGBA8,depthFormat:Ye,scaleFactor:s};d=this.getBinding(),m=d.createProjectionLayer(ht),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),D=new si(m.textureWidth,m.textureHeight,{format:Gn,type:Qn,depthTexture:new As(m.textureWidth,m.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let Ce={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Ce),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),D=new si(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await r.requestReferenceSpace(l),ke.setContext(r),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(se){for(let fe=0;fe<se.removed.length;fe++){let Ce=se.removed[fe],$e=P.indexOf(Ce);$e>=0&&(P[$e]=null,I[$e].disconnect(Ce))}for(let fe=0;fe<se.added.length;fe++){let Ce=se.added[fe],$e=P.indexOf(Ce);if($e===-1){for(let ht=0;ht<I.length;ht++)if(ht>=P.length){P.push(Ce),$e=ht;break}else if(P[ht]===null){P[ht]=Ce,$e=ht;break}if($e===-1)break}let Ye=I[$e];Ye&&Ye.connect(Ce)}}let oe=new ie,Y=new ie;function q(se,fe,Ce){oe.setFromMatrixPosition(fe.matrixWorld),Y.setFromMatrixPosition(Ce.matrixWorld);let $e=oe.distanceTo(Y),Ye=fe.projectionMatrix.elements,ht=Ce.projectionMatrix.elements,T=Ye[14]/(Ye[10]-1),pe=Ye[14]/(Ye[10]+1),te=(Ye[9]+1)/Ye[5],E=(Ye[9]-1)/Ye[5],N=(Ye[8]-1)/Ye[0],Z=(ht[8]+1)/ht[0],ge=T*N,ce=T*Z,re=$e/(-N+Z),me=re*-N;if(fe.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(me),se.translateZ(re),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Ye[10]===-1)se.projectionMatrix.copy(fe.projectionMatrix),se.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let Me=T+re,F=pe+re,C=ge-me,ne=ce+($e-me),xe=te*pe/F*Me,Ee=E*pe/F*Me;se.projectionMatrix.makePerspective(C,ne,xe,Ee,Me,F),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function Ae(se,fe){fe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(fe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;let fe=se.near,Ce=se.far;x.texture!==null&&(x.depthNear>0&&(fe=x.depthNear),x.depthFar>0&&(Ce=x.depthFar)),b.near=S.near=U.near=fe,b.far=S.far=U.far=Ce,(z!==b.near||j!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),z=b.near,j=b.far),b.layers.mask=se.layers.mask|6,U.layers.mask=b.layers.mask&3,S.layers.mask=b.layers.mask&5;let $e=se.parent,Ye=b.cameras;Ae(b,$e);for(let ht=0;ht<Ye.length;ht++)Ae(Ye[ht],$e);Ye.length===2?q(b,U,S):b.projectionMatrix.copy(U.projectionMatrix),Te(se,b,$e)};function Te(se,fe,Ce){Ce===null?se.matrix.copy(fe.matrixWorld):(se.matrix.copy(Ce.matrixWorld),se.matrix.invert(),se.matrix.multiply(fe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(fe.projectionMatrix),se.projectionMatrixInverse.copy(fe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Vr*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(m===null&&f===null))return h},this.setFoveation=function(se){h=se,m!==null&&(m.fixedFoveation=se),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=se)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)},this.getCameraTexture=function(se){return g[se]};let $=null;function Ie(se,fe){if(p=fe.getViewerPose(c||a),_=fe,p!==null){let Ce=p.views;f!==null&&(e.setRenderTargetFramebuffer(D,f.framebuffer),e.setRenderTarget(D));let $e=!1;Ce.length!==b.cameras.length&&(b.cameras.length=0,$e=!0);for(let pe=0;pe<Ce.length;pe++){let te=Ce[pe],E=null;if(f!==null)E=f.getViewport(te);else{let Z=d.getViewSubImage(m,te);E=Z.viewport,pe===0&&(e.setRenderTargetTextures(D,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(D))}let N=k[pe];N===void 0&&(N=new _n,N.layers.enable(pe),N.viewport=new Jt,k[pe]=N),N.matrix.fromArray(te.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(te.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(E.x,E.y,E.width,E.height),pe===0&&(b.matrix.copy(N.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),$e===!0&&b.cameras.push(N)}let Ye=r.enabledFeatures;if(Ye&&Ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let pe=d.getDepthInformation(Ce[0]);pe&&pe.isValid&&pe.texture&&x.init(pe,r.renderState)}if(Ye&&Ye.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let pe=0;pe<Ce.length;pe++){let te=Ce[pe].camera;if(te){let E=g[te];E||(E=new Ts,g[te]=E);let N=d.getCameraImage(te);E.sourceTexture=N}}}}for(let Ce=0;Ce<I.length;Ce++){let $e=P[Ce],Ye=I[Ce];$e!==null&&Ye!==void 0&&Ye.update($e,fe,c||a)}$&&$(se,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),_=null}let ke=new Bu;ke.setAnimationLoop(Ie),this.setAnimationLoop=function(se){$=se},this.dispose=function(){}}},fr=new On,$x=new Gt;function jx(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,pc(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function r(x,g,A,w,D){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(x,g):g.isMeshToonMaterial?(s(x,g),d(x,g)):g.isMeshPhongMaterial?(s(x,g),p(x,g)):g.isMeshStandardMaterial?(s(x,g),m(x,g),g.isMeshPhysicalMaterial&&f(x,g,D)):g.isMeshMatcapMaterial?(s(x,g),_(x,g)):g.isMeshDepthMaterial?s(x,g):g.isMeshDistanceMaterial?(s(x,g),v(x,g)):g.isMeshNormalMaterial?s(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&l(x,g)):g.isPointsMaterial?h(x,g,A,w):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Mn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Mn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let A=e.get(g),w=A.envMap,D=A.envMapRotation;w&&(x.envMap.value=w,fr.copy(D),fr.x*=-1,fr.y*=-1,fr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),x.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(fr)),x.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function l(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function h(x,g,A,w){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*A,x.scale.value=w*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function p(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function d(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function m(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,A){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,g){g.matcap&&(x.matcap.value=g.matcap)}function v(x,g){let A=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Jx(i,e,t,n){let r={},s={},a=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(A,w){let D=w.program;n.uniformBlockBinding(A,D)}function c(A,w){let D=r[A.id];D===void 0&&(_(A),D=p(A),r[A.id]=D,A.addEventListener("dispose",x));let I=w.program;n.updateUBOMapping(A,I);let P=e.render.frame;s[A.id]!==P&&(m(A),s[A.id]=P)}function p(A){let w=d();A.__bindingPointIndex=w;let D=i.createBuffer(),I=A.__size,P=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,I,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,D),D}function d(){for(let A=0;A<l;A++)if(a.indexOf(A)===-1)return a.push(A),A;return It("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){let w=r[A.id],D=A.uniforms,I=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let P=0,O=D.length;P<O;P++){let H=Array.isArray(D[P])?D[P]:[D[P]];for(let U=0,S=H.length;U<S;U++){let k=H[U];if(f(k,P,U,I)===!0){let b=k.__offset,z=Array.isArray(k.value)?k.value:[k.value],j=0;for(let G=0;G<z.length;G++){let ee=z[G],K=v(ee);typeof ee=="number"||typeof ee=="boolean"?(k.__data[0]=ee,i.bufferSubData(i.UNIFORM_BUFFER,b+j,k.__data)):ee.isMatrix3?(k.__data[0]=ee.elements[0],k.__data[1]=ee.elements[1],k.__data[2]=ee.elements[2],k.__data[3]=0,k.__data[4]=ee.elements[3],k.__data[5]=ee.elements[4],k.__data[6]=ee.elements[5],k.__data[7]=0,k.__data[8]=ee.elements[6],k.__data[9]=ee.elements[7],k.__data[10]=ee.elements[8],k.__data[11]=0):(ee.toArray(k.__data,j),j+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,b,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,w,D,I){let P=A.value,O=w+"_"+D;if(I[O]===void 0)return typeof P=="number"||typeof P=="boolean"?I[O]=P:I[O]=P.clone(),!0;{let H=I[O];if(typeof P=="number"||typeof P=="boolean"){if(H!==P)return I[O]=P,!0}else if(H.equals(P)===!1)return H.copy(P),!0}return!1}function _(A){let w=A.uniforms,D=0,I=16;for(let O=0,H=w.length;O<H;O++){let U=Array.isArray(w[O])?w[O]:[w[O]];for(let S=0,k=U.length;S<k;S++){let b=U[S],z=Array.isArray(b.value)?b.value:[b.value];for(let j=0,G=z.length;j<G;j++){let ee=z[j],K=v(ee),oe=D%I,Y=oe%K.boundary,q=oe+Y;D+=Y,q!==0&&I-q<K.storage&&(D+=I-q),b.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=D,D+=K.storage}}}let P=D%I;return P>0&&(D+=I-P),A.__size=D,A.__cache={},this}function v(A){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):yt("WebGLRenderer: Unsupported uniform value type.",A),w}function x(A){let w=A.target;w.removeEventListener("dispose",x);let D=a.indexOf(w.__bindingPointIndex);a.splice(D,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function g(){for(let A in r)i.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:h,update:c,dispose:g}}var Kx=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ti=null;function Qx(){return Ti===null&&(Ti=new Ha(Kx,32,32,bo,cr),Ti.minFilter=Nn,Ti.magFilter=Nn,Ti.wrapS=ii,Ti.wrapT=ii,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var tl=class{constructor(e={}){let{canvas:t=du(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=new Set([Mo,So,yo]),v=new Set([Qn,qi,jr,Jr,_o,vo]),x=new Uint32Array(4),g=new Int32Array(4),A=null,w=null,D=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1;this._outputColorSpace=Un;let H=0,U=0,S=null,k=-1,b=null,z=new Jt,j=new Jt,G=null,ee=new At(0),K=0,oe=t.width,Y=t.height,q=1,Ae=null,Te=null,$=new Jt(0,0,oe,Y),Ie=new Jt(0,0,oe,Y),ke=!1,se=new qr,fe=!1,Ce=!1,$e=new Gt,Ye=new ie,ht=new Jt,T={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function te(){return S===null?q:1}let E=n;function N(B,he){return t.getContext(B,he)}try{let B={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${so}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",at,!1),E===null){let he="webgl2";if(E=N(he,B),E===null)throw N(he)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw B("WebGLRenderer: "+B.message),B}let Z,ge,ce,re,me,Me,F,C,ne,xe,Ee,ue,Be,Ge,je,rt,be,Ne,pt,lt,Je,dt,J,ze;function Oe(){Z=new mg(E),Z.init(),dt=new qx(E,Z),ge=new ag(E,Z,e,dt),ce=new Wx(E,Z),ge.reversedDepthBuffer&&m&&ce.buffers.depth.setReversed(!0),re=new _g(E),me=new Px,Me=new Xx(E,Z,ce,me,ge,dt,re),F=new lg(P),C=new pg(P),ne=new Sp(E),J=new rg(E,ne),xe=new gg(E,ne,re,J),Ee=new yg(E,xe,ne,re),pt=new vg(E,ge,Me),rt=new og(me),ue=new Ix(P,F,C,Z,ge,J,rt),Be=new jx(P,me),Ge=new Lx,je=new Bx(Z),Ne=new ig(P,F,C,ce,Ee,f,h),be=new Hx(P,Ee,ge),ze=new Jx(E,re,ge,ce),lt=new sg(E,Z,re),Je=new xg(E,Z,re),re.programs=ue.programs,P.capabilities=ge,P.extensions=Z,P.properties=me,P.renderLists=Ge,P.shadowMap=be,P.state=ce,P.info=re}Oe();let We=new Ic(P,E);this.xr=We,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let B=Z.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Z.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(B){B!==void 0&&(q=B,this.setSize(oe,Y,!1))},this.getSize=function(B){return B.set(oe,Y)},this.setSize=function(B,he,_e=!0){if(We.isPresenting){yt("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=B,Y=he,t.width=Math.floor(B*q),t.height=Math.floor(he*q),_e===!0&&(t.style.width=B+"px",t.style.height=he+"px"),this.setViewport(0,0,B,he)},this.getDrawingBufferSize=function(B){return B.set(oe*q,Y*q).floor()},this.setDrawingBufferSize=function(B,he,_e){oe=B,Y=he,q=_e,t.width=Math.floor(B*_e),t.height=Math.floor(he*_e),this.setViewport(0,0,B,he)},this.getCurrentViewport=function(B){return B.copy(z)},this.getViewport=function(B){return B.copy($)},this.setViewport=function(B,he,_e,ye){B.isVector4?$.set(B.x,B.y,B.z,B.w):$.set(B,he,_e,ye),ce.viewport(z.copy($).multiplyScalar(q).round())},this.getScissor=function(B){return B.copy(Ie)},this.setScissor=function(B,he,_e,ye){B.isVector4?Ie.set(B.x,B.y,B.z,B.w):Ie.set(B,he,_e,ye),ce.scissor(j.copy(Ie).multiplyScalar(q).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(B){ce.setScissorTest(ke=B)},this.setOpaqueSort=function(B){Ae=B},this.setTransparentSort=function(B){Te=B},this.getClearColor=function(B){return B.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(B=!0,he=!0,_e=!0){let ye=0;if(B){let de=!1;if(S!==null){let Ve=S.texture.format;de=_.has(Ve)}if(de){let Ve=S.texture.type,Qe=v.has(Ve),Ke=Ne.getClearColor(),et=Ne.getClearAlpha(),ut=Ke.r,mt=Ke.g,ft=Ke.b;Qe?(x[0]=ut,x[1]=mt,x[2]=ft,x[3]=et,E.clearBufferuiv(E.COLOR,0,x)):(g[0]=ut,g[1]=mt,g[2]=ft,g[3]=et,E.clearBufferiv(E.COLOR,0,g))}else ye|=E.COLOR_BUFFER_BIT}he&&(ye|=E.DEPTH_BUFFER_BIT),_e&&(ye|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",at,!1),Ne.dispose(),Ge.dispose(),je.dispose(),me.dispose(),F.dispose(),C.dispose(),Ee.dispose(),J.dispose(),ze.dispose(),ue.dispose(),We.dispose(),We.removeEventListener("sessionstart",hi),We.removeEventListener("sessionend",Ri),Bn.stop()};function Ue(B){B.preventDefault(),dc("WebGLRenderer: Context Lost."),O=!0}function we(){dc("WebGLRenderer: Context Restored."),O=!1;let B=re.autoReset,he=be.enabled,_e=be.autoUpdate,ye=be.needsUpdate,de=be.type;Oe(),re.autoReset=B,be.enabled=he,be.autoUpdate=_e,be.needsUpdate=ye,be.type=de}function at(B){It("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function _t(B){let he=B.target;he.removeEventListener("dispose",_t),kt(he)}function kt(B){it(B),me.remove(B)}function it(B){let he=me.get(B).programs;he!==void 0&&(he.forEach(function(_e){ue.releaseProgram(_e)}),B.isShaderMaterial&&ue.releaseShaderCache(B))}this.renderBufferDirect=function(B,he,_e,ye,de,Ve){he===null&&(he=T);let Qe=de.isMesh&&de.matrixWorld.determinant()<0,Ke=Zi(B,he,_e,ye,de);ce.setMaterial(ye,Qe);let et=_e.index,ut=1;if(ye.wireframe===!0){if(et=xe.getWireframeAttribute(_e),et===void 0)return;ut=2}let mt=_e.drawRange,ft=_e.attributes.position,gt=mt.start*ut,Ut=(mt.start+mt.count)*ut;Ve!==null&&(gt=Math.max(gt,Ve.start*ut),Ut=Math.min(Ut,(Ve.start+Ve.count)*ut)),et!==null?(gt=Math.max(gt,0),Ut=Math.min(Ut,et.count)):ft!=null&&(gt=Math.max(gt,0),Ut=Math.min(Ut,ft.count));let Xt=Ut-gt;if(Xt<0||Xt===1/0)return;J.setup(de,ye,Ke,_e,et);let Yt,Bt=lt;if(et!==null&&(Yt=ne.get(et),Bt=Je,Bt.setIndex(Yt)),de.isMesh)ye.wireframe===!0?(ce.setLineWidth(ye.wireframeLinewidth*te()),Bt.setMode(E.LINES)):Bt.setMode(E.TRIANGLES);else if(de.isLine){let ct=ye.linewidth;ct===void 0&&(ct=1),ce.setLineWidth(ct*te()),de.isLineSegments?Bt.setMode(E.LINES):de.isLineLoop?Bt.setMode(E.LINE_LOOP):Bt.setMode(E.LINE_STRIP)}else de.isPoints?Bt.setMode(E.POINTS):de.isSprite&&Bt.setMode(E.TRIANGLES);if(de.isBatchedMesh)if(de._multiDrawInstances!==null)zr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Bt.renderMultiDrawInstances(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount,de._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Bt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let ct=de._multiDrawStarts,Nt=de._multiDrawCounts,Dt=de._multiDrawCount,en=et?ne.get(et).bytesPerElement:1,on=me.get(ye).currentProgram.getUniforms();for(let W=0;W<Dt;W++)on.setValue(E,"_gl_DrawID",W),Bt.render(ct[W]/en,Nt[W])}else if(de.isInstancedMesh)Bt.renderInstances(gt,Xt,de.count);else if(_e.isInstancedBufferGeometry){let ct=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,Nt=Math.min(_e.instanceCount,ct);Bt.renderInstances(gt,Xt,Nt)}else Bt.render(gt,Xt)};function wn(B,he,_e){B.transparent===!0&&B.side===Rn&&B.forceSinglePass===!1?(B.side=Mn,B.needsUpdate=!0,ui(B,he,_e),B.side=Si,B.needsUpdate=!0,ui(B,he,_e),B.side=Rn):ui(B,he,_e)}this.compile=function(B,he,_e=null){_e===null&&(_e=B),w=je.get(_e),w.init(he),I.push(w),_e.traverseVisible(function(de){de.isLight&&de.layers.test(he.layers)&&(w.pushLight(de),de.castShadow&&w.pushShadow(de))}),B!==_e&&B.traverseVisible(function(de){de.isLight&&de.layers.test(he.layers)&&(w.pushLight(de),de.castShadow&&w.pushShadow(de))}),w.setupLights();let ye=new Set;return B.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Ve=de.material;if(Ve)if(Array.isArray(Ve))for(let Qe=0;Qe<Ve.length;Qe++){let Ke=Ve[Qe];wn(Ke,_e,de),ye.add(Ke)}else wn(Ve,_e,de),ye.add(Ve)}),w=I.pop(),ye},this.compileAsync=function(B,he,_e=null){let ye=this.compile(B,he,_e);return new Promise(de=>{function Ve(){if(ye.forEach(function(Qe){me.get(Qe).currentProgram.isReady()&&ye.delete(Qe)}),ye.size===0){de(B);return}setTimeout(Ve,10)}Z.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let hn=null;function ei(B){hn&&hn(B)}function hi(){Bn.stop()}function Ri(){Bn.start()}let Bn=new Bu;Bn.setAnimationLoop(ei),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(B){hn=B,We.setAnimationLoop(B),B===null?Bn.stop():Bn.start()},We.addEventListener("sessionstart",hi),We.addEventListener("sessionend",Ri),this.render=function(B,he){if(he!==void 0&&he.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),he.parent===null&&he.matrixWorldAutoUpdate===!0&&he.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(We.cameraAutoUpdate===!0&&We.updateCamera(he),he=We.getCamera()),B.isScene===!0&&B.onBeforeRender(P,B,he,S),w=je.get(B,I.length),w.init(he),I.push(w),$e.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),se.setFromProjectionMatrix($e,Kn,he.reversedDepth),Ce=this.localClippingEnabled,fe=rt.init(this.clippingPlanes,Ce),A=Ge.get(B,D.length),A.init(),D.push(A),We.enabled===!0&&We.isPresenting===!0){let Ve=P.xr.getDepthSensingMesh();Ve!==null&&Wn(Ve,he,-1/0,P.sortObjects)}Wn(B,he,0,P.sortObjects),A.finish(),P.sortObjects===!0&&A.sort(Ae,Te),pe=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,pe&&Ne.addToRenderList(A,B),this.info.render.frame++,fe===!0&&rt.beginShadows();let _e=w.state.shadowsArray;be.render(_e,B,he),fe===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=A.opaque,de=A.transmissive;if(w.setupLights(),he.isArrayCamera){let Ve=he.cameras;if(de.length>0)for(let Qe=0,Ke=Ve.length;Qe<Ke;Qe++){let et=Ve[Qe];ti(ye,de,B,et)}pe&&Ne.render(B);for(let Qe=0,Ke=Ve.length;Qe<Ke;Qe++){let et=Ve[Qe];R(A,B,et,et.viewport)}}else de.length>0&&ti(ye,de,B,he),pe&&Ne.render(B),R(A,B,he);S!==null&&U===0&&(Me.updateMultisampleRenderTarget(S),Me.updateRenderTargetMipmap(S)),B.isScene===!0&&B.onAfterRender(P,B,he),J.resetDefaultState(),k=-1,b=null,I.pop(),I.length>0?(w=I[I.length-1],fe===!0&&rt.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,D.pop(),D.length>0?A=D[D.length-1]:A=null};function Wn(B,he,_e,ye){if(B.visible===!1)return;if(B.layers.test(he.layers)){if(B.isGroup)_e=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(he);else if(B.isLight)w.pushLight(B),B.castShadow&&w.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||se.intersectsSprite(B)){ye&&ht.setFromMatrixPosition(B.matrixWorld).applyMatrix4($e);let Qe=Ee.update(B),Ke=B.material;Ke.visible&&A.push(B,Qe,Ke,_e,ht.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||se.intersectsObject(B))){let Qe=Ee.update(B),Ke=B.material;if(ye&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),ht.copy(B.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),ht.copy(Qe.boundingSphere.center)),ht.applyMatrix4(B.matrixWorld).applyMatrix4($e)),Array.isArray(Ke)){let et=Qe.groups;for(let ut=0,mt=et.length;ut<mt;ut++){let ft=et[ut],gt=Ke[ft.materialIndex];gt&&gt.visible&&A.push(B,Qe,gt,_e,ht.z,ft)}}else Ke.visible&&A.push(B,Qe,Ke,_e,ht.z,null)}}let Ve=B.children;for(let Qe=0,Ke=Ve.length;Qe<Ke;Qe++)Wn(Ve[Qe],he,_e,ye)}function R(B,he,_e,ye){let{opaque:de,transmissive:Ve,transparent:Qe}=B;w.setupLightsView(_e),fe===!0&&rt.setGlobalState(P.clippingPlanes,_e),ye&&ce.viewport(z.copy(ye)),de.length>0&&Ct(de,he,_e),Ve.length>0&&Ct(Ve,he,_e),Qe.length>0&&Ct(Qe,he,_e),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function ti(B,he,_e,ye){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;w.state.transmissionRenderTarget[ye.id]===void 0&&(w.state.transmissionRenderTarget[ye.id]=new si(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?cr:Qn,minFilter:Xi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));let Ve=w.state.transmissionRenderTarget[ye.id],Qe=ye.viewport||z;Ve.setSize(Qe.z*P.transmissionResolutionScale,Qe.w*P.transmissionResolutionScale);let Ke=P.getRenderTarget(),et=P.getActiveCubeFace(),ut=P.getActiveMipmapLevel();P.setRenderTarget(Ve),P.getClearColor(ee),K=P.getClearAlpha(),K<1&&P.setClearColor(16777215,.5),P.clear(),pe&&Ne.render(_e);let mt=P.toneMapping;P.toneMapping=Ei;let ft=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),w.setupLightsView(ye),fe===!0&&rt.setGlobalState(P.clippingPlanes,ye),Ct(B,_e,ye),Me.updateMultisampleRenderTarget(Ve),Me.updateRenderTargetMipmap(Ve),Z.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Ut=0,Xt=he.length;Ut<Xt;Ut++){let Yt=he[Ut],{object:Bt,geometry:ct,material:Nt,group:Dt}=Yt;if(Nt.side===Rn&&Bt.layers.test(ye.layers)){let en=Nt.side;Nt.side=Mn,Nt.needsUpdate=!0,Xn(Bt,_e,ye,ct,Nt,Dt),Nt.side=en,Nt.needsUpdate=!0,gt=!0}}gt===!0&&(Me.updateMultisampleRenderTarget(Ve),Me.updateRenderTargetMipmap(Ve))}P.setRenderTarget(Ke,et,ut),P.setClearColor(ee,K),ft!==void 0&&(ye.viewport=ft),P.toneMapping=mt}function Ct(B,he,_e){let ye=he.isScene===!0?he.overrideMaterial:null;for(let de=0,Ve=B.length;de<Ve;de++){let Qe=B[de],{object:Ke,geometry:et,group:ut}=Qe,mt=Qe.material;mt.allowOverride===!0&&ye!==null&&(mt=ye),Ke.layers.test(_e.layers)&&Xn(Ke,he,_e,et,mt,ut)}}function Xn(B,he,_e,ye,de,Ve){B.onBeforeRender(P,he,_e,ye,de,Ve),B.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),de.onBeforeRender(P,he,_e,ye,B,Ve),de.transparent===!0&&de.side===Rn&&de.forceSinglePass===!1?(de.side=Mn,de.needsUpdate=!0,P.renderBufferDirect(_e,he,ye,de,B,Ve),de.side=Si,de.needsUpdate=!0,P.renderBufferDirect(_e,he,ye,de,B,Ve),de.side=Rn):P.renderBufferDirect(_e,he,ye,de,B,Ve),B.onAfterRender(P,he,_e,ye,de,Ve)}function ui(B,he,_e){he.isScene!==!0&&(he=T);let ye=me.get(B),de=w.state.lights,Ve=w.state.shadowsArray,Qe=de.state.version,Ke=ue.getParameters(B,de.state,Ve,he,_e),et=ue.getProgramCacheKey(Ke),ut=ye.programs;ye.environment=B.isMeshStandardMaterial?he.environment:null,ye.fog=he.fog,ye.envMap=(B.isMeshStandardMaterial?C:F).get(B.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&B.envMap===null?he.environmentRotation:B.envMapRotation,ut===void 0&&(B.addEventListener("dispose",_t),ut=new Map,ye.programs=ut);let mt=ut.get(et);if(mt!==void 0){if(ye.currentProgram===mt&&ye.lightsStateVersion===Qe)return qn(B,Ke),mt}else Ke.uniforms=ue.getUniforms(B),B.onBeforeCompile(Ke,P),mt=ue.acquireProgram(Ke,et),ut.set(et,mt),ye.uniforms=Ke.uniforms;let ft=ye.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(ft.clippingPlanes=rt.uniform),qn(B,Ke),ye.needsLights=Ii(B),ye.lightsStateVersion=Qe,ye.needsLights&&(ft.ambientLightColor.value=de.state.ambient,ft.lightProbe.value=de.state.probe,ft.directionalLights.value=de.state.directional,ft.directionalLightShadows.value=de.state.directionalShadow,ft.spotLights.value=de.state.spot,ft.spotLightShadows.value=de.state.spotShadow,ft.rectAreaLights.value=de.state.rectArea,ft.ltc_1.value=de.state.rectAreaLTC1,ft.ltc_2.value=de.state.rectAreaLTC2,ft.pointLights.value=de.state.point,ft.pointLightShadows.value=de.state.pointShadow,ft.hemisphereLights.value=de.state.hemi,ft.directionalShadowMap.value=de.state.directionalShadowMap,ft.directionalShadowMatrix.value=de.state.directionalShadowMatrix,ft.spotShadowMap.value=de.state.spotShadowMap,ft.spotLightMatrix.value=de.state.spotLightMatrix,ft.spotLightMap.value=de.state.spotLightMap,ft.pointShadowMap.value=de.state.pointShadowMap,ft.pointShadowMatrix.value=de.state.pointShadowMatrix),ye.currentProgram=mt,ye.uniformsList=null,mt}function di(B){if(B.uniformsList===null){let he=B.currentProgram.getUniforms();B.uniformsList=ts.seqWithValue(he.seq,B.uniforms)}return B.uniformsList}function qn(B,he){let _e=me.get(B);_e.outputColorSpace=he.outputColorSpace,_e.batching=he.batching,_e.batchingColor=he.batchingColor,_e.instancing=he.instancing,_e.instancingColor=he.instancingColor,_e.instancingMorph=he.instancingMorph,_e.skinning=he.skinning,_e.morphTargets=he.morphTargets,_e.morphNormals=he.morphNormals,_e.morphColors=he.morphColors,_e.morphTargetsCount=he.morphTargetsCount,_e.numClippingPlanes=he.numClippingPlanes,_e.numIntersection=he.numClipIntersection,_e.vertexAlphas=he.vertexAlphas,_e.vertexTangents=he.vertexTangents,_e.toneMapping=he.toneMapping}function Zi(B,he,_e,ye,de){he.isScene!==!0&&(he=T),Me.resetTextureUnits();let Ve=he.fog,Qe=ye.isMeshStandardMaterial?he.environment:null,Ke=S===null?P.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:nr,et=(ye.isMeshStandardMaterial?C:F).get(ye.envMap||Qe),ut=ye.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,mt=!!_e.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),ft=!!_e.morphAttributes.position,gt=!!_e.morphAttributes.normal,Ut=!!_e.morphAttributes.color,Xt=Ei;ye.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Xt=P.toneMapping);let Yt=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,Bt=Yt!==void 0?Yt.length:0,ct=me.get(ye),Nt=w.state.lights;if(fe===!0&&(Ce===!0||B!==b)){let De=B===b&&ye.id===k;rt.setState(ye,B,De)}let Dt=!1;ye.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==Nt.state.version||ct.outputColorSpace!==Ke||de.isBatchedMesh&&ct.batching===!1||!de.isBatchedMesh&&ct.batching===!0||de.isBatchedMesh&&ct.batchingColor===!0&&de.colorTexture===null||de.isBatchedMesh&&ct.batchingColor===!1&&de.colorTexture!==null||de.isInstancedMesh&&ct.instancing===!1||!de.isInstancedMesh&&ct.instancing===!0||de.isSkinnedMesh&&ct.skinning===!1||!de.isSkinnedMesh&&ct.skinning===!0||de.isInstancedMesh&&ct.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&ct.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&ct.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&ct.instancingMorph===!1&&de.morphTexture!==null||ct.envMap!==et||ye.fog===!0&&ct.fog!==Ve||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==rt.numPlanes||ct.numIntersection!==rt.numIntersection)||ct.vertexAlphas!==ut||ct.vertexTangents!==mt||ct.morphTargets!==ft||ct.morphNormals!==gt||ct.morphColors!==Ut||ct.toneMapping!==Xt||ct.morphTargetsCount!==Bt)&&(Dt=!0):(Dt=!0,ct.__version=ye.version);let en=ct.currentProgram;Dt===!0&&(en=ui(ye,he,de));let on=!1,W=!1,ae=!1,le=en.getUniforms(),Se=ct.uniforms;if(ce.useProgram(en.program)&&(on=!0,W=!0,ae=!0),ye.id!==k&&(k=ye.id,W=!0),on||b!==B){ce.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),le.setValue(E,"projectionMatrix",B.projectionMatrix),le.setValue(E,"viewMatrix",B.matrixWorldInverse);let Pe=le.map.cameraPosition;Pe!==void 0&&Pe.setValue(E,Ye.setFromMatrixPosition(B.matrixWorld)),ge.logarithmicDepthBuffer&&le.setValue(E,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&le.setValue(E,"isOrthographic",B.isOrthographicCamera===!0),b!==B&&(b=B,W=!0,ae=!0)}if(de.isSkinnedMesh){le.setOptional(E,de,"bindMatrix"),le.setOptional(E,de,"bindMatrixInverse");let De=de.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),le.setValue(E,"boneTexture",De.boneTexture,Me))}de.isBatchedMesh&&(le.setOptional(E,de,"batchingTexture"),le.setValue(E,"batchingTexture",de._matricesTexture,Me),le.setOptional(E,de,"batchingIdTexture"),le.setValue(E,"batchingIdTexture",de._indirectTexture,Me),le.setOptional(E,de,"batchingColorTexture"),de._colorsTexture!==null&&le.setValue(E,"batchingColorTexture",de._colorsTexture,Me));let Re=_e.morphAttributes;if((Re.position!==void 0||Re.normal!==void 0||Re.color!==void 0)&&pt.update(de,_e,en),(W||ct.receiveShadow!==de.receiveShadow)&&(ct.receiveShadow=de.receiveShadow,le.setValue(E,"receiveShadow",de.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(Se.envMap.value=et,Se.flipEnvMap.value=et.isCubeTexture&&et.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&he.environment!==null&&(Se.envMapIntensity.value=he.environmentIntensity),Se.dfgLUT!==void 0&&(Se.dfgLUT.value=Qx()),W&&(le.setValue(E,"toneMappingExposure",P.toneMappingExposure),ct.needsLights&&is(Se,ae),Ve&&ye.fog===!0&&Be.refreshFogUniforms(Se,Ve),Be.refreshMaterialUniforms(Se,ye,q,Y,w.state.transmissionRenderTarget[B.id]),ts.upload(E,di(ct),Se,Me)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(ts.upload(E,di(ct),Se,Me),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&le.setValue(E,"center",de.center),le.setValue(E,"modelViewMatrix",de.modelViewMatrix),le.setValue(E,"normalMatrix",de.normalMatrix),le.setValue(E,"modelMatrix",de.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let De=ye.uniformsGroups;for(let Pe=0,Fe=De.length;Pe<Fe;Pe++){let Ze=De[Pe];ze.update(Ze,en),ze.bind(Ze,en)}}return en}function is(B,he){B.ambientLightColor.needsUpdate=he,B.lightProbe.needsUpdate=he,B.directionalLights.needsUpdate=he,B.directionalLightShadows.needsUpdate=he,B.pointLights.needsUpdate=he,B.pointLightShadows.needsUpdate=he,B.spotLights.needsUpdate=he,B.spotLightShadows.needsUpdate=he,B.rectAreaLights.needsUpdate=he,B.hemisphereLights.needsUpdate=he}function Ii(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(B,he,_e){let ye=me.get(B);ye.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),me.get(B.texture).__webglTexture=he,me.get(B.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:_e,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,he){let _e=me.get(B);_e.__webglFramebuffer=he,_e.__useDefaultFramebuffer=he===void 0};let gr=E.createFramebuffer();this.setRenderTarget=function(B,he=0,_e=0){S=B,H=he,U=_e;let ye=!0,de=null,Ve=!1,Qe=!1;if(B){let et=me.get(B);if(et.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(E.FRAMEBUFFER,null),ye=!1;else if(et.__webglFramebuffer===void 0)Me.setupRenderTarget(B);else if(et.__hasExternalTextures)Me.rebindTextures(B,me.get(B.texture).__webglTexture,me.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let ft=B.depthTexture;if(et.__boundDepthTexture!==ft){if(ft!==null&&me.has(ft)&&(B.width!==ft.image.width||B.height!==ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(B)}}let ut=B.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Qe=!0);let mt=me.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(mt[he])?de=mt[he][_e]:de=mt[he],Ve=!0):B.samples>0&&Me.useMultisampledRTT(B)===!1?de=me.get(B).__webglMultisampledFramebuffer:Array.isArray(mt)?de=mt[_e]:de=mt,z.copy(B.viewport),j.copy(B.scissor),G=B.scissorTest}else z.copy($).multiplyScalar(q).floor(),j.copy(Ie).multiplyScalar(q).floor(),G=ke;if(_e!==0&&(de=gr),ce.bindFramebuffer(E.FRAMEBUFFER,de)&&ye&&ce.drawBuffers(B,de),ce.viewport(z),ce.scissor(j),ce.setScissorTest(G),Ve){let et=me.get(B.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+he,et.__webglTexture,_e)}else if(Qe){let et=he;for(let ut=0;ut<B.textures.length;ut++){let mt=me.get(B.textures[ut]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+ut,mt.__webglTexture,_e,et)}}else if(B!==null&&_e!==0){let et=me.get(B.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,et.__webglTexture,_e)}k=-1},this.readRenderTargetPixels=function(B,he,_e,ye,de,Ve,Qe,Ke=0){if(!(B&&B.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=me.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Qe!==void 0&&(et=et[Qe]),et){ce.bindFramebuffer(E.FRAMEBUFFER,et);try{let ut=B.textures[Ke],mt=ut.format,ft=ut.type;if(!ge.textureFormatReadable(mt)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(ft)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}he>=0&&he<=B.width-ye&&_e>=0&&_e<=B.height-de&&(B.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ke),E.readPixels(he,_e,ye,de,dt.convert(mt),dt.convert(ft),Ve))}finally{let ut=S!==null?me.get(S).__webglFramebuffer:null;ce.bindFramebuffer(E.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(B,he,_e,ye,de,Ve,Qe,Ke=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=me.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Qe!==void 0&&(et=et[Qe]),et)if(he>=0&&he<=B.width-ye&&_e>=0&&_e<=B.height-de){ce.bindFramebuffer(E.FRAMEBUFFER,et);let ut=B.textures[Ke],mt=ut.format,ft=ut.type;if(!ge.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,gt),E.bufferData(E.PIXEL_PACK_BUFFER,Ve.byteLength,E.STREAM_READ),B.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ke),E.readPixels(he,_e,ye,de,dt.convert(mt),dt.convert(ft),0);let Ut=S!==null?me.get(S).__webglFramebuffer:null;ce.bindFramebuffer(E.FRAMEBUFFER,Ut);let Xt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await fu(E,Xt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,gt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Ve),E.deleteBuffer(gt),E.deleteSync(Xt),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,he=null,_e=0){let ye=Math.pow(2,-_e),de=Math.floor(B.image.width*ye),Ve=Math.floor(B.image.height*ye),Qe=he!==null?he.x:0,Ke=he!==null?he.y:0;Me.setTexture2D(B,0),E.copyTexSubImage2D(E.TEXTURE_2D,_e,0,0,Qe,Ke,de,Ve),ce.unbindTexture()};let xr=E.createFramebuffer(),rs=E.createFramebuffer();this.copyTextureToTexture=function(B,he,_e=null,ye=null,de=0,Ve=null){Ve===null&&(de!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ve=de,de=0):Ve=0);let Qe,Ke,et,ut,mt,ft,gt,Ut,Xt,Yt=B.isCompressedTexture?B.mipmaps[Ve]:B.image;if(_e!==null)Qe=_e.max.x-_e.min.x,Ke=_e.max.y-_e.min.y,et=_e.isBox3?_e.max.z-_e.min.z:1,ut=_e.min.x,mt=_e.min.y,ft=_e.isBox3?_e.min.z:0;else{let Re=Math.pow(2,-de);Qe=Math.floor(Yt.width*Re),Ke=Math.floor(Yt.height*Re),B.isDataArrayTexture?et=Yt.depth:B.isData3DTexture?et=Math.floor(Yt.depth*Re):et=1,ut=0,mt=0,ft=0}ye!==null?(gt=ye.x,Ut=ye.y,Xt=ye.z):(gt=0,Ut=0,Xt=0);let Bt=dt.convert(he.format),ct=dt.convert(he.type),Nt;he.isData3DTexture?(Me.setTexture3D(he,0),Nt=E.TEXTURE_3D):he.isDataArrayTexture||he.isCompressedArrayTexture?(Me.setTexture2DArray(he,0),Nt=E.TEXTURE_2D_ARRAY):(Me.setTexture2D(he,0),Nt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,he.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,he.unpackAlignment);let Dt=E.getParameter(E.UNPACK_ROW_LENGTH),en=E.getParameter(E.UNPACK_IMAGE_HEIGHT),on=E.getParameter(E.UNPACK_SKIP_PIXELS),W=E.getParameter(E.UNPACK_SKIP_ROWS),ae=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Yt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Yt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ut),E.pixelStorei(E.UNPACK_SKIP_ROWS,mt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ft);let le=B.isDataArrayTexture||B.isData3DTexture,Se=he.isDataArrayTexture||he.isData3DTexture;if(B.isDepthTexture){let Re=me.get(B),De=me.get(he),Pe=me.get(Re.__renderTarget),Fe=me.get(De.__renderTarget);ce.bindFramebuffer(E.READ_FRAMEBUFFER,Pe.__webglFramebuffer),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ze=0;Ze<et;Ze++)le&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,me.get(B).__webglTexture,de,ft+Ze),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,me.get(he).__webglTexture,Ve,Xt+Ze)),E.blitFramebuffer(ut,mt,Qe,Ke,gt,Ut,Qe,Ke,E.DEPTH_BUFFER_BIT,E.NEAREST);ce.bindFramebuffer(E.READ_FRAMEBUFFER,null),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(de!==0||B.isRenderTargetTexture||me.has(B)){let Re=me.get(B),De=me.get(he);ce.bindFramebuffer(E.READ_FRAMEBUFFER,xr),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,rs);for(let Pe=0;Pe<et;Pe++)le?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Re.__webglTexture,de,ft+Pe):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Re.__webglTexture,de),Se?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,De.__webglTexture,Ve,Xt+Pe):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,De.__webglTexture,Ve),de!==0?E.blitFramebuffer(ut,mt,Qe,Ke,gt,Ut,Qe,Ke,E.COLOR_BUFFER_BIT,E.NEAREST):Se?E.copyTexSubImage3D(Nt,Ve,gt,Ut,Xt+Pe,ut,mt,Qe,Ke):E.copyTexSubImage2D(Nt,Ve,gt,Ut,ut,mt,Qe,Ke);ce.bindFramebuffer(E.READ_FRAMEBUFFER,null),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Se?B.isDataTexture||B.isData3DTexture?E.texSubImage3D(Nt,Ve,gt,Ut,Xt,Qe,Ke,et,Bt,ct,Yt.data):he.isCompressedArrayTexture?E.compressedTexSubImage3D(Nt,Ve,gt,Ut,Xt,Qe,Ke,et,Bt,Yt.data):E.texSubImage3D(Nt,Ve,gt,Ut,Xt,Qe,Ke,et,Bt,ct,Yt):B.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Ve,gt,Ut,Qe,Ke,Bt,ct,Yt.data):B.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Ve,gt,Ut,Yt.width,Yt.height,Bt,Yt.data):E.texSubImage2D(E.TEXTURE_2D,Ve,gt,Ut,Qe,Ke,Bt,ct,Yt);E.pixelStorei(E.UNPACK_ROW_LENGTH,Dt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,en),E.pixelStorei(E.UNPACK_SKIP_PIXELS,on),E.pixelStorei(E.UNPACK_SKIP_ROWS,W),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ae),Ve===0&&he.generateMipmaps&&E.generateMipmap(Nt),ce.unbindTexture()},this.initRenderTarget=function(B){me.get(B).__webglFramebuffer===void 0&&Me.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Me.setTextureCube(B,0):B.isData3DTexture?Me.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Me.setTexture2DArray(B,0):Me.setTexture2D(B,0),ce.unbindTexture()},this.resetState=function(){H=0,U=0,S=null,ce.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var Zu=Kc(Yu()),Ci=null,rl=!1;async function Ys(){if(rl)return Ci;if(Ci=await(0,Zu.default)({locateFile:()=>typeof window<"u"&&window.STEPVIEWER_WASM_URL||typeof globalThis<"u"&&globalThis.STEPVIEWER_WASM_URL||"/vendor/stepviewer/occt-import-js.wasm"}),!Ci||typeof Ci.ReadStepFile!="function")throw new Error("WASM \u521D\u59CB\u5316\u5931\u8D25\uFF1AReadStepFile \u65B9\u6CD5\u4E0D\u53EF\u7528");return rl=!0,Ci}function Fc(i){if(!rl||!Ci)throw new Error("StepParser \u672A\u521D\u59CB\u5316\uFF0C\u8BF7\u5148\u8C03\u7528 await initParser()");let e=i instanceof ArrayBuffer?new Uint8Array(i):i;if(!e||e.byteLength===0)throw new Error("STEP \u6587\u4EF6\u4E3A\u7A7A");let t=0;for(e.length>=3&&e[0]===239&&e[1]===187&&e[2]===191&&(t=3);t<e.length&&(e[t]===32||e[t]===9||e[t]===10||e[t]===13);)t++;let n=Math.min(e.length-t,32),r=new TextDecoder("ascii").decode(e.slice(t,t+n));if(!r.startsWith("ISO-10303-21"))throw new Error(`\u6587\u4EF6\u5934\u4E0D\u662F ISO-10303-21\uFF08\u9996\u6BB5: ${JSON.stringify(r.slice(0,24))}\uFF09\uFF0C\u8BF7\u786E\u8BA4\u4E0A\u4F20\u7684\u662F\u5408\u6CD5 STEP \u6587\u4EF6`);try{return Ci.ReadStepFile(e,null)}catch(s){throw new Error("STEP \u89E3\u6790\u5F02\u5E38\uFF08occt \u629B\u51FA\uFF09: "+(s?.message||String(s)))}}function $u(i,e){if(!rl||!Ci)throw new Error("StepParser \u672A\u521D\u59CB\u5316\uFF0C\u8BF7\u5148\u8C03\u7528 await initParser()");let t=i instanceof Uint8Array?i:new Uint8Array(i);if(!t||t.byteLength===0)throw new Error("BREP \u6587\u4EF6\u4E3A\u7A7A");return Ci.ReadBrepFile(t,e||null)}function ju(i,e,t={}){let{scene:n,camera:r,controls:s}=e,{showEdges:a=!0,asyncEdges:l=!0,batchSize:h=1,onProgress:c}=t;if(!i)throw new Error("\u89E3\u6790\u7ED3\u679C\u4E3A\u7A7A");if(i.success===!1){let d=!!(i.root&&(i.root.name||Array.isArray(i.root.meshes)&&i.root.meshes.length>0||Array.isArray(i.root.children)&&i.root.children.length>0)),m=Array.isArray(i.meshes)?i.meshes.length:0,f;throw!d&&m===0?f="\u672A\u8BC6\u522B\u5230\u4EFB\u4F55\u51E0\u4F55\u4F53\uFF08STEP \u7ED3\u6784\u635F\u574F / \u8BED\u6CD5\u9519\u8BEF\uFF0C\u8BE6\u89C1\u6D4F\u89C8\u5668\u63A7\u5236\u53F0\uFF09":m===0?f="\u8BC6\u522B\u5230\u6811\u7ED3\u6784\u4F46\u672A\u751F\u6210\u4EFB\u4F55 mesh\uFF08\u53EF\u80FD\u51E0\u4F55\u7C7B\u578B\u4E0D\u88AB occt \u652F\u6301\uFF09":f="\u89E3\u6790\u4E2D\u9014\u5931\u8D25\uFF08\u90E8\u5206 mesh \u5DF2\u751F\u6210\u4F46\u672A\u5B8C\u6574\uFF0C\u8BE6\u89C1\u6D4F\u89C8\u5668\u63A7\u5236\u53F0 occt \u9519\u8BEF\u65E5\u5FD7\uFF09",new Error("STEP \u89E3\u6790\u5931\u8D25\uFF1A"+f)}if(!i.meshes||!Array.isArray(i.meshes)||i.meshes.length===0)throw new Error("\u89E3\u6790\u7ED3\u679C\u4E0D\u5305\u542B\u4EFB\u4F55 mesh");let p=i.meshes.length;return new Promise(d=>{let m=new Map,f=new Vn,_=new Vn;_.visible=a&&!l,f.add(_);let v=0,x=0,g=new Map,A=new Map;(function b(z){Array.isArray(z)&&z.forEach((j,G)=>{let ee=(j.name||"body_"+G)+"|"+G+"|"+Math.random().toString(36).slice(2,7);Array.isArray(j.meshes)&&j.meshes.forEach(K=>{g.set(K,ee),A.set(K,j.name||"\u96F6\u4EF6 "+(G+1))}),j.children&&j.children.length>0&&b(j.children)})})(i.root?i.root.children||[]:[]);let w=new Map;function D(b,z,j){return Math.round(b/1)+"|"+Math.round(z/1)+"|"+Math.round(j/1)}c&&c({phase:"render",current:0,total:p,message:"\u5F00\u59CB\u6E32\u67D3\u6A21\u578B..."});let I=new Set;(function b(z){Array.isArray(z)&&z.forEach(j=>{Array.isArray(j.meshes)&&j.meshes.forEach(G=>I.add(G)),j.children&&j.children.length>0&&b(j.children)})})(i.root?i.root.children||[]:[]);let P=(i.meshes||[]).length,O=0,H=0,U=[];for(let b=0;b<P;b++)I.has(b)||(O++,U.length<5&&U.push(b));I.forEach(b=>{(b<0||b>=P)&&H++}),console.log("[StepParser] mesh \u5BF9\u8D26: result.meshes="+P+" treeNode.meshes \u7D22\u5F15="+I.size+" mesh \u5728 tree \u4E2D\u7F3A\u5931="+O+" tree \u7D22\u5F15\u8D85\u51FA result.meshes="+H,"\u793A\u4F8B\u7F3A\u5931 mesh \u4E0B\u6807:",U),console.log("[StepParser] occt root \u5B50\u8282\u70B9\u6570\u91CF:",Array.isArray(i.root&&i.root.children)?i.root.children.length:0);function S(){if(!n||!r||!s||s._aifixDisposed){k();return}let b=0;for(;b<h&&v<p;){let z=i.meshes[v];c&&c({phase:"render",current:v+1,total:p,message:`\u6E32\u67D3\u96F6\u4EF6 ${v+1}/${p}`,percent:Math.round((v+1)/p*100)});let j=new Map,G=z.attributes.position.array,ee=z.attributes.normal?z.attributes.normal.array:null,K=z.index?z.index.array:null,oe=[],Y=[],q=[],Ae=[],Te=0,$=!1,Ie=[1,1,1];if(!!(z.brep_faces&&z.brep_faces.length>0))for(let te=0;te<z.brep_faces.length;te++){let E=z.brep_faces[te],N;E.color&&Array.isArray(E.color)&&E.color.length>=3?(N=[E.color[0],E.color[1],E.color[2]],$=!0):z.color&&Array.isArray(z.color)&&z.color.length>=3?N=[z.color[0],z.color[1],z.color[2]]:N=Ie,j.set(x+te,{r:N[0],g:N[1],b:N[2]});let Z=K?Math.max(0,Math.min(E.last,K.length/3-1)-E.first+1):0;for(let ge=0;ge<Z;ge++){let ce=E.first+ge,re=K[ce*3],me=K[ce*3+1],Me=K[ce*3+2];for(let F of[re,me,Me])oe.push(G[F*3],G[F*3+1],G[F*3+2]),ee&&Y.push(ee[F*3],ee[F*3+1],ee[F*3+2]),q.push(N[0],N[1],N[2]);Ae.push(Te,Te+1,Te+2),Te+=3}E.first=Te/3-Z,E.last=E.first+Z-1}else{let te;z.color?te=[z.color[0],z.color[1],z.color[2]]:te=Ie;let E=G.length/3;for(let N=0;N<E;N++)q.push(te[0],te[1],te[2]);for(let N=0;N<G.length;N++)oe.push(G[N]);if(ee)for(let N=0;N<ee.length;N++)Y.push(ee[N]);if(K)for(let N=0;N<K.length;N++)Ae.push(K[N]);else for(let N=0;N<E;N++)Ae.push(N)}let se=new nn;se.setAttribute("position",new Vt(new Float32Array(oe),3)),Y.length>0?se.setAttribute("normal",new Vt(new Float32Array(Y),3)):z.attributes.normal&&se.setAttribute("normal",new Vt(z.attributes.normal.array,3)),se.setAttribute("color",new Vt(new Float32Array(q),3)),Ae.length>0&&se.setIndex(new Sn(new Uint32Array(Ae),1)),!se.attributes.normal&&se.attributes.position&&se.computeVertexNormals();let fe=new Ps({color:16777215,vertexColors:!0,side:Rn,polygonOffset:!0,polygonOffsetFactor:1,metalness:.3,roughness:.4});fe.polygonOffsetUnit=1;let Ce=new mn(se,fe);Ce.userData.meshIndex=v;let $e=0,Ye=0,ht=0;if(z.attributes.position){let te=z.attributes.position.array;if(te.length/3>0){let N=1/0,Z=1/0,ge=1/0,ce=-1/0,re=-1/0,me=-1/0;for(let Me=0;Me<te.length;Me+=3){let F=te[Me],C=te[Me+1],ne=te[Me+2];F<N&&(N=F),F>ce&&(ce=F),C<Z&&(Z=C),C>re&&(re=C),ne<ge&&(ge=ne),ne>me&&(me=ne)}$e=(N+ce)/2,Ye=(Z+re)/2,ht=(ge+me)/2}}let T=g.get(v);if(!T){let te=D($e,Ye,ht);w.has(te)?T=w.get(te):(T="geomhash_"+te,w.set(te,T))}Ce.userData.bodyId=T;let pe=A.get(v);if(pe&&(Ce.userData.bodyLabel=pe,Ce.userData.productName=pe,Ce.name||(Ce.name=pe)),f.add(Ce),z.brep_faces&&z.brep_faces.length>0){for(let te=0;te<z.brep_faces.length;te++)z.brep_faces[te].globalId=x+te;m.set(Ce,{faces:z.brep_faces,geometry:se,baseColors:new Float32Array(q),stpFaceColorMap:j,occtPerFaceColorUsed:$}),x+=z.brep_faces.length}if(a&&!l){let te=new zi({color:2236962}),E=null;z.brep_faces&&z.brep_faces.length>0&&(E=Ju(se,z.brep_faces)),E||(E=new Yr(se,5));let N=new rr(E,te);N.userData.meshIndex=v,_.add(N)}v++,b++}v<p?requestAnimationFrame(S):k()}function k(){if(!n||!r||!s||s._aifixDisposed){d({meshBrepMap:m,meshes:i.meshes,treeData:[],currentModel:f});return}let b=new Cn().setFromObject(f),z=b.getCenter(new ie);f.position.sub(z);let j=b.getSize(new ie),ee=Math.max(j.x,j.y,j.z)*2;r.position.set(ee,ee,ee),s.target.set(0,0,0),s.update(),n.add(f);let K=Ku(i.root?i.root.children||[]:[],0,g);c&&c({phase:"complete",current:p,total:p,message:"\u52A0\u8F7D\u5B8C\u6210",percent:100}),a&&l&&e_(f,_,p,c,m),d({meshBrepMap:m,meshes:i.meshes,treeData:K,currentModel:f})}requestAnimationFrame(S)})}function Ju(i,e){if(!e||!Array.isArray(e)||e.length===0||!i||!i.attributes||!i.attributes.position)return null;let t=i.attributes.position.array,n=i.index?i.index.array:null,r=n?n.length/3:t.length/9;if(r===0)return null;let s=new Int32Array(r).fill(-1);for(let f=0;f<e.length;f++){let _=e[f];if(typeof _.first!="number"||typeof _.last!="number")continue;let v=Math.min(_.last,r-1);for(let x=_.first;x<=v;x++)s[x]=f}let a=1e4,l=new Map;function h(f){return Math.round(t[f*3]*a)+","+Math.round(t[f*3+1]*a)+","+Math.round(t[f*3+2]*a)}function c(f,_,v){let x=h(f),g=h(_),A=x<g?x+"|"+g:g+"|"+x,w=l.get(A);w||(w=[],l.set(A,w));let D=x<g?f:_,I=x<g?_:f;w.push({triIdx:v,faceId:s[v],a:D,b:I})}for(let f=0;f<r;f++){let _=n?n[f*3]:f*3,v=n?n[f*3+1]:f*3+1,x=n?n[f*3+2]:f*3+2;c(_,v,f),c(v,x,f),c(_,x,f)}let p=[];for(let[,f]of l){if(f.length===1){p.push(f[0].a,f[0].b);continue}new Set(f.map(v=>v.faceId)).size>1&&p.push(f[0].a,f[0].b)}if(p.length===0)return null;let d=new Float32Array(p.length*3);for(let f=0;f<p.length;f++){let _=p[f];d[f*3]=t[_*3],d[f*3+1]=t[_*3+1],d[f*3+2]=t[_*3+2]}let m=new nn;return m.setAttribute("position",new Vt(d,3)),m}function e_(i,e,t,n,r){n&&n({phase:"edges",current:0,total:t,message:"\u751F\u6210\u8FB9\u7F18\u7EBF...",percent:95});let s=i.children.filter(c=>c.isMesh),a=0,l=5;function h(){let c=0;for(;c<l&&a<s.length;){let p=s[a],d=new zi({color:2236962}),m=r?r.get(p):null,f=null;m&&m.faces&&m.faces.length>0&&(f=Ju(p.geometry,m.faces)),f||(f=new Yr(p.geometry,5));let _=new rr(f,d);_.userData.meshIndex=p.userData.meshIndex,(p.visible===!1||p.userData.bodyHidden===!0)&&(_.visible=!1),e.add(_),n&&n({phase:"edges",current:a+1,total:s.length,message:`\u751F\u6210\u8FB9\u7F18\u7EBF ${a+1}/${s.length}`,percent:95+Math.round((a+1)/s.length*5)}),a++,c++}a<s.length?requestAnimationFrame(h):(e.visible=!0,n&&n({phase:"edges",current:s.length,total:s.length,message:"\u8FB9\u7F18\u7EBF\u751F\u6210\u5B8C\u6210",percent:100}))}setTimeout(()=>requestAnimationFrame(h),50)}function Ku(i,e=0,t=null){return(i||[]).map((n,r)=>{let s=null;t&&Array.isArray(n.meshes)&&n.meshes.length>0&&(s=t.get(n.meshes[0])||null);let a={id:e+"_"+r+"_"+Math.random().toString(36).substr(2,5),bodyId:s,label:n.name||"\u96F6\u4EF6 "+(r+1),type:n.children&&n.children.length>0?"assembly":"part",level:e,meshIndices:Array.isArray(n.meshes)?[...n.meshes]:[],raw:n};return n.children&&n.children.length>0&&(a.children=Ku(n.children,e+1,t)),a})}var rd=Kc(ed());var t_=/^(Part|PartDesign)::/,n_=/Part2D/;var Nc={linearDeflectionType:"bounding_box_ratio",linearDeflection:.0012,angularDeflection:.28};function mr(i,e){if(!i)return null;for(let t of i.children||[])if(t.tagName===e)return t;return null}function td(i){let e=new Map,t=mr(i,"Properties");if(!t)return e;for(let n of t.children)(n.tagName==="Property"||n.tagName==="_Property")&&e.set(n.getAttribute("name"),n);return e}function nd(i){let e=mr(i,"String");return e?e.getAttribute("value"):void 0}function id(i,e){let t=mr(i,"Bool");return t?t.getAttribute("value")!=="false":e}function i_(i){let e=i?i.querySelector("PropertyPlacement"):null;if(!e)return null;let t=(s,a=0)=>{let l=parseFloat(e.getAttribute(s));return Number.isFinite(l)?l:a},n=new ie(t("Px"),t("Py"),t("Pz")),r=new fn(t("Q0"),t("Q1"),t("Q2"),t("Q3",1));return r.lengthSq()<1e-12&&r.set(0,0,0,1),r.normalize(),new Gt().compose(n,r,new ie(1,1,1))}function r_(i){let e=[];if(!i)return e;for(let t of i.querySelectorAll("Link")){let n=t.getAttribute("value");n&&e.push(n)}return e}function sl(i){let e=Number(i);return Number.isFinite(e)?(e>>>=0,[(e>>>24&255)/255,(e>>>16&255)/255,(e>>>8&255)/255]):null}async function s_(i,e){if(!e)return null;let t=mr(e,"ColorList");if(!t)return null;let n=[];for(let p of t.children||[])if(p.tagName==="Color"){let d=sl(p.getAttribute("value"));d&&n.push(d)}if(n.length)return n;let r=t.getAttribute("file");if(!r)return null;let s=i.file(r);if(!s)return null;let a=await s.async("uint8array");if(a.byteLength<4)return null;let l=new DataView(a.buffer,a.byteOffset,a.byteLength),h=l.getUint32(0,!0),c=[];for(let p=0;p<h;p++){let d=4+p*4;if(d+4>a.byteLength)break;let m=sl(l.getUint32(d,!0));m&&c.push(m)}return c.length?c:null}async function a_(i,e){if(!e)return null;let t=mr(e,"MaterialList");if(!t)return null;let n=t.getAttribute("file");if(!n)return null;let r=i.file(n);if(!r)return null;let s=await r.async("uint8array");if(s.byteLength<4)return null;let a=new DataView(s.buffer,s.byteOffset,s.byteLength),l=a.getUint32(0,!0),h=[];for(let c=0;c<l;c++){let p=4+c*24;if(p+24>s.byteLength)break;let d=sl(a.getUint32(p+4,!0));d&&h.push(d)}return h.length?h:null}function o_(i){let e=new Map;for(let n of i||[]){let r=n.slice(0,3).map(a=>Math.round(a*1e3)).join(","),s=e.get(r);s?s.count+=1:e.set(r,{count:1,color:n})}let t=null;for(let n of e.values())(!t||n.count>t.count)&&(t=n);return t?t.color:null}function sd(i,e){let t=e.matrix;if(t){let n=i.attributes&&i.attributes.position&&i.attributes.position.array;if(n)for(let s=0;s<n.length;s+=3){let a=n[s],l=n[s+1],h=n[s+2];n[s]=t[0]*a+t[4]*l+t[8]*h+t[12],n[s+1]=t[1]*a+t[5]*l+t[9]*h+t[13],n[s+2]=t[2]*a+t[6]*l+t[10]*h+t[14]}let r=i.attributes&&i.attributes.normal&&i.attributes.normal.array;if(r)for(let s=0;s<r.length;s+=3){let a=r[s],l=r[s+1],h=r[s+2],c=t[0]*a+t[4]*l+t[8]*h,p=t[1]*a+t[5]*l+t[9]*h,d=t[2]*a+t[6]*l+t[10]*h,m=Math.hypot(c,p,d)||1;r[s]=c/m,r[s+1]=p/m,r[s+2]=d/m}}if(e.faceColors&&e.faceColors.length){let n=Array.isArray(i.brep_faces)?i.brep_faces:null;if(e.faceColors.length>1&&n&&n.length===e.faceColors.length)for(let r=0;r<n.length;r++)n[r].color=e.faceColors[r];else i.color=o_(e.faceColors)||e.faceColors[0]}else e.color&&(i.color=e.color)}async function ad(i,e={}){let t=performance.now(),n=($,Ie)=>{e.onPhase&&e.onPhase($,Ie)};n("\u89E3\u538B FCStd\u2026",2);let r;try{r=await rd.default.loadAsync(i,{onUpdate($){$&&$.percent&&n("\u89E3\u538B FCStd\u2026",2+Math.min(13,$.percent*.13))}})}catch($){throw new Error("\u4E0D\u662F\u6709\u6548\u7684 FCStd/ZIP \u6587\u4EF6: "+($.message||$))}let s=r.file("Document.xml");if(!s)throw new Error("FCStd \u4E2D\u7F3A\u5C11 Document.xml");let a=await s.async("string"),l=r.file("GuiDocument.xml"),h=l?await l.async("string"):null;n("\u89E3\u6790\u6587\u6863\u7ED3\u6784\u2026",18);let c=new DOMParser,p=c.parseFromString(a,"text/xml");if(p.querySelector("parsererror"))throw new Error("Document.xml \u89E3\u6790\u5931\u8D25");let d=new Map;for(let $ of p.querySelectorAll("Objects > Object")){let Ie=$.getAttribute("name");Ie&&d.set(Ie,$.getAttribute("type")||"")}let m=new Map;if(h){let $=c.parseFromString(h,"text/xml");if(!$.querySelector("parsererror"))for(let Ie of $.querySelectorAll("ViewProviderData > ViewProvider")){let ke=Ie.getAttribute("name");ke&&m.set(ke,td(Ie))}}let f=p.querySelector("ObjectData");if(!f)throw new Error("Document.xml \u4E2D\u7F3A\u5C11 ObjectData");let _=[...f.children].filter($=>$.tagName==="Object"),v=[],x=new Map,g=new Map,A=[],w="",D=mr(p.documentElement,"Properties");if(D)for(let $ of D.children)$.getAttribute&&$.getAttribute("name")==="Label"&&(w=nd($)||"");for(let $=0;$<_.length;$++){let Ie=_[$],ke=Ie.getAttribute("name");if(!ke)continue;g.set(ke,$);let se=d.get(ke)||"",fe=td(Ie),Ce=nd(fe.get("Label"))||ke,$e=r_(fe.get("Group"));$e.length&&x.set(ke,{name:ke,label:Ce,type:se,children:$e});let Ye=fe.get("Shape"),ht=Ye?Ye.querySelector("[file]"):null,T=ht?ht.getAttribute("file"):"",pe=i_(fe.get("Placement"))||new Gt;if(!(t_.test(se)&&!n_.test(se))||!T){v.push({name:ke,label:Ce,type:se,renderable:!1,shapeFile:"",local:pe,meshIndices:[],triangleCount:0});continue}let E=id(fe.get("Visibility"),!0),N=null,Z=null,ge=m.get(ke);if(ge&&(ge.has("Visibility")&&(E=id(ge.get("Visibility"),E)),N=await a_(r,ge.get("ShapeAppearance")),N||(N=await s_(r,ge.get("DiffuseColor"))),!N)){let re=ge.get("ShapeColor"),me=re?mr(re,"PropertyColor"):null;me&&(Z=sl(me.getAttribute("value")))}!Z&&N&&N.length===1&&(Z=N[0]);let ce={name:ke,label:Ce,type:se,renderable:!0,visible:E,shapeFile:T,local:pe,world:null,color:Z||null,colorSpace:"srgb",faceColors:N,meshIndices:[],triangleCount:0,status:"pending",order:$};v.push(ce)}let I=new Map;for(let $ of x.values())for(let Ie of $.children)I.has(Ie)||I.set(Ie,$.name);let P=new Map(v.map($=>[$.name,$])),O=new Map,H=($,Ie=new Set)=>{if(O.has($))return O.get($);let ke=P.get($),se=ke&&ke.local?ke.local:new Gt;if(Ie.has($))return se.clone();Ie.add($);let fe=I.get($),Ce=fe?H(fe,Ie).clone().multiply(se):se.clone();return Ie.delete($),O.set($,Ce),Ce},U=$=>{let Ie=I.get($);return Ie?H(Ie):new Gt},S=[],k=[];for(let $ of v){if(!$.renderable)continue;$.world=U($.name);let Ie=r.file($.shapeFile);if(!Ie){$.status="missing",A.push(`${$.label}: \u7F3A\u5C11\u51E0\u4F55\u6587\u4EF6 ${$.shapeFile}`);continue}if(/\.bin$/i.test($.shapeFile)){$.status="binary",A.push(`${$.label}: \u4F7F\u7528\u4E8C\u8FDB\u5236 BREP (.bin)\uFF0C\u5F53\u524D\u7248\u672C\u4E0D\u652F\u6301\uFF0C\u8BF7\u5173\u95ED SaveBinaryBrep \u540E\u91CD\u5B58`);continue}if(!$.visible){$.status="hidden";continue}let ke=await Ie.async("uint8array");S.push({brep:ke,matrix:new Float32Array($.world.elements),name:$.label,color:$.faceColors&&$.faceColors.length===1?$.faceColors[0]:$.color,faceColors:$.faceColors&&$.faceColors.length>1?$.faceColors:null}),k.push($)}n("\u7F51\u683C\u5316\u5B9E\u4F53 0/"+S.length,24);let b={results:[],meshes:[]};S.length&&(b=await e.parseBrepJobs(S,($,Ie,ke)=>{n("\u7F51\u683C\u5316 "+(ke||"")+" ("+($+1)+"/"+Ie+")\u2026",24+$/Math.max(1,Ie)*70)})),n("\u6784\u5EFA\u573A\u666F\u6570\u636E\u2026",96);let z=[];b.results.forEach(($,Ie)=>{let ke=k[Ie];if(ke){if(!$.ok){ke.status="error",A.push(`${ke.label}: ${$.error||"BREP \u89E3\u6790\u5931\u8D25"}`);return}if($.meshCount===0){ke.status="empty",A.push(`${ke.label}: \u51E0\u4F55\u4E3A\u7A7A\uFF08\u53EF\u80FD\u662F\u7EBF\u6846/\u8349\u56FE\uFF09`);return}for(let se=0;se<$.meshCount;se++){let fe=b.meshes[$.meshStart+se];if(!fe)continue;fe.objectIndex=v.indexOf(ke),ke.meshIndices.push(z.length);let Ce=fe.index&&fe.index.array?fe.index.array.length:0;ke.triangleCount+=Ce/3,z.push(fe)}ke.status="ok"}});let j=new Map(v.map($=>[$.name,$])),G=new Set(v.filter($=>$.meshIndices.length).map($=>$.name)),ee=($,Ie)=>{if(Ie.has($))return null;Ie.add($);let ke=j.get($);if(ke&&ke.meshIndices.length)return Ie.delete($),{id:"part:"+$,kind:"part",label:ke.label,objectIndex:v.indexOf(ke),triangleCount:ke.triangleCount,children:null};let se=x.get($);if(!se)return Ie.delete($),null;let fe=[];for(let Ce of se.children){let $e=ee(Ce,Ie);$e&&fe.push($e)}return Ie.delete($),fe.length?{id:"group:"+$,kind:"group",label:se.label,type:se.type,triangleCount:fe.reduce((Ce,$e)=>Ce+$e.triangleCount,0),children:fe}:null},K=[];for(let $ of v){if(I.has($.name))continue;let Ie=ee($.name,new Set);Ie&&K.push(Ie)}let oe=v.filter($=>$.meshIndices.length),Y=z.reduce(($,Ie)=>$+(Ie.index&&Ie.index.array?Ie.index.array.length:0)/3,0),q=z.reduce(($,Ie)=>$+(Ie.attributes&&Ie.attributes.position?Ie.attributes.position.array.length:0)/3,0),Ae=v.filter($=>$.status==="hidden").length,Te=v.filter($=>$.status==="missing"||$.status==="binary"||$.status==="error"||$.status==="empty").length;return n("\u5B8C\u6210",100),{objects:v,renderedObjects:oe,meshes:z,tree:K,meta:{label:w,objects:v.length,renderableObjects:v.filter($=>$.renderable).length,renderedObjects:oe.length,triangles:Y,vertices:q,hidden:Ae,skipped:Te,parseMs:Math.round(performance.now()-t),hasGui:!!h,warnings:A}}}var od={type:"change"},kc={type:"start"},cd={type:"end"},al=new Bi,ld=new En,l_=Math.cos(70*hr.DEG2RAD),an=new ie,In=2*Math.PI,Wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oc=1e-6,ol=class extends ks{constructor(e,t=null){super(e,t),this.state=Wt.NONE,this.target=new ie,this.cursor=new ie,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gi.ROTATE,MIDDLE:Gi.DOLLY,RIGHT:Gi.PAN},this.touches={ONE:Wi.ROTATE,TWO:Wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ie,this._lastQuaternion=new fn,this._lastTargetPosition=new ie,this._quat=new fn().setFromUnitVectors(e.up,new ie(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $r,this._sphericalDelta=new $r,this._scale=1,this._panOffset=new ie,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new ie,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=h_.bind(this),this._onPointerDown=c_.bind(this),this._onPointerUp=u_.bind(this),this._onContextMenu=__.bind(this),this._onMouseWheel=p_.bind(this),this._onKeyDown=m_.bind(this),this._onTouchStart=g_.bind(this),this._onTouchMove=x_.bind(this),this._onMouseDown=d_.bind(this),this._onMouseMove=f_.bind(this),this._interceptControlDown=v_.bind(this),this._interceptControlUp=y_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(od),this.update(),this.state=Wt.NONE}update(e=null){let t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),r<-Math.PI?r+=In:r>Math.PI&&(r-=In),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=an.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),s=!!h}else if(this.object.isOrthographicCamera){let l=new ie(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=h!==this.object.zoom;let c=new ie(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),a=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(al.origin.copy(this.object.position),al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(al.direction))<l_?this.object.lookAt(this.target):(ld.setFromNormalAndCoplanarPoint(this.object.up,this.target),al.intersectPlane(ld,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Oc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oc||this._lastTargetPosition.distanceToSquared(this.target)>Oc?(this.dispatchEvent(od),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;an.copy(r).sub(this.target);let s=an.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,l=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new bt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function c_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function h_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function u_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cd),this.state=Wt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function d_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Wt.DOLLY;break;case Gi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Wt.ROTATE}break;case Gi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Wt.PAN}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(kc)}function f_(i){switch(this.state){case Wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function p_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Wt.NONE||(i.preventDefault(),this.dispatchEvent(kc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(cd))}function m_(i){this.enabled!==!1&&this._handleKeyDown(i)}function g_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Wi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Wt.TOUCH_ROTATE;break;case Wi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Wt.TOUCH_PAN;break;default:this.state=Wt.NONE}break;case 2:switch(this.touches.TWO){case Wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Wt.TOUCH_DOLLY_PAN;break;case Wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Wt.TOUCH_DOLLY_ROTATE;break;default:this.state=Wt.NONE}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(kc)}function x_(i){switch(this._trackPointer(i),this.state){case Wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Wt.NONE}}function __(i){this.enabled!==!1&&i.preventDefault()}function v_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function y_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bc(i,e,t=.6){if(t<0||t>1)throw new Error("alpha must be in [0, 1], got "+t);return[i[0]*(1-t)+e[0]*t,i[1]*(1-t)+e[1]*t,i[2]*(1-t)+e[2]*t]}function hd(i,e){let t=Array.isArray(i)?i:[],n=Array.isArray(e)?e:[],r=new Map;n.forEach((l,h)=>{let c=Number(l&&l.faceCount);!Number.isFinite(c)||c<=0||(r.has(c)||r.set(c,[]),r.get(c).push(h))});let s=new Map,a=[];return t.forEach((l,h)=>{let c=Number(l&&l.face_count);if(!Number.isFinite(c)||c<=0)return;let p=r.get(c)||[],d=s.get(c)||0;d>=p.length||(a.push({shellIndex:h,meshIndex:p[d],face_count:c}),s.set(c,d+1))}),a}function ud(){let i=null,e=null,t=null,n=null,r=null,s=null,a=null,l=null,h=null,c=null,p=new Map,d=[],m=null,f=[],_=new fn,v=200,x=200,g=new ie,A=new ie,w={x:0,y:0},D=new ie,I=new ie,P=new ie,O=new ie,H=new ie(0,0,1),U=new ie,S=new ie,k=new ie,b=new ie,z=new En,j=new ie,G=new ie(1,1,1).normalize(),ee=4,K=null,oe=null,Y=null,q=0,Ae=new At(16715792);function Te(W,ae){W.up.set(0,0,1);let le=new ol(W,ae);return le.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},le.enableRotate=!1,le.enableZoom=!1,le.enablePan=!1,le.zoomToCursor=!1,le.enableDamping=!1,le.rotateSpeed=0,le.zoomSpeed=0,le.target.copy(g),Me(le),E(le,W,ae),le}let $=new ie,Ie=new ie,ke=new fn,se=0,fe=0,Ce=1,$e=.0012*Math.PI,Ye=new On,ht=new ie,T=!1,pe=0;function te(){return Ye.setFromQuaternion(_,"YXZ"),ht.set(0,0,1).applyQuaternion(_),{orient:[_.x,_.y,_.z,_.w],eulerYXZ_deg:[Ye.x*180/Math.PI,Ye.y*180/Math.PI,Ye.z*180/Math.PI],eyeDir:[ht.x,ht.y,ht.z],radius:v,rotateDx:se,rotateDy:fe}}function E(W,ae,le){let Se=Fe=>{((Fe.buttons||0)&2?2:Fe.button)===0&&(Fe.button===0&&Fe.preventDefault(),le.setPointerCapture?.(Fe.pointerId))},Re=Fe=>{(Fe.buttons||0)&1&&(se+=Fe.movementX??0,fe+=Fe.movementY??0)},De=Fe=>{le.releasePointerCapture?.(Fe.pointerId)},Pe=Fe=>{Fe.preventDefault();let Ze=ze(Fe,!0);Ze&&We(Ze);let qe=Fe.deltaY>0?1.1:1/1.1;Ce*=qe};le.addEventListener("pointerdown",Se),le.addEventListener("pointermove",Re),le.addEventListener("pointerup",De),le.addEventListener("pointercancel",De),le.addEventListener("wheel",Pe,{passive:!1});{let Fe=new ie().subVectors(ae.position,g).normalize();Fe.lengthSq()>1e-6&&_.setFromUnitVectors(H,Fe)}W.quaternionRotateRig={setOrientFromEyeDir(Fe){_.setFromUnitVectors(H,Fe.clone().normalize())},getEyeDir(){return new ie(0,0,1).applyQuaternion(_)}}}function N(){!se&&!fe||(Ie.set(0,1,0).applyQuaternion(_).normalize(),ke.setFromAxisAngle(Ie,-se*$e),_.premultiply(ke),$.set(1,0,0).applyQuaternion(_).normalize(),ke.setFromAxisAngle($,-fe*$e),_.premultiply(ke),se=0,fe=0)}function Z(){Ce!==1&&(ge(Ce),Ce=1)}function ge(W){v=Math.max(v*W,.001),x=Math.max(x*W,.001)}function ce(){l&&l.position.copy(A)}function re(){w.x=0,w.y=0,D.set(0,0,0)}function me(){if(!w.x&&!w.y){D.set(0,0,0);return}let W=t?.domElement?.clientHeight||1,ae=2*v*Math.tan(hr.degToRad(e.fov*.5))/W;I.setFromMatrixColumn(e.matrixWorld,0),P.setFromMatrixColumn(e.matrixWorld,1),D.copy(I).multiplyScalar(-w.x*ae).addScaledVector(P,w.y*ae)}function Me(W){W.update=function(){return!e||W._aifixDisposed?!1:(N(),Z(),U.copy(H).applyQuaternion(_).multiplyScalar(v),e.quaternion.copy(_),e.position.copy(g).add(U).sub(D),e.updateMatrixWorld(),me(),e.position.copy(g).add(U).add(D),e.updateMatrixWorld(),xe(),!0)}}function F(){return x}function C(){return new ie(0,0,1).applyQuaternion(_)}function ne(W){n?.quaternionRotateRig&&n.quaternionRotateRig.setOrientFromEyeDir(W)}function xe(){if(typeof Y!="function")return;let W=F();q&&Math.abs(W-q)/q<.005||(q=W,Y(W,!1))}function Ee(W,ae,le,Se){let Re=W.get(ae),De=Re?.geometry?.attributes?.color;if(!De||!le)return!1;let Pe=De.array,Fe=Re.geometry.index?Re.geometry.index.array:null,Ze=!1;for(let qe=le.first;qe<=le.last;qe++){let Xe,He,xt;Fe?(Xe=Fe[qe*3],He=Fe[qe*3+1],xt=Fe[qe*3+2]):(Xe=qe*3,He=qe*3+1,xt=qe*3+2),Pe[Xe*3]=Se.r,Pe[Xe*3+1]=Se.g,Pe[Xe*3+2]=Se.b,Pe[He*3]=Se.r,Pe[He*3+1]=Se.g,Pe[He*3+2]=Se.b,Pe[xt*3]=Se.r,Pe[xt*3+1]=Se.g,Pe[xt*3+2]=Se.b,Ze=!0}return Ze}function ue(W){let ae=W.clientWidth||W.offsetWidth||1,le=W.clientHeight||W.offsetHeight||1;i=new Es,i.background=null,e=new _n(45,ae/le,.1,1e4),e.position.set(100,100,100),t=new tl({antialias:!0,alpha:!0}),t.setSize(ae,le),t.setPixelRatio(window.devicePixelRatio),W.appendChild(t.domElement),n=Te(e,t.domElement);let Se=new Us(16777215,.7);i.add(Se);let Re=new Ls(16777215,5592405,.5);i.add(Re);let De=new ar(16777215,.4);De.position.set(100,100,100),i.add(De);let Pe=new ar(16777215,.4);Pe.position.set(-100,100,-100),i.add(Pe);let Fe=new ar(16777215,.3);Fe.position.set(0,-100,0),i.add(Fe),l=new Os(80),l.visible=!0,i.add(l),s=new Ns,a=new bt;let Ze=t.domElement;return Ze.addEventListener("pointerdown",J),Ze.addEventListener("pointermove",Ue),Ze.addEventListener("pointerup",we),Ze.addEventListener("pointercancel",at),Ze.addEventListener("lostpointercapture",at),{scene:i,camera:e,renderer:t,controls:n}}function Be(){if(r=requestAnimationFrame(Be),!n||!t||!i||!e)return;n.update(),t.render(i,e),(se!==0||fe!==0||T)&&performance.now()-pe>100&&(pe=performance.now(),console.log("[3D debug]",te()))}function Ge(){r&&(cancelAnimationFrame(r),r=null)}function je(W){if(!W||!e||!t)return;let ae=W.clientWidth||W.offsetWidth||1,le=W.clientHeight||W.offsetHeight||1;e.aspect=ae/le,e.updateProjectionMatrix(),t.setSize(ae,le),n&&typeof n.handleResize=="function"&&n.handleResize()}function rt(){c&&(i.remove(c),c.geometry.dispose(),c.material.dispose(),c=null)}function be(){rt(),Xn(),ct(),p.clear(),i&&i.children.filter(ae=>ae.isGroup).forEach(ae=>{i.remove(ae),ae.traverse(le=>{(le.isMesh||le.isLineSegments||le.isLine)&&(le.geometry&&le.geometry.dispose(),le.material&&le.material.dispose())})}),h&&(h=null)}function Ne(W){p=W}function pt(W){h=W,W&&lt()}function lt(){if(!h||!n||!e)return;h.updateMatrixWorld(!0);let W=new Cn().setFromObject(h);W.isEmpty()||(W.getCenter(A),g.copy(A),n.target.copy(g),re(),x=v,ce(),n.update(),typeof Y=="function"&&(q=x,Y(x,!0)))}function Je(W){let ae=t.domElement.getBoundingClientRect();return{x:W.clientX-ae.left,y:W.clientY-ae.top}}function dt(W){return(W.buttons||0)&2?2:W.button}function J(W){if(!t)return;(W.button===0||dt(W)===2)&&W.preventDefault();let ae=Je(W);K={pointerId:W.pointerId,button:dt(W),startX:ae.x,startY:ae.y,lastX:ae.x,lastY:ae.y,moved:!1},K.button===0&&Oe(W)}function ze(W,ae){if(!e||!s)return null;let le=_t(W);if(!le)return null;if(h){s.setFromCamera(le,e);let Se=h.children.length?h.children:[h],Re=s.intersectObjects(Se,!0);for(let De=0;De<Re.length;De++){let Pe=Re[De];if(Pe&&Pe.object&&Pe.object.isMesh&&kt(Pe.object)&&Pe.point)return Pe.point}}return!ae||(S.copy(H).applyQuaternion(_).normalize(),z.setFromNormalAndCoplanarPoint(S,g),s.setFromCamera(le,e),!s.ray.intersectPlane(z,j))?null:j}function Oe(W){let ae=ze(W,!1);ae&&We(ae)}function We(W){if(!e||!t||!n)return!1;S.copy(H).applyQuaternion(_).normalize(),me(),k.copy(g).addScaledVector(S,v).add(D).sub(W);let ae=k.dot(S);if(!(ae>.001))return!1;b.copy(k).addScaledVector(S,-ae),I.set(1,0,0).applyQuaternion(_).normalize(),P.set(0,1,0).applyQuaternion(_).normalize();let le=t.domElement.clientHeight||1,Se=2*ae*Math.tan(hr.degToRad(e.fov*.5))/le;return Se>1e-12?(g.copy(W),v=ae,w.x=-b.dot(I)/Se,w.y=b.dot(P)/Se,n.target.copy(g),e.quaternion.copy(_),e.updateMatrixWorld(),me(),e.position.copy(g).addScaledVector(S,v).add(D),e.updateMatrixWorld(),!0):!1}function Ue(W){if(!K||W.pointerId!==K.pointerId)return;let ae=Je(W);if(!K.moved){let le=ae.x-K.startX,Se=ae.y-K.startY;Math.sqrt(le*le+Se*Se)>=ee&&(K.moved=!0)}K.button===2&&(w.x+=ae.x-K.lastX,w.y+=ae.y-K.lastY),K.lastX=ae.x,K.lastY=ae.y}function we(W){if(!K||W.pointerId!==K.pointerId)return;let ae=!K.moved&&K.button===0;K=null,ae&&typeof oe=="function"&&oe(W)}function at(){K=null}function _t(W){if(!t||!a)return a;let ae=t.domElement.getBoundingClientRect();return a.x=(W.clientX-ae.left)/ae.width*2-1,a.y=-((W.clientY-ae.top)/ae.height)*2+1,a}function kt(W){let ae=W;for(;ae;){if(ae.visible===!1)return!1;ae=ae.parent}return!0}function it(W){if(!h||!Array.isArray(W)||W.length===0)return;Xn();let ae=new Set;h.traverse(le=>{if(le.isMesh&&W.includes(le.userData.meshIndex)){let Se=le.userData.bodyId||"mesh_"+le.userData.meshIndex;Se&&ae.add(Se)}}),ae.forEach(le=>Wn(le,null))}function wn(W){if(!h||!Array.isArray(W)||W.length===0)return 0;let ae=W.map(Re=>String(Re||"").trim().toLowerCase()).filter(Boolean);if(ae.length===0)return 0;Xn(),Ii();let le=new Set;h.traverse(Re=>{if(!Re.isMesh)return;let De=String(Re.userData?.bodyId||""),Pe=De.includes("|")?De.split("|")[0]:De,Fe=[Re.name,Re.userData?.label,Re.userData?.name,Re.userData?.bodyLabel,Re.userData?.productName,Re.userData?.stepName,Pe,De].map(Xe=>String(Xe||"").trim().toLowerCase()).filter(Boolean);if(!ae.some(Xe=>Fe.some(He=>He===Xe||He.startsWith(Xe))))return;let qe=Re.userData?.bodyId||`mesh_${Re.userData?.meshIndex??Re.uuid}`;qe&&le.add(qe)});let Se=0;return le.forEach(Re=>{Wn(Re,null)&&(Se+=1)}),Se}let hn=new At(16715792),ei=new Set,hi=new Map;function Ri(W){return W&&W.userData?W.userData.bodyId:null}function Bn(W){let ae=[];return!W||!h||h.traverse(le=>{le.isMesh&&le.userData&&le.userData.bodyId===W&&ae.push(le)}),ae}function Wn(W,ae){if(!W||ei.has(W))return!1;let le=Bn(W),Se=le.length>0?le:ae&&ae.isMesh?[ae]:[];return Se.length===0?!1:(Se.forEach(Re=>{let De=p.get(Re),Fe=(De?.geometry||Re.geometry)?.attributes?.color;if(!Fe)return;De&&!De.baseColors&&(De.baseColors=new Float32Array(Fe.array));let Ze=Fe.array,qe=De&&De.baseColors?De.baseColors:new Float32Array(Fe.array);for(let Xe=0;Xe<Ze.length;Xe+=3)Ze[Xe]=qe[Xe]*.4+hn.r*.6,Ze[Xe+1]=qe[Xe+1]*.4+hn.g*.6,Ze[Xe+2]=qe[Xe+2]*.4+hn.b*.6;Fe.needsUpdate=!0}),hi.set(W,Se),ei.add(W),!0)}function R(W){if(!W||!W.isMesh)return!1;let ae=Ri(W)||W.uuid;return Wn(ae,W)}function ti(W){if(!W||!ei.has(W))return;(hi.get(W)||[]).forEach(le=>{let Se=p.get(le);if(Se&&Se.geometry&&Se.baseColors){let Re=Se.geometry.attributes.color;Re&&(Re.array.set(Se.baseColors),Re.needsUpdate=!0)}le.material&&le.userData.__origEmissive&&(le.material.emissive.copy(le.userData.__origEmissive),le.material.emissiveIntensity=le.userData.__origEmissiveIntensity??0,le.userData.__origEmissive=null,le.userData.__origEmissiveIntensity=null)}),ei.delete(W),hi.delete(W)}function Ct(W){if(!W)return;if(typeof W=="string"){ti(W);return}let ae=Ri(W)||W.uuid;ti(ae)}function Xn(){Array.from(ei).forEach(W=>ti(W)),ei.clear(),hi.clear()}function ui(){rt(),Xn(),Ke(),Ii()}function di(){let W=[];for(let ae of f)ae&&ae.userData&&ae.userData.faceId!==void 0&&W.push(ae.userData.faceId);return W}function qn(W){if(!Array.isArray(W)||W.length===0)return 0;let ae=0;for(let le of W)Number.isFinite(le)&&Zi(le)&&ae++;return ae}function Zi(W){if(W==null)return!1;let ae=gr(W);if(!ae)return!1;let{mesh:le,localFaceId:Se}=ae,Re=p.get(le);if(!Re||!Re.faces||Se<0||Se>=Re.faces.length)return!1;let De=Re.faces[Se],Pe=Re.geometry,Fe=Pe.attributes.position,Ze=Pe.index?Pe.index.array:null,qe=De.last-De.first+1;if(qe<=0)return!1;le.updateMatrixWorld();let Xe=le.matrixWorld,He=new Float32Array(qe*9),xt=0,Mt=0,Ft=new ie;for(let jt=De.first;jt<=De.last;jt++){let yn,Ht,tn;if(Ze){let os=jt*3;yn=Ze[os],Ht=Ze[os+1],tn=Ze[os+2]}else yn=jt*3,Ht=jt*3+1,tn=jt*3+2;Ft.fromBufferAttribute(Fe,yn).applyMatrix4(Xe);let Pn=Ft.x,Dn=Ft.y,Zs=Ft.z;Ft.fromBufferAttribute(Fe,Ht).applyMatrix4(Xe);let ss=Ft.x,_r=Ft.y,vr=Ft.z;Ft.fromBufferAttribute(Fe,tn).applyMatrix4(Xe);let $s=Ft.x,js=Ft.y,Js=Ft.z,Ks=$s-ss,Qs=js-_r,ea=Js-vr,fi=Pn-ss,ta=Dn-_r,as=Zs-vr,na=Qs*as-ea*ta,ia=ea*fi-Ks*as,ra=Ks*ta-Qs*fi;na*na+ia*ia+ra*ra<1e-18||(He[xt++]=Pn,He[xt++]=Dn,He[xt++]=Zs,He[xt++]=ss,He[xt++]=_r,He[xt++]=vr,He[xt++]=$s,He[xt++]=js,He[xt++]=Js,Mt++)}if(Mt===0)return!1;let Rt=Mt===qe?He:He.slice(0,Mt*9),Zt=new nn;Zt.setAttribute("position",new Vt(Rt,3)),Zt.computeBoundingSphere();let qt=new wi({color:16711680,side:Rn,transparent:!1,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-20,polygonOffsetUnits:-20}),Et=new mn(Zt,qt);return Et.renderOrder=999,Et.userData={faceId:W},i.add(Et),f.push(Et),!0}function is(W){if(W==null)return;let ae=f.findIndex(le=>le.userData&&le.userData.faceId===W);if(ae!==-1){let le=f.splice(ae,1)[0];i&&i.remove(le),le.geometry&&le.geometry.dispose(),le.material&&le.material.dispose()}}function Ii(){f.forEach(W=>{i&&i.remove(W),W.geometry&&W.geometry.dispose(),W.material&&W.material.dispose()}),f=[]}function gr(W){let ae=null;for(let[le,Se]of p.entries()){if(ae)break;let Re=Se?.faces;if(Array.isArray(Re)){for(let De=0;De<Re.length;De++)if(Re[De].globalId===W){ae={mesh:le,localFaceId:De};break}}}return ae}function xr(W){let ae=W?.geometry?.attributes?.color;return ae?(W.baseColors||(W.baseColors=new Float32Array(ae.array)),ae):null}function rs(){let W=0;return p.forEach(ae=>{let le=ae?.geometry?.attributes?.color;!le||!ae.baseColors||(le.array.set(ae.baseColors),le.needsUpdate=!0,W++)}),W}function B(W,ae,le=.6){if(!Array.isArray(W)||W.length===0)return 0;let Se=Array.isArray(ae)?ae:[ae?.r??1,ae?.g??0,ae?.b??0],Re=0;return W.forEach(De=>{let Pe=gr(De);if(!Pe)return;let{mesh:Fe,localFaceId:Ze}=Pe,qe=p.get(Fe),Xe=qe?.faces?.[Ze],He=xr(qe);if(!Xe||!He)return;let xt=He.array,Mt=qe.baseColors,Ft=qe.geometry.index?qe.geometry.index.array:null;for(let Rt=Xe.first;Rt<=Xe.last;Rt++)(Ft?[Ft[Rt*3],Ft[Rt*3+1],Ft[Rt*3+2]]:[Rt*3,Rt*3+1,Rt*3+2]).forEach(qt=>{let Et=qt*3,jt=Bc([Mt[Et],Mt[Et+1],Mt[Et+2]],Se,le);xt[Et]=jt[0],xt[Et+1]=jt[1],xt[Et+2]=jt[2]});He.needsUpdate=!0,Re++}),Re}function he(W,ae,le,Se=.85){if(!Array.isArray(ae)||ae.length===0)return 0;let Re=(W||[]).map(Xe=>String(Xe||"").toLowerCase()).filter(Boolean),De=Array.isArray(le)?le:[le?.r??1,le?.g??0,le?.b??0],Pe=new Set(ae.map(Xe=>Number(Xe)).filter(Xe=>Number.isFinite(Xe))),Fe=[];for(let[Xe,He]of p.entries()){let xt=String(Xe.name||Xe.userData?.name||Xe.userData?.label||"").toLowerCase(),Mt=He?.faces;if(!Array.isArray(Mt)||Mt.length===0)continue;let Ft=Re.length===0||Re.some(Rt=>xt.includes(Rt));Fe.push({brepInfo:He,faces:Mt,nameHit:Ft,faceCount:Mt.length})}let Ze=Fe.filter(Xe=>Xe.nameHit);Ze.length===0&&(Ze=[...Fe].sort((Xe,He)=>He.faceCount-Xe.faceCount).slice(0,1));let qe=0;return Ze.forEach(({brepInfo:Xe,faces:He})=>{let xt=xr(Xe);if(!xt)return;let Mt=xt.array,Ft=Xe.baseColors,Rt=Xe.geometry.index?Xe.geometry.index.array:null;Pe.forEach(Zt=>{let qt=He[Zt];if(qt){for(let Et=qt.first;Et<=qt.last;Et++)(Rt?[Rt[Et*3],Rt[Et*3+1],Rt[Et*3+2]]:[Et*3,Et*3+1,Et*3+2]).forEach(yn=>{let Ht=yn*3,tn=Bc([Ft[Ht],Ft[Ht+1],Ft[Ht+2]],De,Se);Mt[Ht]=tn[0],Mt[Ht+1]=tn[1],Mt[Ht+2]=tn[2]});qe++}}),xt.needsUpdate=!0}),qe}function _e(){for(let[,W]of p.entries())if(W?.occtPerFaceColorUsed)return!0;return!1}function ye(){return _e()}function de(W){let ae=Array.isArray(W)?W:[];if(ae.length===0)return{painted:0,meshCount:0,faceCount:0,matchedShells:0};let le=[];for(let[,Fe]of p.entries()){let Ze=Fe?.faces;!Array.isArray(Ze)||Ze.length===0||le.push({brepInfo:Fe,faces:Ze,faceCount:Ze.length})}if(le.length===0)return{painted:0,meshCount:0,faceCount:0,matchedShells:0};let Se=hd(ae,le),Re=0,De=0;le.forEach(Fe=>{De+=Fe.faceCount});let Pe=(Fe,Ze,qe)=>{let Xe=Fe?.geometry?.attributes?.color;if(!Xe||!Ze||!Array.isArray(qe)||qe.length<3)return!1;let He=Xe.array,xt=Fe.geometry.index?Fe.geometry.index.array:null,Mt=Number(qe[0]),Ft=Number(qe[1]),Rt=Number(qe[2]);for(let Zt=Ze.first;Zt<=Ze.last;Zt++)(xt?[xt[Zt*3],xt[Zt*3+1],xt[Zt*3+2]]:[Zt*3,Zt*3+1,Zt*3+2]).forEach(Et=>{let jt=Et*3;He[jt]=Mt,He[jt+1]=Ft,He[jt+2]=Rt});return Xe.needsUpdate=!0,!0};for(let{shellIndex:Fe,meshIndex:Ze}of Se){let qe=ae[Fe],Xe=le[Ze];if(!qe||!Xe)continue;let He=Array.isArray(qe.rgb_by_local)?qe.rgb_by_local:[],{brepInfo:xt,faces:Mt}=Xe,Ft=0,Rt=Math.min(Mt.length,He.length);for(let qt=0;qt<Rt;qt++){let Et=He[qt];!Array.isArray(Et)||Et.length<3||Pe(xt,Mt[qt],Et)&&(Ft++,Re++)}let Zt=xt?.geometry?.attributes?.color;if(Zt&&Ft>0&&(xt.baseColors=new Float32Array(Zt.array),xt.stpFaceColorMap&&typeof xt.stpFaceColorMap.set=="function"))for(let qt=0;qt<Rt;qt++){let Et=He[qt];if(!Array.isArray(Et)||Et.length<3)continue;let jt=Mt[qt],yn=Number.isFinite(Number(jt?.globalId))?Number(jt.globalId):qt;xt.stpFaceColorMap.set(yn,{r:Et[0],g:Et[1],b:Et[2]})}}return{painted:Re,meshCount:le.length,faceCount:De,matchedShells:Se.length}}function Ve(W){let ae=new Map;if(W instanceof Map?W.forEach((Pe,Fe)=>ae.set(Number(Fe),Pe)):Array.isArray(W)?W.forEach(Pe=>{Pe&&Number.isFinite(Number(Pe.face_index))&&Array.isArray(Pe.rgb)&&ae.set(Number(Pe.face_index),Pe.rgb)}):W&&typeof W=="object"&&Object.keys(W).forEach(Pe=>{ae.set(Number(Pe),W[Pe])}),ae.size===0)return{painted:0,meshCount:0,faceCount:0};let le=0,Se=0,Re=0,De=(Pe,Fe,Ze)=>{let qe=Pe?.geometry?.attributes?.color;if(!qe||!Fe||!Array.isArray(Ze)||Ze.length<3)return!1;let Xe=qe.array,He=Pe.geometry.index?Pe.geometry.index.array:null,xt=Number(Ze[0]),Mt=Number(Ze[1]),Ft=Number(Ze[2]);for(let Rt=Fe.first;Rt<=Fe.last;Rt++)(He?[He[Rt*3],He[Rt*3+1],He[Rt*3+2]]:[Rt*3,Rt*3+1,Rt*3+2]).forEach(qt=>{let Et=qt*3;Xe[Et]=xt,Xe[Et+1]=Mt,Xe[Et+2]=Ft});return qe.needsUpdate=!0,!0};for(let[,Pe]of p.entries()){let Fe=Pe?.faces;if(!Array.isArray(Fe)||Fe.length===0)continue;Se++,Re+=Fe.length;let Ze=0;for(let Xe=0;Xe<Fe.length;Xe++){let He=Fe[Xe],xt=Number.isFinite(Number(He?.globalId))?Number(He.globalId):Xe,Mt=ae.get(xt);Mt&&De(Pe,He,Mt)&&(Ze++,le++)}let qe=Pe?.geometry?.attributes?.color;if(qe&&Ze>0&&(Pe.baseColors=new Float32Array(qe.array),Pe.stpFaceColorMap&&typeof Pe.stpFaceColorMap.set=="function"))for(let Xe=0;Xe<Fe.length;Xe++){let He=Fe[Xe],xt=Number.isFinite(Number(He?.globalId))?Number(He.globalId):Xe,Mt=ae.get(xt);Mt&&Pe.stpFaceColorMap.set(xt,{r:Mt[0],g:Mt[1],b:Mt[2]})}}return{painted:le,meshCount:Se,faceCount:Re}}function Qe(W){if(!W||!m)return;let ae=W.userData?.associatedCone;ae&&(m.remove(ae),ae.geometry&&ae.geometry.dispose(),ae.material&&ae.material.dispose()),m.remove(W),W.geometry&&W.geometry.dispose(),W.material&&W.material.dispose()}function Ke(){m&&i&&(i.remove(m),m.traverse(W=>{W.isMesh&&(W.geometry&&W.geometry.dispose(),W.material&&W.material.dispose())}),m=null)}function et(W){let ae={vertexCount:0,triangleCount:0,surfaceArea:0,volume:0,bbox:null,bboxSize:null,bboxCenter:null,bboxDiagonal:0};if(!W||!W.attributes||!W.attributes.position)return ae;let le=W.attributes.position,Se=le.array,Re=Se.length/3;ae.vertexCount=Re;let De=1/0,Pe=1/0,Fe=1/0,Ze=-1/0,qe=-1/0,Xe=-1/0;for(let Ht=0;Ht<Se.length;Ht+=3){let tn=Se[Ht],Pn=Se[Ht+1],Dn=Se[Ht+2];tn<De&&(De=tn),tn>Ze&&(Ze=tn),Pn<Pe&&(Pe=Pn),Pn>qe&&(qe=Pn),Dn<Fe&&(Fe=Dn),Dn>Xe&&(Xe=Dn)}ae.bbox={min:{x:De,y:Pe,z:Fe},max:{x:Ze,y:qe,z:Xe}},ae.bboxSize={x:Ze-De,y:qe-Pe,z:Xe-Fe},ae.bboxCenter={x:(De+Ze)/2,y:(Pe+qe)/2,z:(Fe+Xe)/2},ae.bboxDiagonal=Math.sqrt(Math.pow(Ze-De,2)+Math.pow(qe-Pe,2)+Math.pow(Xe-Fe,2));let He=W.index?W.index.array:null,xt=He?He.length/3:Re/3;ae.triangleCount=xt;let Mt=0,Ft=0,Rt=new ie,Zt=new ie,qt=new ie,Et=new ie,jt=new ie,yn=new ie;for(let Ht=0;Ht<xt;Ht++){let tn,Pn,Dn;He?(tn=He[Ht*3],Pn=He[Ht*3+1],Dn=He[Ht*3+2]):(tn=Ht*3,Pn=Ht*3+1,Dn=Ht*3+2),Rt.fromBufferAttribute(le,tn),Zt.fromBufferAttribute(le,Pn),qt.fromBufferAttribute(le,Dn),Et.subVectors(Zt,Rt),jt.subVectors(qt,Rt),yn.crossVectors(Et,jt),Mt+=yn.length()*.5,Ft+=Rt.dot(new ie().crossVectors(Zt,qt))/6}return ae.surfaceArea=Mt,ae.volume=Math.abs(Ft),ae}function ut(W){if(!W||!W.isMesh)return null;let ae=Ri(W),le;ae?le=Bn(ae):le=[W],le.length===0&&(le=[W]);let Se={bodyId:ae,meshCount:le.length,vertexCount:0,triangleCount:0,surfaceArea:0,volume:0,bbox:null,bboxSize:null,bboxCenter:null,bboxDiagonal:0,meshIndex:W.userData?W.userData.meshIndex:null},Re=1/0,De=1/0,Pe=1/0,Fe=-1/0,Ze=-1/0,qe=-1/0;return le.forEach(Xe=>{let He=et(Xe.geometry);Se.vertexCount+=He.vertexCount,Se.triangleCount+=He.triangleCount,Se.surfaceArea+=He.surfaceArea,Se.volume+=He.volume,He.bbox&&(He.bbox.min.x<Re&&(Re=He.bbox.min.x),He.bbox.min.y<De&&(De=He.bbox.min.y),He.bbox.min.z<Pe&&(Pe=He.bbox.min.z),He.bbox.max.x>Fe&&(Fe=He.bbox.max.x),He.bbox.max.y>Ze&&(Ze=He.bbox.max.y),He.bbox.max.z>qe&&(qe=He.bbox.max.z))}),Re!==1/0&&(Se.bbox={min:{x:Re,y:De,z:Pe},max:{x:Fe,y:Ze,z:qe}},Se.bboxSize={x:Fe-Re,y:Ze-De,z:qe-Pe},Se.bboxCenter={x:(Re+Fe)/2,y:(De+Ze)/2,z:(Pe+qe)/2},Se.bboxDiagonal=Math.sqrt(Math.pow(Fe-Re,2)+Math.pow(Ze-De,2)+Math.pow(qe-Pe,2))),Se}function mt(){if(!h)return .5;let ae=new Cn().setFromObject(h).getSize(new ie),le=Math.max(ae.x,ae.y,ae.z);return Math.max(.1,le*.005)}function ft({position:W,normal:ae,radius:le,color:Se,showNormal:Re=!0}){if(!i)return null;m||(m=new Vn,i.add(m));let De=typeof le=="number"&&le>0?le:mt(),Pe=typeof Se=="number"?Se:16739125,Fe=new Is(De,16,16),Ze=new wi({color:Pe,depthTest:!1}),qe=new mn(Fe,Ze);if(qe.position.copy(W),qe.renderOrder=1e3,qe.userData.markerRadius=De,m.add(qe),Re&&ae){let Xe=De*2,He=new Cs(De*.45,Xe,8),xt=new wi({color:Pe,depthTest:!1}),Mt=new mn(He,xt);Mt.position.copy(W).add(ae.clone().normalize().multiplyScalar(De*1.5)),Mt.lookAt(W),Mt.rotateX(Math.PI/2),Mt.renderOrder=999,m.add(Mt),qe.userData.associatedCone=Mt}return qe}function gt(){if(!h||!e||!n)return;h.updateMatrixWorld(!0);let W=new Cn().setFromObject(h);if(W.isEmpty())return;let ae=W.getSize(new ie),le=W.getCenter(new ie),Se=Math.max(ae.x,ae.y,ae.z),Re=hr.degToRad(e.fov),De=Math.max(Se/(2*Math.tan(Re/2))*1.5,.001);return v=De*2,x=v,A.copy(le),g.copy(A),n.target.copy(g),ce(),re(),ne(G),n.update(),{center:le,maxDim:Se,radius:v,fitRadius:De}}function Ut(){if(!h){if(!e||!n)return;g.set(0,0,0),A.set(0,0,0),n.target.copy(g),ce(),re(),v=Math.sqrt(3)*100,x=v,ne(G),n.update();return}return gt()}function Xt(W,ae,le,Se){if(!(!e||!n))return g.copy(A),n.target.copy(g),v=Math.max(x,.001),re(),O.set(ae,le,Se),O.lengthSq()===0||(ne(O.normalize()),n.update()),W}function Yt(W){if(!(!e||!n||!W))return ge(1/W),n.update(),v}function Bt(W,ae=!1){ae||(rt(),Ii());let le=W.object,Se=p.get(le),Re=W.faceIndex;if(!Se||!Se.faces)return{error:"\u65E0\u6CD5\u83B7\u53D6\u9762\u4FE1\u606F"};let De=null;for(let Ze=0;Ze<Se.faces.length;Ze++){let qe=Se.faces[Ze];if(Re>=qe.first&&Re<=qe.last){De=qe;break}}if(!De)return{error:`\u672A\u627E\u5230\u5BF9\u5E94\u7684 CAD \u9762 (\u70B9\u51FB\u7D22\u5F15: ${Re})`};let Pe=De.globalId;return ae&&f.findIndex(qe=>qe.userData&&qe.userData.faceId===Pe)!==-1?{faceId:Pe,alreadyHighlighted:!0}:Zi(Pe)?{faceId:Pe}:{error:`\u9AD8\u4EAE\u9762\u5931\u8D25 (faceId: ${Pe})`}}function ct(){[...d].forEach(ae=>{i&&i.remove(ae),ae.geometry&&ae.geometry.dispose(),ae.material&&ae.material.dispose()}),d=[],p.forEach(ae=>{let le=ae?.geometry?.attributes?.color;!le||!ae.baseColors||(le.array.set(ae.baseColors),le.needsUpdate=!0)})}function Nt(W,ae){if(ct(),!W||W.length===0)return 0;let le=new At(ae),Se=0;return p.forEach((Re,De)=>{if(!Re?.geometry?.attributes?.color)return;let Fe=!1;W.forEach(Ze=>{let qe=Re.faces,Xe=null;for(let He=0;He<qe.length;He++)if(qe[He].globalId===Ze){Xe=qe[He];break}Xe&&Ee(p,De,Xe,le)&&(Fe=!0,Se++)}),Fe&&(Re.geometry.attributes.color.needsUpdate=!0)}),Se}function Dt(W,ae){if(!h)return 0;let le=Math.max(0,Math.min(1,Number(ae)));if(Number.isNaN(le))return 0;let Se=0;return h.traverse(Re=>{if(Re.isMesh&&Re.userData&&Re.userData.meshIndex===W){let De=Re.material;if(De){let Pe=le<1;De.transparent!==Pe&&(De.transparent=Pe),De.opacity!==le&&(De.opacity=le),De.needsUpdate=!0}Re.userData.bodyOpacity=le,Se++}}),Se}function en(W,ae){if(!h)return 0;let le=!!ae,Se=0;return h.traverse(Re=>{!Re.isMesh&&!Re.isLineSegments&&!Re.isLine||Re.userData&&Re.userData.meshIndex===W&&(Re.visible!==le&&(Re.visible=le),Re.userData.bodyHidden=!le,Se++)}),Se}function on(){if(Ge(),t){let W=t.domElement;W.removeEventListener("pointerdown",J),W.removeEventListener("pointermove",Ue),W.removeEventListener("pointerup",we),W.removeEventListener("pointercancel",at),W.removeEventListener("lostpointercapture",at),W.remove()}n&&(n._aifixDisposed=!0,n.dispose(),n=null),t&&(t.dispose(),t=null),ui(),be(),K=null,oe=null,Y=null,re(),i=null,e=null,s=null,a=null,l=null}return{get scene(){return i},get camera(){return e},get renderer(){return t},get controls(){return n},get currentModel(){return h},get raycaster(){return s},get mouse(){return a},get pivot(){return g},get modelCenter(){return A},get radius(){return v},get orient(){return _},meshBrepMap:p,RULE_HIGHLIGHT_COLOR:Ae,init:ue,animate:Be,stopAnimate:Ge,onWindowResize:je,clearSelection:rt,clear3DModel:be,setMeshBrepMap:Ne,setOrbitTargetToModelCenter:lt,screenToNdc:_t,isVisibleInScene:kt,getOrbitRadius:F,getOrbitDirection:C,resetPan:re,fitView:gt,resetView:Ut,setStandardView:Xt,zoomBy:Yt,handleFaceSelection:Bt,handleBodySelection:R,removeBodyHighlight:Ct,clearBodySelection:Xn,clearAllSelections:ui,getHighlightedFaceIds:di,restoreFaceHighlights:qn,clearAllFaceHighlights:Ii,highlightFace:Zi,unhighlightFace:is,restoreImportedModelColors:rs,colorFacesOnInputModel:B,colorLocalFacesOnNamedMeshes:he,hasDistinctOcctFaceColors:ye,hasOcctPerFaceColors:_e,applyAbsoluteFaceColorsByGlobalIndex:Ve,applyFaceColorsByShellSegments:de,clearRuleHighlightMeshes:ct,applyHighlights:Nt,highlightNode:it,clearNodeHighlight:Xn,setMeshOpacity:Dt,setMeshVisible:en,highlightBodiesByNamePrefixes:wn,setCurrentModel:pt,addPointMarker:ft,clearPointMarkers:Ke,removePointMarker:Qe,estimatePointMarkerSize:mt,getBodyDetail:ut,computeMeshStats:et,dispose:on,setPickHandler(W){oe=W},setCameraChangeHandler(W){Y=W,q=0},debug3D:{snapshot:te,setLogging:W=>{T=!!W,pe=0},isLogging:()=>T}}}var zc=(()=>{try{let i=document.currentScript;if(i&&i.src)return i.src.replace(/[^/]*$/,"")}catch{}return"/vendor/stepviewer/"})(),dd={iso:[1,1,1],top:[0,0,1],bottom:[0,0,-1],front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0]};function b_(i){let e=ud(),t=!1,n=null;e.init(i),e.animate();let r=()=>{try{e.onWindowResize(i)}catch{}};typeof ResizeObserver<"u"&&(n=new ResizeObserver(r),n.observe(i)),window.addEventListener("resize",r);let s=()=>{try{let A=e.renderer;A&&e.scene&&e.camera&&A.render(e.scene,e.camera)}catch{}};i.addEventListener("pointerup",s),i.addEventListener("wheel",s,{passive:!0});let a=null,l=0,h=null;function c(){if(a)return a;if(typeof Worker>"u")throw new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Worker");return a=new Worker(zc+"step-worker.js?v=20261214s17"),a.onmessage=A=>{let w=A.data||{};if(!h||w.id!==h.id)return;if(w.progress){h.onProgress&&h.onProgress(w.progress);return}let D=h;h=null,w.ok?D.resolve(w.result):D.reject(new Error(w.error||"\u6A21\u578B\u89E3\u6790\u5931\u8D25"))},a.onerror=A=>{let w=h;h=null;try{a.terminate()}catch{}a=null,w&&w.reject(new Error(A&&A.message||"Worker \u89E3\u6790\u5931\u8D25"))},a}function p(A,w){let D=c(),I=++l;return new Promise((P,O)=>{h={id:I,resolve:P,reject:O,onProgress:w},D.postMessage({id:I,buffer:A,wasmUrl:zc+"occt-import-js.wasm"})})}function d(A,w){let D=c(),I=++l;return new Promise((P,O)=>{h={id:I,resolve:P,reject:O,onProgress:w},D.postMessage({id:I,type:"brep",jobs:A,wasmUrl:zc+"occt-import-js.wasm",params:Nc})})}async function m(A,w){if(w&&w.mainThread)return await Ys(),Fc(A);let D=Date.now();try{let I=await p(A,w&&w.onProgress);try{window.__stepParseMode="worker",window.__stepParseMs=Date.now()-D}catch{}return I}catch(I){if(I&&I.cancelled)throw I;console.warn("[stepviewer] worker parse failed, fallback to main thread:",I&&I.message||I);try{window.__stepParseMode="main",window.__stepParseErr=String(I&&I.message||I)}catch{}return await Ys(),Fc(A)}}function f(A){let w=new Uint8Array(A,0,Math.min(4,A.byteLength));return w.length>=4&&w[0]===80&&w[1]===75&&(w[2]===3||w[2]===5||w[2]===7)}async function _(A,w){await Ys();let D=[],I=[];for(let P=0;P<A.length;P++){let O=A[P];w&&w(P,A.length,O.name);let H=null;try{H=$u(O.brep,Nc)}catch(S){D.push({ok:!1,error:String(S&&S.message||S),meshStart:I.length,meshCount:0});continue}if(!H||H.success!==!0){D.push({ok:!1,error:"BREP \u89E3\u6790\u5931\u8D25",meshStart:I.length,meshCount:0});continue}let U=I.length;for(let S of H.meshes||[])sd(S,O),S.name||(S.name=O.name||""),I.push(S);D.push({ok:!0,meshStart:U,meshCount:I.length-U})}return{results:D,meshes:I}}async function v(A,w={}){let D=w.onProgress;try{let I=await ad(A,{onPhase:(P,O)=>{D&&D({phase:"parse",message:P,percent:O})},parseBrepJobs:async(P,O)=>{try{return await d(P,O)}catch(H){if(H&&H.cancelled)throw H;return console.warn("[stepviewer] BREP worker failed, fallback to main thread:",H&&H.message||H),_(P,O)}}});if(!I.meshes||!I.meshes.length){let P=(I.warnings||[]).slice(0,3).join("\uFF1B"),O=new Error("FCStd \u4E2D\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5B9E\u4F53"+(P?"\uFF1A"+P:"\uFF08\u53EF\u80FD\u5168\u662F\u8349\u56FE\u3001\u9690\u85CF\u5BF9\u8C61\u6216\u4E8C\u8FDB\u5236 BREP\uFF09"));throw O.code="EMPTY_MESH",O}try{window.__stepParseMode="fcstd",window.__fcstdWarnings=(I.warnings||[]).slice(0,20)}catch{}return{success:!0,meshes:I.meshes,source:"fcstd",warnings:I.warnings,meta:I.meta}}catch(I){throw I&&I.code==="EMPTY_MESH"?I:new Error("FCStd \u89E3\u6790\u5931\u8D25\uFF1A"+(I&&I.message||I))}}function x(A){try{let w=e.screenToNdc(A);e.raycaster.setFromCamera(w,e.camera);let D=e.raycaster.intersectObjects(e.currentModel.children,!0).filter(O=>O.object&&O.object.isMesh&&e.isVisibleInScene(O.object));if(!D.length)return null;let I=D[0].object,P=I.userData||{};return{object:I,meshIndex:P.meshIndex,bodyId:P.bodyId,label:P.bodyLabel||P.productName||""}}catch{return null}}async function g(A,w={}){if(t){let H=new Error("\u5DF2\u53D6\u6D88\u89E3\u6790");throw H.cancelled=!0,H}let D=window.requestAnimationFrame,I="raf",P=new Set,O=H=>{if(I==="micro")return Promise.resolve().then(()=>H(performance.now())),0;let U=!1,S=b=>{U||(U=!0,P.delete(H),H(b))};P.add(H);let k=D.call(window,S);return setTimeout(()=>{U||(I="micro",S(performance.now()))},600),k};window.requestAnimationFrame=O;try{e.stopAnimate()}catch{}try{let H=await ju(A,{scene:e.scene,camera:e.camera,controls:e.controls},{showEdges:!0,asyncEdges:!0,batchSize:2,onProgress:w.onProgress});if(t){let z=new Error("\u5DF2\u53D6\u6D88\u89E3\u6790");throw z.cancelled=!0,z}e.setMeshBrepMap(H.meshBrepMap),e.setCurrentModel(H.currentModel);let U=new Map;for(let z of A.meshes||[]){let j=z&&z.name||"";j&&U.set(j,(U.get(j)||0)+1)}let S=new Map,k=[];H.currentModel.traverse(z=>{if(!z.isMesh)return;let j=z.userData||{};if(typeof j.meshIndex!="number")return;let G=A.meshes[j.meshIndex]&&A.meshes[j.meshIndex].name||"\u4F53 "+(j.meshIndex+1),ee=(S.get(G)||0)+1;S.set(G,ee);let K=(U.get(G)||0)>1?G+" #"+ee:G;j.bodyId="mesh-"+j.meshIndex,j.bodyLabel=K,k.push({id:"mesh-"+j.meshIndex,label:K,type:"part",level:0,meshIndices:[j.meshIndex]})}),k.sort((z,j)=>z.meshIndices[0]-j.meshIndices[0]);let b=0;if(H.currentModel.traverse(z=>{if(!z.isMesh||!z.geometry)return;let j=z.geometry;b+=j.index?j.index.count/3:j.attributes.position?j.attributes.position.count/3:0}),b<=0){let z=new Error("\u5DF2\u8BFB\u53D6 "+k.length+" \u4E2A\u4F53\uFF0C\u4F46\u6CA1\u6709\u751F\u6210\u4EFB\u4F55\u4E09\u89D2\u9762\uFF1A\u8BE5 STEP \u7684\u51E0\u4F55\u53EF\u80FD\u65E0\u6548\u6216\u8F6C\u6362\u635F\u574F\uFF0C\u5EFA\u8BAE\u5728 CAD \u4E2D\u91CD\u65B0\u5BFC\u51FA\uFF08AP203/AP214\uFF0Cmm\uFF09\u540E\u518D\u8BD5");throw z.code="EMPTY_MESH",z}e.fitView();try{e.zoomBy(1.15)}catch{}try{e.renderer.render(e.scene,e.camera)}catch{}return{bodies:k,meshCount:(H.meshes||[]).length}}finally{window.requestAnimationFrame=D;try{e.animate()}catch{}}}return{async load(A,w={}){let D=f(A)?await v(A,w):await m(A,w);return g(D,w)},async loadConverted(A,w,D={}){let I=(A.meshes||[]).map(P=>({name:P.name,attributes:{position:{array:new Float32Array(w,P.posOffset,P.nv*3)}},index:{array:new Uint32Array(w,P.idxOffset,P.ni)}}));return g({success:!0,meshes:I,source:"server-ocp"},D)},setVisible(A,w){e.setMeshVisible(A,!!w),this.renderOnce()},setOpacity(A,w){e.setMeshOpacity(A,w),this.renderOnce()},onPick(A){e.setPickHandler(w=>{let D=x(w);if(D)try{e.handleBodySelection(D.object)}catch{}else try{e.clearBodySelection()}catch{}this.renderOnce(),typeof A=="function"&&A(D?{meshIndex:D.meshIndex,bodyId:D.bodyId,label:D.label}:null)})},selectMesh(A){let w=null;try{e.currentModel.traverse(D=>{!w&&D.isMesh&&D.userData&&D.userData.meshIndex===A&&(w=D)})}catch{}if(w)try{e.handleBodySelection(w)}catch{}this.renderOnce()},clearSelect(){try{e.clearBodySelection()}catch{}this.renderOnce()},renderOnce(){try{let A=e.renderer;A&&e.scene&&e.camera&&A.render(e.scene,e.camera)}catch{}},fitView(){e.fitView(),this.renderOnce()},zoomBy(A){e.zoomBy(A),this.renderOnce()},resetView(){e.resetView(),this.renderOnce()},setStandardView(A){let w=dd[A]||dd.iso;e.setStandardView(A,w[0],w[1],w[2]),this.renderOnce()},resize:r,dispose(){if(!t){if(t=!0,window.removeEventListener("resize",r),i.removeEventListener("pointerup",s),i.removeEventListener("wheel",s),n){try{n.disconnect()}catch{}n=null}try{if(h){let A=new Error("\u5DF2\u53D6\u6D88\u89E3\u6790");A.cancelled=!0,h.reject(A),h=null}}catch{}try{a&&(a.terminate(),a=null)}catch{}try{e.dispose()}catch(A){console.warn("[stepviewer] dispose",A)}try{let A=e.renderer;A&&A.forceContextLoss&&A.forceContextLoss()}catch{}}}}}var fd={initParser:Ys,createViewer:b_};typeof window<"u"&&(window.StepViewer=fd);var S_=fd;return Cf(M_);})();
