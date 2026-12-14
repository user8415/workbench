var StepViewerBundle=(()=>{var Cf=Object.create;var da=Object.defineProperty;var Rf=Object.getOwnPropertyDescriptor;var If=Object.getOwnPropertyNames;var Pf=Object.getPrototypeOf,Df=Object.prototype.hasOwnProperty;var Er=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var vl=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),Lf=(i,e)=>{for(var t in e)da(i,t,{get:e[t],enumerable:!0})},th=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of If(e))!Df.call(i,r)&&r!==t&&da(i,r,{get:()=>e[r],enumerable:!(n=Rf(e,r))||n.enumerable});return i};var nh=(i,e,t)=>(t=i!=null?Cf(Pf(i)):{},th(e||!i||!i.__esModule?da(t,"default",{value:i,enumerable:!0}):t,i)),Ff=i=>th(da({},"__esModule",{value:!0}),i);var Nc=vl((o1,Zu)=>{Zu.exports={}});var Ju=vl((ju,Oc)=>{var $u=(()=>{var i=typeof document<"u"?document.currentScript?.src:void 0;return typeof __filename<"u"&&(i=i||__filename),function(e={}){var t,n=e,r,s,a=new Promise((o,d)=>{r=o,s=d}),l=typeof window=="object",h=typeof importScripts=="function",c=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string"&&process.type!="renderer",p=Object.assign({},n),u=[],m="./this.program",f=(o,d)=>{throw d},_="";function v(o){return n.locateFile?n.locateFile(o,_):_+o}var x,g;if(c){var C=Nc(),A=Nc();_=__dirname+"/",g=o=>{o=ce(o)?new URL(o):A.normalize(o);var d=C.readFileSync(o);return d},x=(o,d=!0)=>(o=ce(o)?new URL(o):A.normalize(o),new Promise((y,S)=>{C.readFile(o,d?void 0:"utf8",(U,G)=>{U?S(U):y(d?G.buffer:G)})})),!n.thisProgram&&process.argv.length>1&&(m=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),f=(o,d)=>{throw process.exitCode=o,d}}else(l||h)&&(h?_=self.location.href:typeof document<"u"&&document.currentScript&&(_=document.currentScript.src),i&&(_=i),_.startsWith("blob:")?_="":_=_.substr(0,_.replace(/[?#].*/,"").lastIndexOf("/")+1),h&&(g=o=>{var d=new XMLHttpRequest;return d.open("GET",o,!1),d.responseType="arraybuffer",d.send(null),new Uint8Array(d.response)}),x=o=>ce(o)?new Promise((d,y)=>{var S=new XMLHttpRequest;S.open("GET",o,!0),S.responseType="arraybuffer",S.onload=()=>{if(S.status==200||S.status==0&&S.response){d(S.response);return}y(S.status)},S.onerror=y,S.send(null)}):fetch(o,{credentials:"same-origin"}).then(d=>d.ok?d.arrayBuffer():Promise.reject(new Error(d.status+" : "+d.url))));var T=n.print||console.log.bind(console),R=n.printErr||console.error.bind(console);Object.assign(n,p),p=null,n.arguments&&(u=n.arguments),n.thisProgram&&(m=n.thisProgram);var I=n.wasmBinary,F,V=!1,D;function M(o,d){o||k(d)}var O,b,z,ee,H,j,K,le;function Y(){var o=F.buffer;n.HEAP8=O=new Int8Array(o),n.HEAP16=z=new Int16Array(o),n.HEAPU8=b=new Uint8Array(o),n.HEAPU16=ee=new Uint16Array(o),n.HEAP32=H=new Int32Array(o),n.HEAPU32=j=new Uint32Array(o),n.HEAPF32=K=new Float32Array(o),n.HEAPF64=le=new Float64Array(o)}var q=[],Ae=[],Te=[],$=!1;function Ie(){var o=n.preRun;o&&(typeof o=="function"&&(o=[o]),o.forEach(fe)),$e(q)}function ke(){$=!0,!n.noFSInit&&!L.initialized&&L.init(),L.ignorePermissions=!1,Se.init(),$e(Ae)}function oe(){var o=n.postRun;o&&(typeof o=="function"&&(o=[o]),o.forEach(Ze)),$e(Te)}function fe(o){q.unshift(o)}function Ce(o){Ae.unshift(o)}function Ze(o){Te.unshift(o)}var qe=0,ct=null,E=null;function pe(o){return o}function ie(o){qe++,n.monitorRunDependencies?.(qe)}function w(o){if(qe--,n.monitorRunDependencies?.(qe),qe==0&&(ct!==null&&(clearInterval(ct),ct=null),E)){var d=E;E=null,d()}}function k(o){n.onAbort?.(o),o="Aborted("+o+")",R(o),V=!0,o+=". Build with -sASSERTIONS for more info.",$&&Kc();var d=new WebAssembly.RuntimeError(o);throw s(d),d}var Z="data:application/octet-stream;base64,",ge=o=>o.startsWith(Z),ce=o=>o.startsWith("file://");function se(){var o="occt-import-js.wasm";return ge(o)?o:v(o)}var me;function Me(o){if(o==me&&I)return new Uint8Array(I);if(g)return g(o);throw"both async and sync fetching of the wasm failed"}function N(o){return I?Promise.resolve().then(()=>Me(o)):x(o).then(d=>new Uint8Array(d),()=>Me(o))}function P(o,d,y){return N(o).then(S=>WebAssembly.instantiate(S,d)).then(y,S=>{R(`failed to asynchronously prepare wasm: ${S}`),k(S)})}function re(o,d,y,S){return!o&&typeof WebAssembly.instantiateStreaming=="function"&&!ge(d)&&!ce(d)&&!c&&typeof fetch=="function"?fetch(d,{credentials:"same-origin"}).then(U=>{var G=WebAssembly.instantiateStreaming(U,y);return G.then(S,function(X){return R(`wasm streaming compile failed: ${X}`),R("falling back to ArrayBuffer instantiation"),P(d,y,S)})}):P(d,y,S)}function xe(){return{a:yf}}function we(){var o=xe();function d(S,U){return cn=S.exports,F=cn._,Y(),Pn=cn.ba,Ce(cn.$),w("wasm-instantiate"),cn}ie("wasm-instantiate");function y(S){d(S.instance)}if(n.instantiateWasm)try{return n.instantiateWasm(o,d)}catch(S){R(`Module.instantiateWasm callback failed with error: ${S}`),s(S)}return me??(me=se()),re(I,me,o,y).catch(s),{}}var ue,Be;function Ge(o){this.name="ExitStatus",this.message=`Program terminated with exit(${o})`,this.status=o}var $e=o=>{o.forEach(d=>d(n))},rt=n.noExitRuntime||!0,be={isAbs:o=>o.charAt(0)==="/",splitPath:o=>{var d=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return d.exec(o).slice(1)},normalizeArray:(o,d)=>{for(var y=0,S=o.length-1;S>=0;S--){var U=o[S];U==="."?o.splice(S,1):U===".."?(o.splice(S,1),y++):y&&(o.splice(S,1),y--)}if(d)for(;y;y--)o.unshift("..");return o},normalize:o=>{var d=be.isAbs(o),y=o.substr(-1)==="/";return o=be.normalizeArray(o.split("/").filter(S=>!!S),!d).join("/"),!o&&!d&&(o="."),o&&y&&(o+="/"),(d?"/":"")+o},dirname:o=>{var d=be.splitPath(o),y=d[0],S=d[1];return!y&&!S?".":(S&&(S=S.substr(0,S.length-1)),y+S)},basename:o=>{if(o==="/")return"/";o=be.normalize(o),o=o.replace(/\/$/,"");var d=o.lastIndexOf("/");return d===-1?o:o.substr(d+1)},join:(...o)=>be.normalize(o.join("/")),join2:(o,d)=>be.normalize(o+"/"+d)},Ue=()=>{if(typeof crypto=="object"&&typeof crypto.getRandomValues=="function")return S=>crypto.getRandomValues(S);if(c)try{var o=Er("crypto"),d=o.randomFillSync;if(d)return S=>o.randomFillSync(S);var y=o.randomBytes;return S=>(S.set(y(S.byteLength)),S)}catch{}k("initRandomDevice")},pt=o=>(pt=Ue())(o),lt={resolve:(...o)=>{for(var d="",y=!1,S=o.length-1;S>=-1&&!y;S--){var U=S>=0?o[S]:L.cwd();if(typeof U!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!U)return"";d=U+"/"+d,y=be.isAbs(U)}return d=be.normalizeArray(d.split("/").filter(G=>!!G),!y).join("/"),(y?"/":"")+d||"."},relative:(o,d)=>{o=lt.resolve(o).substr(1),d=lt.resolve(d).substr(1);function y(Le){for(var tt=0;tt<Le.length&&Le[tt]==="";tt++);for(var st=Le.length-1;st>=0&&Le[st]==="";st--);return tt>st?[]:Le.slice(tt,st-tt+1)}for(var S=y(o.split("/")),U=y(d.split("/")),G=Math.min(S.length,U.length),X=G,ne=0;ne<G;ne++)if(S[ne]!==U[ne]){X=ne;break}for(var ve=[],ne=X;ne<S.length;ne++)ve.push("..");return ve=ve.concat(U.slice(X)),ve.join("/")}},Je=typeof TextDecoder<"u"?new TextDecoder:void 0,ft=(o,d=0,y=NaN)=>{for(var S=d+y,U=d;o[U]&&!(U>=S);)++U;if(U-d>16&&o.buffer&&Je)return Je.decode(o.subarray(d,U));for(var G="";d<U;){var X=o[d++];if(!(X&128)){G+=String.fromCharCode(X);continue}var ne=o[d++]&63;if((X&224)==192){G+=String.fromCharCode((X&31)<<6|ne);continue}var ve=o[d++]&63;if((X&240)==224?X=(X&15)<<12|ne<<6|ve:X=(X&7)<<18|ne<<12|ve<<6|o[d++]&63,X<65536)G+=String.fromCharCode(X);else{var Le=X-65536;G+=String.fromCharCode(55296|Le>>10,56320|Le&1023)}}return G},J=[],ze=o=>{for(var d=0,y=0;y<o.length;++y){var S=o.charCodeAt(y);S<=127?d++:S<=2047?d+=2:S>=55296&&S<=57343?(d+=4,++y):d+=3}return d},Oe=(o,d,y,S)=>{if(!(S>0))return 0;for(var U=y,G=y+S-1,X=0;X<o.length;++X){var ne=o.charCodeAt(X);if(ne>=55296&&ne<=57343){var ve=o.charCodeAt(++X);ne=65536+((ne&1023)<<10)|ve&1023}if(ne<=127){if(y>=G)break;d[y++]=ne}else if(ne<=2047){if(y+1>=G)break;d[y++]=192|ne>>6,d[y++]=128|ne&63}else if(ne<=65535){if(y+2>=G)break;d[y++]=224|ne>>12,d[y++]=128|ne>>6&63,d[y++]=128|ne&63}else{if(y+3>=G)break;d[y++]=240|ne>>18,d[y++]=128|ne>>12&63,d[y++]=128|ne>>6&63,d[y++]=128|ne&63}}return d[y]=0,y-U};function We(o,d,y){var S=y>0?y:ze(o)+1,U=new Array(S),G=Oe(o,U,0,U.length);return d&&(U.length=G),U}var Fe=()=>{if(!J.length){var o=null;if(c){var d=256,y=Buffer.alloc(d),S=0,U=process.stdin.fd;try{S=C.readSync(U,y,0,d)}catch(G){if(G.toString().includes("EOF"))S=0;else throw G}S>0&&(o=y.slice(0,S).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(o=window.prompt("Input: "),o!==null&&(o+=`
`));if(!o)return null;J=We(o,!0)}return J.shift()},Se={ttys:[],init(){},shutdown(){},register(o,d){Se.ttys[o]={input:[],output:[],ops:d},L.registerDevice(o,Se.stream_ops)},stream_ops:{open(o){var d=Se.ttys[o.node.rdev];if(!d)throw new L.ErrnoError(43);o.tty=d,o.seekable=!1},close(o){o.tty.ops.fsync(o.tty)},fsync(o){o.tty.ops.fsync(o.tty)},read(o,d,y,S,U){if(!o.tty||!o.tty.ops.get_char)throw new L.ErrnoError(60);for(var G=0,X=0;X<S;X++){var ne;try{ne=o.tty.ops.get_char(o.tty)}catch{throw new L.ErrnoError(29)}if(ne===void 0&&G===0)throw new L.ErrnoError(6);if(ne==null)break;G++,d[y+X]=ne}return G&&(o.node.timestamp=Date.now()),G},write(o,d,y,S,U){if(!o.tty||!o.tty.ops.put_char)throw new L.ErrnoError(60);try{for(var G=0;G<S;G++)o.tty.ops.put_char(o.tty,d[y+G])}catch{throw new L.ErrnoError(29)}return S&&(o.node.timestamp=Date.now()),G}},default_tty_ops:{get_char(o){return Fe()},put_char(o,d){d===null||d===10?(T(ft(o.output)),o.output=[]):d!=0&&o.output.push(d)},fsync(o){o.output&&o.output.length>0&&(T(ft(o.output)),o.output=[])},ioctl_tcgets(o){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(o,d,y){return 0},ioctl_tiocgwinsz(o){return[24,80]}},default_tty1_ops:{put_char(o,d){d===null||d===10?(R(ft(o.output)),o.output=[]):d!=0&&o.output.push(d)},fsync(o){o.output&&o.output.length>0&&(R(ft(o.output)),o.output=[])}}},at=(o,d)=>{b.fill(0,o,o+d)},_t=(o,d)=>Math.ceil(o/d)*d,kt=o=>{o=_t(o,65536);var d=Jc(65536,o);return d&&at(d,o),d},it={ops_table:null,mount(o){return it.createNode(null,"/",16895,0)},createNode(o,d,y,S){if(L.isBlkdev(y)||L.isFIFO(y))throw new L.ErrnoError(63);it.ops_table||(it.ops_table={dir:{node:{getattr:it.node_ops.getattr,setattr:it.node_ops.setattr,lookup:it.node_ops.lookup,mknod:it.node_ops.mknod,rename:it.node_ops.rename,unlink:it.node_ops.unlink,rmdir:it.node_ops.rmdir,readdir:it.node_ops.readdir,symlink:it.node_ops.symlink},stream:{llseek:it.stream_ops.llseek}},file:{node:{getattr:it.node_ops.getattr,setattr:it.node_ops.setattr},stream:{llseek:it.stream_ops.llseek,read:it.stream_ops.read,write:it.stream_ops.write,allocate:it.stream_ops.allocate,mmap:it.stream_ops.mmap,msync:it.stream_ops.msync}},link:{node:{getattr:it.node_ops.getattr,setattr:it.node_ops.setattr,readlink:it.node_ops.readlink},stream:{}},chrdev:{node:{getattr:it.node_ops.getattr,setattr:it.node_ops.setattr},stream:L.chrdev_stream_ops}});var U=L.createNode(o,d,y,S);return L.isDir(U.mode)?(U.node_ops=it.ops_table.dir.node,U.stream_ops=it.ops_table.dir.stream,U.contents={}):L.isFile(U.mode)?(U.node_ops=it.ops_table.file.node,U.stream_ops=it.ops_table.file.stream,U.usedBytes=0,U.contents=null):L.isLink(U.mode)?(U.node_ops=it.ops_table.link.node,U.stream_ops=it.ops_table.link.stream):L.isChrdev(U.mode)&&(U.node_ops=it.ops_table.chrdev.node,U.stream_ops=it.ops_table.chrdev.stream),U.timestamp=Date.now(),o&&(o.contents[d]=U,o.timestamp=U.timestamp),U},getFileDataAsTypedArray(o){return o.contents?o.contents.subarray?o.contents.subarray(0,o.usedBytes):new Uint8Array(o.contents):new Uint8Array(0)},expandFileStorage(o,d){var y=o.contents?o.contents.length:0;if(!(y>=d)){var S=1024*1024;d=Math.max(d,y*(y<S?2:1.125)>>>0),y!=0&&(d=Math.max(d,256));var U=o.contents;o.contents=new Uint8Array(d),o.usedBytes>0&&o.contents.set(U.subarray(0,o.usedBytes),0)}},resizeFileStorage(o,d){if(o.usedBytes!=d)if(d==0)o.contents=null,o.usedBytes=0;else{var y=o.contents;o.contents=new Uint8Array(d),y&&o.contents.set(y.subarray(0,Math.min(d,o.usedBytes))),o.usedBytes=d}},node_ops:{getattr(o){var d={};return d.dev=L.isChrdev(o.mode)?o.id:1,d.ino=o.id,d.mode=o.mode,d.nlink=1,d.uid=0,d.gid=0,d.rdev=o.rdev,L.isDir(o.mode)?d.size=4096:L.isFile(o.mode)?d.size=o.usedBytes:L.isLink(o.mode)?d.size=o.link.length:d.size=0,d.atime=new Date(o.timestamp),d.mtime=new Date(o.timestamp),d.ctime=new Date(o.timestamp),d.blksize=4096,d.blocks=Math.ceil(d.size/d.blksize),d},setattr(o,d){d.mode!==void 0&&(o.mode=d.mode),d.timestamp!==void 0&&(o.timestamp=d.timestamp),d.size!==void 0&&it.resizeFileStorage(o,d.size)},lookup(o,d){throw L.genericErrors[44]},mknod(o,d,y,S){return it.createNode(o,d,y,S)},rename(o,d,y){if(L.isDir(o.mode)){var S;try{S=L.lookupNode(d,y)}catch{}if(S)for(var U in S.contents)throw new L.ErrnoError(55)}delete o.parent.contents[o.name],o.parent.timestamp=Date.now(),o.name=y,d.contents[y]=o,d.timestamp=o.parent.timestamp},unlink(o,d){delete o.contents[d],o.timestamp=Date.now()},rmdir(o,d){var y=L.lookupNode(o,d);for(var S in y.contents)throw new L.ErrnoError(55);delete o.contents[d],o.timestamp=Date.now()},readdir(o){var d=[".",".."];for(var y of Object.keys(o.contents))d.push(y);return d},symlink(o,d,y){var S=it.createNode(o,d,41471,0);return S.link=y,S},readlink(o){if(!L.isLink(o.mode))throw new L.ErrnoError(28);return o.link}},stream_ops:{read(o,d,y,S,U){var G=o.node.contents;if(U>=o.node.usedBytes)return 0;var X=Math.min(o.node.usedBytes-U,S);if(X>8&&G.subarray)d.set(G.subarray(U,U+X),y);else for(var ne=0;ne<X;ne++)d[y+ne]=G[U+ne];return X},write(o,d,y,S,U,G){if(d.buffer===O.buffer&&(G=!1),!S)return 0;var X=o.node;if(X.timestamp=Date.now(),d.subarray&&(!X.contents||X.contents.subarray)){if(G)return X.contents=d.subarray(y,y+S),X.usedBytes=S,S;if(X.usedBytes===0&&U===0)return X.contents=d.slice(y,y+S),X.usedBytes=S,S;if(U+S<=X.usedBytes)return X.contents.set(d.subarray(y,y+S),U),S}if(it.expandFileStorage(X,U+S),X.contents.subarray&&d.subarray)X.contents.set(d.subarray(y,y+S),U);else for(var ne=0;ne<S;ne++)X.contents[U+ne]=d[y+ne];return X.usedBytes=Math.max(X.usedBytes,U+S),S},llseek(o,d,y){var S=d;if(y===1?S+=o.position:y===2&&L.isFile(o.node.mode)&&(S+=o.node.usedBytes),S<0)throw new L.ErrnoError(28);return S},allocate(o,d,y){it.expandFileStorage(o.node,d+y),o.node.usedBytes=Math.max(o.node.usedBytes,d+y)},mmap(o,d,y,S,U){if(!L.isFile(o.node.mode))throw new L.ErrnoError(43);var G,X,ne=o.node.contents;if(!(U&2)&&ne&&ne.buffer===O.buffer)X=!1,G=ne.byteOffset;else{if(X=!0,G=kt(d),!G)throw new L.ErrnoError(48);ne&&((y>0||y+d<ne.length)&&(ne.subarray?ne=ne.subarray(y,y+d):ne=Array.prototype.slice.call(ne,y,y+d)),O.set(ne,G))}return{ptr:G,allocated:X}},msync(o,d,y,S,U){return it.stream_ops.write(o,d,0,S,y,!1),0}}},wn=(o,d,y,S)=>{var U=S?"":`al ${o}`;x(o).then(G=>{d(new Uint8Array(G)),U&&w(U)},G=>{if(y)y();else throw`Loading data file "${o}" failed.`}),U&&ie(U)},un=(o,d,y,S,U,G)=>{L.createDataFile(o,d,y,S,U,G)},ti=n.preloadPlugins||[],ui=(o,d,y,S)=>{typeof Browser<"u"&&Browser.init();var U=!1;return ti.forEach(G=>{U||G.canHandle(d)&&(G.handle(o,d,y,S),U=!0)}),U},Ii=(o,d,y,S,U,G,X,ne,ve,Le)=>{var tt=d?lt.resolve(be.join2(o,d)):o,st=`cp ${tt}`;function vt(ot){function Mt(Lt){Le?.(),ne||un(o,d,Lt,S,U,ve),G?.(),w(st)}ui(ot,tt,Mt,()=>{X?.(),w(st)})||Mt(ot)}ie(st),typeof y=="string"?wn(y,vt,X):vt(y)},zn=o=>{var d={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},y=d[o];if(typeof y>"u")throw new Error(`Unknown file open mode: ${o}`);return y},Xn=(o,d)=>{var y=0;return o&&(y|=365),d&&(y|=146),y},L={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,ErrnoError:class{constructor(o){this.name="ErrnoError",this.errno=o}},genericErrors:{},filesystems:null,syncFSRequests:0,readFiles:{},FSStream:class{constructor(){this.shared={}}get object(){return this.node}set object(o){this.node=o}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(o){this.shared.flags=o}get position(){return this.shared.position}set position(o){this.shared.position=o}},FSNode:class{constructor(o,d,y,S){o||(o=this),this.parent=o,this.mount=o.mount,this.mounted=null,this.id=L.nextInode++,this.name=d,this.mode=y,this.node_ops={},this.stream_ops={},this.rdev=S,this.readMode=365,this.writeMode=146}get read(){return(this.mode&this.readMode)===this.readMode}set read(o){o?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(o){o?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return L.isDir(this.mode)}get isDevice(){return L.isChrdev(this.mode)}},lookupPath(o,d={}){if(o=lt.resolve(o),!o)return{path:"",node:null};var y={follow_mount:!0,recurse_count:0};if(d=Object.assign(y,d),d.recurse_count>8)throw new L.ErrnoError(32);for(var S=o.split("/").filter(st=>!!st),U=L.root,G="/",X=0;X<S.length;X++){var ne=X===S.length-1;if(ne&&d.parent)break;if(U=L.lookupNode(U,S[X]),G=be.join2(G,S[X]),L.isMountpoint(U)&&(!ne||ne&&d.follow_mount)&&(U=U.mounted.root),!ne||d.follow)for(var ve=0;L.isLink(U.mode);){var Le=L.readlink(G);G=lt.resolve(be.dirname(G),Le);var tt=L.lookupPath(G,{recurse_count:d.recurse_count+1});if(U=tt.node,ve++>40)throw new L.ErrnoError(32)}}return{path:G,node:U}},getPath(o){for(var d;;){if(L.isRoot(o)){var y=o.mount.mountpoint;return d?y[y.length-1]!=="/"?`${y}/${d}`:y+d:y}d=d?`${o.name}/${d}`:o.name,o=o.parent}},hashName(o,d){for(var y=0,S=0;S<d.length;S++)y=(y<<5)-y+d.charCodeAt(S)|0;return(o+y>>>0)%L.nameTable.length},hashAddNode(o){var d=L.hashName(o.parent.id,o.name);o.name_next=L.nameTable[d],L.nameTable[d]=o},hashRemoveNode(o){var d=L.hashName(o.parent.id,o.name);if(L.nameTable[d]===o)L.nameTable[d]=o.name_next;else for(var y=L.nameTable[d];y;){if(y.name_next===o){y.name_next=o.name_next;break}y=y.name_next}},lookupNode(o,d){var y=L.mayLookup(o);if(y)throw new L.ErrnoError(y);for(var S=L.hashName(o.id,d),U=L.nameTable[S];U;U=U.name_next){var G=U.name;if(U.parent.id===o.id&&G===d)return U}return L.lookup(o,d)},createNode(o,d,y,S){var U=new L.FSNode(o,d,y,S);return L.hashAddNode(U),U},destroyNode(o){L.hashRemoveNode(o)},isRoot(o){return o===o.parent},isMountpoint(o){return!!o.mounted},isFile(o){return(o&61440)===32768},isDir(o){return(o&61440)===16384},isLink(o){return(o&61440)===40960},isChrdev(o){return(o&61440)===8192},isBlkdev(o){return(o&61440)===24576},isFIFO(o){return(o&61440)===4096},isSocket(o){return(o&49152)===49152},flagsToPermissionString(o){var d=["r","w","rw"][o&3];return o&512&&(d+="w"),d},nodePermissions(o,d){return L.ignorePermissions?0:d.includes("r")&&!(o.mode&292)||d.includes("w")&&!(o.mode&146)||d.includes("x")&&!(o.mode&73)?2:0},mayLookup(o){if(!L.isDir(o.mode))return 54;var d=L.nodePermissions(o,"x");return d||(o.node_ops.lookup?0:2)},mayCreate(o,d){try{var y=L.lookupNode(o,d);return 20}catch{}return L.nodePermissions(o,"wx")},mayDelete(o,d,y){var S;try{S=L.lookupNode(o,d)}catch(G){return G.errno}var U=L.nodePermissions(o,"wx");if(U)return U;if(y){if(!L.isDir(S.mode))return 54;if(L.isRoot(S)||L.getPath(S)===L.cwd())return 10}else if(L.isDir(S.mode))return 31;return 0},mayOpen(o,d){return o?L.isLink(o.mode)?32:L.isDir(o.mode)&&(L.flagsToPermissionString(d)!=="r"||d&512)?31:L.nodePermissions(o,L.flagsToPermissionString(d)):44},MAX_OPEN_FDS:4096,nextfd(){for(var o=0;o<=L.MAX_OPEN_FDS;o++)if(!L.streams[o])return o;throw new L.ErrnoError(33)},getStreamChecked(o){var d=L.getStream(o);if(!d)throw new L.ErrnoError(8);return d},getStream:o=>L.streams[o],createStream(o,d=-1){return o=Object.assign(new L.FSStream,o),d==-1&&(d=L.nextfd()),o.fd=d,L.streams[d]=o,o},closeStream(o){L.streams[o]=null},dupStream(o,d=-1){var y=L.createStream(o,d);return y.stream_ops?.dup?.(y),y},chrdev_stream_ops:{open(o){var d=L.getDevice(o.node.rdev);o.stream_ops=d.stream_ops,o.stream_ops.open?.(o)},llseek(){throw new L.ErrnoError(70)}},major:o=>o>>8,minor:o=>o&255,makedev:(o,d)=>o<<8|d,registerDevice(o,d){L.devices[o]={stream_ops:d}},getDevice:o=>L.devices[o],getMounts(o){for(var d=[],y=[o];y.length;){var S=y.pop();d.push(S),y.push(...S.mounts)}return d},syncfs(o,d){typeof o=="function"&&(d=o,o=!1),L.syncFSRequests++,L.syncFSRequests>1&&R(`warning: ${L.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var y=L.getMounts(L.root.mount),S=0;function U(X){return L.syncFSRequests--,d(X)}function G(X){if(X)return G.errored?void 0:(G.errored=!0,U(X));++S>=y.length&&U(null)}y.forEach(X=>{if(!X.type.syncfs)return G(null);X.type.syncfs(X,o,G)})},mount(o,d,y){var S=y==="/",U=!y,G;if(S&&L.root)throw new L.ErrnoError(10);if(!S&&!U){var X=L.lookupPath(y,{follow_mount:!1});if(y=X.path,G=X.node,L.isMountpoint(G))throw new L.ErrnoError(10);if(!L.isDir(G.mode))throw new L.ErrnoError(54)}var ne={type:o,opts:d,mountpoint:y,mounts:[]},ve=o.mount(ne);return ve.mount=ne,ne.root=ve,S?L.root=ve:G&&(G.mounted=ne,G.mount&&G.mount.mounts.push(ne)),ve},unmount(o){var d=L.lookupPath(o,{follow_mount:!1});if(!L.isMountpoint(d.node))throw new L.ErrnoError(28);var y=d.node,S=y.mounted,U=L.getMounts(S);Object.keys(L.nameTable).forEach(X=>{for(var ne=L.nameTable[X];ne;){var ve=ne.name_next;U.includes(ne.mount)&&L.destroyNode(ne),ne=ve}}),y.mounted=null;var G=y.mount.mounts.indexOf(S);y.mount.mounts.splice(G,1)},lookup(o,d){return o.node_ops.lookup(o,d)},mknod(o,d,y){var S=L.lookupPath(o,{parent:!0}),U=S.node,G=be.basename(o);if(!G||G==="."||G==="..")throw new L.ErrnoError(28);var X=L.mayCreate(U,G);if(X)throw new L.ErrnoError(X);if(!U.node_ops.mknod)throw new L.ErrnoError(63);return U.node_ops.mknod(U,G,d,y)},create(o,d){return d=d!==void 0?d:438,d&=4095,d|=32768,L.mknod(o,d,0)},mkdir(o,d){return d=d!==void 0?d:511,d&=1023,d|=16384,L.mknod(o,d,0)},mkdirTree(o,d){for(var y=o.split("/"),S="",U=0;U<y.length;++U)if(y[U]){S+="/"+y[U];try{L.mkdir(S,d)}catch(G){if(G.errno!=20)throw G}}},mkdev(o,d,y){return typeof y>"u"&&(y=d,d=438),d|=8192,L.mknod(o,d,y)},symlink(o,d){if(!lt.resolve(o))throw new L.ErrnoError(44);var y=L.lookupPath(d,{parent:!0}),S=y.node;if(!S)throw new L.ErrnoError(44);var U=be.basename(d),G=L.mayCreate(S,U);if(G)throw new L.ErrnoError(G);if(!S.node_ops.symlink)throw new L.ErrnoError(63);return S.node_ops.symlink(S,U,o)},rename(o,d){var y=be.dirname(o),S=be.dirname(d),U=be.basename(o),G=be.basename(d),X,ne,ve;if(X=L.lookupPath(o,{parent:!0}),ne=X.node,X=L.lookupPath(d,{parent:!0}),ve=X.node,!ne||!ve)throw new L.ErrnoError(44);if(ne.mount!==ve.mount)throw new L.ErrnoError(75);var Le=L.lookupNode(ne,U),tt=lt.relative(o,S);if(tt.charAt(0)!==".")throw new L.ErrnoError(28);if(tt=lt.relative(d,y),tt.charAt(0)!==".")throw new L.ErrnoError(55);var st;try{st=L.lookupNode(ve,G)}catch{}if(Le!==st){var vt=L.isDir(Le.mode),ot=L.mayDelete(ne,U,vt);if(ot)throw new L.ErrnoError(ot);if(ot=st?L.mayDelete(ve,G,vt):L.mayCreate(ve,G),ot)throw new L.ErrnoError(ot);if(!ne.node_ops.rename)throw new L.ErrnoError(63);if(L.isMountpoint(Le)||st&&L.isMountpoint(st))throw new L.ErrnoError(10);if(ve!==ne&&(ot=L.nodePermissions(ne,"w"),ot))throw new L.ErrnoError(ot);L.hashRemoveNode(Le);try{ne.node_ops.rename(Le,ve,G),Le.parent=ve}catch(Mt){throw Mt}finally{L.hashAddNode(Le)}}},rmdir(o){var d=L.lookupPath(o,{parent:!0}),y=d.node,S=be.basename(o),U=L.lookupNode(y,S),G=L.mayDelete(y,S,!0);if(G)throw new L.ErrnoError(G);if(!y.node_ops.rmdir)throw new L.ErrnoError(63);if(L.isMountpoint(U))throw new L.ErrnoError(10);y.node_ops.rmdir(y,S),L.destroyNode(U)},readdir(o){var d=L.lookupPath(o,{follow:!0}),y=d.node;if(!y.node_ops.readdir)throw new L.ErrnoError(54);return y.node_ops.readdir(y)},unlink(o){var d=L.lookupPath(o,{parent:!0}),y=d.node;if(!y)throw new L.ErrnoError(44);var S=be.basename(o),U=L.lookupNode(y,S),G=L.mayDelete(y,S,!1);if(G)throw new L.ErrnoError(G);if(!y.node_ops.unlink)throw new L.ErrnoError(63);if(L.isMountpoint(U))throw new L.ErrnoError(10);y.node_ops.unlink(y,S),L.destroyNode(U)},readlink(o){var d=L.lookupPath(o),y=d.node;if(!y)throw new L.ErrnoError(44);if(!y.node_ops.readlink)throw new L.ErrnoError(28);return lt.resolve(L.getPath(y.parent),y.node_ops.readlink(y))},stat(o,d){var y=L.lookupPath(o,{follow:!d}),S=y.node;if(!S)throw new L.ErrnoError(44);if(!S.node_ops.getattr)throw new L.ErrnoError(63);return S.node_ops.getattr(S)},lstat(o){return L.stat(o,!0)},chmod(o,d,y){var S;if(typeof o=="string"){var U=L.lookupPath(o,{follow:!y});S=U.node}else S=o;if(!S.node_ops.setattr)throw new L.ErrnoError(63);S.node_ops.setattr(S,{mode:d&4095|S.mode&-4096,timestamp:Date.now()})},lchmod(o,d){L.chmod(o,d,!0)},fchmod(o,d){var y=L.getStreamChecked(o);L.chmod(y.node,d)},chown(o,d,y,S){var U;if(typeof o=="string"){var G=L.lookupPath(o,{follow:!S});U=G.node}else U=o;if(!U.node_ops.setattr)throw new L.ErrnoError(63);U.node_ops.setattr(U,{timestamp:Date.now()})},lchown(o,d,y){L.chown(o,d,y,!0)},fchown(o,d,y){var S=L.getStreamChecked(o);L.chown(S.node,d,y)},truncate(o,d){if(d<0)throw new L.ErrnoError(28);var y;if(typeof o=="string"){var S=L.lookupPath(o,{follow:!0});y=S.node}else y=o;if(!y.node_ops.setattr)throw new L.ErrnoError(63);if(L.isDir(y.mode))throw new L.ErrnoError(31);if(!L.isFile(y.mode))throw new L.ErrnoError(28);var U=L.nodePermissions(y,"w");if(U)throw new L.ErrnoError(U);y.node_ops.setattr(y,{size:d,timestamp:Date.now()})},ftruncate(o,d){var y=L.getStreamChecked(o);if(!(y.flags&2097155))throw new L.ErrnoError(28);L.truncate(y.node,d)},utime(o,d,y){var S=L.lookupPath(o,{follow:!0}),U=S.node;U.node_ops.setattr(U,{timestamp:Math.max(d,y)})},open(o,d,y){if(o==="")throw new L.ErrnoError(44);d=typeof d=="string"?zn(d):d,d&64?(y=typeof y>"u"?438:y,y=y&4095|32768):y=0;var S;if(typeof o=="object")S=o;else{o=be.normalize(o);try{var U=L.lookupPath(o,{follow:!(d&131072)});S=U.node}catch{}}var G=!1;if(d&64)if(S){if(d&128)throw new L.ErrnoError(20)}else S=L.mknod(o,y,0),G=!0;if(!S)throw new L.ErrnoError(44);if(L.isChrdev(S.mode)&&(d&=-513),d&65536&&!L.isDir(S.mode))throw new L.ErrnoError(54);if(!G){var X=L.mayOpen(S,d);if(X)throw new L.ErrnoError(X)}d&512&&!G&&L.truncate(S,0),d&=-131713;var ne=L.createStream({node:S,path:L.getPath(S),flags:d,seekable:!0,position:0,stream_ops:S.stream_ops,ungotten:[],error:!1});return ne.stream_ops.open&&ne.stream_ops.open(ne),n.logReadFiles&&!(d&1)&&(o in L.readFiles||(L.readFiles[o]=1)),ne},close(o){if(L.isClosed(o))throw new L.ErrnoError(8);o.getdents&&(o.getdents=null);try{o.stream_ops.close&&o.stream_ops.close(o)}catch(d){throw d}finally{L.closeStream(o.fd)}o.fd=null},isClosed(o){return o.fd===null},llseek(o,d,y){if(L.isClosed(o))throw new L.ErrnoError(8);if(!o.seekable||!o.stream_ops.llseek)throw new L.ErrnoError(70);if(y!=0&&y!=1&&y!=2)throw new L.ErrnoError(28);return o.position=o.stream_ops.llseek(o,d,y),o.ungotten=[],o.position},read(o,d,y,S,U){if(S<0||U<0)throw new L.ErrnoError(28);if(L.isClosed(o))throw new L.ErrnoError(8);if((o.flags&2097155)===1)throw new L.ErrnoError(8);if(L.isDir(o.node.mode))throw new L.ErrnoError(31);if(!o.stream_ops.read)throw new L.ErrnoError(28);var G=typeof U<"u";if(!G)U=o.position;else if(!o.seekable)throw new L.ErrnoError(70);var X=o.stream_ops.read(o,d,y,S,U);return G||(o.position+=X),X},write(o,d,y,S,U,G){if(S<0||U<0)throw new L.ErrnoError(28);if(L.isClosed(o))throw new L.ErrnoError(8);if(!(o.flags&2097155))throw new L.ErrnoError(8);if(L.isDir(o.node.mode))throw new L.ErrnoError(31);if(!o.stream_ops.write)throw new L.ErrnoError(28);o.seekable&&o.flags&1024&&L.llseek(o,0,2);var X=typeof U<"u";if(!X)U=o.position;else if(!o.seekable)throw new L.ErrnoError(70);var ne=o.stream_ops.write(o,d,y,S,U,G);return X||(o.position+=ne),ne},allocate(o,d,y){if(L.isClosed(o))throw new L.ErrnoError(8);if(d<0||y<=0)throw new L.ErrnoError(28);if(!(o.flags&2097155))throw new L.ErrnoError(8);if(!L.isFile(o.node.mode)&&!L.isDir(o.node.mode))throw new L.ErrnoError(43);if(!o.stream_ops.allocate)throw new L.ErrnoError(138);o.stream_ops.allocate(o,d,y)},mmap(o,d,y,S,U){if(S&2&&!(U&2)&&(o.flags&2097155)!==2)throw new L.ErrnoError(2);if((o.flags&2097155)===1)throw new L.ErrnoError(2);if(!o.stream_ops.mmap)throw new L.ErrnoError(43);if(!d)throw new L.ErrnoError(28);return o.stream_ops.mmap(o,d,y,S,U)},msync(o,d,y,S,U){return o.stream_ops.msync?o.stream_ops.msync(o,d,y,S,U):0},ioctl(o,d,y){if(!o.stream_ops.ioctl)throw new L.ErrnoError(59);return o.stream_ops.ioctl(o,d,y)},readFile(o,d={}){if(d.flags=d.flags||0,d.encoding=d.encoding||"binary",d.encoding!=="utf8"&&d.encoding!=="binary")throw new Error(`Invalid encoding type "${d.encoding}"`);var y,S=L.open(o,d.flags),U=L.stat(o),G=U.size,X=new Uint8Array(G);return L.read(S,X,0,G,0),d.encoding==="utf8"?y=ft(X):d.encoding==="binary"&&(y=X),L.close(S),y},writeFile(o,d,y={}){y.flags=y.flags||577;var S=L.open(o,y.flags,y.mode);if(typeof d=="string"){var U=new Uint8Array(ze(d)+1),G=Oe(d,U,0,U.length);L.write(S,U,0,G,void 0,y.canOwn)}else if(ArrayBuffer.isView(d))L.write(S,d,0,d.byteLength,void 0,y.canOwn);else throw new Error("Unsupported data type");L.close(S)},cwd:()=>L.currentPath,chdir(o){var d=L.lookupPath(o,{follow:!0});if(d.node===null)throw new L.ErrnoError(44);if(!L.isDir(d.node.mode))throw new L.ErrnoError(54);var y=L.nodePermissions(d.node,"x");if(y)throw new L.ErrnoError(y);L.currentPath=d.path},createDefaultDirectories(){L.mkdir("/tmp"),L.mkdir("/home"),L.mkdir("/home/web_user")},createDefaultDevices(){L.mkdir("/dev"),L.registerDevice(L.makedev(1,3),{read:()=>0,write:(S,U,G,X,ne)=>X}),L.mkdev("/dev/null",L.makedev(1,3)),Se.register(L.makedev(5,0),Se.default_tty_ops),Se.register(L.makedev(6,0),Se.default_tty1_ops),L.mkdev("/dev/tty",L.makedev(5,0)),L.mkdev("/dev/tty1",L.makedev(6,0));var o=new Uint8Array(1024),d=0,y=()=>(d===0&&(d=pt(o).byteLength),o[--d]);L.createDevice("/dev","random",y),L.createDevice("/dev","urandom",y),L.mkdir("/dev/shm"),L.mkdir("/dev/shm/tmp")},createSpecialDirectories(){L.mkdir("/proc");var o=L.mkdir("/proc/self");L.mkdir("/proc/self/fd"),L.mount({mount(){var d=L.createNode(o,"fd",16895,73);return d.node_ops={lookup(y,S){var U=+S,G=L.getStreamChecked(U),X={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>G.path}};return X.parent=X,X}},d}},{},"/proc/self/fd")},createStandardStreams(o,d,y){o?L.createDevice("/dev","stdin",o):L.symlink("/dev/tty","/dev/stdin"),d?L.createDevice("/dev","stdout",null,d):L.symlink("/dev/tty","/dev/stdout"),y?L.createDevice("/dev","stderr",null,y):L.symlink("/dev/tty1","/dev/stderr");var S=L.open("/dev/stdin",0),U=L.open("/dev/stdout",1),G=L.open("/dev/stderr",1)},staticInit(){[44].forEach(o=>{L.genericErrors[o]=new L.ErrnoError(o),L.genericErrors[o].stack="<generic error, no stack>"}),L.nameTable=new Array(4096),L.mount(it,{},"/"),L.createDefaultDirectories(),L.createDefaultDevices(),L.createSpecialDirectories(),L.filesystems={MEMFS:it}},init(o,d,y){L.initialized=!0,o??(o=n.stdin),d??(d=n.stdout),y??(y=n.stderr),L.createStandardStreams(o,d,y)},quit(){L.initialized=!1;for(var o=0;o<L.streams.length;o++){var d=L.streams[o];d&&L.close(d)}},findObject(o,d){var y=L.analyzePath(o,d);return y.exists?y.object:null},analyzePath(o,d){try{var y=L.lookupPath(o,{follow:!d});o=y.path}catch{}var S={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var y=L.lookupPath(o,{parent:!0});S.parentExists=!0,S.parentPath=y.path,S.parentObject=y.node,S.name=be.basename(o),y=L.lookupPath(o,{follow:!d}),S.exists=!0,S.path=y.path,S.object=y.node,S.name=y.node.name,S.isRoot=y.path==="/"}catch(U){S.error=U.errno}return S},createPath(o,d,y,S){o=typeof o=="string"?o:L.getPath(o);for(var U=d.split("/").reverse();U.length;){var G=U.pop();if(G){var X=be.join2(o,G);try{L.mkdir(X)}catch{}o=X}}return X},createFile(o,d,y,S,U){var G=be.join2(typeof o=="string"?o:L.getPath(o),d),X=Xn(S,U);return L.create(G,X)},createDataFile(o,d,y,S,U,G){var X=d;o&&(o=typeof o=="string"?o:L.getPath(o),X=d?be.join2(o,d):o);var ne=Xn(S,U),ve=L.create(X,ne);if(y){if(typeof y=="string"){for(var Le=new Array(y.length),tt=0,st=y.length;tt<st;++tt)Le[tt]=y.charCodeAt(tt);y=Le}L.chmod(ve,ne|146);var vt=L.open(ve,577);L.write(vt,y,0,y.length,0,G),L.close(vt),L.chmod(ve,ne)}},createDevice(o,d,y,S){var ne;var U=be.join2(typeof o=="string"?o:L.getPath(o),d),G=Xn(!!y,!!S);(ne=L.createDevice).major??(ne.major=64);var X=L.makedev(L.createDevice.major++,0);return L.registerDevice(X,{open(ve){ve.seekable=!1},close(ve){S?.buffer?.length&&S(10)},read(ve,Le,tt,st,vt){for(var ot=0,Mt=0;Mt<st;Mt++){var Lt;try{Lt=y()}catch{throw new L.ErrnoError(29)}if(Lt===void 0&&ot===0)throw new L.ErrnoError(6);if(Lt==null)break;ot++,Le[tt+Mt]=Lt}return ot&&(ve.node.timestamp=Date.now()),ot},write(ve,Le,tt,st,vt){for(var ot=0;ot<st;ot++)try{S(Le[tt+ot])}catch{throw new L.ErrnoError(29)}return st&&(ve.node.timestamp=Date.now()),ot}}),L.mkdev(U,G,X)},forceLoadFile(o){if(o.isDevice||o.isFolder||o.link||o.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{o.contents=g(o.url),o.usedBytes=o.contents.length}catch{throw new L.ErrnoError(29)}},createLazyFile(o,d,y,S,U){class G{constructor(){this.lengthKnown=!1,this.chunks=[]}get(ot){if(!(ot>this.length-1||ot<0)){var Mt=ot%this.chunkSize,Lt=ot/this.chunkSize|0;return this.getter(Lt)[Mt]}}setDataGetter(ot){this.getter=ot}cacheLength(){var ot=new XMLHttpRequest;if(ot.open("HEAD",y,!1),ot.send(null),!(ot.status>=200&&ot.status<300||ot.status===304))throw new Error("Couldn't load "+y+". Status: "+ot.status);var Mt=Number(ot.getResponseHeader("Content-length")),Lt,dn=(Lt=ot.getResponseHeader("Accept-Ranges"))&&Lt==="bytes",Kt=(Lt=ot.getResponseHeader("Content-Encoding"))&&Lt==="gzip",Zn=1024*1024;dn||(Zn=Mt);var $n=(ii,wr)=>{if(ii>wr)throw new Error("invalid range ("+ii+", "+wr+") or no bytes requested!");if(wr>Mt-1)throw new Error("only "+Mt+" bytes available! programmer error!");var fn=new XMLHttpRequest;if(fn.open("GET",y,!1),Mt!==Zn&&fn.setRequestHeader("Range","bytes="+ii+"-"+wr),fn.responseType="arraybuffer",fn.overrideMimeType&&fn.overrideMimeType("text/plain; charset=x-user-defined"),fn.send(null),!(fn.status>=200&&fn.status<300||fn.status===304))throw new Error("Couldn't load "+y+". Status: "+fn.status);return fn.response!==void 0?new Uint8Array(fn.response||[]):We(fn.responseText||"",!0)},ds=this;ds.setDataGetter(ii=>{var wr=ii*Zn,fn=(ii+1)*Zn-1;if(fn=Math.min(fn,Mt-1),typeof ds.chunks[ii]>"u"&&(ds.chunks[ii]=$n(wr,fn)),typeof ds.chunks[ii]>"u")throw new Error("doXHR failed!");return ds.chunks[ii]}),(Kt||!Mt)&&(Zn=Mt=1,Mt=this.getter(0).length,Zn=Mt,T("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=Mt,this._chunkSize=Zn,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!h)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var X=new G,ne={isDevice:!1,contents:X}}else var ne={isDevice:!1,url:y};var ve=L.createFile(o,d,ne,S,U);ne.contents?ve.contents=ne.contents:ne.url&&(ve.contents=null,ve.url=ne.url),Object.defineProperties(ve,{usedBytes:{get:function(){return this.contents.length}}});var Le={},tt=Object.keys(ve.stream_ops);tt.forEach(vt=>{var ot=ve.stream_ops[vt];Le[vt]=(...Mt)=>(L.forceLoadFile(ve),ot(...Mt))});function st(vt,ot,Mt,Lt,dn){var Kt=vt.node.contents;if(dn>=Kt.length)return 0;var Zn=Math.min(Kt.length-dn,Lt);if(Kt.slice)for(var $n=0;$n<Zn;$n++)ot[Mt+$n]=Kt[dn+$n];else for(var $n=0;$n<Zn;$n++)ot[Mt+$n]=Kt.get(dn+$n);return Zn}return Le.read=(vt,ot,Mt,Lt,dn)=>(L.forceLoadFile(ve),st(vt,ot,Mt,Lt,dn)),Le.mmap=(vt,ot,Mt,Lt,dn)=>{L.forceLoadFile(ve);var Kt=kt(ot);if(!Kt)throw new L.ErrnoError(48);return st(vt,O,Kt,ot,Mt),{ptr:Kt,allocated:!0}},ve.stream_ops=Le,ve}},ni=(o,d)=>o?ft(b,o,d):"",Ct={DEFAULT_POLLMASK:5,calculateAt(o,d,y){if(be.isAbs(d))return d;var S;if(o===-100)S=L.cwd();else{var U=Ct.getStreamFromFD(o);S=U.path}if(d.length==0){if(!y)throw new L.ErrnoError(44);return S}return be.join2(S,d)},doStat(o,d,y){var S=o(d);H[y>>2]=S.dev,H[y+4>>2]=S.mode,j[y+8>>2]=S.nlink,H[y+12>>2]=S.uid,H[y+16>>2]=S.gid,H[y+20>>2]=S.rdev,Be=[S.size>>>0,(ue=S.size,+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],H[y+24>>2]=Be[0],H[y+28>>2]=Be[1],H[y+32>>2]=4096,H[y+36>>2]=S.blocks;var U=S.atime.getTime(),G=S.mtime.getTime(),X=S.ctime.getTime();return Be=[Math.floor(U/1e3)>>>0,(ue=Math.floor(U/1e3),+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],H[y+40>>2]=Be[0],H[y+44>>2]=Be[1],j[y+48>>2]=U%1e3*1e3*1e3,Be=[Math.floor(G/1e3)>>>0,(ue=Math.floor(G/1e3),+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],H[y+56>>2]=Be[0],H[y+60>>2]=Be[1],j[y+64>>2]=G%1e3*1e3*1e3,Be=[Math.floor(X/1e3)>>>0,(ue=Math.floor(X/1e3),+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],H[y+72>>2]=Be[0],H[y+76>>2]=Be[1],j[y+80>>2]=X%1e3*1e3*1e3,Be=[S.ino>>>0,(ue=S.ino,+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],H[y+88>>2]=Be[0],H[y+92>>2]=Be[1],0},doMsync(o,d,y,S,U){if(!L.isFile(d.node.mode))throw new L.ErrnoError(43);if(S&2)return 0;var G=b.slice(o,o+y);L.msync(d,G,U,y,S)},getStreamFromFD(o){var d=L.getStreamChecked(o);return d},varargs:void 0,getStr(o){var d=ni(o);return d}};function qn(o,d){try{return o=Ct.getStr(o),L.chmod(o,d),0}catch(y){if(typeof L>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}function di(o,d,y,S){try{if(d=Ct.getStr(d),d=Ct.calculateAt(o,d),y&-8)return-28;var U=L.lookupPath(d,{follow:!0}),G=U.node;if(!G)return-44;var X="";return y&4&&(X+="r"),y&2&&(X+="w"),y&1&&(X+="x"),X&&L.nodePermissions(G,X)?-2:0}catch(ne){if(typeof L>"u"||ne.name!=="ErrnoError")throw ne;return-ne.errno}}function fi(){var o=H[+Ct.varargs>>2];return Ct.varargs+=4,o}var Yn=fi;function ji(o,d,y){Ct.varargs=y;try{var S=Ct.getStreamFromFD(o);switch(d){case 0:{var U=fi();if(U<0)return-28;for(;L.streams[U];)U++;var G;return G=L.dupStream(S,U),G.fd}case 1:case 2:return 0;case 3:return S.flags;case 4:{var U=fi();return S.flags|=U,0}case 12:{var U=Yn(),X=0;return z[U+X>>1]=2,0}case 13:case 14:return 0}return-28}catch(ne){if(typeof L>"u"||ne.name!=="ErrnoError")throw ne;return-ne.errno}}function as(o,d){try{var y=Ct.getStreamFromFD(o);return Ct.doStat(L.stat,y.path,d)}catch(S){if(typeof L>"u"||S.name!=="ErrnoError")throw S;return-S.errno}}function Pi(o,d,y){Ct.varargs=y;try{var S=Ct.getStreamFromFD(o);switch(d){case 21509:return S.tty?0:-59;case 21505:{if(!S.tty)return-59;if(S.tty.ops.ioctl_tcgets){var U=S.tty.ops.ioctl_tcgets(S),G=Yn();H[G>>2]=U.c_iflag||0,H[G+4>>2]=U.c_oflag||0,H[G+8>>2]=U.c_cflag||0,H[G+12>>2]=U.c_lflag||0;for(var X=0;X<32;X++)O[G+X+17]=U.c_cc[X]||0;return 0}return 0}case 21510:case 21511:case 21512:return S.tty?0:-59;case 21506:case 21507:case 21508:{if(!S.tty)return-59;if(S.tty.ops.ioctl_tcsets){for(var G=Yn(),ne=H[G>>2],ve=H[G+4>>2],Le=H[G+8>>2],tt=H[G+12>>2],st=[],X=0;X<32;X++)st.push(O[G+X+17]);return S.tty.ops.ioctl_tcsets(S.tty,d,{c_iflag:ne,c_oflag:ve,c_cflag:Le,c_lflag:tt,c_cc:st})}return 0}case 21519:{if(!S.tty)return-59;var G=Yn();return H[G>>2]=0,0}case 21520:return S.tty?-28:-59;case 21531:{var G=Yn();return L.ioctl(S,d,G)}case 21523:{if(!S.tty)return-59;if(S.tty.ops.ioctl_tiocgwinsz){var vt=S.tty.ops.ioctl_tiocgwinsz(S.tty),G=Yn();z[G>>1]=vt[0],z[G+2>>1]=vt[1]}return 0}case 21524:return S.tty?0:-59;case 21515:return S.tty?0:-59;default:return-28}}catch(ot){if(typeof L>"u"||ot.name!=="ErrnoError")throw ot;return-ot.errno}}function vr(o,d){try{return o=Ct.getStr(o),Ct.doStat(L.lstat,o,d)}catch(y){if(typeof L>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}function yr(o,d,y,S){try{d=Ct.getStr(d);var U=S&256,G=S&4096;return S=S&-6401,d=Ct.calculateAt(o,d,G),Ct.doStat(U?L.lstat:L.stat,d,y)}catch(X){if(typeof L>"u"||X.name!=="ErrnoError")throw X;return-X.errno}}function os(o,d,y,S){Ct.varargs=S;try{d=Ct.getStr(d),d=Ct.calculateAt(o,d);var U=S?fi():0;return L.open(d,y,U).fd}catch(G){if(typeof L>"u"||G.name!=="ErrnoError")throw G;return-G.errno}}function B(o){try{return o=Ct.getStr(o),L.rmdir(o),0}catch(d){if(typeof L>"u"||d.name!=="ErrnoError")throw d;return-d.errno}}function he(o,d){try{return o=Ct.getStr(o),Ct.doStat(L.stat,o,d)}catch(y){if(typeof L>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}function _e(o,d,y){try{return d=Ct.getStr(d),d=Ct.calculateAt(o,d),y===0?L.unlink(d):y===512?L.rmdir(d):k("Invalid flags passed to unlinkat"),0}catch(S){if(typeof L>"u"||S.name!=="ErrnoError")throw S;return-S.errno}}var ye=()=>{k("")},de=(o,d,y,S,U)=>{},Ve=()=>{for(var o=new Array(256),d=0;d<256;++d)o[d]=String.fromCharCode(d);Qe=o},Qe,Ke=o=>{for(var d="",y=o;b[y];)d+=Qe[b[y++]];return d},et={},ut={},mt={},dt,gt=o=>{throw new dt(o)},Nt,Xt=o=>{throw new Nt(o)},Yt=(o,d,y)=>{o.forEach(ne=>mt[ne]=d);function S(ne){var ve=y(ne);ve.length!==o.length&&Xt("Mismatched type converter count");for(var Le=0;Le<o.length;++Le)ht(o[Le],ve[Le])}var U=new Array(d.length),G=[],X=0;d.forEach((ne,ve)=>{ut.hasOwnProperty(ne)?U[ve]=ut[ne]:(G.push(ne),et.hasOwnProperty(ne)||(et[ne]=[]),et[ne].push(()=>{U[ve]=ut[ne],++X,X===G.length&&S(U)}))}),G.length===0&&S(U)};function Bt(o,d,y={}){var S=d.name;if(o||gt(`type "${S}" must have a positive integer typeid pointer`),ut.hasOwnProperty(o)){if(y.ignoreDuplicateRegistrations)return;gt(`Cannot register type '${S}' twice`)}if(ut[o]=d,delete mt[o],et.hasOwnProperty(o)){var U=et[o];delete et[o],U.forEach(G=>G())}}function ht(o,d,y={}){return Bt(o,d,y)}var Ft=8,Dt=(o,d,y,S)=>{d=Ke(d),ht(o,{name:d,fromWireType:function(U){return!!U},toWireType:function(U,G){return G?y:S},argPackAdvance:Ft,readValueFromPointer:function(U){return this.fromWireType(b[U])},destructorFunction:null})},en=[],on=[],tn=o=>{o>9&&--on[o+1]===0&&(on[o]=void 0,en.push(o))},W=()=>on.length/2-5-en.length,te=()=>{on.push(0,1,void 0,1,null,1,!0,1,!1,1),n.count_emval_handles=W},ae={toValue:o=>(o||gt("Cannot use deleted val. handle = "+o),on[o]),toHandle:o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let d=en.pop()||on.length;return on[d]=o,on[d+1]=1,d}}}};function Re(o){return this.fromWireType(j[o>>2])}var Ee={name:"emscripten::val",fromWireType:o=>{var d=ae.toValue(o);return tn(o),d},toWireType:(o,d)=>ae.toHandle(d),argPackAdvance:Ft,readValueFromPointer:Re,destructorFunction:null},Pe=o=>ht(o,Ee),Ne=(o,d)=>{switch(d){case 4:return function(y){return this.fromWireType(K[y>>2])};case 8:return function(y){return this.fromWireType(le[y>>3])};default:throw new TypeError(`invalid float width (${d}): ${o}`)}},De=(o,d,y)=>{d=Ke(d),ht(o,{name:d,fromWireType:S=>S,toWireType:(S,U)=>U,argPackAdvance:Ft,readValueFromPointer:Ne(d,y),destructorFunction:null})},je=(o,d)=>Object.defineProperty(d,"name",{value:o}),Ye=o=>{for(;o.length;){var d=o.pop(),y=o.pop();y(d)}};function Xe(o){for(var d=1;d<o.length;++d)if(o[d]!==null&&o[d].destructorFunction===void 0)return!0;return!1}function He(o,d){if(!(o instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof o} which is not a function`);var y=je(o.name||"unknownFunctionName",function(){});y.prototype=o.prototype;var S=new y,U=o.apply(S,d);return U instanceof Object?U:S}function xt(o,d,y,S){var U=Xe(o),G=o.length-2,X=[],ne=["fn"];d&&ne.push("thisWired");for(var ve=0;ve<G;++ve)X.push(`arg${ve}`),ne.push(`arg${ve}Wired`);X=X.join(","),ne=ne.join(",");var Le=`return function (${X}) {
`;U&&(Le+=`var destructors = [];
`);var tt=U?"destructors":"null",st=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];d&&(Le+=`var thisWired = classParam['toWireType'](${tt}, this);
`);for(var ve=0;ve<G;++ve)Le+=`var arg${ve}Wired = argType${ve}['toWireType'](${tt}, arg${ve});
`,st.push(`argType${ve}`);if(Le+=(y||S?"var rv = ":"")+`invoker(${ne});
`,U)Le+=`runDestructors(destructors);
`;else for(var ve=d?1:2;ve<o.length;++ve){var vt=ve===1?"thisWired":"arg"+(ve-2)+"Wired";o[ve].destructorFunction!==null&&(Le+=`${vt}_dtor(${vt});
`,st.push(`${vt}_dtor`))}return y&&(Le+=`var ret = retType['fromWireType'](rv);
return ret;
`),Le+=`}
`,[st,Le]}function St(o,d,y,S,U,G){var X=d.length;X<2&&gt("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var ne=d[1]!==null&&y!==null,ve=Xe(d),Le=d[0].name!=="void",tt=[o,gt,S,U,Ye,d[0],d[1]],st=0;st<X-2;++st)tt.push(d[st+2]);if(!ve)for(var st=ne?1:2;st<d.length;++st)d[st].destructorFunction!==null&&tt.push(d[st].destructorFunction);let[vt,ot]=xt(d,ne,Le,G);vt.push(ot);var Mt=He(Function,vt)(...tt);return je(o,Mt)}var Ut=(o,d,y)=>{if(o[d].overloadTable===void 0){var S=o[d];o[d]=function(...U){return o[d].overloadTable.hasOwnProperty(U.length)||gt(`Function '${y}' called with an invalid number of arguments (${U.length}) - expects one of (${o[d].overloadTable})!`),o[d].overloadTable[U.length].apply(this,U)},o[d].overloadTable=[],o[d].overloadTable[S.argCount]=S}},Rt=(o,d,y)=>{n.hasOwnProperty(o)?((y===void 0||n[o].overloadTable!==void 0&&n[o].overloadTable[y]!==void 0)&&gt(`Cannot register public name '${o}' twice`),Ut(n,o,o),n.hasOwnProperty(y)&&gt(`Cannot register multiple overloads of a function with the same number of arguments (${y})!`),n[o].overloadTable[y]=d):(n[o]=d,y!==void 0&&(n[o].numArguments=y))},$t=(o,d)=>{for(var y=[],S=0;S<o;S++)y.push(j[d+S*4>>2]);return y},qt=(o,d,y)=>{n.hasOwnProperty(o)||Xt("Replacing nonexistent public symbol"),n[o].overloadTable!==void 0&&y!==void 0?n[o].overloadTable[y]=d:(n[o]=d,n[o].argCount=y)},Et=(o,d,y)=>{o=o.replace(/p/g,"i");var S=n["dynCall_"+o];return S(d,...y)},Zt=[],Pn,Ht=o=>{var d=Zt[o];return d||(o>=Zt.length&&(Zt.length=o+1),Zt[o]=d=Pn.get(o)),d},ln=(o,d,y=[])=>{if(o.includes("j"))return Et(o,d,y);var S=Ht(d)(...y);return S},Dn=(o,d)=>(...y)=>ln(o,d,y),Ln=(o,d)=>{o=Ke(o);function y(){return o.includes("j")?Dn(o,d):Ht(d)}var S=y();return typeof S!="function"&&gt(`unknown function pointer with signature ${o}: ${d}`),S},Qs=(o,d)=>{var y=je(d,function(S){this.name=d,this.message=S;var U=new Error(S).stack;U!==void 0&&(this.stack=this.toString()+`
`+U.replace(/^Error(:[^\n]*)?\n/,""))});return y.prototype=Object.create(o.prototype),y.prototype.constructor=y,y.prototype.toString=function(){return this.message===void 0?this.name:`${this.name}: ${this.message}`},y},br,Mr=o=>{var d=$c(o),y=Ke(d);return mi(d),y},ls=(o,d)=>{var y=[],S={};function U(G){if(!S[G]&&!ut[G]){if(mt[G]){mt[G].forEach(U);return}y.push(G),S[G]=!0}}throw d.forEach(U),new br(`${o}: `+y.map(Mr).join([", "]))},ea=o=>{o=o.trim();let d=o.indexOf("(");return d!==-1?o.substr(0,d):o},ta=(o,d,y,S,U,G,X,ne)=>{var ve=$t(d,y);o=Ke(o),o=ea(o),U=Ln(S,U),Rt(o,function(){ls(`Cannot call ${o} due to unbound types`,ve)},d-1),Yt([],ve,Le=>{var tt=[Le[0],null].concat(Le.slice(1));return qt(o,St(o,tt,null,U,G,X),d-1),[]})},na=(o,d,y)=>{switch(d){case 1:return y?S=>O[S]:S=>b[S];case 2:return y?S=>z[S>>1]:S=>ee[S>>1];case 4:return y?S=>H[S>>2]:S=>j[S>>2];default:throw new TypeError(`invalid integer width (${d}): ${o}`)}},ia=(o,d,y,S,U)=>{d=Ke(d),U===-1&&(U=4294967295);var G=tt=>tt;if(S===0){var X=32-8*y;G=tt=>tt<<X>>>X}var ne=d.includes("unsigned"),ve=(tt,st)=>{},Le;ne?Le=function(tt,st){return ve(st,this.name),st>>>0}:Le=function(tt,st){return ve(st,this.name),st},ht(o,{name:d,fromWireType:G,toWireType:Le,argPackAdvance:Ft,readValueFromPointer:na(d,y,S!==0),destructorFunction:null})},ra=(o,d,y)=>{var S=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],U=S[d];function G(X){var ne=j[X>>2],ve=j[X+4>>2];return new U(O.buffer,ve,ne)}y=Ke(y),ht(o,{name:y,fromWireType:G,argPackAdvance:Ft,readValueFromPointer:G},{ignoreDuplicateRegistrations:!0})},pi=(o,d,y)=>Oe(o,b,d,y),sa=(o,d)=>{d=Ke(d);var y=d==="std::string";ht(o,{name:d,fromWireType(S){var U=j[S>>2],G=S+4,X;if(y)for(var ne=G,ve=0;ve<=U;++ve){var Le=G+ve;if(ve==U||b[Le]==0){var tt=Le-ne,st=ni(ne,tt);X===void 0?X=st:(X+="\0",X+=st),ne=Le+1}}else{for(var vt=new Array(U),ve=0;ve<U;++ve)vt[ve]=String.fromCharCode(b[G+ve]);X=vt.join("")}return mi(S),X},toWireType(S,U){U instanceof ArrayBuffer&&(U=new Uint8Array(U));var G,X=typeof U=="string";X||U instanceof Uint8Array||U instanceof Uint8ClampedArray||U instanceof Int8Array||gt("Cannot pass non-string to std::string"),y&&X?G=ze(U):G=U.length;var ne=_l(4+G+1),ve=ne+4;if(j[ne>>2]=G,y&&X)pi(U,ve,G+1);else if(X)for(var Le=0;Le<G;++Le){var tt=U.charCodeAt(Le);tt>255&&(mi(ve),gt("String has UTF-16 code units that do not fit in 8 bits")),b[ve+Le]=tt}else for(var Le=0;Le<G;++Le)b[ve+Le]=U[Le];return S!==null&&S.push(mi,ne),ne},argPackAdvance:Ft,readValueFromPointer:Re,destructorFunction(S){mi(S)}})},cs=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,aa=(o,d)=>{for(var y=o,S=y>>1,U=S+d/2;!(S>=U)&&ee[S];)++S;if(y=S<<1,y-o>32&&cs)return cs.decode(b.subarray(o,y));for(var G="",X=0;!(X>=d/2);++X){var ne=z[o+X*2>>1];if(ne==0)break;G+=String.fromCharCode(ne)}return G},oa=(o,d,y)=>{if(y??(y=2147483647),y<2)return 0;y-=2;for(var S=d,U=y<o.length*2?y/2:o.length,G=0;G<U;++G){var X=o.charCodeAt(G);z[d>>1]=X,d+=2}return z[d>>1]=0,d-S},la=o=>o.length*2,ca=(o,d)=>{for(var y=0,S="";!(y>=d/4);){var U=H[o+y*4>>2];if(U==0)break;if(++y,U>=65536){var G=U-65536;S+=String.fromCharCode(55296|G>>10,56320|G&1023)}else S+=String.fromCharCode(U)}return S},hs=(o,d,y)=>{if(y??(y=2147483647),y<4)return 0;for(var S=d,U=S+y-4,G=0;G<o.length;++G){var X=o.charCodeAt(G);if(X>=55296&&X<=57343){var ne=o.charCodeAt(++G);X=65536+((X&1023)<<10)|ne&1023}if(H[d>>2]=X,d+=4,d+4>U)break}return H[d>>2]=0,d-S},bd=o=>{for(var d=0,y=0;y<o.length;++y){var S=o.charCodeAt(y);S>=55296&&S<=57343&&++y,d+=4}return d},Md=(o,d,y)=>{y=Ke(y);var S,U,G,X;d===2?(S=aa,U=oa,X=la,G=ne=>ee[ne>>1]):d===4&&(S=ca,U=hs,X=bd,G=ne=>j[ne>>2]),ht(o,{name:y,fromWireType:ne=>{for(var ve=j[ne>>2],Le,tt=ne+4,st=0;st<=ve;++st){var vt=ne+4+st*d;if(st==ve||G(vt)==0){var ot=vt-tt,Mt=S(tt,ot);Le===void 0?Le=Mt:(Le+="\0",Le+=Mt),tt=vt+d}}return mi(ne),Le},toWireType:(ne,ve)=>{typeof ve!="string"&&gt(`Cannot pass non-string to C++ string type ${y}`);var Le=X(ve),tt=_l(4+Le+d);return j[tt>>2]=Le/d,U(ve,tt+4,Le+d),ne!==null&&ne.push(mi,tt),tt},argPackAdvance:Ft,readValueFromPointer:Re,destructorFunction(ne){mi(ne)}})},Sd=(o,d)=>{d=Ke(d),ht(o,{isVoid:!0,name:d,argPackAdvance:0,fromWireType:()=>{},toWireType:(y,S)=>{}})},wd=1,Ed=()=>wd,Xc=o=>{for(var d=o.split("."),y=0;y<4;y++){var S=Number(d[y]);if(isNaN(S))return null;d[y]=S}return(d[0]|d[1]<<8|d[2]<<16|d[3]<<24)>>>0},ha=o=>parseInt(o),Ad=o=>{var d,y,S,U,G=/^((?=.*::)(?!.*::.+::)(::)?([\dA-F]{1,4}:(:|\b)|){5}|([\dA-F]{1,4}:){6})((([\dA-F]{1,4}((?!\3)::|:\b|$))|(?!\2\3)){2}|(((2[0-4]|1\d|[1-9])?\d|25[0-5])\.?\b){4})$/i,X=[];if(!G.test(o))return null;if(o==="::")return[0,0,0,0,0,0,0,0];for(o.startsWith("::")?o=o.replace("::","Z:"):o=o.replace("::",":Z:"),o.indexOf(".")>0?(o=o.replace(new RegExp("[.]","g"),":"),d=o.split(":"),d[d.length-4]=ha(d[d.length-4])+ha(d[d.length-3])*256,d[d.length-3]=ha(d[d.length-2])+ha(d[d.length-1])*256,d=d.slice(0,d.length-2)):d=o.split(":"),S=0,U=0,y=0;y<d.length;y++)if(typeof d[y]=="string")if(d[y]==="Z"){for(U=0;U<8-d.length+1;U++)X[y+U]=0;S=U-1}else X[y+S]=jc(parseInt(d[y],16));else X[y+S]=d[y];return[X[1]<<16|X[0],X[3]<<16|X[2],X[5]<<16|X[4],X[7]<<16|X[6]]},Di={address_map:{id:1,addrs:{},names:{}},lookup_name(o){var d=Xc(o);if(d!==null||(d=Ad(o),d!==null))return o;var y;if(Di.address_map.addrs[o])y=Di.address_map.addrs[o];else{var S=Di.address_map.id++;M(S<65535,"exceeded max address mappings of 65535"),y="172.29."+(S&255)+"."+(S&65280),Di.address_map.names[y]=o,Di.address_map.addrs[o]=y}return y},lookup_addr(o){return Di.address_map.names[o]?Di.address_map.names[o]:null}},Td=o=>{var d=ni(o);return Xc(Di.lookup_name(d))},Cd=(o,d,y)=>b.copyWithin(o,d,d+y),fl=(o,d)=>{var y=ut[o];return y===void 0&&gt(`${d} has unknown type ${Mr(o)}`),y},qc=(o,d,y)=>{var S=[],U=o.toWireType(S,y);return S.length&&(j[d>>2]=ae.toHandle(S)),U},Rd=(o,d,y)=>(o=ae.toValue(o),d=fl(d,"emval::as"),qc(d,y,o)),Id={},pl=o=>{var d=Id[o];return d===void 0?Ke(o):d},ml=[],Pd=(o,d,y,S,U)=>(o=ml[o],d=ae.toValue(d),y=pl(y),o(d,d[y],S,U)),Yc=()=>typeof globalThis=="object"?globalThis:function(){return Function}()("return this")(),Dd=o=>o===0?ae.toHandle(Yc()):(o=pl(o),ae.toHandle(Yc()[o])),Ld=o=>{var d=ml.length;return ml.push(o),d},Fd=(o,d)=>{for(var y=new Array(o),S=0;S<o;++S)y[S]=fl(j[d+S*4>>2],"parameter "+S);return y},V_=Reflect.construct,Ud=(o,d,y)=>{var S=Fd(o,d),U=S.shift();o--;var G=`return function (obj, func, destructorsRef, args) {
`,X=0,ne=[];y===0&&ne.push("obj");for(var ve=["retType"],Le=[U],tt=0;tt<o;++tt)ne.push("arg"+tt),ve.push("argType"+tt),Le.push(S[tt]),G+=`  var arg${tt} = argType${tt}.readValueFromPointer(args${X?"+"+X:""});
`,X+=S[tt].argPackAdvance;var st=y===1?"new func":"func.call";G+=`  var rv = ${st}(${ne.join(", ")});
`,U.isVoid||(ve.push("emval_returnValue"),Le.push(qc),G+=`  return emval_returnValue(retType, destructorsRef, rv);
`),G+=`};
`,ve.push(G);var vt=He(Function,ve)(...Le),ot=`methodCaller<(${S.map(Mt=>Mt.name).join(", ")}) => ${U.name}>`;return Ld(je(ot,vt))},Nd=(o,d)=>(o=ae.toValue(o),d=ae.toValue(d),ae.toHandle(o[d])),Od=o=>{o>9&&(on[o+1]+=1)},kd=()=>ae.toHandle([]),Bd=o=>ae.toHandle(pl(o)),zd=()=>ae.toHandle({}),Vd=o=>{var d=ae.toValue(o);Ye(d),tn(o)},Hd=(o,d,y)=>{o=ae.toValue(o),d=ae.toValue(d),y=ae.toValue(y),o[d]=y},Gd=(o,d)=>{o=fl(o,"_emval_take_value");var y=o.readValueFromPointer(d);return ae.toHandle(y)},Wd=o=>o%4===0&&(o%100!==0||o%400===0),Xd=[0,31,60,91,121,152,182,213,244,274,305,335],qd=[0,31,59,90,120,151,181,212,243,273,304,334],Yd=o=>{var d=Wd(o.getFullYear()),y=d?Xd:qd,S=y[o.getMonth()]+o.getDate()-1;return S},gl=(o,d)=>d+2097152>>>0<4194305-!!o?(o>>>0)+d*4294967296:NaN;function Zd(o,d,y){var S=gl(o,d),U=new Date(S*1e3);H[y>>2]=U.getSeconds(),H[y+4>>2]=U.getMinutes(),H[y+8>>2]=U.getHours(),H[y+12>>2]=U.getDate(),H[y+16>>2]=U.getMonth(),H[y+20>>2]=U.getFullYear()-1900,H[y+24>>2]=U.getDay();var G=Yd(U)|0;H[y+28>>2]=G,H[y+36>>2]=-(U.getTimezoneOffset()*60);var X=new Date(U.getFullYear(),0,1),ne=new Date(U.getFullYear(),6,1).getTimezoneOffset(),ve=X.getTimezoneOffset(),Le=(ne!=ve&&U.getTimezoneOffset()==Math.min(ve,ne))|0;H[y+32>>2]=Le}function $d(o,d,y,S,U,G,X){var ne=gl(G,X);try{var ve=Ct.getStreamFromFD(U);y&2&&Ct.doMsync(o,ve,d,S,ne)}catch(Le){if(typeof L>"u"||Le.name!=="ErrnoError")throw Le;return-Le.errno}}var jd=(o,d,y,S)=>{var U=new Date().getFullYear(),G=new Date(U,0,1),X=new Date(U,6,1),ne=G.getTimezoneOffset(),ve=X.getTimezoneOffset(),Le=Math.max(ne,ve);j[o>>2]=Le*60,H[d>>2]=+(ne!=ve);var tt=ot=>{var Mt=ot>=0?"-":"+",Lt=Math.abs(ot),dn=String(Math.floor(Lt/60)).padStart(2,"0"),Kt=String(Lt%60).padStart(2,"0");return`UTC${Mt}${dn}${Kt}`},st=tt(ne),vt=tt(ve);ve<ne?(pi(st,y,17),pi(vt,S,17)):(pi(st,S,17),pi(vt,y,17))},Jd=()=>Date.now();function Kd(){return new Error().stack.toString()}var Sr=o=>{Sr.shown||(Sr.shown={}),Sr.shown[o]||(Sr.shown[o]=1,c&&(o="warning: "+o),R(o))};function Qd(o){var d=Kd(),y=d.lastIndexOf("_emscripten_log"),S=d.lastIndexOf("_emscripten_get_callstack"),U=d.indexOf(`
`,Math.max(y,S))+1;d=d.slice(U),o&8&&typeof emscripten_source_map>"u"&&(Sr('Source map information is not available, emscripten_log with EM_LOG_C_STACK will be ignored. Build with "--pre-js $EMSCRIPTEN/src/emscripten-source-map.min.js" linker flag to add source map loading to code.'),o^=8,o|=16);var G=d.split(`
`);d="";var X=new RegExp("\\s*(.*?)@(.*?):([0-9]+):([0-9]+)"),ne=new RegExp("\\s*(.*?)@(.*):(.*)(:(.*))?"),ve=new RegExp("\\s*at (.*?) \\((.*):(.*):(.*)\\)");for(var Le in G){var tt=G[Le],st="",vt="",ot=0,Mt=0,Lt=ve.exec(tt);if(Lt&&Lt.length==5)st=Lt[1],vt=Lt[2],ot=Lt[3],Mt=Lt[4];else if(Lt=X.exec(tt)||ne.exec(tt),Lt&&Lt.length>=4)st=Lt[1],vt=Lt[2],ot=Lt[3],Mt=Lt[4]|0;else{d+=tt+`
`;continue}var dn=!1;if(o&8){var Kt=emscripten_source_map.originalPositionFor({line:ot,column:Mt});dn=Kt?.source,dn&&(o&64&&(Kt.source=Kt.source.substring(Kt.source.replace(/\\/g,"/").lastIndexOf("/")+1)),d+=`    at ${st} (${Kt.source}:${Kt.line}:${Kt.column})
`)}(o&16||!dn)&&(o&64&&(vt=vt.substring(vt.replace(/\\/g,"/").lastIndexOf("/")+1)),d+=(dn?`     = ${st}`:`    at ${st}`)+` (${vt}:${ot}:${Mt})
`)}return d=d.replace(/\s+$/,""),d}function ef(o,d,y){var S=Qd(o);if(!d||y<=0)return ze(S)+1;var U=pi(S,d,y);return U+1}var Zc=()=>2147483648,tf=()=>Zc(),nf=o=>{var d=F.buffer,y=(o-d.byteLength+65535)/65536|0;try{return F.grow(y),Y(),1}catch{}},rf=o=>{var d=b.length;o>>>=0;var y=Zc();if(o>y)return!1;for(var S=1;S<=4;S*=2){var U=d*(1+.2/S);U=Math.min(U,o+100663296);var G=Math.min(y,_t(Math.max(o,U),65536)),X=nf(G);if(X)return!0}return!1},xl={},sf=()=>m||"./this.program",us=()=>{if(!us.strings){var o=(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",d={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:o,_:sf()};for(var y in xl)xl[y]===void 0?delete d[y]:d[y]=xl[y];var S=[];for(var y in d)S.push(`${y}=${d[y]}`);us.strings=S}return us.strings},af=(o,d)=>{for(var y=0;y<o.length;++y)O[d++]=o.charCodeAt(y);O[d]=0},of=(o,d)=>{var y=0;return us().forEach((S,U)=>{var G=d+y;j[o+U*4>>2]=G,af(S,G),y+=S.length+1}),0},lf=(o,d)=>{var y=us();j[o>>2]=y.length;var S=0;return y.forEach(U=>S+=U.length+1),j[d>>2]=S,0},cf=0,hf=()=>rt||cf>0,uf=o=>{D=o,hf()||(n.onExit?.(o),V=!0),f(o,new Ge(o))},df=(o,d)=>{D=o,uf(o)},ff=df;function pf(o){try{var d=Ct.getStreamFromFD(o);return L.close(d),0}catch(y){if(typeof L>"u"||y.name!=="ErrnoError")throw y;return y.errno}}var mf=(o,d,y,S)=>{for(var U=0,G=0;G<y;G++){var X=j[d>>2],ne=j[d+4>>2];d+=8;var ve=L.read(o,O,X,ne,S);if(ve<0)return-1;if(U+=ve,ve<ne)break;typeof S<"u"&&(S+=ve)}return U};function gf(o,d,y,S){try{var U=Ct.getStreamFromFD(o),G=mf(U,d,y);return j[S>>2]=G,0}catch(X){if(typeof L>"u"||X.name!=="ErrnoError")throw X;return X.errno}}function xf(o,d,y,S,U){var G=gl(d,y);try{if(isNaN(G))return 61;var X=Ct.getStreamFromFD(o);return L.llseek(X,G,S),Be=[X.position>>>0,(ue=X.position,+Math.abs(ue)>=1?ue>0?+Math.floor(ue/4294967296)>>>0:~~+Math.ceil((ue-+(~~ue>>>0))/4294967296)>>>0:0)],H[U>>2]=Be[0],H[U+4>>2]=Be[1],X.getdents&&G===0&&S===0&&(X.getdents=null),0}catch(ne){if(typeof L>"u"||ne.name!=="ErrnoError")throw ne;return ne.errno}}var _f=(o,d,y,S)=>{for(var U=0,G=0;G<y;G++){var X=j[d>>2],ne=j[d+4>>2];d+=8;var ve=L.write(o,O,X,ne,S);if(ve<0)return-1;if(U+=ve,ve<ne)break;typeof S<"u"&&(S+=ve)}return U};function vf(o,d,y,S){try{var U=Ct.getStreamFromFD(o),G=_f(U,d,y);return j[S>>2]=G,0}catch(X){if(typeof L>"u"||X.name!=="ErrnoError")throw X;return X.errno}}L.createPreloadedFile=Ii,L.staticInit(),Ve(),dt=n.BindingError=class extends Error{constructor(d){super(d),this.name="BindingError"}},Nt=n.InternalError=class extends Error{constructor(d){super(d),this.name="InternalError"}},te(),br=n.UnboundTypeError=Qs(Error,"UnboundTypeError");var yf={M:qn,N:di,h:ji,I:as,Q:Pi,F:vr,G:yr,j:os,B,H:he,C:_e,A:ye,w:de,V:Dt,U:Pe,n:De,f:ta,b:ia,a:ra,m:sa,i:Md,W:Sd,J:Ed,x:Td,L:Cd,e:Rd,q:Pd,T:tn,u:Dd,p:Ud,k:Nd,Y:Od,X:kd,r:Bd,Z:zd,o:Vd,c:Hd,d:Gd,t:Zd,s:$d,O:jd,K:Jd,R:ef,z:tf,y:rf,D:of,E:lf,S:ff,g:pf,P:gf,v:xf,l:vf},cn=we(),bf=()=>(bf=cn.$)(),$c=o=>($c=cn.aa)(o),_l=o=>(_l=cn.ca)(o),mi=o=>(mi=cn.da)(o),jc=o=>(jc=cn.ea)(o),Jc=(o,d)=>(Jc=cn.fa)(o,d),Kc=()=>(Kc=cn.ga)(),Mf=n.dynCall_viijii=(o,d,y,S,U,G,X)=>(Mf=n.dynCall_viijii=cn.ha)(o,d,y,S,U,G,X),Sf=n.dynCall_viiiiji=(o,d,y,S,U,G,X,ne)=>(Sf=n.dynCall_viiiiji=cn.ia)(o,d,y,S,U,G,X,ne),wf=n.dynCall_jiji=(o,d,y,S,U)=>(wf=n.dynCall_jiji=cn.ja)(o,d,y,S,U),Ef=n.dynCall_iiiiij=(o,d,y,S,U,G,X)=>(Ef=n.dynCall_iiiiij=cn.ka)(o,d,y,S,U,G,X),Af=n.dynCall_iiiiijj=(o,d,y,S,U,G,X,ne,ve)=>(Af=n.dynCall_iiiiijj=cn.la)(o,d,y,S,U,G,X,ne,ve),Tf=n.dynCall_iiiiiijj=(o,d,y,S,U,G,X,ne,ve,Le)=>(Tf=n.dynCall_iiiiiijj=cn.ma)(o,d,y,S,U,G,X,ne,ve,Le),ua,Qc;E=function o(){ua||eh(),ua||(E=o)};function eh(){if(qe>0||!Qc&&(Qc=1,Ie(),qe>0))return;function o(){ua||(ua=1,n.calledRun=1,!V&&(ke(),r(n),n.onRuntimeInitialized?.(),oe()))}n.setStatus?(n.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>n.setStatus(""),1),o()},1)):o()}if(n.preInit)for(typeof n.preInit=="function"&&(n.preInit=[n.preInit]);n.preInit.length>0;)n.preInit.pop()();return eh(),t=a,t}})();typeof ju=="object"&&typeof Oc=="object"?Oc.exports=$u:typeof define=="function"&&define.amd&&define([],()=>$u)});var rd=vl((id,Bc)=>{(function(i){typeof id=="object"&&typeof Bc<"u"?Bc.exports=i():typeof define=="function"&&define.amd?define([],i):(typeof window<"u"||typeof window<"u"?window:typeof self<"u"?self:this).JSZip=i()})(function(){return function i(e,t,n){function r(l,h){if(!t[l]){if(!e[l]){var c=typeof Er=="function"&&Er;if(!h&&c)return c(l,!0);if(s)return s(l,!0);var p=new Error("Cannot find module '"+l+"'");throw p.code="MODULE_NOT_FOUND",p}var u=t[l]={exports:{}};e[l][0].call(u.exports,function(m){var f=e[l][1][m];return r(f||m)},u,u.exports,i,e,t,n)}return t[l].exports}for(var s=typeof Er=="function"&&Er,a=0;a<n.length;a++)r(n[a]);return r}({1:[function(i,e,t){"use strict";var n=i("./utils"),r=i("./support"),s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";t.encode=function(a){for(var l,h,c,p,u,m,f,_=[],v=0,x=a.length,g=x,C=n.getTypeOf(a)!=="string";v<a.length;)g=x-v,c=C?(l=a[v++],h=v<x?a[v++]:0,v<x?a[v++]:0):(l=a.charCodeAt(v++),h=v<x?a.charCodeAt(v++):0,v<x?a.charCodeAt(v++):0),p=l>>2,u=(3&l)<<4|h>>4,m=1<g?(15&h)<<2|c>>6:64,f=2<g?63&c:64,_.push(s.charAt(p)+s.charAt(u)+s.charAt(m)+s.charAt(f));return _.join("")},t.decode=function(a){var l,h,c,p,u,m,f=0,_=0,v="data:";if(a.substr(0,v.length)===v)throw new Error("Invalid base64 input, it looks like a data url.");var x,g=3*(a=a.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(a.charAt(a.length-1)===s.charAt(64)&&g--,a.charAt(a.length-2)===s.charAt(64)&&g--,g%1!=0)throw new Error("Invalid base64 input, bad content length.");for(x=r.uint8array?new Uint8Array(0|g):new Array(0|g);f<a.length;)l=s.indexOf(a.charAt(f++))<<2|(p=s.indexOf(a.charAt(f++)))>>4,h=(15&p)<<4|(u=s.indexOf(a.charAt(f++)))>>2,c=(3&u)<<6|(m=s.indexOf(a.charAt(f++))),x[_++]=l,u!==64&&(x[_++]=h),m!==64&&(x[_++]=c);return x}},{"./support":30,"./utils":32}],2:[function(i,e,t){"use strict";var n=i("./external"),r=i("./stream/DataWorker"),s=i("./stream/Crc32Probe"),a=i("./stream/DataLengthProbe");function l(h,c,p,u,m){this.compressedSize=h,this.uncompressedSize=c,this.crc32=p,this.compression=u,this.compressedContent=m}l.prototype={getContentWorker:function(){var h=new r(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")),c=this;return h.on("end",function(){if(this.streamInfo.data_length!==c.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),h},getCompressedWorker:function(){return new r(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},l.createWorkerFrom=function(h,c,p){return h.pipe(new s).pipe(new a("uncompressedSize")).pipe(c.compressWorker(p)).pipe(new a("compressedSize")).withStreamInfo("compression",c)},e.exports=l},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(i,e,t){"use strict";var n=i("./stream/GenericWorker");t.STORE={magic:"\0\0",compressWorker:function(){return new n("STORE compression")},uncompressWorker:function(){return new n("STORE decompression")}},t.DEFLATE=i("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(i,e,t){"use strict";var n=i("./utils"),r=function(){for(var s,a=[],l=0;l<256;l++){s=l;for(var h=0;h<8;h++)s=1&s?3988292384^s>>>1:s>>>1;a[l]=s}return a}();e.exports=function(s,a){return s!==void 0&&s.length?n.getTypeOf(s)!=="string"?function(l,h,c,p){var u=r,m=p+c;l^=-1;for(var f=p;f<m;f++)l=l>>>8^u[255&(l^h[f])];return-1^l}(0|a,s,s.length,0):function(l,h,c,p){var u=r,m=p+c;l^=-1;for(var f=p;f<m;f++)l=l>>>8^u[255&(l^h.charCodeAt(f))];return-1^l}(0|a,s,s.length,0):0}},{"./utils":32}],5:[function(i,e,t){"use strict";t.base64=!1,t.binary=!1,t.dir=!1,t.createFolders=!0,t.date=null,t.compression=null,t.compressionOptions=null,t.comment=null,t.unixPermissions=null,t.dosPermissions=null},{}],6:[function(i,e,t){"use strict";var n=null;n=typeof Promise<"u"?Promise:i("lie"),e.exports={Promise:n}},{lie:37}],7:[function(i,e,t){"use strict";var n=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",r=i("pako"),s=i("./utils"),a=i("./stream/GenericWorker"),l=n?"uint8array":"array";function h(c,p){a.call(this,"FlateWorker/"+c),this._pako=null,this._pakoAction=c,this._pakoOptions=p,this.meta={}}t.magic="\b\0",s.inherits(h,a),h.prototype.processChunk=function(c){this.meta=c.meta,this._pako===null&&this._createPako(),this._pako.push(s.transformTo(l,c.data),!1)},h.prototype.flush=function(){a.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},h.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this._pako=null},h.prototype._createPako=function(){this._pako=new r[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var c=this;this._pako.onData=function(p){c.push({data:p,meta:c.meta})}},t.compressWorker=function(c){return new h("Deflate",c)},t.uncompressWorker=function(){return new h("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(i,e,t){"use strict";function n(u,m){var f,_="";for(f=0;f<m;f++)_+=String.fromCharCode(255&u),u>>>=8;return _}function r(u,m,f,_,v,x){var g,C,A=u.file,T=u.compression,R=x!==l.utf8encode,I=s.transformTo("string",x(A.name)),F=s.transformTo("string",l.utf8encode(A.name)),V=A.comment,D=s.transformTo("string",x(V)),M=s.transformTo("string",l.utf8encode(V)),O=F.length!==A.name.length,b=M.length!==V.length,z="",ee="",H="",j=A.dir,K=A.date,le={crc32:0,compressedSize:0,uncompressedSize:0};m&&!f||(le.crc32=u.crc32,le.compressedSize=u.compressedSize,le.uncompressedSize=u.uncompressedSize);var Y=0;m&&(Y|=8),R||!O&&!b||(Y|=2048);var q=0,Ae=0;j&&(q|=16),v==="UNIX"?(Ae=798,q|=function($,Ie){var ke=$;return $||(ke=Ie?16893:33204),(65535&ke)<<16}(A.unixPermissions,j)):(Ae=20,q|=function($){return 63&($||0)}(A.dosPermissions)),g=K.getUTCHours(),g<<=6,g|=K.getUTCMinutes(),g<<=5,g|=K.getUTCSeconds()/2,C=K.getUTCFullYear()-1980,C<<=4,C|=K.getUTCMonth()+1,C<<=5,C|=K.getUTCDate(),O&&(ee=n(1,1)+n(h(I),4)+F,z+="up"+n(ee.length,2)+ee),b&&(H=n(1,1)+n(h(D),4)+M,z+="uc"+n(H.length,2)+H);var Te="";return Te+=`
\0`,Te+=n(Y,2),Te+=T.magic,Te+=n(g,2),Te+=n(C,2),Te+=n(le.crc32,4),Te+=n(le.compressedSize,4),Te+=n(le.uncompressedSize,4),Te+=n(I.length,2),Te+=n(z.length,2),{fileRecord:c.LOCAL_FILE_HEADER+Te+I+z,dirRecord:c.CENTRAL_FILE_HEADER+n(Ae,2)+Te+n(D.length,2)+"\0\0\0\0"+n(q,4)+n(_,4)+I+z+D}}var s=i("../utils"),a=i("../stream/GenericWorker"),l=i("../utf8"),h=i("../crc32"),c=i("../signature");function p(u,m,f,_){a.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=m,this.zipPlatform=f,this.encodeFileName=_,this.streamFiles=u,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}s.inherits(p,a),p.prototype.push=function(u){var m=u.meta.percent||0,f=this.entriesCount,_=this._sources.length;this.accumulate?this.contentBuffer.push(u):(this.bytesWritten+=u.data.length,a.prototype.push.call(this,{data:u.data,meta:{currentFile:this.currentFile,percent:f?(m+100*(f-_-1))/f:100}}))},p.prototype.openedSource=function(u){this.currentSourceOffset=this.bytesWritten,this.currentFile=u.file.name;var m=this.streamFiles&&!u.file.dir;if(m){var f=r(u,m,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:f.fileRecord,meta:{percent:0}})}else this.accumulate=!0},p.prototype.closedSource=function(u){this.accumulate=!1;var m=this.streamFiles&&!u.file.dir,f=r(u,m,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(f.dirRecord),m)this.push({data:function(_){return c.DATA_DESCRIPTOR+n(_.crc32,4)+n(_.compressedSize,4)+n(_.uncompressedSize,4)}(u),meta:{percent:100}});else for(this.push({data:f.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},p.prototype.flush=function(){for(var u=this.bytesWritten,m=0;m<this.dirRecords.length;m++)this.push({data:this.dirRecords[m],meta:{percent:100}});var f=this.bytesWritten-u,_=function(v,x,g,C,A){var T=s.transformTo("string",A(C));return c.CENTRAL_DIRECTORY_END+"\0\0\0\0"+n(v,2)+n(v,2)+n(x,4)+n(g,4)+n(T.length,2)+T}(this.dirRecords.length,f,u,this.zipComment,this.encodeFileName);this.push({data:_,meta:{percent:100}})},p.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},p.prototype.registerPrevious=function(u){this._sources.push(u);var m=this;return u.on("data",function(f){m.processChunk(f)}),u.on("end",function(){m.closedSource(m.previous.streamInfo),m._sources.length?m.prepareNextSource():m.end()}),u.on("error",function(f){m.error(f)}),this},p.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},p.prototype.error=function(u){var m=this._sources;if(!a.prototype.error.call(this,u))return!1;for(var f=0;f<m.length;f++)try{m[f].error(u)}catch{}return!0},p.prototype.lock=function(){a.prototype.lock.call(this);for(var u=this._sources,m=0;m<u.length;m++)u[m].lock()},e.exports=p},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(i,e,t){"use strict";var n=i("../compressions"),r=i("./ZipFileWorker");t.generateWorker=function(s,a,l){var h=new r(a.streamFiles,l,a.platform,a.encodeFileName),c=0;try{s.forEach(function(p,u){c++;var m=function(x,g){var C=x||g,A=n[C];if(!A)throw new Error(C+" is not a valid compression method !");return A}(u.options.compression,a.compression),f=u.options.compressionOptions||a.compressionOptions||{},_=u.dir,v=u.date;u._compressWorker(m,f).withStreamInfo("file",{name:p,dir:_,date:v,comment:u.comment||"",unixPermissions:u.unixPermissions,dosPermissions:u.dosPermissions}).pipe(h)}),h.entriesCount=c}catch(p){h.error(p)}return h}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(i,e,t){"use strict";function n(){if(!(this instanceof n))return new n;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var r=new n;for(var s in this)typeof this[s]!="function"&&(r[s]=this[s]);return r}}(n.prototype=i("./object")).loadAsync=i("./load"),n.support=i("./support"),n.defaults=i("./defaults"),n.version="3.10.1",n.loadAsync=function(r,s){return new n().loadAsync(r,s)},n.external=i("./external"),e.exports=n},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(i,e,t){"use strict";var n=i("./utils"),r=i("./external"),s=i("./utf8"),a=i("./zipEntries"),l=i("./stream/Crc32Probe"),h=i("./nodejsUtils");function c(p){return new r.Promise(function(u,m){var f=p.decompressed.getContentWorker().pipe(new l);f.on("error",function(_){m(_)}).on("end",function(){f.streamInfo.crc32!==p.decompressed.crc32?m(new Error("Corrupted zip : CRC32 mismatch")):u()}).resume()})}e.exports=function(p,u){var m=this;return u=n.extend(u||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:s.utf8decode}),h.isNode&&h.isStream(p)?r.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):n.prepareContent("the loaded zip file",p,!0,u.optimizedBinaryString,u.base64).then(function(f){var _=new a(u);return _.load(f),_}).then(function(f){var _=[r.Promise.resolve(f)],v=f.files;if(u.checkCRC32)for(var x=0;x<v.length;x++)_.push(c(v[x]));return r.Promise.all(_)}).then(function(f){for(var _=f.shift(),v=_.files,x=0;x<v.length;x++){var g=v[x],C=g.fileNameStr,A=n.resolve(g.fileNameStr);m.file(A,g.decompressed,{binary:!0,optimizedBinaryString:!0,date:g.date,dir:g.dir,comment:g.fileCommentStr.length?g.fileCommentStr:null,unixPermissions:g.unixPermissions,dosPermissions:g.dosPermissions,createFolders:u.createFolders}),g.dir||(m.file(A).unsafeOriginalName=C)}return _.zipComment.length&&(m.comment=_.zipComment),m})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(i,e,t){"use strict";var n=i("../utils"),r=i("../stream/GenericWorker");function s(a,l){r.call(this,"Nodejs stream input adapter for "+a),this._upstreamEnded=!1,this._bindStream(l)}n.inherits(s,r),s.prototype._bindStream=function(a){var l=this;(this._stream=a).pause(),a.on("data",function(h){l.push({data:h,meta:{percent:0}})}).on("error",function(h){l.isPaused?this.generatedError=h:l.error(h)}).on("end",function(){l.isPaused?l._upstreamEnded=!0:l.end()})},s.prototype.pause=function(){return!!r.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!r.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},e.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(i,e,t){"use strict";var n=i("readable-stream").Readable;function r(s,a,l){n.call(this,a),this._helper=s;var h=this;s.on("data",function(c,p){h.push(c)||h._helper.pause(),l&&l(p)}).on("error",function(c){h.emit("error",c)}).on("end",function(){h.push(null)})}i("../utils").inherits(r,n),r.prototype._read=function(){this._helper.resume()},e.exports=r},{"../utils":32,"readable-stream":16}],14:[function(i,e,t){"use strict";e.exports={isNode:typeof Buffer<"u",newBufferFrom:function(n,r){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(n,r);if(typeof n=="number")throw new Error('The "data" argument must not be a number');return new Buffer(n,r)},allocBuffer:function(n){if(Buffer.alloc)return Buffer.alloc(n);var r=new Buffer(n);return r.fill(0),r},isBuffer:function(n){return Buffer.isBuffer(n)},isStream:function(n){return n&&typeof n.on=="function"&&typeof n.pause=="function"&&typeof n.resume=="function"}}},{}],15:[function(i,e,t){"use strict";function n(A,T,R){var I,F=s.getTypeOf(T),V=s.extend(R||{},h);V.date=V.date||new Date,V.compression!==null&&(V.compression=V.compression.toUpperCase()),typeof V.unixPermissions=="string"&&(V.unixPermissions=parseInt(V.unixPermissions,8)),V.unixPermissions&&16384&V.unixPermissions&&(V.dir=!0),V.dosPermissions&&16&V.dosPermissions&&(V.dir=!0),V.dir&&(A=v(A)),V.createFolders&&(I=_(A))&&x.call(this,I,!0);var D=F==="string"&&V.binary===!1&&V.base64===!1;R&&R.binary!==void 0||(V.binary=!D),(T instanceof c&&T.uncompressedSize===0||V.dir||!T||T.length===0)&&(V.base64=!1,V.binary=!0,T="",V.compression="STORE",F="string");var M=null;M=T instanceof c||T instanceof a?T:m.isNode&&m.isStream(T)?new f(A,T):s.prepareContent(A,T,V.binary,V.optimizedBinaryString,V.base64);var O=new p(A,M,V);this.files[A]=O}var r=i("./utf8"),s=i("./utils"),a=i("./stream/GenericWorker"),l=i("./stream/StreamHelper"),h=i("./defaults"),c=i("./compressedObject"),p=i("./zipObject"),u=i("./generate"),m=i("./nodejsUtils"),f=i("./nodejs/NodejsStreamInputAdapter"),_=function(A){A.slice(-1)==="/"&&(A=A.substring(0,A.length-1));var T=A.lastIndexOf("/");return 0<T?A.substring(0,T):""},v=function(A){return A.slice(-1)!=="/"&&(A+="/"),A},x=function(A,T){return T=T!==void 0?T:h.createFolders,A=v(A),this.files[A]||n.call(this,A,null,{dir:!0,createFolders:T}),this.files[A]};function g(A){return Object.prototype.toString.call(A)==="[object RegExp]"}var C={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(A){var T,R,I;for(T in this.files)I=this.files[T],(R=T.slice(this.root.length,T.length))&&T.slice(0,this.root.length)===this.root&&A(R,I)},filter:function(A){var T=[];return this.forEach(function(R,I){A(R,I)&&T.push(I)}),T},file:function(A,T,R){if(arguments.length!==1)return A=this.root+A,n.call(this,A,T,R),this;if(g(A)){var I=A;return this.filter(function(V,D){return!D.dir&&I.test(V)})}var F=this.files[this.root+A];return F&&!F.dir?F:null},folder:function(A){if(!A)return this;if(g(A))return this.filter(function(F,V){return V.dir&&A.test(F)});var T=this.root+A,R=x.call(this,T),I=this.clone();return I.root=R.name,I},remove:function(A){A=this.root+A;var T=this.files[A];if(T||(A.slice(-1)!=="/"&&(A+="/"),T=this.files[A]),T&&!T.dir)delete this.files[A];else for(var R=this.filter(function(F,V){return V.name.slice(0,A.length)===A}),I=0;I<R.length;I++)delete this.files[R[I].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(A){var T,R={};try{if((R=s.extend(A||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:r.utf8encode})).type=R.type.toLowerCase(),R.compression=R.compression.toUpperCase(),R.type==="binarystring"&&(R.type="string"),!R.type)throw new Error("No output type specified.");s.checkSupport(R.type),R.platform!=="darwin"&&R.platform!=="freebsd"&&R.platform!=="linux"&&R.platform!=="sunos"||(R.platform="UNIX"),R.platform==="win32"&&(R.platform="DOS");var I=R.comment||this.comment||"";T=u.generateWorker(this,R,I)}catch(F){(T=new a("error")).error(F)}return new l(T,R.type||"string",R.mimeType)},generateAsync:function(A,T){return this.generateInternalStream(A).accumulate(T)},generateNodeStream:function(A,T){return(A=A||{}).type||(A.type="nodebuffer"),this.generateInternalStream(A).toNodejsStream(T)}};e.exports=C},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(i,e,t){"use strict";e.exports=i("stream")},{stream:void 0}],17:[function(i,e,t){"use strict";var n=i("./DataReader");function r(s){n.call(this,s);for(var a=0;a<this.data.length;a++)s[a]=255&s[a]}i("../utils").inherits(r,n),r.prototype.byteAt=function(s){return this.data[this.zero+s]},r.prototype.lastIndexOfSignature=function(s){for(var a=s.charCodeAt(0),l=s.charCodeAt(1),h=s.charCodeAt(2),c=s.charCodeAt(3),p=this.length-4;0<=p;--p)if(this.data[p]===a&&this.data[p+1]===l&&this.data[p+2]===h&&this.data[p+3]===c)return p-this.zero;return-1},r.prototype.readAndCheckSignature=function(s){var a=s.charCodeAt(0),l=s.charCodeAt(1),h=s.charCodeAt(2),c=s.charCodeAt(3),p=this.readData(4);return a===p[0]&&l===p[1]&&h===p[2]&&c===p[3]},r.prototype.readData=function(s){if(this.checkOffset(s),s===0)return[];var a=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,a},e.exports=r},{"../utils":32,"./DataReader":18}],18:[function(i,e,t){"use strict";var n=i("../utils");function r(s){this.data=s,this.length=s.length,this.index=0,this.zero=0}r.prototype={checkOffset:function(s){this.checkIndex(this.index+s)},checkIndex:function(s){if(this.length<this.zero+s||s<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+s+"). Corrupted zip ?")},setIndex:function(s){this.checkIndex(s),this.index=s},skip:function(s){this.setIndex(this.index+s)},byteAt:function(){},readInt:function(s){var a,l=0;for(this.checkOffset(s),a=this.index+s-1;a>=this.index;a--)l=(l<<8)+this.byteAt(a);return this.index+=s,l},readString:function(s){return n.transformTo("string",this.readData(s))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var s=this.readInt(4);return new Date(Date.UTC(1980+(s>>25&127),(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(31&s)<<1))}},e.exports=r},{"../utils":32}],19:[function(i,e,t){"use strict";var n=i("./Uint8ArrayReader");function r(s){n.call(this,s)}i("../utils").inherits(r,n),r.prototype.readData=function(s){this.checkOffset(s);var a=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,a},e.exports=r},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(i,e,t){"use strict";var n=i("./DataReader");function r(s){n.call(this,s)}i("../utils").inherits(r,n),r.prototype.byteAt=function(s){return this.data.charCodeAt(this.zero+s)},r.prototype.lastIndexOfSignature=function(s){return this.data.lastIndexOf(s)-this.zero},r.prototype.readAndCheckSignature=function(s){return s===this.readData(4)},r.prototype.readData=function(s){this.checkOffset(s);var a=this.data.slice(this.zero+this.index,this.zero+this.index+s);return this.index+=s,a},e.exports=r},{"../utils":32,"./DataReader":18}],21:[function(i,e,t){"use strict";var n=i("./ArrayReader");function r(s){n.call(this,s)}i("../utils").inherits(r,n),r.prototype.readData=function(s){if(this.checkOffset(s),s===0)return new Uint8Array(0);var a=this.data.subarray(this.zero+this.index,this.zero+this.index+s);return this.index+=s,a},e.exports=r},{"../utils":32,"./ArrayReader":17}],22:[function(i,e,t){"use strict";var n=i("../utils"),r=i("../support"),s=i("./ArrayReader"),a=i("./StringReader"),l=i("./NodeBufferReader"),h=i("./Uint8ArrayReader");e.exports=function(c){var p=n.getTypeOf(c);return n.checkSupport(p),p!=="string"||r.uint8array?p==="nodebuffer"?new l(c):r.uint8array?new h(n.transformTo("uint8array",c)):new s(n.transformTo("array",c)):new a(c)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(i,e,t){"use strict";t.LOCAL_FILE_HEADER="PK",t.CENTRAL_FILE_HEADER="PK",t.CENTRAL_DIRECTORY_END="PK",t.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",t.ZIP64_CENTRAL_DIRECTORY_END="PK",t.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(i,e,t){"use strict";var n=i("./GenericWorker"),r=i("../utils");function s(a){n.call(this,"ConvertWorker to "+a),this.destType=a}r.inherits(s,n),s.prototype.processChunk=function(a){this.push({data:r.transformTo(this.destType,a.data),meta:a.meta})},e.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(i,e,t){"use strict";var n=i("./GenericWorker"),r=i("../crc32");function s(){n.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}i("../utils").inherits(s,n),s.prototype.processChunk=function(a){this.streamInfo.crc32=r(a.data,this.streamInfo.crc32||0),this.push(a)},e.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(i,e,t){"use strict";var n=i("../utils"),r=i("./GenericWorker");function s(a){r.call(this,"DataLengthProbe for "+a),this.propName=a,this.withStreamInfo(a,0)}n.inherits(s,r),s.prototype.processChunk=function(a){if(a){var l=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=l+a.data.length}r.prototype.processChunk.call(this,a)},e.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(i,e,t){"use strict";var n=i("../utils"),r=i("./GenericWorker");function s(a){r.call(this,"DataWorker");var l=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,a.then(function(h){l.dataIsReady=!0,l.data=h,l.max=h&&h.length||0,l.type=n.getTypeOf(h),l.isPaused||l._tickAndRepeat()},function(h){l.error(h)})}n.inherits(s,r),s.prototype.cleanUp=function(){r.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!r.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,n.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(n.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var a=null,l=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":a=this.data.substring(this.index,l);break;case"uint8array":a=this.data.subarray(this.index,l);break;case"array":case"nodebuffer":a=this.data.slice(this.index,l)}return this.index=l,this.push({data:a,meta:{percent:this.max?this.index/this.max*100:0}})},e.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(i,e,t){"use strict";function n(r){this.name=r||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}n.prototype={push:function(r){this.emit("data",r)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(r){this.emit("error",r)}return!0},error:function(r){return!this.isFinished&&(this.isPaused?this.generatedError=r:(this.isFinished=!0,this.emit("error",r),this.previous&&this.previous.error(r),this.cleanUp()),!0)},on:function(r,s){return this._listeners[r].push(s),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(r,s){if(this._listeners[r])for(var a=0;a<this._listeners[r].length;a++)this._listeners[r][a].call(this,s)},pipe:function(r){return r.registerPrevious(this)},registerPrevious:function(r){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=r.streamInfo,this.mergeStreamInfo(),this.previous=r;var s=this;return r.on("data",function(a){s.processChunk(a)}),r.on("end",function(){s.end()}),r.on("error",function(a){s.error(a)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var r=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),r=!0),this.previous&&this.previous.resume(),!r},flush:function(){},processChunk:function(r){this.push(r)},withStreamInfo:function(r,s){return this.extraStreamInfo[r]=s,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var r in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,r)&&(this.streamInfo[r]=this.extraStreamInfo[r])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var r="Worker "+this.name;return this.previous?this.previous+" -> "+r:r}},e.exports=n},{}],29:[function(i,e,t){"use strict";var n=i("../utils"),r=i("./ConvertWorker"),s=i("./GenericWorker"),a=i("../base64"),l=i("../support"),h=i("../external"),c=null;if(l.nodestream)try{c=i("../nodejs/NodejsStreamOutputAdapter")}catch{}function p(m,f){return new h.Promise(function(_,v){var x=[],g=m._internalType,C=m._outputType,A=m._mimeType;m.on("data",function(T,R){x.push(T),f&&f(R)}).on("error",function(T){x=[],v(T)}).on("end",function(){try{var T=function(R,I,F){switch(R){case"blob":return n.newBlob(n.transformTo("arraybuffer",I),F);case"base64":return a.encode(I);default:return n.transformTo(R,I)}}(C,function(R,I){var F,V=0,D=null,M=0;for(F=0;F<I.length;F++)M+=I[F].length;switch(R){case"string":return I.join("");case"array":return Array.prototype.concat.apply([],I);case"uint8array":for(D=new Uint8Array(M),F=0;F<I.length;F++)D.set(I[F],V),V+=I[F].length;return D;case"nodebuffer":return Buffer.concat(I);default:throw new Error("concat : unsupported type '"+R+"'")}}(g,x),A);_(T)}catch(R){v(R)}x=[]}).resume()})}function u(m,f,_){var v=f;switch(f){case"blob":case"arraybuffer":v="uint8array";break;case"base64":v="string"}try{this._internalType=v,this._outputType=f,this._mimeType=_,n.checkSupport(v),this._worker=m.pipe(new r(v)),m.lock()}catch(x){this._worker=new s("error"),this._worker.error(x)}}u.prototype={accumulate:function(m){return p(this,m)},on:function(m,f){var _=this;return m==="data"?this._worker.on(m,function(v){f.call(_,v.data,v.meta)}):this._worker.on(m,function(){n.delay(f,arguments,_)}),this},resume:function(){return n.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(m){if(n.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new c(this,{objectMode:this._outputType!=="nodebuffer"},m)}},e.exports=u},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(i,e,t){"use strict";if(t.base64=!0,t.array=!0,t.string=!0,t.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",t.nodebuffer=typeof Buffer<"u",t.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")t.blob=!1;else{var n=new ArrayBuffer(0);try{t.blob=new Blob([n],{type:"application/zip"}).size===0}catch{try{var r=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);r.append(n),t.blob=r.getBlob("application/zip").size===0}catch{t.blob=!1}}}try{t.nodestream=!!i("readable-stream").Readable}catch{t.nodestream=!1}},{"readable-stream":16}],31:[function(i,e,t){"use strict";for(var n=i("./utils"),r=i("./support"),s=i("./nodejsUtils"),a=i("./stream/GenericWorker"),l=new Array(256),h=0;h<256;h++)l[h]=252<=h?6:248<=h?5:240<=h?4:224<=h?3:192<=h?2:1;l[254]=l[254]=1;function c(){a.call(this,"utf-8 decode"),this.leftOver=null}function p(){a.call(this,"utf-8 encode")}t.utf8encode=function(u){return r.nodebuffer?s.newBufferFrom(u,"utf-8"):function(m){var f,_,v,x,g,C=m.length,A=0;for(x=0;x<C;x++)(64512&(_=m.charCodeAt(x)))==55296&&x+1<C&&(64512&(v=m.charCodeAt(x+1)))==56320&&(_=65536+(_-55296<<10)+(v-56320),x++),A+=_<128?1:_<2048?2:_<65536?3:4;for(f=r.uint8array?new Uint8Array(A):new Array(A),x=g=0;g<A;x++)(64512&(_=m.charCodeAt(x)))==55296&&x+1<C&&(64512&(v=m.charCodeAt(x+1)))==56320&&(_=65536+(_-55296<<10)+(v-56320),x++),_<128?f[g++]=_:(_<2048?f[g++]=192|_>>>6:(_<65536?f[g++]=224|_>>>12:(f[g++]=240|_>>>18,f[g++]=128|_>>>12&63),f[g++]=128|_>>>6&63),f[g++]=128|63&_);return f}(u)},t.utf8decode=function(u){return r.nodebuffer?n.transformTo("nodebuffer",u).toString("utf-8"):function(m){var f,_,v,x,g=m.length,C=new Array(2*g);for(f=_=0;f<g;)if((v=m[f++])<128)C[_++]=v;else if(4<(x=l[v]))C[_++]=65533,f+=x-1;else{for(v&=x===2?31:x===3?15:7;1<x&&f<g;)v=v<<6|63&m[f++],x--;1<x?C[_++]=65533:v<65536?C[_++]=v:(v-=65536,C[_++]=55296|v>>10&1023,C[_++]=56320|1023&v)}return C.length!==_&&(C.subarray?C=C.subarray(0,_):C.length=_),n.applyFromCharCode(C)}(u=n.transformTo(r.uint8array?"uint8array":"array",u))},n.inherits(c,a),c.prototype.processChunk=function(u){var m=n.transformTo(r.uint8array?"uint8array":"array",u.data);if(this.leftOver&&this.leftOver.length){if(r.uint8array){var f=m;(m=new Uint8Array(f.length+this.leftOver.length)).set(this.leftOver,0),m.set(f,this.leftOver.length)}else m=this.leftOver.concat(m);this.leftOver=null}var _=function(x,g){var C;for((g=g||x.length)>x.length&&(g=x.length),C=g-1;0<=C&&(192&x[C])==128;)C--;return C<0||C===0?g:C+l[x[C]]>g?C:g}(m),v=m;_!==m.length&&(r.uint8array?(v=m.subarray(0,_),this.leftOver=m.subarray(_,m.length)):(v=m.slice(0,_),this.leftOver=m.slice(_,m.length))),this.push({data:t.utf8decode(v),meta:u.meta})},c.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:t.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},t.Utf8DecodeWorker=c,n.inherits(p,a),p.prototype.processChunk=function(u){this.push({data:t.utf8encode(u.data),meta:u.meta})},t.Utf8EncodeWorker=p},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(i,e,t){"use strict";var n=i("./support"),r=i("./base64"),s=i("./nodejsUtils"),a=i("./external");function l(f){return f}function h(f,_){for(var v=0;v<f.length;++v)_[v]=255&f.charCodeAt(v);return _}i("setimmediate"),t.newBlob=function(f,_){t.checkSupport("blob");try{return new Blob([f],{type:_})}catch{try{var v=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return v.append(f),v.getBlob(_)}catch{throw new Error("Bug : can't construct the Blob.")}}};var c={stringifyByChunk:function(f,_,v){var x=[],g=0,C=f.length;if(C<=v)return String.fromCharCode.apply(null,f);for(;g<C;)_==="array"||_==="nodebuffer"?x.push(String.fromCharCode.apply(null,f.slice(g,Math.min(g+v,C)))):x.push(String.fromCharCode.apply(null,f.subarray(g,Math.min(g+v,C)))),g+=v;return x.join("")},stringifyByChar:function(f){for(var _="",v=0;v<f.length;v++)_+=String.fromCharCode(f[v]);return _},applyCanBeUsed:{uint8array:function(){try{return n.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}}(),nodebuffer:function(){try{return n.nodebuffer&&String.fromCharCode.apply(null,s.allocBuffer(1)).length===1}catch{return!1}}()}};function p(f){var _=65536,v=t.getTypeOf(f),x=!0;if(v==="uint8array"?x=c.applyCanBeUsed.uint8array:v==="nodebuffer"&&(x=c.applyCanBeUsed.nodebuffer),x)for(;1<_;)try{return c.stringifyByChunk(f,v,_)}catch{_=Math.floor(_/2)}return c.stringifyByChar(f)}function u(f,_){for(var v=0;v<f.length;v++)_[v]=f[v];return _}t.applyFromCharCode=p;var m={};m.string={string:l,array:function(f){return h(f,new Array(f.length))},arraybuffer:function(f){return m.string.uint8array(f).buffer},uint8array:function(f){return h(f,new Uint8Array(f.length))},nodebuffer:function(f){return h(f,s.allocBuffer(f.length))}},m.array={string:p,array:l,arraybuffer:function(f){return new Uint8Array(f).buffer},uint8array:function(f){return new Uint8Array(f)},nodebuffer:function(f){return s.newBufferFrom(f)}},m.arraybuffer={string:function(f){return p(new Uint8Array(f))},array:function(f){return u(new Uint8Array(f),new Array(f.byteLength))},arraybuffer:l,uint8array:function(f){return new Uint8Array(f)},nodebuffer:function(f){return s.newBufferFrom(new Uint8Array(f))}},m.uint8array={string:p,array:function(f){return u(f,new Array(f.length))},arraybuffer:function(f){return f.buffer},uint8array:l,nodebuffer:function(f){return s.newBufferFrom(f)}},m.nodebuffer={string:p,array:function(f){return u(f,new Array(f.length))},arraybuffer:function(f){return m.nodebuffer.uint8array(f).buffer},uint8array:function(f){return u(f,new Uint8Array(f.length))},nodebuffer:l},t.transformTo=function(f,_){if(_=_||"",!f)return _;t.checkSupport(f);var v=t.getTypeOf(_);return m[v][f](_)},t.resolve=function(f){for(var _=f.split("/"),v=[],x=0;x<_.length;x++){var g=_[x];g==="."||g===""&&x!==0&&x!==_.length-1||(g===".."?v.pop():v.push(g))}return v.join("/")},t.getTypeOf=function(f){return typeof f=="string"?"string":Object.prototype.toString.call(f)==="[object Array]"?"array":n.nodebuffer&&s.isBuffer(f)?"nodebuffer":n.uint8array&&f instanceof Uint8Array?"uint8array":n.arraybuffer&&f instanceof ArrayBuffer?"arraybuffer":void 0},t.checkSupport=function(f){if(!n[f.toLowerCase()])throw new Error(f+" is not supported by this platform")},t.MAX_VALUE_16BITS=65535,t.MAX_VALUE_32BITS=-1,t.pretty=function(f){var _,v,x="";for(v=0;v<(f||"").length;v++)x+="\\x"+((_=f.charCodeAt(v))<16?"0":"")+_.toString(16).toUpperCase();return x},t.delay=function(f,_,v){setImmediate(function(){f.apply(v||null,_||[])})},t.inherits=function(f,_){function v(){}v.prototype=_.prototype,f.prototype=new v},t.extend=function(){var f,_,v={};for(f=0;f<arguments.length;f++)for(_ in arguments[f])Object.prototype.hasOwnProperty.call(arguments[f],_)&&v[_]===void 0&&(v[_]=arguments[f][_]);return v},t.prepareContent=function(f,_,v,x,g){return a.Promise.resolve(_).then(function(C){return n.blob&&(C instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(C))!==-1)&&typeof FileReader<"u"?new a.Promise(function(A,T){var R=new FileReader;R.onload=function(I){A(I.target.result)},R.onerror=function(I){T(I.target.error)},R.readAsArrayBuffer(C)}):C}).then(function(C){var A=t.getTypeOf(C);return A?(A==="arraybuffer"?C=t.transformTo("uint8array",C):A==="string"&&(g?C=r.decode(C):v&&x!==!0&&(C=function(T){return h(T,n.uint8array?new Uint8Array(T.length):new Array(T.length))}(C))),C):a.Promise.reject(new Error("Can't read the data of '"+f+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(i,e,t){"use strict";var n=i("./reader/readerFor"),r=i("./utils"),s=i("./signature"),a=i("./zipEntry"),l=i("./support");function h(c){this.files=[],this.loadOptions=c}h.prototype={checkSignature:function(c){if(!this.reader.readAndCheckSignature(c)){this.reader.index-=4;var p=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+r.pretty(p)+", expected "+r.pretty(c)+")")}},isSignature:function(c,p){var u=this.reader.index;this.reader.setIndex(c);var m=this.reader.readString(4)===p;return this.reader.setIndex(u),m},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var c=this.reader.readData(this.zipCommentLength),p=l.uint8array?"uint8array":"array",u=r.transformTo(p,c);this.zipComment=this.loadOptions.decodeFileName(u)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var c,p,u,m=this.zip64EndOfCentralSize-44;0<m;)c=this.reader.readInt(2),p=this.reader.readInt(4),u=this.reader.readData(p),this.zip64ExtensibleData[c]={id:c,length:p,value:u}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var c,p;for(c=0;c<this.files.length;c++)p=this.files[c],this.reader.setIndex(p.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),p.readLocalPart(this.reader),p.handleUTF8(),p.processAttributes()},readCentralDir:function(){var c;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(c=new a({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(c);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var c=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(c<0)throw this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(c);var p=c;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===r.MAX_VALUE_16BITS||this.diskWithCentralDirStart===r.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===r.MAX_VALUE_16BITS||this.centralDirRecords===r.MAX_VALUE_16BITS||this.centralDirSize===r.MAX_VALUE_32BITS||this.centralDirOffset===r.MAX_VALUE_32BITS){if(this.zip64=!0,(c=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(c),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var u=this.centralDirOffset+this.centralDirSize;this.zip64&&(u+=20,u+=12+this.zip64EndOfCentralSize);var m=p-u;if(0<m)this.isSignature(p,s.CENTRAL_FILE_HEADER)||(this.reader.zero=m);else if(m<0)throw new Error("Corrupted zip: missing "+Math.abs(m)+" bytes.")},prepareReader:function(c){this.reader=n(c)},load:function(c){this.prepareReader(c),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},e.exports=h},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(i,e,t){"use strict";var n=i("./reader/readerFor"),r=i("./utils"),s=i("./compressedObject"),a=i("./crc32"),l=i("./utf8"),h=i("./compressions"),c=i("./support");function p(u,m){this.options=u,this.loadOptions=m}p.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(u){var m,f;if(u.skip(22),this.fileNameLength=u.readInt(2),f=u.readInt(2),this.fileName=u.readData(this.fileNameLength),u.skip(f),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((m=function(_){for(var v in h)if(Object.prototype.hasOwnProperty.call(h,v)&&h[v].magic===_)return h[v];return null}(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+r.pretty(this.compressionMethod)+" unknown (inner file : "+r.transformTo("string",this.fileName)+")");this.decompressed=new s(this.compressedSize,this.uncompressedSize,this.crc32,m,u.readData(this.compressedSize))},readCentralPart:function(u){this.versionMadeBy=u.readInt(2),u.skip(2),this.bitFlag=u.readInt(2),this.compressionMethod=u.readString(2),this.date=u.readDate(),this.crc32=u.readInt(4),this.compressedSize=u.readInt(4),this.uncompressedSize=u.readInt(4);var m=u.readInt(2);if(this.extraFieldsLength=u.readInt(2),this.fileCommentLength=u.readInt(2),this.diskNumberStart=u.readInt(2),this.internalFileAttributes=u.readInt(2),this.externalFileAttributes=u.readInt(4),this.localHeaderOffset=u.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");u.skip(m),this.readExtraFields(u),this.parseZIP64ExtraField(u),this.fileComment=u.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var u=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),u==0&&(this.dosPermissions=63&this.externalFileAttributes),u==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var u=n(this.extraFields[1].value);this.uncompressedSize===r.MAX_VALUE_32BITS&&(this.uncompressedSize=u.readInt(8)),this.compressedSize===r.MAX_VALUE_32BITS&&(this.compressedSize=u.readInt(8)),this.localHeaderOffset===r.MAX_VALUE_32BITS&&(this.localHeaderOffset=u.readInt(8)),this.diskNumberStart===r.MAX_VALUE_32BITS&&(this.diskNumberStart=u.readInt(4))}},readExtraFields:function(u){var m,f,_,v=u.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});u.index+4<v;)m=u.readInt(2),f=u.readInt(2),_=u.readData(f),this.extraFields[m]={id:m,length:f,value:_};u.setIndex(v)},handleUTF8:function(){var u=c.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=l.utf8decode(this.fileName),this.fileCommentStr=l.utf8decode(this.fileComment);else{var m=this.findExtraFieldUnicodePath();if(m!==null)this.fileNameStr=m;else{var f=r.transformTo(u,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(f)}var _=this.findExtraFieldUnicodeComment();if(_!==null)this.fileCommentStr=_;else{var v=r.transformTo(u,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(v)}}},findExtraFieldUnicodePath:function(){var u=this.extraFields[28789];if(u){var m=n(u.value);return m.readInt(1)!==1||a(this.fileName)!==m.readInt(4)?null:l.utf8decode(m.readData(u.length-5))}return null},findExtraFieldUnicodeComment:function(){var u=this.extraFields[25461];if(u){var m=n(u.value);return m.readInt(1)!==1||a(this.fileComment)!==m.readInt(4)?null:l.utf8decode(m.readData(u.length-5))}return null}},e.exports=p},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(i,e,t){"use strict";function n(m,f,_){this.name=m,this.dir=_.dir,this.date=_.date,this.comment=_.comment,this.unixPermissions=_.unixPermissions,this.dosPermissions=_.dosPermissions,this._data=f,this._dataBinary=_.binary,this.options={compression:_.compression,compressionOptions:_.compressionOptions}}var r=i("./stream/StreamHelper"),s=i("./stream/DataWorker"),a=i("./utf8"),l=i("./compressedObject"),h=i("./stream/GenericWorker");n.prototype={internalStream:function(m){var f=null,_="string";try{if(!m)throw new Error("No output type specified.");var v=(_=m.toLowerCase())==="string"||_==="text";_!=="binarystring"&&_!=="text"||(_="string"),f=this._decompressWorker();var x=!this._dataBinary;x&&!v&&(f=f.pipe(new a.Utf8EncodeWorker)),!x&&v&&(f=f.pipe(new a.Utf8DecodeWorker))}catch(g){(f=new h("error")).error(g)}return new r(f,_,"")},async:function(m,f){return this.internalStream(m).accumulate(f)},nodeStream:function(m,f){return this.internalStream(m||"nodebuffer").toNodejsStream(f)},_compressWorker:function(m,f){if(this._data instanceof l&&this._data.compression.magic===m.magic)return this._data.getCompressedWorker();var _=this._decompressWorker();return this._dataBinary||(_=_.pipe(new a.Utf8EncodeWorker)),l.createWorkerFrom(_,m,f)},_decompressWorker:function(){return this._data instanceof l?this._data.getContentWorker():this._data instanceof h?this._data:new s(this._data)}};for(var c=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],p=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},u=0;u<c.length;u++)n.prototype[c[u]]=p;e.exports=n},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(i,e,t){(function(n){"use strict";var r,s,a=n.MutationObserver||n.WebKitMutationObserver;if(a){var l=0,h=new a(m),c=n.document.createTextNode("");h.observe(c,{characterData:!0}),r=function(){c.data=l=++l%2}}else if(n.setImmediate||n.MessageChannel===void 0)r="document"in n&&"onreadystatechange"in n.document.createElement("script")?function(){var f=n.document.createElement("script");f.onreadystatechange=function(){m(),f.onreadystatechange=null,f.parentNode.removeChild(f),f=null},n.document.documentElement.appendChild(f)}:function(){setTimeout(m,0)};else{var p=new n.MessageChannel;p.port1.onmessage=m,r=function(){p.port2.postMessage(0)}}var u=[];function m(){var f,_;s=!0;for(var v=u.length;v;){for(_=u,u=[],f=-1;++f<v;)_[f]();v=u.length}s=!1}e.exports=function(f){u.push(f)!==1||s||r()}}).call(this,typeof window<"u"?window:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(i,e,t){"use strict";var n=i("immediate");function r(){}var s={},a=["REJECTED"],l=["FULFILLED"],h=["PENDING"];function c(v){if(typeof v!="function")throw new TypeError("resolver must be a function");this.state=h,this.queue=[],this.outcome=void 0,v!==r&&f(this,v)}function p(v,x,g){this.promise=v,typeof x=="function"&&(this.onFulfilled=x,this.callFulfilled=this.otherCallFulfilled),typeof g=="function"&&(this.onRejected=g,this.callRejected=this.otherCallRejected)}function u(v,x,g){n(function(){var C;try{C=x(g)}catch(A){return s.reject(v,A)}C===v?s.reject(v,new TypeError("Cannot resolve promise with itself")):s.resolve(v,C)})}function m(v){var x=v&&v.then;if(v&&(typeof v=="object"||typeof v=="function")&&typeof x=="function")return function(){x.apply(v,arguments)}}function f(v,x){var g=!1;function C(R){g||(g=!0,s.reject(v,R))}function A(R){g||(g=!0,s.resolve(v,R))}var T=_(function(){x(A,C)});T.status==="error"&&C(T.value)}function _(v,x){var g={};try{g.value=v(x),g.status="success"}catch(C){g.status="error",g.value=C}return g}(e.exports=c).prototype.finally=function(v){if(typeof v!="function")return this;var x=this.constructor;return this.then(function(g){return x.resolve(v()).then(function(){return g})},function(g){return x.resolve(v()).then(function(){throw g})})},c.prototype.catch=function(v){return this.then(null,v)},c.prototype.then=function(v,x){if(typeof v!="function"&&this.state===l||typeof x!="function"&&this.state===a)return this;var g=new this.constructor(r);return this.state!==h?u(g,this.state===l?v:x,this.outcome):this.queue.push(new p(g,v,x)),g},p.prototype.callFulfilled=function(v){s.resolve(this.promise,v)},p.prototype.otherCallFulfilled=function(v){u(this.promise,this.onFulfilled,v)},p.prototype.callRejected=function(v){s.reject(this.promise,v)},p.prototype.otherCallRejected=function(v){u(this.promise,this.onRejected,v)},s.resolve=function(v,x){var g=_(m,x);if(g.status==="error")return s.reject(v,g.value);var C=g.value;if(C)f(v,C);else{v.state=l,v.outcome=x;for(var A=-1,T=v.queue.length;++A<T;)v.queue[A].callFulfilled(x)}return v},s.reject=function(v,x){v.state=a,v.outcome=x;for(var g=-1,C=v.queue.length;++g<C;)v.queue[g].callRejected(x);return v},c.resolve=function(v){return v instanceof this?v:s.resolve(new this(r),v)},c.reject=function(v){var x=new this(r);return s.reject(x,v)},c.all=function(v){var x=this;if(Object.prototype.toString.call(v)!=="[object Array]")return this.reject(new TypeError("must be an array"));var g=v.length,C=!1;if(!g)return this.resolve([]);for(var A=new Array(g),T=0,R=-1,I=new this(r);++R<g;)F(v[R],R);return I;function F(V,D){x.resolve(V).then(function(M){A[D]=M,++T!==g||C||(C=!0,s.resolve(I,A))},function(M){C||(C=!0,s.reject(I,M))})}},c.race=function(v){var x=this;if(Object.prototype.toString.call(v)!=="[object Array]")return this.reject(new TypeError("must be an array"));var g=v.length,C=!1;if(!g)return this.resolve([]);for(var A=-1,T=new this(r);++A<g;)R=v[A],x.resolve(R).then(function(I){C||(C=!0,s.resolve(T,I))},function(I){C||(C=!0,s.reject(T,I))});var R;return T}},{immediate:36}],38:[function(i,e,t){"use strict";var n={};(0,i("./lib/utils/common").assign)(n,i("./lib/deflate"),i("./lib/inflate"),i("./lib/zlib/constants")),e.exports=n},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(i,e,t){"use strict";var n=i("./zlib/deflate"),r=i("./utils/common"),s=i("./utils/strings"),a=i("./zlib/messages"),l=i("./zlib/zstream"),h=Object.prototype.toString,c=0,p=-1,u=0,m=8;function f(v){if(!(this instanceof f))return new f(v);this.options=r.assign({level:p,method:m,chunkSize:16384,windowBits:15,memLevel:8,strategy:u,to:""},v||{});var x=this.options;x.raw&&0<x.windowBits?x.windowBits=-x.windowBits:x.gzip&&0<x.windowBits&&x.windowBits<16&&(x.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new l,this.strm.avail_out=0;var g=n.deflateInit2(this.strm,x.level,x.method,x.windowBits,x.memLevel,x.strategy);if(g!==c)throw new Error(a[g]);if(x.header&&n.deflateSetHeader(this.strm,x.header),x.dictionary){var C;if(C=typeof x.dictionary=="string"?s.string2buf(x.dictionary):h.call(x.dictionary)==="[object ArrayBuffer]"?new Uint8Array(x.dictionary):x.dictionary,(g=n.deflateSetDictionary(this.strm,C))!==c)throw new Error(a[g]);this._dict_set=!0}}function _(v,x){var g=new f(x);if(g.push(v,!0),g.err)throw g.msg||a[g.err];return g.result}f.prototype.push=function(v,x){var g,C,A=this.strm,T=this.options.chunkSize;if(this.ended)return!1;C=x===~~x?x:x===!0?4:0,typeof v=="string"?A.input=s.string2buf(v):h.call(v)==="[object ArrayBuffer]"?A.input=new Uint8Array(v):A.input=v,A.next_in=0,A.avail_in=A.input.length;do{if(A.avail_out===0&&(A.output=new r.Buf8(T),A.next_out=0,A.avail_out=T),(g=n.deflate(A,C))!==1&&g!==c)return this.onEnd(g),!(this.ended=!0);A.avail_out!==0&&(A.avail_in!==0||C!==4&&C!==2)||(this.options.to==="string"?this.onData(s.buf2binstring(r.shrinkBuf(A.output,A.next_out))):this.onData(r.shrinkBuf(A.output,A.next_out)))}while((0<A.avail_in||A.avail_out===0)&&g!==1);return C===4?(g=n.deflateEnd(this.strm),this.onEnd(g),this.ended=!0,g===c):C!==2||(this.onEnd(c),!(A.avail_out=0))},f.prototype.onData=function(v){this.chunks.push(v)},f.prototype.onEnd=function(v){v===c&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=r.flattenChunks(this.chunks)),this.chunks=[],this.err=v,this.msg=this.strm.msg},t.Deflate=f,t.deflate=_,t.deflateRaw=function(v,x){return(x=x||{}).raw=!0,_(v,x)},t.gzip=function(v,x){return(x=x||{}).gzip=!0,_(v,x)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(i,e,t){"use strict";var n=i("./zlib/inflate"),r=i("./utils/common"),s=i("./utils/strings"),a=i("./zlib/constants"),l=i("./zlib/messages"),h=i("./zlib/zstream"),c=i("./zlib/gzheader"),p=Object.prototype.toString;function u(f){if(!(this instanceof u))return new u(f);this.options=r.assign({chunkSize:16384,windowBits:0,to:""},f||{});var _=this.options;_.raw&&0<=_.windowBits&&_.windowBits<16&&(_.windowBits=-_.windowBits,_.windowBits===0&&(_.windowBits=-15)),!(0<=_.windowBits&&_.windowBits<16)||f&&f.windowBits||(_.windowBits+=32),15<_.windowBits&&_.windowBits<48&&!(15&_.windowBits)&&(_.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new h,this.strm.avail_out=0;var v=n.inflateInit2(this.strm,_.windowBits);if(v!==a.Z_OK)throw new Error(l[v]);this.header=new c,n.inflateGetHeader(this.strm,this.header)}function m(f,_){var v=new u(_);if(v.push(f,!0),v.err)throw v.msg||l[v.err];return v.result}u.prototype.push=function(f,_){var v,x,g,C,A,T,R=this.strm,I=this.options.chunkSize,F=this.options.dictionary,V=!1;if(this.ended)return!1;x=_===~~_?_:_===!0?a.Z_FINISH:a.Z_NO_FLUSH,typeof f=="string"?R.input=s.binstring2buf(f):p.call(f)==="[object ArrayBuffer]"?R.input=new Uint8Array(f):R.input=f,R.next_in=0,R.avail_in=R.input.length;do{if(R.avail_out===0&&(R.output=new r.Buf8(I),R.next_out=0,R.avail_out=I),(v=n.inflate(R,a.Z_NO_FLUSH))===a.Z_NEED_DICT&&F&&(T=typeof F=="string"?s.string2buf(F):p.call(F)==="[object ArrayBuffer]"?new Uint8Array(F):F,v=n.inflateSetDictionary(this.strm,T)),v===a.Z_BUF_ERROR&&V===!0&&(v=a.Z_OK,V=!1),v!==a.Z_STREAM_END&&v!==a.Z_OK)return this.onEnd(v),!(this.ended=!0);R.next_out&&(R.avail_out!==0&&v!==a.Z_STREAM_END&&(R.avail_in!==0||x!==a.Z_FINISH&&x!==a.Z_SYNC_FLUSH)||(this.options.to==="string"?(g=s.utf8border(R.output,R.next_out),C=R.next_out-g,A=s.buf2string(R.output,g),R.next_out=C,R.avail_out=I-C,C&&r.arraySet(R.output,R.output,g,C,0),this.onData(A)):this.onData(r.shrinkBuf(R.output,R.next_out)))),R.avail_in===0&&R.avail_out===0&&(V=!0)}while((0<R.avail_in||R.avail_out===0)&&v!==a.Z_STREAM_END);return v===a.Z_STREAM_END&&(x=a.Z_FINISH),x===a.Z_FINISH?(v=n.inflateEnd(this.strm),this.onEnd(v),this.ended=!0,v===a.Z_OK):x!==a.Z_SYNC_FLUSH||(this.onEnd(a.Z_OK),!(R.avail_out=0))},u.prototype.onData=function(f){this.chunks.push(f)},u.prototype.onEnd=function(f){f===a.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=r.flattenChunks(this.chunks)),this.chunks=[],this.err=f,this.msg=this.strm.msg},t.Inflate=u,t.inflate=m,t.inflateRaw=function(f,_){return(_=_||{}).raw=!0,m(f,_)},t.ungzip=m},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(i,e,t){"use strict";var n=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";t.assign=function(a){for(var l=Array.prototype.slice.call(arguments,1);l.length;){var h=l.shift();if(h){if(typeof h!="object")throw new TypeError(h+"must be non-object");for(var c in h)h.hasOwnProperty(c)&&(a[c]=h[c])}}return a},t.shrinkBuf=function(a,l){return a.length===l?a:a.subarray?a.subarray(0,l):(a.length=l,a)};var r={arraySet:function(a,l,h,c,p){if(l.subarray&&a.subarray)a.set(l.subarray(h,h+c),p);else for(var u=0;u<c;u++)a[p+u]=l[h+u]},flattenChunks:function(a){var l,h,c,p,u,m;for(l=c=0,h=a.length;l<h;l++)c+=a[l].length;for(m=new Uint8Array(c),l=p=0,h=a.length;l<h;l++)u=a[l],m.set(u,p),p+=u.length;return m}},s={arraySet:function(a,l,h,c,p){for(var u=0;u<c;u++)a[p+u]=l[h+u]},flattenChunks:function(a){return[].concat.apply([],a)}};t.setTyped=function(a){a?(t.Buf8=Uint8Array,t.Buf16=Uint16Array,t.Buf32=Int32Array,t.assign(t,r)):(t.Buf8=Array,t.Buf16=Array,t.Buf32=Array,t.assign(t,s))},t.setTyped(n)},{}],42:[function(i,e,t){"use strict";var n=i("./common"),r=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch{r=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{s=!1}for(var a=new n.Buf8(256),l=0;l<256;l++)a[l]=252<=l?6:248<=l?5:240<=l?4:224<=l?3:192<=l?2:1;function h(c,p){if(p<65537&&(c.subarray&&s||!c.subarray&&r))return String.fromCharCode.apply(null,n.shrinkBuf(c,p));for(var u="",m=0;m<p;m++)u+=String.fromCharCode(c[m]);return u}a[254]=a[254]=1,t.string2buf=function(c){var p,u,m,f,_,v=c.length,x=0;for(f=0;f<v;f++)(64512&(u=c.charCodeAt(f)))==55296&&f+1<v&&(64512&(m=c.charCodeAt(f+1)))==56320&&(u=65536+(u-55296<<10)+(m-56320),f++),x+=u<128?1:u<2048?2:u<65536?3:4;for(p=new n.Buf8(x),f=_=0;_<x;f++)(64512&(u=c.charCodeAt(f)))==55296&&f+1<v&&(64512&(m=c.charCodeAt(f+1)))==56320&&(u=65536+(u-55296<<10)+(m-56320),f++),u<128?p[_++]=u:(u<2048?p[_++]=192|u>>>6:(u<65536?p[_++]=224|u>>>12:(p[_++]=240|u>>>18,p[_++]=128|u>>>12&63),p[_++]=128|u>>>6&63),p[_++]=128|63&u);return p},t.buf2binstring=function(c){return h(c,c.length)},t.binstring2buf=function(c){for(var p=new n.Buf8(c.length),u=0,m=p.length;u<m;u++)p[u]=c.charCodeAt(u);return p},t.buf2string=function(c,p){var u,m,f,_,v=p||c.length,x=new Array(2*v);for(u=m=0;u<v;)if((f=c[u++])<128)x[m++]=f;else if(4<(_=a[f]))x[m++]=65533,u+=_-1;else{for(f&=_===2?31:_===3?15:7;1<_&&u<v;)f=f<<6|63&c[u++],_--;1<_?x[m++]=65533:f<65536?x[m++]=f:(f-=65536,x[m++]=55296|f>>10&1023,x[m++]=56320|1023&f)}return h(x,m)},t.utf8border=function(c,p){var u;for((p=p||c.length)>c.length&&(p=c.length),u=p-1;0<=u&&(192&c[u])==128;)u--;return u<0||u===0?p:u+a[c[u]]>p?u:p}},{"./common":41}],43:[function(i,e,t){"use strict";e.exports=function(n,r,s,a){for(var l=65535&n|0,h=n>>>16&65535|0,c=0;s!==0;){for(s-=c=2e3<s?2e3:s;h=h+(l=l+r[a++]|0)|0,--c;);l%=65521,h%=65521}return l|h<<16|0}},{}],44:[function(i,e,t){"use strict";e.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(i,e,t){"use strict";var n=function(){for(var r,s=[],a=0;a<256;a++){r=a;for(var l=0;l<8;l++)r=1&r?3988292384^r>>>1:r>>>1;s[a]=r}return s}();e.exports=function(r,s,a,l){var h=n,c=l+a;r^=-1;for(var p=l;p<c;p++)r=r>>>8^h[255&(r^s[p])];return-1^r}},{}],46:[function(i,e,t){"use strict";var n,r=i("../utils/common"),s=i("./trees"),a=i("./adler32"),l=i("./crc32"),h=i("./messages"),c=0,p=4,u=0,m=-2,f=-1,_=4,v=2,x=8,g=9,C=286,A=30,T=19,R=2*C+1,I=15,F=3,V=258,D=V+F+1,M=42,O=113,b=1,z=2,ee=3,H=4;function j(E,pe){return E.msg=h[pe],pe}function K(E){return(E<<1)-(4<E?9:0)}function le(E){for(var pe=E.length;0<=--pe;)E[pe]=0}function Y(E){var pe=E.state,ie=pe.pending;ie>E.avail_out&&(ie=E.avail_out),ie!==0&&(r.arraySet(E.output,pe.pending_buf,pe.pending_out,ie,E.next_out),E.next_out+=ie,pe.pending_out+=ie,E.total_out+=ie,E.avail_out-=ie,pe.pending-=ie,pe.pending===0&&(pe.pending_out=0))}function q(E,pe){s._tr_flush_block(E,0<=E.block_start?E.block_start:-1,E.strstart-E.block_start,pe),E.block_start=E.strstart,Y(E.strm)}function Ae(E,pe){E.pending_buf[E.pending++]=pe}function Te(E,pe){E.pending_buf[E.pending++]=pe>>>8&255,E.pending_buf[E.pending++]=255&pe}function $(E,pe){var ie,w,k=E.max_chain_length,Z=E.strstart,ge=E.prev_length,ce=E.nice_match,se=E.strstart>E.w_size-D?E.strstart-(E.w_size-D):0,me=E.window,Me=E.w_mask,N=E.prev,P=E.strstart+V,re=me[Z+ge-1],xe=me[Z+ge];E.prev_length>=E.good_match&&(k>>=2),ce>E.lookahead&&(ce=E.lookahead);do if(me[(ie=pe)+ge]===xe&&me[ie+ge-1]===re&&me[ie]===me[Z]&&me[++ie]===me[Z+1]){Z+=2,ie++;do;while(me[++Z]===me[++ie]&&me[++Z]===me[++ie]&&me[++Z]===me[++ie]&&me[++Z]===me[++ie]&&me[++Z]===me[++ie]&&me[++Z]===me[++ie]&&me[++Z]===me[++ie]&&me[++Z]===me[++ie]&&Z<P);if(w=V-(P-Z),Z=P-V,ge<w){if(E.match_start=pe,ce<=(ge=w))break;re=me[Z+ge-1],xe=me[Z+ge]}}while((pe=N[pe&Me])>se&&--k!=0);return ge<=E.lookahead?ge:E.lookahead}function Ie(E){var pe,ie,w,k,Z,ge,ce,se,me,Me,N=E.w_size;do{if(k=E.window_size-E.lookahead-E.strstart,E.strstart>=N+(N-D)){for(r.arraySet(E.window,E.window,N,N,0),E.match_start-=N,E.strstart-=N,E.block_start-=N,pe=ie=E.hash_size;w=E.head[--pe],E.head[pe]=N<=w?w-N:0,--ie;);for(pe=ie=N;w=E.prev[--pe],E.prev[pe]=N<=w?w-N:0,--ie;);k+=N}if(E.strm.avail_in===0)break;if(ge=E.strm,ce=E.window,se=E.strstart+E.lookahead,me=k,Me=void 0,Me=ge.avail_in,me<Me&&(Me=me),ie=Me===0?0:(ge.avail_in-=Me,r.arraySet(ce,ge.input,ge.next_in,Me,se),ge.state.wrap===1?ge.adler=a(ge.adler,ce,Me,se):ge.state.wrap===2&&(ge.adler=l(ge.adler,ce,Me,se)),ge.next_in+=Me,ge.total_in+=Me,Me),E.lookahead+=ie,E.lookahead+E.insert>=F)for(Z=E.strstart-E.insert,E.ins_h=E.window[Z],E.ins_h=(E.ins_h<<E.hash_shift^E.window[Z+1])&E.hash_mask;E.insert&&(E.ins_h=(E.ins_h<<E.hash_shift^E.window[Z+F-1])&E.hash_mask,E.prev[Z&E.w_mask]=E.head[E.ins_h],E.head[E.ins_h]=Z,Z++,E.insert--,!(E.lookahead+E.insert<F)););}while(E.lookahead<D&&E.strm.avail_in!==0)}function ke(E,pe){for(var ie,w;;){if(E.lookahead<D){if(Ie(E),E.lookahead<D&&pe===c)return b;if(E.lookahead===0)break}if(ie=0,E.lookahead>=F&&(E.ins_h=(E.ins_h<<E.hash_shift^E.window[E.strstart+F-1])&E.hash_mask,ie=E.prev[E.strstart&E.w_mask]=E.head[E.ins_h],E.head[E.ins_h]=E.strstart),ie!==0&&E.strstart-ie<=E.w_size-D&&(E.match_length=$(E,ie)),E.match_length>=F)if(w=s._tr_tally(E,E.strstart-E.match_start,E.match_length-F),E.lookahead-=E.match_length,E.match_length<=E.max_lazy_match&&E.lookahead>=F){for(E.match_length--;E.strstart++,E.ins_h=(E.ins_h<<E.hash_shift^E.window[E.strstart+F-1])&E.hash_mask,ie=E.prev[E.strstart&E.w_mask]=E.head[E.ins_h],E.head[E.ins_h]=E.strstart,--E.match_length!=0;);E.strstart++}else E.strstart+=E.match_length,E.match_length=0,E.ins_h=E.window[E.strstart],E.ins_h=(E.ins_h<<E.hash_shift^E.window[E.strstart+1])&E.hash_mask;else w=s._tr_tally(E,0,E.window[E.strstart]),E.lookahead--,E.strstart++;if(w&&(q(E,!1),E.strm.avail_out===0))return b}return E.insert=E.strstart<F-1?E.strstart:F-1,pe===p?(q(E,!0),E.strm.avail_out===0?ee:H):E.last_lit&&(q(E,!1),E.strm.avail_out===0)?b:z}function oe(E,pe){for(var ie,w,k;;){if(E.lookahead<D){if(Ie(E),E.lookahead<D&&pe===c)return b;if(E.lookahead===0)break}if(ie=0,E.lookahead>=F&&(E.ins_h=(E.ins_h<<E.hash_shift^E.window[E.strstart+F-1])&E.hash_mask,ie=E.prev[E.strstart&E.w_mask]=E.head[E.ins_h],E.head[E.ins_h]=E.strstart),E.prev_length=E.match_length,E.prev_match=E.match_start,E.match_length=F-1,ie!==0&&E.prev_length<E.max_lazy_match&&E.strstart-ie<=E.w_size-D&&(E.match_length=$(E,ie),E.match_length<=5&&(E.strategy===1||E.match_length===F&&4096<E.strstart-E.match_start)&&(E.match_length=F-1)),E.prev_length>=F&&E.match_length<=E.prev_length){for(k=E.strstart+E.lookahead-F,w=s._tr_tally(E,E.strstart-1-E.prev_match,E.prev_length-F),E.lookahead-=E.prev_length-1,E.prev_length-=2;++E.strstart<=k&&(E.ins_h=(E.ins_h<<E.hash_shift^E.window[E.strstart+F-1])&E.hash_mask,ie=E.prev[E.strstart&E.w_mask]=E.head[E.ins_h],E.head[E.ins_h]=E.strstart),--E.prev_length!=0;);if(E.match_available=0,E.match_length=F-1,E.strstart++,w&&(q(E,!1),E.strm.avail_out===0))return b}else if(E.match_available){if((w=s._tr_tally(E,0,E.window[E.strstart-1]))&&q(E,!1),E.strstart++,E.lookahead--,E.strm.avail_out===0)return b}else E.match_available=1,E.strstart++,E.lookahead--}return E.match_available&&(w=s._tr_tally(E,0,E.window[E.strstart-1]),E.match_available=0),E.insert=E.strstart<F-1?E.strstart:F-1,pe===p?(q(E,!0),E.strm.avail_out===0?ee:H):E.last_lit&&(q(E,!1),E.strm.avail_out===0)?b:z}function fe(E,pe,ie,w,k){this.good_length=E,this.max_lazy=pe,this.nice_length=ie,this.max_chain=w,this.func=k}function Ce(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=x,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new r.Buf16(2*R),this.dyn_dtree=new r.Buf16(2*(2*A+1)),this.bl_tree=new r.Buf16(2*(2*T+1)),le(this.dyn_ltree),le(this.dyn_dtree),le(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new r.Buf16(I+1),this.heap=new r.Buf16(2*C+1),le(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new r.Buf16(2*C+1),le(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function Ze(E){var pe;return E&&E.state?(E.total_in=E.total_out=0,E.data_type=v,(pe=E.state).pending=0,pe.pending_out=0,pe.wrap<0&&(pe.wrap=-pe.wrap),pe.status=pe.wrap?M:O,E.adler=pe.wrap===2?0:1,pe.last_flush=c,s._tr_init(pe),u):j(E,m)}function qe(E){var pe=Ze(E);return pe===u&&function(ie){ie.window_size=2*ie.w_size,le(ie.head),ie.max_lazy_match=n[ie.level].max_lazy,ie.good_match=n[ie.level].good_length,ie.nice_match=n[ie.level].nice_length,ie.max_chain_length=n[ie.level].max_chain,ie.strstart=0,ie.block_start=0,ie.lookahead=0,ie.insert=0,ie.match_length=ie.prev_length=F-1,ie.match_available=0,ie.ins_h=0}(E.state),pe}function ct(E,pe,ie,w,k,Z){if(!E)return m;var ge=1;if(pe===f&&(pe=6),w<0?(ge=0,w=-w):15<w&&(ge=2,w-=16),k<1||g<k||ie!==x||w<8||15<w||pe<0||9<pe||Z<0||_<Z)return j(E,m);w===8&&(w=9);var ce=new Ce;return(E.state=ce).strm=E,ce.wrap=ge,ce.gzhead=null,ce.w_bits=w,ce.w_size=1<<ce.w_bits,ce.w_mask=ce.w_size-1,ce.hash_bits=k+7,ce.hash_size=1<<ce.hash_bits,ce.hash_mask=ce.hash_size-1,ce.hash_shift=~~((ce.hash_bits+F-1)/F),ce.window=new r.Buf8(2*ce.w_size),ce.head=new r.Buf16(ce.hash_size),ce.prev=new r.Buf16(ce.w_size),ce.lit_bufsize=1<<k+6,ce.pending_buf_size=4*ce.lit_bufsize,ce.pending_buf=new r.Buf8(ce.pending_buf_size),ce.d_buf=1*ce.lit_bufsize,ce.l_buf=3*ce.lit_bufsize,ce.level=pe,ce.strategy=Z,ce.method=ie,qe(E)}n=[new fe(0,0,0,0,function(E,pe){var ie=65535;for(ie>E.pending_buf_size-5&&(ie=E.pending_buf_size-5);;){if(E.lookahead<=1){if(Ie(E),E.lookahead===0&&pe===c)return b;if(E.lookahead===0)break}E.strstart+=E.lookahead,E.lookahead=0;var w=E.block_start+ie;if((E.strstart===0||E.strstart>=w)&&(E.lookahead=E.strstart-w,E.strstart=w,q(E,!1),E.strm.avail_out===0)||E.strstart-E.block_start>=E.w_size-D&&(q(E,!1),E.strm.avail_out===0))return b}return E.insert=0,pe===p?(q(E,!0),E.strm.avail_out===0?ee:H):(E.strstart>E.block_start&&(q(E,!1),E.strm.avail_out),b)}),new fe(4,4,8,4,ke),new fe(4,5,16,8,ke),new fe(4,6,32,32,ke),new fe(4,4,16,16,oe),new fe(8,16,32,32,oe),new fe(8,16,128,128,oe),new fe(8,32,128,256,oe),new fe(32,128,258,1024,oe),new fe(32,258,258,4096,oe)],t.deflateInit=function(E,pe){return ct(E,pe,x,15,8,0)},t.deflateInit2=ct,t.deflateReset=qe,t.deflateResetKeep=Ze,t.deflateSetHeader=function(E,pe){return E&&E.state?E.state.wrap!==2?m:(E.state.gzhead=pe,u):m},t.deflate=function(E,pe){var ie,w,k,Z;if(!E||!E.state||5<pe||pe<0)return E?j(E,m):m;if(w=E.state,!E.output||!E.input&&E.avail_in!==0||w.status===666&&pe!==p)return j(E,E.avail_out===0?-5:m);if(w.strm=E,ie=w.last_flush,w.last_flush=pe,w.status===M)if(w.wrap===2)E.adler=0,Ae(w,31),Ae(w,139),Ae(w,8),w.gzhead?(Ae(w,(w.gzhead.text?1:0)+(w.gzhead.hcrc?2:0)+(w.gzhead.extra?4:0)+(w.gzhead.name?8:0)+(w.gzhead.comment?16:0)),Ae(w,255&w.gzhead.time),Ae(w,w.gzhead.time>>8&255),Ae(w,w.gzhead.time>>16&255),Ae(w,w.gzhead.time>>24&255),Ae(w,w.level===9?2:2<=w.strategy||w.level<2?4:0),Ae(w,255&w.gzhead.os),w.gzhead.extra&&w.gzhead.extra.length&&(Ae(w,255&w.gzhead.extra.length),Ae(w,w.gzhead.extra.length>>8&255)),w.gzhead.hcrc&&(E.adler=l(E.adler,w.pending_buf,w.pending,0)),w.gzindex=0,w.status=69):(Ae(w,0),Ae(w,0),Ae(w,0),Ae(w,0),Ae(w,0),Ae(w,w.level===9?2:2<=w.strategy||w.level<2?4:0),Ae(w,3),w.status=O);else{var ge=x+(w.w_bits-8<<4)<<8;ge|=(2<=w.strategy||w.level<2?0:w.level<6?1:w.level===6?2:3)<<6,w.strstart!==0&&(ge|=32),ge+=31-ge%31,w.status=O,Te(w,ge),w.strstart!==0&&(Te(w,E.adler>>>16),Te(w,65535&E.adler)),E.adler=1}if(w.status===69)if(w.gzhead.extra){for(k=w.pending;w.gzindex<(65535&w.gzhead.extra.length)&&(w.pending!==w.pending_buf_size||(w.gzhead.hcrc&&w.pending>k&&(E.adler=l(E.adler,w.pending_buf,w.pending-k,k)),Y(E),k=w.pending,w.pending!==w.pending_buf_size));)Ae(w,255&w.gzhead.extra[w.gzindex]),w.gzindex++;w.gzhead.hcrc&&w.pending>k&&(E.adler=l(E.adler,w.pending_buf,w.pending-k,k)),w.gzindex===w.gzhead.extra.length&&(w.gzindex=0,w.status=73)}else w.status=73;if(w.status===73)if(w.gzhead.name){k=w.pending;do{if(w.pending===w.pending_buf_size&&(w.gzhead.hcrc&&w.pending>k&&(E.adler=l(E.adler,w.pending_buf,w.pending-k,k)),Y(E),k=w.pending,w.pending===w.pending_buf_size)){Z=1;break}Z=w.gzindex<w.gzhead.name.length?255&w.gzhead.name.charCodeAt(w.gzindex++):0,Ae(w,Z)}while(Z!==0);w.gzhead.hcrc&&w.pending>k&&(E.adler=l(E.adler,w.pending_buf,w.pending-k,k)),Z===0&&(w.gzindex=0,w.status=91)}else w.status=91;if(w.status===91)if(w.gzhead.comment){k=w.pending;do{if(w.pending===w.pending_buf_size&&(w.gzhead.hcrc&&w.pending>k&&(E.adler=l(E.adler,w.pending_buf,w.pending-k,k)),Y(E),k=w.pending,w.pending===w.pending_buf_size)){Z=1;break}Z=w.gzindex<w.gzhead.comment.length?255&w.gzhead.comment.charCodeAt(w.gzindex++):0,Ae(w,Z)}while(Z!==0);w.gzhead.hcrc&&w.pending>k&&(E.adler=l(E.adler,w.pending_buf,w.pending-k,k)),Z===0&&(w.status=103)}else w.status=103;if(w.status===103&&(w.gzhead.hcrc?(w.pending+2>w.pending_buf_size&&Y(E),w.pending+2<=w.pending_buf_size&&(Ae(w,255&E.adler),Ae(w,E.adler>>8&255),E.adler=0,w.status=O)):w.status=O),w.pending!==0){if(Y(E),E.avail_out===0)return w.last_flush=-1,u}else if(E.avail_in===0&&K(pe)<=K(ie)&&pe!==p)return j(E,-5);if(w.status===666&&E.avail_in!==0)return j(E,-5);if(E.avail_in!==0||w.lookahead!==0||pe!==c&&w.status!==666){var ce=w.strategy===2?function(se,me){for(var Me;;){if(se.lookahead===0&&(Ie(se),se.lookahead===0)){if(me===c)return b;break}if(se.match_length=0,Me=s._tr_tally(se,0,se.window[se.strstart]),se.lookahead--,se.strstart++,Me&&(q(se,!1),se.strm.avail_out===0))return b}return se.insert=0,me===p?(q(se,!0),se.strm.avail_out===0?ee:H):se.last_lit&&(q(se,!1),se.strm.avail_out===0)?b:z}(w,pe):w.strategy===3?function(se,me){for(var Me,N,P,re,xe=se.window;;){if(se.lookahead<=V){if(Ie(se),se.lookahead<=V&&me===c)return b;if(se.lookahead===0)break}if(se.match_length=0,se.lookahead>=F&&0<se.strstart&&(N=xe[P=se.strstart-1])===xe[++P]&&N===xe[++P]&&N===xe[++P]){re=se.strstart+V;do;while(N===xe[++P]&&N===xe[++P]&&N===xe[++P]&&N===xe[++P]&&N===xe[++P]&&N===xe[++P]&&N===xe[++P]&&N===xe[++P]&&P<re);se.match_length=V-(re-P),se.match_length>se.lookahead&&(se.match_length=se.lookahead)}if(se.match_length>=F?(Me=s._tr_tally(se,1,se.match_length-F),se.lookahead-=se.match_length,se.strstart+=se.match_length,se.match_length=0):(Me=s._tr_tally(se,0,se.window[se.strstart]),se.lookahead--,se.strstart++),Me&&(q(se,!1),se.strm.avail_out===0))return b}return se.insert=0,me===p?(q(se,!0),se.strm.avail_out===0?ee:H):se.last_lit&&(q(se,!1),se.strm.avail_out===0)?b:z}(w,pe):n[w.level].func(w,pe);if(ce!==ee&&ce!==H||(w.status=666),ce===b||ce===ee)return E.avail_out===0&&(w.last_flush=-1),u;if(ce===z&&(pe===1?s._tr_align(w):pe!==5&&(s._tr_stored_block(w,0,0,!1),pe===3&&(le(w.head),w.lookahead===0&&(w.strstart=0,w.block_start=0,w.insert=0))),Y(E),E.avail_out===0))return w.last_flush=-1,u}return pe!==p?u:w.wrap<=0?1:(w.wrap===2?(Ae(w,255&E.adler),Ae(w,E.adler>>8&255),Ae(w,E.adler>>16&255),Ae(w,E.adler>>24&255),Ae(w,255&E.total_in),Ae(w,E.total_in>>8&255),Ae(w,E.total_in>>16&255),Ae(w,E.total_in>>24&255)):(Te(w,E.adler>>>16),Te(w,65535&E.adler)),Y(E),0<w.wrap&&(w.wrap=-w.wrap),w.pending!==0?u:1)},t.deflateEnd=function(E){var pe;return E&&E.state?(pe=E.state.status)!==M&&pe!==69&&pe!==73&&pe!==91&&pe!==103&&pe!==O&&pe!==666?j(E,m):(E.state=null,pe===O?j(E,-3):u):m},t.deflateSetDictionary=function(E,pe){var ie,w,k,Z,ge,ce,se,me,Me=pe.length;if(!E||!E.state||(Z=(ie=E.state).wrap)===2||Z===1&&ie.status!==M||ie.lookahead)return m;for(Z===1&&(E.adler=a(E.adler,pe,Me,0)),ie.wrap=0,Me>=ie.w_size&&(Z===0&&(le(ie.head),ie.strstart=0,ie.block_start=0,ie.insert=0),me=new r.Buf8(ie.w_size),r.arraySet(me,pe,Me-ie.w_size,ie.w_size,0),pe=me,Me=ie.w_size),ge=E.avail_in,ce=E.next_in,se=E.input,E.avail_in=Me,E.next_in=0,E.input=pe,Ie(ie);ie.lookahead>=F;){for(w=ie.strstart,k=ie.lookahead-(F-1);ie.ins_h=(ie.ins_h<<ie.hash_shift^ie.window[w+F-1])&ie.hash_mask,ie.prev[w&ie.w_mask]=ie.head[ie.ins_h],ie.head[ie.ins_h]=w,w++,--k;);ie.strstart=w,ie.lookahead=F-1,Ie(ie)}return ie.strstart+=ie.lookahead,ie.block_start=ie.strstart,ie.insert=ie.lookahead,ie.lookahead=0,ie.match_length=ie.prev_length=F-1,ie.match_available=0,E.next_in=ce,E.input=se,E.avail_in=ge,ie.wrap=Z,u},t.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(i,e,t){"use strict";e.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(i,e,t){"use strict";e.exports=function(n,r){var s,a,l,h,c,p,u,m,f,_,v,x,g,C,A,T,R,I,F,V,D,M,O,b,z;s=n.state,a=n.next_in,b=n.input,l=a+(n.avail_in-5),h=n.next_out,z=n.output,c=h-(r-n.avail_out),p=h+(n.avail_out-257),u=s.dmax,m=s.wsize,f=s.whave,_=s.wnext,v=s.window,x=s.hold,g=s.bits,C=s.lencode,A=s.distcode,T=(1<<s.lenbits)-1,R=(1<<s.distbits)-1;e:do{g<15&&(x+=b[a++]<<g,g+=8,x+=b[a++]<<g,g+=8),I=C[x&T];t:for(;;){if(x>>>=F=I>>>24,g-=F,(F=I>>>16&255)===0)z[h++]=65535&I;else{if(!(16&F)){if(!(64&F)){I=C[(65535&I)+(x&(1<<F)-1)];continue t}if(32&F){s.mode=12;break e}n.msg="invalid literal/length code",s.mode=30;break e}V=65535&I,(F&=15)&&(g<F&&(x+=b[a++]<<g,g+=8),V+=x&(1<<F)-1,x>>>=F,g-=F),g<15&&(x+=b[a++]<<g,g+=8,x+=b[a++]<<g,g+=8),I=A[x&R];n:for(;;){if(x>>>=F=I>>>24,g-=F,!(16&(F=I>>>16&255))){if(!(64&F)){I=A[(65535&I)+(x&(1<<F)-1)];continue n}n.msg="invalid distance code",s.mode=30;break e}if(D=65535&I,g<(F&=15)&&(x+=b[a++]<<g,(g+=8)<F&&(x+=b[a++]<<g,g+=8)),u<(D+=x&(1<<F)-1)){n.msg="invalid distance too far back",s.mode=30;break e}if(x>>>=F,g-=F,(F=h-c)<D){if(f<(F=D-F)&&s.sane){n.msg="invalid distance too far back",s.mode=30;break e}if(O=v,(M=0)===_){if(M+=m-F,F<V){for(V-=F;z[h++]=v[M++],--F;);M=h-D,O=z}}else if(_<F){if(M+=m+_-F,(F-=_)<V){for(V-=F;z[h++]=v[M++],--F;);if(M=0,_<V){for(V-=F=_;z[h++]=v[M++],--F;);M=h-D,O=z}}}else if(M+=_-F,F<V){for(V-=F;z[h++]=v[M++],--F;);M=h-D,O=z}for(;2<V;)z[h++]=O[M++],z[h++]=O[M++],z[h++]=O[M++],V-=3;V&&(z[h++]=O[M++],1<V&&(z[h++]=O[M++]))}else{for(M=h-D;z[h++]=z[M++],z[h++]=z[M++],z[h++]=z[M++],2<(V-=3););V&&(z[h++]=z[M++],1<V&&(z[h++]=z[M++]))}break}}break}}while(a<l&&h<p);a-=V=g>>3,x&=(1<<(g-=V<<3))-1,n.next_in=a,n.next_out=h,n.avail_in=a<l?l-a+5:5-(a-l),n.avail_out=h<p?p-h+257:257-(h-p),s.hold=x,s.bits=g}},{}],49:[function(i,e,t){"use strict";var n=i("../utils/common"),r=i("./adler32"),s=i("./crc32"),a=i("./inffast"),l=i("./inftrees"),h=1,c=2,p=0,u=-2,m=1,f=852,_=592;function v(M){return(M>>>24&255)+(M>>>8&65280)+((65280&M)<<8)+((255&M)<<24)}function x(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new n.Buf16(320),this.work=new n.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function g(M){var O;return M&&M.state?(O=M.state,M.total_in=M.total_out=O.total=0,M.msg="",O.wrap&&(M.adler=1&O.wrap),O.mode=m,O.last=0,O.havedict=0,O.dmax=32768,O.head=null,O.hold=0,O.bits=0,O.lencode=O.lendyn=new n.Buf32(f),O.distcode=O.distdyn=new n.Buf32(_),O.sane=1,O.back=-1,p):u}function C(M){var O;return M&&M.state?((O=M.state).wsize=0,O.whave=0,O.wnext=0,g(M)):u}function A(M,O){var b,z;return M&&M.state?(z=M.state,O<0?(b=0,O=-O):(b=1+(O>>4),O<48&&(O&=15)),O&&(O<8||15<O)?u:(z.window!==null&&z.wbits!==O&&(z.window=null),z.wrap=b,z.wbits=O,C(M))):u}function T(M,O){var b,z;return M?(z=new x,(M.state=z).window=null,(b=A(M,O))!==p&&(M.state=null),b):u}var R,I,F=!0;function V(M){if(F){var O;for(R=new n.Buf32(512),I=new n.Buf32(32),O=0;O<144;)M.lens[O++]=8;for(;O<256;)M.lens[O++]=9;for(;O<280;)M.lens[O++]=7;for(;O<288;)M.lens[O++]=8;for(l(h,M.lens,0,288,R,0,M.work,{bits:9}),O=0;O<32;)M.lens[O++]=5;l(c,M.lens,0,32,I,0,M.work,{bits:5}),F=!1}M.lencode=R,M.lenbits=9,M.distcode=I,M.distbits=5}function D(M,O,b,z){var ee,H=M.state;return H.window===null&&(H.wsize=1<<H.wbits,H.wnext=0,H.whave=0,H.window=new n.Buf8(H.wsize)),z>=H.wsize?(n.arraySet(H.window,O,b-H.wsize,H.wsize,0),H.wnext=0,H.whave=H.wsize):(z<(ee=H.wsize-H.wnext)&&(ee=z),n.arraySet(H.window,O,b-z,ee,H.wnext),(z-=ee)?(n.arraySet(H.window,O,b-z,z,0),H.wnext=z,H.whave=H.wsize):(H.wnext+=ee,H.wnext===H.wsize&&(H.wnext=0),H.whave<H.wsize&&(H.whave+=ee))),0}t.inflateReset=C,t.inflateReset2=A,t.inflateResetKeep=g,t.inflateInit=function(M){return T(M,15)},t.inflateInit2=T,t.inflate=function(M,O){var b,z,ee,H,j,K,le,Y,q,Ae,Te,$,Ie,ke,oe,fe,Ce,Ze,qe,ct,E,pe,ie,w,k=0,Z=new n.Buf8(4),ge=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!M||!M.state||!M.output||!M.input&&M.avail_in!==0)return u;(b=M.state).mode===12&&(b.mode=13),j=M.next_out,ee=M.output,le=M.avail_out,H=M.next_in,z=M.input,K=M.avail_in,Y=b.hold,q=b.bits,Ae=K,Te=le,pe=p;e:for(;;)switch(b.mode){case m:if(b.wrap===0){b.mode=13;break}for(;q<16;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}if(2&b.wrap&&Y===35615){Z[b.check=0]=255&Y,Z[1]=Y>>>8&255,b.check=s(b.check,Z,2,0),q=Y=0,b.mode=2;break}if(b.flags=0,b.head&&(b.head.done=!1),!(1&b.wrap)||(((255&Y)<<8)+(Y>>8))%31){M.msg="incorrect header check",b.mode=30;break}if((15&Y)!=8){M.msg="unknown compression method",b.mode=30;break}if(q-=4,E=8+(15&(Y>>>=4)),b.wbits===0)b.wbits=E;else if(E>b.wbits){M.msg="invalid window size",b.mode=30;break}b.dmax=1<<E,M.adler=b.check=1,b.mode=512&Y?10:12,q=Y=0;break;case 2:for(;q<16;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}if(b.flags=Y,(255&b.flags)!=8){M.msg="unknown compression method",b.mode=30;break}if(57344&b.flags){M.msg="unknown header flags set",b.mode=30;break}b.head&&(b.head.text=Y>>8&1),512&b.flags&&(Z[0]=255&Y,Z[1]=Y>>>8&255,b.check=s(b.check,Z,2,0)),q=Y=0,b.mode=3;case 3:for(;q<32;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}b.head&&(b.head.time=Y),512&b.flags&&(Z[0]=255&Y,Z[1]=Y>>>8&255,Z[2]=Y>>>16&255,Z[3]=Y>>>24&255,b.check=s(b.check,Z,4,0)),q=Y=0,b.mode=4;case 4:for(;q<16;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}b.head&&(b.head.xflags=255&Y,b.head.os=Y>>8),512&b.flags&&(Z[0]=255&Y,Z[1]=Y>>>8&255,b.check=s(b.check,Z,2,0)),q=Y=0,b.mode=5;case 5:if(1024&b.flags){for(;q<16;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}b.length=Y,b.head&&(b.head.extra_len=Y),512&b.flags&&(Z[0]=255&Y,Z[1]=Y>>>8&255,b.check=s(b.check,Z,2,0)),q=Y=0}else b.head&&(b.head.extra=null);b.mode=6;case 6:if(1024&b.flags&&(K<($=b.length)&&($=K),$&&(b.head&&(E=b.head.extra_len-b.length,b.head.extra||(b.head.extra=new Array(b.head.extra_len)),n.arraySet(b.head.extra,z,H,$,E)),512&b.flags&&(b.check=s(b.check,z,$,H)),K-=$,H+=$,b.length-=$),b.length))break e;b.length=0,b.mode=7;case 7:if(2048&b.flags){if(K===0)break e;for($=0;E=z[H+$++],b.head&&E&&b.length<65536&&(b.head.name+=String.fromCharCode(E)),E&&$<K;);if(512&b.flags&&(b.check=s(b.check,z,$,H)),K-=$,H+=$,E)break e}else b.head&&(b.head.name=null);b.length=0,b.mode=8;case 8:if(4096&b.flags){if(K===0)break e;for($=0;E=z[H+$++],b.head&&E&&b.length<65536&&(b.head.comment+=String.fromCharCode(E)),E&&$<K;);if(512&b.flags&&(b.check=s(b.check,z,$,H)),K-=$,H+=$,E)break e}else b.head&&(b.head.comment=null);b.mode=9;case 9:if(512&b.flags){for(;q<16;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}if(Y!==(65535&b.check)){M.msg="header crc mismatch",b.mode=30;break}q=Y=0}b.head&&(b.head.hcrc=b.flags>>9&1,b.head.done=!0),M.adler=b.check=0,b.mode=12;break;case 10:for(;q<32;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}M.adler=b.check=v(Y),q=Y=0,b.mode=11;case 11:if(b.havedict===0)return M.next_out=j,M.avail_out=le,M.next_in=H,M.avail_in=K,b.hold=Y,b.bits=q,2;M.adler=b.check=1,b.mode=12;case 12:if(O===5||O===6)break e;case 13:if(b.last){Y>>>=7&q,q-=7&q,b.mode=27;break}for(;q<3;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}switch(b.last=1&Y,q-=1,3&(Y>>>=1)){case 0:b.mode=14;break;case 1:if(V(b),b.mode=20,O!==6)break;Y>>>=2,q-=2;break e;case 2:b.mode=17;break;case 3:M.msg="invalid block type",b.mode=30}Y>>>=2,q-=2;break;case 14:for(Y>>>=7&q,q-=7&q;q<32;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}if((65535&Y)!=(Y>>>16^65535)){M.msg="invalid stored block lengths",b.mode=30;break}if(b.length=65535&Y,q=Y=0,b.mode=15,O===6)break e;case 15:b.mode=16;case 16:if($=b.length){if(K<$&&($=K),le<$&&($=le),$===0)break e;n.arraySet(ee,z,H,$,j),K-=$,H+=$,le-=$,j+=$,b.length-=$;break}b.mode=12;break;case 17:for(;q<14;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}if(b.nlen=257+(31&Y),Y>>>=5,q-=5,b.ndist=1+(31&Y),Y>>>=5,q-=5,b.ncode=4+(15&Y),Y>>>=4,q-=4,286<b.nlen||30<b.ndist){M.msg="too many length or distance symbols",b.mode=30;break}b.have=0,b.mode=18;case 18:for(;b.have<b.ncode;){for(;q<3;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}b.lens[ge[b.have++]]=7&Y,Y>>>=3,q-=3}for(;b.have<19;)b.lens[ge[b.have++]]=0;if(b.lencode=b.lendyn,b.lenbits=7,ie={bits:b.lenbits},pe=l(0,b.lens,0,19,b.lencode,0,b.work,ie),b.lenbits=ie.bits,pe){M.msg="invalid code lengths set",b.mode=30;break}b.have=0,b.mode=19;case 19:for(;b.have<b.nlen+b.ndist;){for(;fe=(k=b.lencode[Y&(1<<b.lenbits)-1])>>>16&255,Ce=65535&k,!((oe=k>>>24)<=q);){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}if(Ce<16)Y>>>=oe,q-=oe,b.lens[b.have++]=Ce;else{if(Ce===16){for(w=oe+2;q<w;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}if(Y>>>=oe,q-=oe,b.have===0){M.msg="invalid bit length repeat",b.mode=30;break}E=b.lens[b.have-1],$=3+(3&Y),Y>>>=2,q-=2}else if(Ce===17){for(w=oe+3;q<w;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}q-=oe,E=0,$=3+(7&(Y>>>=oe)),Y>>>=3,q-=3}else{for(w=oe+7;q<w;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}q-=oe,E=0,$=11+(127&(Y>>>=oe)),Y>>>=7,q-=7}if(b.have+$>b.nlen+b.ndist){M.msg="invalid bit length repeat",b.mode=30;break}for(;$--;)b.lens[b.have++]=E}}if(b.mode===30)break;if(b.lens[256]===0){M.msg="invalid code -- missing end-of-block",b.mode=30;break}if(b.lenbits=9,ie={bits:b.lenbits},pe=l(h,b.lens,0,b.nlen,b.lencode,0,b.work,ie),b.lenbits=ie.bits,pe){M.msg="invalid literal/lengths set",b.mode=30;break}if(b.distbits=6,b.distcode=b.distdyn,ie={bits:b.distbits},pe=l(c,b.lens,b.nlen,b.ndist,b.distcode,0,b.work,ie),b.distbits=ie.bits,pe){M.msg="invalid distances set",b.mode=30;break}if(b.mode=20,O===6)break e;case 20:b.mode=21;case 21:if(6<=K&&258<=le){M.next_out=j,M.avail_out=le,M.next_in=H,M.avail_in=K,b.hold=Y,b.bits=q,a(M,Te),j=M.next_out,ee=M.output,le=M.avail_out,H=M.next_in,z=M.input,K=M.avail_in,Y=b.hold,q=b.bits,b.mode===12&&(b.back=-1);break}for(b.back=0;fe=(k=b.lencode[Y&(1<<b.lenbits)-1])>>>16&255,Ce=65535&k,!((oe=k>>>24)<=q);){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}if(fe&&!(240&fe)){for(Ze=oe,qe=fe,ct=Ce;fe=(k=b.lencode[ct+((Y&(1<<Ze+qe)-1)>>Ze)])>>>16&255,Ce=65535&k,!(Ze+(oe=k>>>24)<=q);){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}Y>>>=Ze,q-=Ze,b.back+=Ze}if(Y>>>=oe,q-=oe,b.back+=oe,b.length=Ce,fe===0){b.mode=26;break}if(32&fe){b.back=-1,b.mode=12;break}if(64&fe){M.msg="invalid literal/length code",b.mode=30;break}b.extra=15&fe,b.mode=22;case 22:if(b.extra){for(w=b.extra;q<w;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}b.length+=Y&(1<<b.extra)-1,Y>>>=b.extra,q-=b.extra,b.back+=b.extra}b.was=b.length,b.mode=23;case 23:for(;fe=(k=b.distcode[Y&(1<<b.distbits)-1])>>>16&255,Ce=65535&k,!((oe=k>>>24)<=q);){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}if(!(240&fe)){for(Ze=oe,qe=fe,ct=Ce;fe=(k=b.distcode[ct+((Y&(1<<Ze+qe)-1)>>Ze)])>>>16&255,Ce=65535&k,!(Ze+(oe=k>>>24)<=q);){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}Y>>>=Ze,q-=Ze,b.back+=Ze}if(Y>>>=oe,q-=oe,b.back+=oe,64&fe){M.msg="invalid distance code",b.mode=30;break}b.offset=Ce,b.extra=15&fe,b.mode=24;case 24:if(b.extra){for(w=b.extra;q<w;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}b.offset+=Y&(1<<b.extra)-1,Y>>>=b.extra,q-=b.extra,b.back+=b.extra}if(b.offset>b.dmax){M.msg="invalid distance too far back",b.mode=30;break}b.mode=25;case 25:if(le===0)break e;if($=Te-le,b.offset>$){if(($=b.offset-$)>b.whave&&b.sane){M.msg="invalid distance too far back",b.mode=30;break}Ie=$>b.wnext?($-=b.wnext,b.wsize-$):b.wnext-$,$>b.length&&($=b.length),ke=b.window}else ke=ee,Ie=j-b.offset,$=b.length;for(le<$&&($=le),le-=$,b.length-=$;ee[j++]=ke[Ie++],--$;);b.length===0&&(b.mode=21);break;case 26:if(le===0)break e;ee[j++]=b.length,le--,b.mode=21;break;case 27:if(b.wrap){for(;q<32;){if(K===0)break e;K--,Y|=z[H++]<<q,q+=8}if(Te-=le,M.total_out+=Te,b.total+=Te,Te&&(M.adler=b.check=b.flags?s(b.check,ee,Te,j-Te):r(b.check,ee,Te,j-Te)),Te=le,(b.flags?Y:v(Y))!==b.check){M.msg="incorrect data check",b.mode=30;break}q=Y=0}b.mode=28;case 28:if(b.wrap&&b.flags){for(;q<32;){if(K===0)break e;K--,Y+=z[H++]<<q,q+=8}if(Y!==(4294967295&b.total)){M.msg="incorrect length check",b.mode=30;break}q=Y=0}b.mode=29;case 29:pe=1;break e;case 30:pe=-3;break e;case 31:return-4;case 32:default:return u}return M.next_out=j,M.avail_out=le,M.next_in=H,M.avail_in=K,b.hold=Y,b.bits=q,(b.wsize||Te!==M.avail_out&&b.mode<30&&(b.mode<27||O!==4))&&D(M,M.output,M.next_out,Te-M.avail_out)?(b.mode=31,-4):(Ae-=M.avail_in,Te-=M.avail_out,M.total_in+=Ae,M.total_out+=Te,b.total+=Te,b.wrap&&Te&&(M.adler=b.check=b.flags?s(b.check,ee,Te,M.next_out-Te):r(b.check,ee,Te,M.next_out-Te)),M.data_type=b.bits+(b.last?64:0)+(b.mode===12?128:0)+(b.mode===20||b.mode===15?256:0),(Ae==0&&Te===0||O===4)&&pe===p&&(pe=-5),pe)},t.inflateEnd=function(M){if(!M||!M.state)return u;var O=M.state;return O.window&&(O.window=null),M.state=null,p},t.inflateGetHeader=function(M,O){var b;return M&&M.state&&2&(b=M.state).wrap?((b.head=O).done=!1,p):u},t.inflateSetDictionary=function(M,O){var b,z=O.length;return M&&M.state?(b=M.state).wrap!==0&&b.mode!==11?u:b.mode===11&&r(1,O,z,0)!==b.check?-3:D(M,O,z,z)?(b.mode=31,-4):(b.havedict=1,p):u},t.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(i,e,t){"use strict";var n=i("../utils/common"),r=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],s=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],a=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],l=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];e.exports=function(h,c,p,u,m,f,_,v){var x,g,C,A,T,R,I,F,V,D=v.bits,M=0,O=0,b=0,z=0,ee=0,H=0,j=0,K=0,le=0,Y=0,q=null,Ae=0,Te=new n.Buf16(16),$=new n.Buf16(16),Ie=null,ke=0;for(M=0;M<=15;M++)Te[M]=0;for(O=0;O<u;O++)Te[c[p+O]]++;for(ee=D,z=15;1<=z&&Te[z]===0;z--);if(z<ee&&(ee=z),z===0)return m[f++]=20971520,m[f++]=20971520,v.bits=1,0;for(b=1;b<z&&Te[b]===0;b++);for(ee<b&&(ee=b),M=K=1;M<=15;M++)if(K<<=1,(K-=Te[M])<0)return-1;if(0<K&&(h===0||z!==1))return-1;for($[1]=0,M=1;M<15;M++)$[M+1]=$[M]+Te[M];for(O=0;O<u;O++)c[p+O]!==0&&(_[$[c[p+O]]++]=O);if(R=h===0?(q=Ie=_,19):h===1?(q=r,Ae-=257,Ie=s,ke-=257,256):(q=a,Ie=l,-1),M=b,T=f,j=O=Y=0,C=-1,A=(le=1<<(H=ee))-1,h===1&&852<le||h===2&&592<le)return 1;for(;;){for(I=M-j,V=_[O]<R?(F=0,_[O]):_[O]>R?(F=Ie[ke+_[O]],q[Ae+_[O]]):(F=96,0),x=1<<M-j,b=g=1<<H;m[T+(Y>>j)+(g-=x)]=I<<24|F<<16|V|0,g!==0;);for(x=1<<M-1;Y&x;)x>>=1;if(x!==0?(Y&=x-1,Y+=x):Y=0,O++,--Te[M]==0){if(M===z)break;M=c[p+_[O]]}if(ee<M&&(Y&A)!==C){for(j===0&&(j=ee),T+=b,K=1<<(H=M-j);H+j<z&&!((K-=Te[H+j])<=0);)H++,K<<=1;if(le+=1<<H,h===1&&852<le||h===2&&592<le)return 1;m[C=Y&A]=ee<<24|H<<16|T-f|0}}return Y!==0&&(m[T+Y]=M-j<<24|64<<16|0),v.bits=ee,0}},{"../utils/common":41}],51:[function(i,e,t){"use strict";e.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(i,e,t){"use strict";var n=i("../utils/common"),r=0,s=1;function a(k){for(var Z=k.length;0<=--Z;)k[Z]=0}var l=0,h=29,c=256,p=c+1+h,u=30,m=19,f=2*p+1,_=15,v=16,x=7,g=256,C=16,A=17,T=18,R=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],I=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],F=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],V=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],D=new Array(2*(p+2));a(D);var M=new Array(2*u);a(M);var O=new Array(512);a(O);var b=new Array(256);a(b);var z=new Array(h);a(z);var ee,H,j,K=new Array(u);function le(k,Z,ge,ce,se){this.static_tree=k,this.extra_bits=Z,this.extra_base=ge,this.elems=ce,this.max_length=se,this.has_stree=k&&k.length}function Y(k,Z){this.dyn_tree=k,this.max_code=0,this.stat_desc=Z}function q(k){return k<256?O[k]:O[256+(k>>>7)]}function Ae(k,Z){k.pending_buf[k.pending++]=255&Z,k.pending_buf[k.pending++]=Z>>>8&255}function Te(k,Z,ge){k.bi_valid>v-ge?(k.bi_buf|=Z<<k.bi_valid&65535,Ae(k,k.bi_buf),k.bi_buf=Z>>v-k.bi_valid,k.bi_valid+=ge-v):(k.bi_buf|=Z<<k.bi_valid&65535,k.bi_valid+=ge)}function $(k,Z,ge){Te(k,ge[2*Z],ge[2*Z+1])}function Ie(k,Z){for(var ge=0;ge|=1&k,k>>>=1,ge<<=1,0<--Z;);return ge>>>1}function ke(k,Z,ge){var ce,se,me=new Array(_+1),Me=0;for(ce=1;ce<=_;ce++)me[ce]=Me=Me+ge[ce-1]<<1;for(se=0;se<=Z;se++){var N=k[2*se+1];N!==0&&(k[2*se]=Ie(me[N]++,N))}}function oe(k){var Z;for(Z=0;Z<p;Z++)k.dyn_ltree[2*Z]=0;for(Z=0;Z<u;Z++)k.dyn_dtree[2*Z]=0;for(Z=0;Z<m;Z++)k.bl_tree[2*Z]=0;k.dyn_ltree[2*g]=1,k.opt_len=k.static_len=0,k.last_lit=k.matches=0}function fe(k){8<k.bi_valid?Ae(k,k.bi_buf):0<k.bi_valid&&(k.pending_buf[k.pending++]=k.bi_buf),k.bi_buf=0,k.bi_valid=0}function Ce(k,Z,ge,ce){var se=2*Z,me=2*ge;return k[se]<k[me]||k[se]===k[me]&&ce[Z]<=ce[ge]}function Ze(k,Z,ge){for(var ce=k.heap[ge],se=ge<<1;se<=k.heap_len&&(se<k.heap_len&&Ce(Z,k.heap[se+1],k.heap[se],k.depth)&&se++,!Ce(Z,ce,k.heap[se],k.depth));)k.heap[ge]=k.heap[se],ge=se,se<<=1;k.heap[ge]=ce}function qe(k,Z,ge){var ce,se,me,Me,N=0;if(k.last_lit!==0)for(;ce=k.pending_buf[k.d_buf+2*N]<<8|k.pending_buf[k.d_buf+2*N+1],se=k.pending_buf[k.l_buf+N],N++,ce===0?$(k,se,Z):($(k,(me=b[se])+c+1,Z),(Me=R[me])!==0&&Te(k,se-=z[me],Me),$(k,me=q(--ce),ge),(Me=I[me])!==0&&Te(k,ce-=K[me],Me)),N<k.last_lit;);$(k,g,Z)}function ct(k,Z){var ge,ce,se,me=Z.dyn_tree,Me=Z.stat_desc.static_tree,N=Z.stat_desc.has_stree,P=Z.stat_desc.elems,re=-1;for(k.heap_len=0,k.heap_max=f,ge=0;ge<P;ge++)me[2*ge]!==0?(k.heap[++k.heap_len]=re=ge,k.depth[ge]=0):me[2*ge+1]=0;for(;k.heap_len<2;)me[2*(se=k.heap[++k.heap_len]=re<2?++re:0)]=1,k.depth[se]=0,k.opt_len--,N&&(k.static_len-=Me[2*se+1]);for(Z.max_code=re,ge=k.heap_len>>1;1<=ge;ge--)Ze(k,me,ge);for(se=P;ge=k.heap[1],k.heap[1]=k.heap[k.heap_len--],Ze(k,me,1),ce=k.heap[1],k.heap[--k.heap_max]=ge,k.heap[--k.heap_max]=ce,me[2*se]=me[2*ge]+me[2*ce],k.depth[se]=(k.depth[ge]>=k.depth[ce]?k.depth[ge]:k.depth[ce])+1,me[2*ge+1]=me[2*ce+1]=se,k.heap[1]=se++,Ze(k,me,1),2<=k.heap_len;);k.heap[--k.heap_max]=k.heap[1],function(xe,we){var ue,Be,Ge,$e,rt,be,Ue=we.dyn_tree,pt=we.max_code,lt=we.stat_desc.static_tree,Je=we.stat_desc.has_stree,ft=we.stat_desc.extra_bits,J=we.stat_desc.extra_base,ze=we.stat_desc.max_length,Oe=0;for($e=0;$e<=_;$e++)xe.bl_count[$e]=0;for(Ue[2*xe.heap[xe.heap_max]+1]=0,ue=xe.heap_max+1;ue<f;ue++)ze<($e=Ue[2*Ue[2*(Be=xe.heap[ue])+1]+1]+1)&&($e=ze,Oe++),Ue[2*Be+1]=$e,pt<Be||(xe.bl_count[$e]++,rt=0,J<=Be&&(rt=ft[Be-J]),be=Ue[2*Be],xe.opt_len+=be*($e+rt),Je&&(xe.static_len+=be*(lt[2*Be+1]+rt)));if(Oe!==0){do{for($e=ze-1;xe.bl_count[$e]===0;)$e--;xe.bl_count[$e]--,xe.bl_count[$e+1]+=2,xe.bl_count[ze]--,Oe-=2}while(0<Oe);for($e=ze;$e!==0;$e--)for(Be=xe.bl_count[$e];Be!==0;)pt<(Ge=xe.heap[--ue])||(Ue[2*Ge+1]!==$e&&(xe.opt_len+=($e-Ue[2*Ge+1])*Ue[2*Ge],Ue[2*Ge+1]=$e),Be--)}}(k,Z),ke(me,re,k.bl_count)}function E(k,Z,ge){var ce,se,me=-1,Me=Z[1],N=0,P=7,re=4;for(Me===0&&(P=138,re=3),Z[2*(ge+1)+1]=65535,ce=0;ce<=ge;ce++)se=Me,Me=Z[2*(ce+1)+1],++N<P&&se===Me||(N<re?k.bl_tree[2*se]+=N:se!==0?(se!==me&&k.bl_tree[2*se]++,k.bl_tree[2*C]++):N<=10?k.bl_tree[2*A]++:k.bl_tree[2*T]++,me=se,re=(N=0)===Me?(P=138,3):se===Me?(P=6,3):(P=7,4))}function pe(k,Z,ge){var ce,se,me=-1,Me=Z[1],N=0,P=7,re=4;for(Me===0&&(P=138,re=3),ce=0;ce<=ge;ce++)if(se=Me,Me=Z[2*(ce+1)+1],!(++N<P&&se===Me)){if(N<re)for(;$(k,se,k.bl_tree),--N!=0;);else se!==0?(se!==me&&($(k,se,k.bl_tree),N--),$(k,C,k.bl_tree),Te(k,N-3,2)):N<=10?($(k,A,k.bl_tree),Te(k,N-3,3)):($(k,T,k.bl_tree),Te(k,N-11,7));me=se,re=(N=0)===Me?(P=138,3):se===Me?(P=6,3):(P=7,4)}}a(K);var ie=!1;function w(k,Z,ge,ce){Te(k,(l<<1)+(ce?1:0),3),function(se,me,Me,N){fe(se),N&&(Ae(se,Me),Ae(se,~Me)),n.arraySet(se.pending_buf,se.window,me,Me,se.pending),se.pending+=Me}(k,Z,ge,!0)}t._tr_init=function(k){ie||(function(){var Z,ge,ce,se,me,Me=new Array(_+1);for(se=ce=0;se<h-1;se++)for(z[se]=ce,Z=0;Z<1<<R[se];Z++)b[ce++]=se;for(b[ce-1]=se,se=me=0;se<16;se++)for(K[se]=me,Z=0;Z<1<<I[se];Z++)O[me++]=se;for(me>>=7;se<u;se++)for(K[se]=me<<7,Z=0;Z<1<<I[se]-7;Z++)O[256+me++]=se;for(ge=0;ge<=_;ge++)Me[ge]=0;for(Z=0;Z<=143;)D[2*Z+1]=8,Z++,Me[8]++;for(;Z<=255;)D[2*Z+1]=9,Z++,Me[9]++;for(;Z<=279;)D[2*Z+1]=7,Z++,Me[7]++;for(;Z<=287;)D[2*Z+1]=8,Z++,Me[8]++;for(ke(D,p+1,Me),Z=0;Z<u;Z++)M[2*Z+1]=5,M[2*Z]=Ie(Z,5);ee=new le(D,R,c+1,p,_),H=new le(M,I,0,u,_),j=new le(new Array(0),F,0,m,x)}(),ie=!0),k.l_desc=new Y(k.dyn_ltree,ee),k.d_desc=new Y(k.dyn_dtree,H),k.bl_desc=new Y(k.bl_tree,j),k.bi_buf=0,k.bi_valid=0,oe(k)},t._tr_stored_block=w,t._tr_flush_block=function(k,Z,ge,ce){var se,me,Me=0;0<k.level?(k.strm.data_type===2&&(k.strm.data_type=function(N){var P,re=4093624447;for(P=0;P<=31;P++,re>>>=1)if(1&re&&N.dyn_ltree[2*P]!==0)return r;if(N.dyn_ltree[18]!==0||N.dyn_ltree[20]!==0||N.dyn_ltree[26]!==0)return s;for(P=32;P<c;P++)if(N.dyn_ltree[2*P]!==0)return s;return r}(k)),ct(k,k.l_desc),ct(k,k.d_desc),Me=function(N){var P;for(E(N,N.dyn_ltree,N.l_desc.max_code),E(N,N.dyn_dtree,N.d_desc.max_code),ct(N,N.bl_desc),P=m-1;3<=P&&N.bl_tree[2*V[P]+1]===0;P--);return N.opt_len+=3*(P+1)+5+5+4,P}(k),se=k.opt_len+3+7>>>3,(me=k.static_len+3+7>>>3)<=se&&(se=me)):se=me=ge+5,ge+4<=se&&Z!==-1?w(k,Z,ge,ce):k.strategy===4||me===se?(Te(k,2+(ce?1:0),3),qe(k,D,M)):(Te(k,4+(ce?1:0),3),function(N,P,re,xe){var we;for(Te(N,P-257,5),Te(N,re-1,5),Te(N,xe-4,4),we=0;we<xe;we++)Te(N,N.bl_tree[2*V[we]+1],3);pe(N,N.dyn_ltree,P-1),pe(N,N.dyn_dtree,re-1)}(k,k.l_desc.max_code+1,k.d_desc.max_code+1,Me+1),qe(k,k.dyn_ltree,k.dyn_dtree)),oe(k),ce&&fe(k)},t._tr_tally=function(k,Z,ge){return k.pending_buf[k.d_buf+2*k.last_lit]=Z>>>8&255,k.pending_buf[k.d_buf+2*k.last_lit+1]=255&Z,k.pending_buf[k.l_buf+k.last_lit]=255&ge,k.last_lit++,Z===0?k.dyn_ltree[2*ge]++:(k.matches++,Z--,k.dyn_ltree[2*(b[ge]+c+1)]++,k.dyn_dtree[2*q(Z)]++),k.last_lit===k.lit_bufsize-1},t._tr_align=function(k){Te(k,2,3),$(k,g,D),function(Z){Z.bi_valid===16?(Ae(Z,Z.bi_buf),Z.bi_buf=0,Z.bi_valid=0):8<=Z.bi_valid&&(Z.pending_buf[Z.pending++]=255&Z.bi_buf,Z.bi_buf>>=8,Z.bi_valid-=8)}(k)}},{"../utils/common":41}],53:[function(i,e,t){"use strict";e.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(i,e,t){(function(n){(function(r,s){"use strict";if(!r.setImmediate){var a,l,h,c,p=1,u={},m=!1,f=r.document,_=Object.getPrototypeOf&&Object.getPrototypeOf(r);_=_&&_.setTimeout?_:r,a={}.toString.call(r.process)==="[object process]"?function(C){process.nextTick(function(){x(C)})}:function(){if(r.postMessage&&!r.importScripts){var C=!0,A=r.onmessage;return r.onmessage=function(){C=!1},r.postMessage("","*"),r.onmessage=A,C}}()?(c="setImmediate$"+Math.random()+"$",r.addEventListener?r.addEventListener("message",g,!1):r.attachEvent("onmessage",g),function(C){r.postMessage(c+C,"*")}):r.MessageChannel?((h=new MessageChannel).port1.onmessage=function(C){x(C.data)},function(C){h.port2.postMessage(C)}):f&&"onreadystatechange"in f.createElement("script")?(l=f.documentElement,function(C){var A=f.createElement("script");A.onreadystatechange=function(){x(C),A.onreadystatechange=null,l.removeChild(A),A=null},l.appendChild(A)}):function(C){setTimeout(x,0,C)},_.setImmediate=function(C){typeof C!="function"&&(C=new Function(""+C));for(var A=new Array(arguments.length-1),T=0;T<A.length;T++)A[T]=arguments[T+1];var R={callback:C,args:A};return u[p]=R,a(p),p++},_.clearImmediate=v}function v(C){delete u[C]}function x(C){if(m)setTimeout(x,0,C);else{var A=u[C];if(A){m=!0;try{(function(T){var R=T.callback,I=T.args;switch(I.length){case 0:R();break;case 1:R(I[0]);break;case 2:R(I[0],I[1]);break;case 3:R(I[0],I[1],I[2]);break;default:R.apply(s,I)}})(A)}finally{v(C),m=!1}}}}function g(C){C.source===r&&typeof C.data=="string"&&C.data.indexOf(c)===0&&x(+C.data.slice(c.length))}})(typeof self>"u"?n===void 0?this:n:self)}).call(this,typeof window<"u"?window:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})});var z_={};Lf(z_,{default:()=>B_});var ho="181",Wi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rh=0,Ql=1,Ih=2;var ec=1,Ph=2,oi=3,Si=0,Sn=1,Rn=2,li=0,nr=1,tc=2,nc=3,ic=4,Dh=5,Bi=100,Lh=101,Fh=102,Uh=103,Nh=104,Oh=200,kh=201,Bh=202,zh=203,Oa=204,ka=205,Vh=206,Hh=207,Gh=208,Wh=209,Xh=210,qh=211,Yh=212,Zh=213,$h=214,uo=0,fo=1,po=2,ir=3,mo=4,go=5,xo=6,_o=7,rc=0,jh=1,Jh=2,Ai=0,Kh=1,Qh=2,eu=3,tu=4,nu=5,iu=6,ru=7;var sc=300,cr=301,hr=302,vo=303,yo=304,Hs=306,Ba=1e3,ri=1001,za=1002,An=1003,su=1004;var Gs=1005;var On=1006,bo=1007;var qi=1008;var ei=1009,ac=1010,oc=1011,Qr=1012,Mo=1013,Yi=1014,ci=1015,ur=1016,So=1017,wo=1018,es=1020,lc=35902,cc=35899,hc=1021,uc=1022,Wn=1023,Vr=1026,ts=1027,dc=1028,Eo=1029,Ao=1030,To=1031;var Co=1033,Ws=33776,Xs=33777,qs=33778,Ys=33779,Ro=35840,Io=35841,Po=35842,Do=35843,Lo=36196,Fo=37492,Uo=37496,No=37808,Oo=37809,ko=37810,Bo=37811,zo=37812,Vo=37813,Ho=37814,Go=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,Zo=37820,$o=37821,jo=36492,Jo=36494,Ko=36495,Qo=36283,el=36284,tl=36285,nl=36286;var vs=2300,Va=2301,Na=2302,Wl=2400,Xl=2401,ql=2402;var au=3200,ou=3201;var fc=0,lu=1,Ti="",Nn="srgb",rr="srgb-linear",ys="linear",zt="srgb";var tr=7680;var Yl=519,cu=512,hu=513,uu=514,pc=515,du=516,fu=517,pu=518,mu=519,Zl=35044;var mc="300 es",Qn=2e3,bs=2001;function gc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gu(){let i=Ms("canvas");return i.style.display="block",i}var ih={},Hr=null;function xc(...i){let e="THREE."+i.shift();Hr?Hr("log",e,...i):console.log(e,...i)}function yt(...i){let e="THREE."+i.shift();Hr?Hr("warn",e,...i):console.warn(e,...i)}function It(...i){let e="THREE."+i.shift();Hr?Hr("error",e,...i):console.error(e,...i)}function Gr(...i){let e=i.join(" ");e in ih||(ih[e]=!0,yt(...i))}function xu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=1234567,Br=Math.PI/180,Wr=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function _c(i,e){return(i%e+e)%e}function Uf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Nf(i,e,t){return i!==e?(t-i)/(e-i):0}function _s(i,e,t){return(1-t)*i+t*e}function Of(i,e,t,n){return _s(i,e,1-Math.exp(-t*n))}function kf(i,e=1){return e-Math.abs(_c(i,e*2)-e)}function Bf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Hf(i,e){return i+Math.random()*(e-i)}function Gf(i){return i*(.5-Math.random())}function Wf(i){i!==void 0&&(rh=i);let e=rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xf(i){return i*Br}function qf(i){return i*Wr}function Yf(i){return(i&i-1)===0&&i!==0}function Zf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $f(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jf(i,e,t,n,r){let s=Math.cos,a=Math.sin,l=s(t/2),h=a(t/2),c=s((e+n)/2),p=a((e+n)/2),u=s((e-n)/2),m=a((e-n)/2),f=s((n-e)/2),_=a((n-e)/2);switch(r){case"XYX":i.set(l*p,h*u,h*m,l*c);break;case"YZY":i.set(h*m,l*p,h*u,l*c);break;case"ZXZ":i.set(h*u,h*m,l*p,l*c);break;case"XZX":i.set(l*p,h*_,h*f,l*c);break;case"YXY":i.set(h*f,l*p,h*_,l*c);break;case"ZYZ":i.set(h*_,h*f,l*p,l*c);break;default:yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function kr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dr={DEG2RAD:Br,RAD2DEG:Wr,generateUUID:ns,clamp:Pt,euclideanModulo:_c,mapLinear:Uf,inverseLerp:Nf,lerp:_s,damp:Of,pingpong:kf,smoothstep:Bf,smootherstep:zf,randInt:Vf,randFloat:Hf,randFloatSpread:Gf,seededRandom:Wf,degToRad:Xf,radToDeg:qf,isPowerOfTwo:Yf,ceilPowerOfTwo:Zf,floorPowerOfTwo:$f,setQuaternionFromProperEuler:jf,normalize:bn,denormalize:kr},bt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,l){let h=n[r+0],c=n[r+1],p=n[r+2],u=n[r+3],m=s[a+0],f=s[a+1],_=s[a+2],v=s[a+3];if(l<=0){e[t+0]=h,e[t+1]=c,e[t+2]=p,e[t+3]=u;return}if(l>=1){e[t+0]=m,e[t+1]=f,e[t+2]=_,e[t+3]=v;return}if(u!==v||h!==m||c!==f||p!==_){let x=h*m+c*f+p*_+u*v;x<0&&(m=-m,f=-f,_=-_,v=-v,x=-x);let g=1-l;if(x<.9995){let C=Math.acos(x),A=Math.sin(C);g=Math.sin(g*C)/A,l=Math.sin(l*C)/A,h=h*g+m*l,c=c*g+f*l,p=p*g+_*l,u=u*g+v*l}else{h=h*g+m*l,c=c*g+f*l,p=p*g+_*l,u=u*g+v*l;let C=1/Math.sqrt(h*h+c*c+p*p+u*u);h*=C,c*=C,p*=C,u*=C}}e[t]=h,e[t+1]=c,e[t+2]=p,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let l=n[r],h=n[r+1],c=n[r+2],p=n[r+3],u=s[a],m=s[a+1],f=s[a+2],_=s[a+3];return e[t]=l*_+p*u+h*f-c*m,e[t+1]=h*_+p*m+c*u-l*f,e[t+2]=c*_+p*f+l*m-h*u,e[t+3]=p*_-l*u-h*m-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,h=Math.sin,c=l(n/2),p=l(r/2),u=l(s/2),m=h(n/2),f=h(r/2),_=h(s/2);switch(a){case"XYZ":this._x=m*p*u+c*f*_,this._y=c*f*u-m*p*_,this._z=c*p*_+m*f*u,this._w=c*p*u-m*f*_;break;case"YXZ":this._x=m*p*u+c*f*_,this._y=c*f*u-m*p*_,this._z=c*p*_-m*f*u,this._w=c*p*u+m*f*_;break;case"ZXY":this._x=m*p*u-c*f*_,this._y=c*f*u+m*p*_,this._z=c*p*_+m*f*u,this._w=c*p*u-m*f*_;break;case"ZYX":this._x=m*p*u-c*f*_,this._y=c*f*u+m*p*_,this._z=c*p*_-m*f*u,this._w=c*p*u+m*f*_;break;case"YZX":this._x=m*p*u+c*f*_,this._y=c*f*u+m*p*_,this._z=c*p*_-m*f*u,this._w=c*p*u-m*f*_;break;case"XZY":this._x=m*p*u-c*f*_,this._y=c*f*u-m*p*_,this._z=c*p*_+m*f*u,this._w=c*p*u+m*f*_;break;default:yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],l=t[5],h=t[9],c=t[2],p=t[6],u=t[10],m=n+l+u;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(p-h)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(p-h)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(h+p)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(h+p)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,l=t._x,h=t._y,c=t._z,p=t._w;return this._x=n*p+a*l+r*c-s*h,this._y=r*p+a*h+s*l-n*c,this._z=s*p+a*c+n*h-r*l,this._w=a*p-n*l-r*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,s=-s,a=-a,l=-l);let h=1-t;if(l<.9995){let c=Math.acos(l),p=Math.sin(c);h=Math.sin(h*c)/p,t=Math.sin(t*c)/p,this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,l=e.z,h=e.w,c=2*(a*r-l*n),p=2*(l*t-s*r),u=2*(s*n-a*t);return this.x=t+h*c+a*u-l*p,this.y=n+h*p+l*c-s*u,this.z=r+h*u+s*p-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,l=t.y,h=t.z;return this.x=r*h-s*l,this.y=s*a-n*h,this.z=n*l-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new Q,sh=new pn,wt=class i{constructor(e,t,n,r,s,a,l,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,h,c)}set(e,t,n,r,s,a,l,h,c){let p=this.elements;return p[0]=e,p[1]=r,p[2]=l,p[3]=t,p[4]=s,p[5]=h,p[6]=n,p[7]=a,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[3],h=n[6],c=n[1],p=n[4],u=n[7],m=n[2],f=n[5],_=n[8],v=r[0],x=r[3],g=r[6],C=r[1],A=r[4],T=r[7],R=r[2],I=r[5],F=r[8];return s[0]=a*v+l*C+h*R,s[3]=a*x+l*A+h*I,s[6]=a*g+l*T+h*F,s[1]=c*v+p*C+u*R,s[4]=c*x+p*A+u*I,s[7]=c*g+p*T+u*F,s[2]=m*v+f*C+_*R,s[5]=m*x+f*A+_*I,s[8]=m*g+f*T+_*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8];return t*a*p-t*l*c-n*s*p+n*l*h+r*s*c-r*a*h}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],u=p*a-l*c,m=l*h-p*s,f=c*s-a*h,_=t*u+n*m+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=u*v,e[1]=(r*c-p*n)*v,e[2]=(l*n-r*a)*v,e[3]=m*v,e[4]=(p*t-r*h)*v,e[5]=(r*s-l*t)*v,e[6]=f*v,e[7]=(n*h-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,l){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*a+c*l)+a+e,-r*c,r*h,-r*(-c*a+h*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(bl.makeScale(e,t)),this}rotate(e){return this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bl=new wt,ah=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jf(){let i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===zt&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(r.r=zr(r.r),r.g=zr(r.g),r.b=zr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ti?ys:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Gr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Gr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:e,whitePoint:n,transfer:ys,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var Ot=Jf();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,Ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ar===void 0&&(Ar=Ms("canvas")),Ar.width=e.width,Ar.height=e.height;let r=Ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Mi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kf=0,Xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(Ml(r[a].image)):s.push(Ml(r[a]))}else s=Ml(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(yt("Texture: Unable to serialize Texture."),{})}var Qf=0,Sl=new Q,Tn=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,r=ri,s=On,a=qi,l=Wn,h=ei,c=i.DEFAULT_ANISOTROPY,p=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=ns(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=h,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){yt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){yt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ba:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ba:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=sc;Tn.DEFAULT_ANISOTROPY=1;var Jt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,h=e.elements,c=h[0],p=h[4],u=h[8],m=h[1],f=h[5],_=h[9],v=h[2],x=h[6],g=h[10];if(Math.abs(p-m)<.01&&Math.abs(u-v)<.01&&Math.abs(_-x)<.01){if(Math.abs(p+m)<.1&&Math.abs(u+v)<.1&&Math.abs(_+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,T=(f+1)/2,R=(g+1)/2,I=(p+m)/4,F=(u+v)/4,V=(_+x)/4;return A>T&&A>R?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=I/n,s=F/n):T>R?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=I/r,s=V/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=F/s,r=V/s),this.set(n,r,s,t),this}let C=Math.sqrt((x-_)*(x-_)+(u-v)*(u-v)+(m-p)*(m-p));return Math.abs(C)<.001&&(C=1),this.x=(x-_)/C,this.y=(u-v)/C,this.z=(m-p)/C,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Tn(r);this.textures=[];let a=n.count;for(let l=0;l<a;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ss=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(s,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),pa.subVectors(this.max,fs),Tr.subVectors(e.a,fs),Cr.subVectors(e.b,fs),Rr.subVectors(e.c,fs),Li.subVectors(Cr,Tr),Fi.subVectors(Rr,Cr),Ji.subVectors(Tr,Rr);let t=[0,-Li.z,Li.y,0,-Fi.z,Fi.y,0,-Ji.z,Ji.y,Li.z,0,-Li.x,Fi.z,0,-Fi.x,Ji.z,0,-Ji.x,-Li.y,Li.x,0,-Fi.y,Fi.x,0,-Ji.y,Ji.x,0];return!wl(t,Tr,Cr,Rr,pa)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,Tr,Cr,Rr,pa))?!1:(ma.crossVectors(Li,Fi),t=[ma.x,ma.y,ma.z],wl(t,Tr,Cr,Rr,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],jn=new Q,fa=new Cn,Tr=new Q,Cr=new Q,Rr=new Q,Li=new Q,Fi=new Q,Ji=new Q,fs=new Q,pa=new Q,ma=new Q,Ki=new Q;function wl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ki.fromArray(i,s);let l=r.x*Math.abs(Ki.x)+r.y*Math.abs(Ki.y)+r.z*Math.abs(Ki.z),h=e.dot(Ki),c=t.dot(Ki),p=n.dot(Ki);if(Math.max(-Math.max(h,c,p),Math.min(h,c,p))>l)return!1}return!0}var ep=new Cn,ps=new Q,El=new Q,sr=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ep.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ps,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(El.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(El)),this.expandByPoint(ps.copy(e.center).sub(El))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xi=new Q,Al=new Q,ga=new Q,Ui=new Q,Tl=new Q,xa=new Q,Cl=new Q,zi=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Al.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(Al);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ga),l=Ui.dot(this.direction),h=-Ui.dot(ga),c=Ui.lengthSq(),p=Math.abs(1-a*a),u,m,f,_;if(p>0)if(u=a*h-l,m=a*l-h,_=s*p,u>=0)if(m>=-_)if(m<=_){let v=1/p;u*=v,m*=v,f=u*(u+a*m+2*l)+m*(a*u+m+2*h)+c}else m=s,u=Math.max(0,-(a*m+l)),f=-u*u+m*(m+2*h)+c;else m=-s,u=Math.max(0,-(a*m+l)),f=-u*u+m*(m+2*h)+c;else m<=-_?(u=Math.max(0,-(-a*s+l)),m=u>0?-s:Math.min(Math.max(-s,-h),s),f=-u*u+m*(m+2*h)+c):m<=_?(u=0,m=Math.min(Math.max(-s,-h),s),f=m*(m+2*h)+c):(u=Math.max(0,-(a*s+l)),m=u>0?s:Math.min(Math.max(-s,-h),s),f=-u*u+m*(m+2*h)+c);else m=a>0?-s:s,u=Math.max(0,-(a*m+l)),f=-u*u+m*(m+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Al).addScaledVector(ga,m),f}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),r=xi.dot(xi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,l,h,c=1/this.direction.x,p=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),p>=0?(s=(e.min.y-m.y)*p,a=(e.max.y-m.y)*p):(s=(e.max.y-m.y)*p,a=(e.min.y-m.y)*p),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(l=(e.min.z-m.z)*u,h=(e.max.z-m.z)*u):(l=(e.max.z-m.z)*u,h=(e.min.z-m.z)*u),n>h||l>r)||((l>n||n!==n)&&(n=l),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,r,s){Tl.subVectors(t,e),xa.subVectors(n,e),Cl.crossVectors(Tl,xa);let a=this.direction.dot(Cl),l;if(a>0){if(r)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Ui.subVectors(this.origin,e);let h=l*this.direction.dot(xa.crossVectors(Ui,xa));if(h<0)return null;let c=l*this.direction.dot(Tl.cross(Ui));if(c<0||h+c>a)return null;let p=-l*Ui.dot(Cl);return p<0?null:this.at(p/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class i{constructor(e,t,n,r,s,a,l,h,c,p,u,m,f,_,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,h,c,p,u,m,f,_,v,x)}set(e,t,n,r,s,a,l,h,c,p,u,m,f,_,v,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=l,g[13]=h,g[2]=c,g[6]=p,g[10]=u,g[14]=m,g[3]=f,g[7]=_,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ir.setFromMatrixColumn(e,0).length(),s=1/Ir.setFromMatrixColumn(e,1).length(),a=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(r),c=Math.sin(r),p=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let m=a*p,f=a*u,_=l*p,v=l*u;t[0]=h*p,t[4]=-h*u,t[8]=c,t[1]=f+_*c,t[5]=m-v*c,t[9]=-l*h,t[2]=v-m*c,t[6]=_+f*c,t[10]=a*h}else if(e.order==="YXZ"){let m=h*p,f=h*u,_=c*p,v=c*u;t[0]=m+v*l,t[4]=_*l-f,t[8]=a*c,t[1]=a*u,t[5]=a*p,t[9]=-l,t[2]=f*l-_,t[6]=v+m*l,t[10]=a*h}else if(e.order==="ZXY"){let m=h*p,f=h*u,_=c*p,v=c*u;t[0]=m-v*l,t[4]=-a*u,t[8]=_+f*l,t[1]=f+_*l,t[5]=a*p,t[9]=v-m*l,t[2]=-a*c,t[6]=l,t[10]=a*h}else if(e.order==="ZYX"){let m=a*p,f=a*u,_=l*p,v=l*u;t[0]=h*p,t[4]=_*c-f,t[8]=m*c+v,t[1]=h*u,t[5]=v*c+m,t[9]=f*c-_,t[2]=-c,t[6]=l*h,t[10]=a*h}else if(e.order==="YZX"){let m=a*h,f=a*c,_=l*h,v=l*c;t[0]=h*p,t[4]=v-m*u,t[8]=_*u+f,t[1]=u,t[5]=a*p,t[9]=-l*p,t[2]=-c*p,t[6]=f*u+_,t[10]=m-v*u}else if(e.order==="XZY"){let m=a*h,f=a*c,_=l*h,v=l*c;t[0]=h*p,t[4]=-u,t[8]=c*p,t[1]=m*u+v,t[5]=a*p,t[9]=f*u-_,t[2]=_*u-f,t[6]=l*p,t[10]=v*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tp,e,np)}lookAt(e,t,n){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ni.crossVectors(n,Fn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ni.crossVectors(n,Fn)),Ni.normalize(),_a.crossVectors(Fn,Ni),r[0]=Ni.x,r[4]=_a.x,r[8]=Fn.x,r[1]=Ni.y,r[5]=_a.y,r[9]=Fn.y,r[2]=Ni.z,r[6]=_a.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[4],h=n[8],c=n[12],p=n[1],u=n[5],m=n[9],f=n[13],_=n[2],v=n[6],x=n[10],g=n[14],C=n[3],A=n[7],T=n[11],R=n[15],I=r[0],F=r[4],V=r[8],D=r[12],M=r[1],O=r[5],b=r[9],z=r[13],ee=r[2],H=r[6],j=r[10],K=r[14],le=r[3],Y=r[7],q=r[11],Ae=r[15];return s[0]=a*I+l*M+h*ee+c*le,s[4]=a*F+l*O+h*H+c*Y,s[8]=a*V+l*b+h*j+c*q,s[12]=a*D+l*z+h*K+c*Ae,s[1]=p*I+u*M+m*ee+f*le,s[5]=p*F+u*O+m*H+f*Y,s[9]=p*V+u*b+m*j+f*q,s[13]=p*D+u*z+m*K+f*Ae,s[2]=_*I+v*M+x*ee+g*le,s[6]=_*F+v*O+x*H+g*Y,s[10]=_*V+v*b+x*j+g*q,s[14]=_*D+v*z+x*K+g*Ae,s[3]=C*I+A*M+T*ee+R*le,s[7]=C*F+A*O+T*H+R*Y,s[11]=C*V+A*b+T*j+R*q,s[15]=C*D+A*z+T*K+R*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],l=e[5],h=e[9],c=e[13],p=e[2],u=e[6],m=e[10],f=e[14],_=e[3],v=e[7],x=e[11],g=e[15];return _*(+s*h*u-r*c*u-s*l*m+n*c*m+r*l*f-n*h*f)+v*(+t*h*f-t*c*m+s*a*m-r*a*f+r*c*p-s*h*p)+x*(+t*c*u-t*l*f-s*a*u+n*a*f+s*l*p-n*c*p)+g*(-r*l*p-t*h*u+t*l*m+r*a*u-n*a*m+n*h*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],u=e[9],m=e[10],f=e[11],_=e[12],v=e[13],x=e[14],g=e[15],C=u*x*c-v*m*c+v*h*f-l*x*f-u*h*g+l*m*g,A=_*m*c-p*x*c-_*h*f+a*x*f+p*h*g-a*m*g,T=p*v*c-_*u*c+_*l*f-a*v*f-p*l*g+a*u*g,R=_*u*h-p*v*h-_*l*m+a*v*m+p*l*x-a*u*x,I=t*C+n*A+r*T+s*R;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return e[0]=C*F,e[1]=(v*m*s-u*x*s-v*r*f+n*x*f+u*r*g-n*m*g)*F,e[2]=(l*x*s-v*h*s+v*r*c-n*x*c-l*r*g+n*h*g)*F,e[3]=(u*h*s-l*m*s-u*r*c+n*m*c+l*r*f-n*h*f)*F,e[4]=A*F,e[5]=(p*x*s-_*m*s+_*r*f-t*x*f-p*r*g+t*m*g)*F,e[6]=(_*h*s-a*x*s-_*r*c+t*x*c+a*r*g-t*h*g)*F,e[7]=(a*m*s-p*h*s+p*r*c-t*m*c-a*r*f+t*h*f)*F,e[8]=T*F,e[9]=(_*u*s-p*v*s-_*n*f+t*v*f+p*n*g-t*u*g)*F,e[10]=(a*v*s-_*l*s+_*n*c-t*v*c-a*n*g+t*l*g)*F,e[11]=(p*l*s-a*u*s-p*n*c+t*u*c+a*n*f-t*l*f)*F,e[12]=R*F,e[13]=(p*v*r-_*u*r+_*n*m-t*v*m-p*n*x+t*u*x)*F,e[14]=(_*l*r-a*v*r-_*n*h+t*v*h+a*n*x-t*l*x)*F,e[15]=(a*u*r-p*l*r+p*n*h-t*u*h-a*n*m+t*l*m)*F,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,l=e.y,h=e.z,c=s*a,p=s*l;return this.set(c*a+n,c*l-r*h,c*h+r*l,0,c*l+r*h,p*l+n,p*h-r*a,0,c*h-r*l,p*h+r*a,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,l=t._z,h=t._w,c=s+s,p=a+a,u=l+l,m=s*c,f=s*p,_=s*u,v=a*p,x=a*u,g=l*u,C=h*c,A=h*p,T=h*u,R=n.x,I=n.y,F=n.z;return r[0]=(1-(v+g))*R,r[1]=(f+T)*R,r[2]=(_-A)*R,r[3]=0,r[4]=(f-T)*I,r[5]=(1-(m+g))*I,r[6]=(x+C)*I,r[7]=0,r[8]=(_+A)*F,r[9]=(x-C)*F,r[10]=(1-(m+v))*F,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ir.set(r[0],r[1],r[2]).length(),a=Ir.set(r[4],r[5],r[6]).length(),l=Ir.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);let c=1/s,p=1/a,u=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=p,Jn.elements[5]*=p,Jn.elements[6]*=p,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),n.x=s,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,a,l=Qn,h=!1){let c=this.elements,p=2*s/(t-e),u=2*s/(n-r),m=(t+e)/(t-e),f=(n+r)/(n-r),_,v;if(h)_=s/(a-s),v=a*s/(a-s);else if(l===Qn)_=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(l===bs)_=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=p,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,l=Qn,h=!1){let c=this.elements,p=2/(t-e),u=2/(n-r),m=-(t+e)/(t-e),f=-(n+r)/(n-r),_,v;if(h)_=1/(a-s),v=a/(a-s);else if(l===Qn)_=-2/(a-s),v=-(a+s)/(a-s);else if(l===bs)_=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=p,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ir=new Q,Jn=new Gt,tp=new Q(0,0,0),np=new Q(1,1,1),Ni=new Q,_a=new Q,Fn=new Q,lh=new Gt,ch=new pn,kn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],l=r[8],h=r[1],c=r[5],p=r[9],u=r[2],m=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-p,f),this._y=0);break;default:yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ip=0,hh=new Q,Pr=new pn,_i=new Gt,va=new Q,ms=new Q,rp=new Q,sp=new pn,uh=new Q(1,0,0),dh=new Q(0,1,0),fh=new Q(0,0,1),ph={type:"added"},ap={type:"removed"},Dr={type:"childadded",child:null},Rl={type:"childremoved",child:null},mn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Q,t=new kn,n=new pn,r=new Q(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Gt},normalMatrix:{value:new wt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(uh,e)}rotateY(e){return this.rotateOnAxis(dh,e)}rotateZ(e){return this.rotateOnAxis(fh,e)}translateOnAxis(e,t){return hh.copy(e).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uh,e)}translateY(e){return this.translateOnAxis(dh,e)}translateZ(e){return this.translateOnAxis(fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(ms,va,this.up):_i.lookAt(va,ms,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),Pr.setFromRotationMatrix(_i),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(It("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ph),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ap),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ph),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let c=0,p=h.length;c<p;c++){let u=h[c];s(e.shapes,u)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,c=this.material.length;h<c;h++)l.push(s(e.materials,this.material[h]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];r.animations.push(s(e.animations,h))}}if(t){let l=a(e.geometries),h=a(e.materials),c=a(e.textures),p=a(e.images),u=a(e.shapes),m=a(e.skeletons),f=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(l){let h=[];for(let c in l){let p=l[c];delete p.metadata,h.push(p)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};mn.DEFAULT_UP=new Q(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new Q,vi=new Q,Il=new Q,yi=new Q,Lr=new Q,Fr=new Q,mh=new Q,Pl=new Q,Dl=new Q,Ll=new Q,Fl=new Jt,Ul=new Jt,Nl=new Jt,bi=class i{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Kn.subVectors(e,t),r.cross(Kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Kn.subVectors(r,t),vi.subVectors(n,t),Il.subVectors(e,t);let a=Kn.dot(Kn),l=Kn.dot(vi),h=Kn.dot(Il),c=vi.dot(vi),p=vi.dot(Il),u=a*c-l*l;if(u===0)return s.set(0,0,0),null;let m=1/u,f=(c*h-l*p)*m,_=(a*p-l*h)*m;return s.set(1-f-_,_,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,r,s,a,l,h){return this.getBarycoord(e,t,n,r,yi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,yi.x),h.addScaledVector(a,yi.y),h.addScaledVector(l,yi.z),h)}static getInterpolatedAttribute(e,t,n,r,s,a){return Fl.setScalar(0),Ul.setScalar(0),Nl.setScalar(0),Fl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fl,s.x),a.addScaledVector(Ul,s.y),a.addScaledVector(Nl,s.z),a}static isFrontFacing(e,t,n,r){return Kn.subVectors(n,t),vi.subVectors(e,t),Kn.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Kn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,l;Lr.subVectors(r,n),Fr.subVectors(s,n),Pl.subVectors(e,n);let h=Lr.dot(Pl),c=Fr.dot(Pl);if(h<=0&&c<=0)return t.copy(n);Dl.subVectors(e,r);let p=Lr.dot(Dl),u=Fr.dot(Dl);if(p>=0&&u<=p)return t.copy(r);let m=h*u-p*c;if(m<=0&&h>=0&&p<=0)return a=h/(h-p),t.copy(n).addScaledVector(Lr,a);Ll.subVectors(e,s);let f=Lr.dot(Ll),_=Fr.dot(Ll);if(_>=0&&f<=_)return t.copy(s);let v=f*c-h*_;if(v<=0&&c>=0&&_<=0)return l=c/(c-_),t.copy(n).addScaledVector(Fr,l);let x=p*_-f*u;if(x<=0&&u-p>=0&&f-_>=0)return mh.subVectors(s,r),l=(u-p)/(u-p+(f-_)),t.copy(r).addScaledVector(mh,l);let g=1/(x+v+m);return a=v*g,l=m*g,t.copy(n).addScaledVector(Lr,a).addScaledVector(Fr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var At=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ot.workingColorSpace){if(e=_c(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ol(a,s,e+1/3),this.g=Ol(a,s,e),this.b=Ol(a,s,e-1/3)}return Ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Nn){function n(s){s!==void 0&&parseFloat(s)<1&&yt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:yt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);yt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=_u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):yt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return Ot.workingToColorSpace(_n.copy(this),e),Math.round(Pt(_n.r*255,0,255))*65536+Math.round(Pt(_n.g*255,0,255))*256+Math.round(Pt(_n.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,s=_n.b,a=Math.max(n,r,s),l=Math.min(n,r,s),h,c,p=(l+a)/2;if(l===a)h=0,c=0;else{let u=a-l;switch(c=p<=.5?u/(a+l):u/(2-a-l),a){case n:h=(r-s)/u+(r<s?6:0);break;case r:h=(s-n)/u+2;break;case s:h=(n-r)/u+4;break}h/=6}return e.h=h,e.s=c,e.l=p,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Nn){Ot.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(ya);let n=_s(Oi.h,ya.h,t),r=_s(Oi.s,ya.s,t),s=_s(Oi.l,ya.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new At;At.NAMES=_u;var op=0,wi=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=nr,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=ka,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){yt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){yt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let l in s){let h=s[l];delete h.metadata,a.push(h)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ei=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new Q,ba=new bt,lp=0,Mn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kr(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kr(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kr(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),r=bn(r,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zl&&(e.usage=this.usage),e}};var ws=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Es=class extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vt=class extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},cp=0,Vn=new Gt,kl=new mn,Ur=new Q,Un=new Cn,gs=new Cn,hn=new Q,nn=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gc(e)?Es:ws)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new wt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let l=t[s];gs.setFromBufferAttribute(l),this.morphTargetsRelative?(hn.addVectors(Un.min,gs.min),Un.expandByPoint(hn),hn.addVectors(Un.max,gs.max),Un.expandByPoint(hn)):(Un.expandByPoint(gs.min),Un.expandByPoint(gs.max))}Un.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)hn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(hn));if(t)for(let s=0,a=t.length;s<a;s++){let l=t[s],h=this.morphTargetsRelative;for(let c=0,p=l.count;c<p;c++)hn.fromBufferAttribute(l,c),h&&(Ur.fromBufferAttribute(e,c),hn.add(Ur)),r=Math.max(r,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),l=[],h=[];for(let V=0;V<n.count;V++)l[V]=new Q,h[V]=new Q;let c=new Q,p=new Q,u=new Q,m=new bt,f=new bt,_=new bt,v=new Q,x=new Q;function g(V,D,M){c.fromBufferAttribute(n,V),p.fromBufferAttribute(n,D),u.fromBufferAttribute(n,M),m.fromBufferAttribute(s,V),f.fromBufferAttribute(s,D),_.fromBufferAttribute(s,M),p.sub(c),u.sub(c),f.sub(m),_.sub(m);let O=1/(f.x*_.y-_.x*f.y);isFinite(O)&&(v.copy(p).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(O),x.copy(u).multiplyScalar(f.x).addScaledVector(p,-_.x).multiplyScalar(O),l[V].add(v),l[D].add(v),l[M].add(v),h[V].add(x),h[D].add(x),h[M].add(x))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let V=0,D=C.length;V<D;++V){let M=C[V],O=M.start,b=M.count;for(let z=O,ee=O+b;z<ee;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let A=new Q,T=new Q,R=new Q,I=new Q;function F(V){R.fromBufferAttribute(r,V),I.copy(R);let D=l[V];A.copy(D),A.sub(R.multiplyScalar(R.dot(D))).normalize(),T.crossVectors(I,D);let O=T.dot(h[V])<0?-1:1;a.setXYZW(V,A.x,A.y,A.z,O)}for(let V=0,D=C.length;V<D;++V){let M=C[V],O=M.start,b=M.count;for(let z=O,ee=O+b;z<ee;z+=3)F(e.getX(z+0)),F(e.getX(z+1)),F(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);let r=new Q,s=new Q,a=new Q,l=new Q,h=new Q,c=new Q,p=new Q,u=new Q;if(e)for(let m=0,f=e.count;m<f;m+=3){let _=e.getX(m+0),v=e.getX(m+1),x=e.getX(m+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),p.subVectors(a,s),u.subVectors(r,s),p.cross(u),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),l.add(p),h.add(p),c.add(p),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let m=0,f=t.count;m<f;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),p.subVectors(a,s),u.subVectors(r,s),p.cross(u),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(l,h){let c=l.array,p=l.itemSize,u=l.normalized,m=new c.constructor(h.length*p),f=0,_=0;for(let v=0,x=h.length;v<x;v++){l.isInterleavedBufferAttribute?f=h[v]*l.data.stride+l.offset:f=h[v]*p;for(let g=0;g<p;g++)m[_++]=c[f++]}return new Mn(m,p,u)}if(this.index===null)return yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let l in r){let h=r[l],c=e(h,n);t.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let h=[],c=s[l];for(let p=0,u=c.length;p<u;p++){let m=c[p],f=e(m,n);h.push(f)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let r={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],p=[];for(let u=0,m=c.length;u<m;u++){let f=c[u];p.push(f.toJSON(e.data))}p.length>0&&(r[h]=p,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let p=r[c];this.setAttribute(c,p.clone(t))}let s=e.morphAttributes;for(let c in s){let p=[],u=s[c];for(let m=0,f=u.length;m<f;m++)p.push(u[m].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,p=a.length;c<p;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gh=new Gt,Qi=new zi,Ma=new sr,xh=new Q,Sa=new Q,wa=new Q,Ea=new Q,Bl=new Q,Aa=new Q,_h=new Q,Ta=new Q,gn=class extends mn{constructor(e=new nn,t=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(s&&l){Aa.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let p=l[h],u=s[h];p!==0&&(Bl.fromBufferAttribute(u,e),a?Aa.addScaledVector(Bl,p):Aa.addScaledVector(Bl.sub(t),p))}t.add(Aa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),!(Ma.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Ma,xh)===null||Qi.origin.distanceToSquared(xh)>(e.far-e.near)**2))&&(gh.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,l=s.index,h=s.attributes.position,c=s.attributes.uv,p=s.attributes.uv1,u=s.attributes.normal,m=s.groups,f=s.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,v=m.length;_<v;_++){let x=m[_],g=a[x.materialIndex],C=Math.max(x.start,f.start),A=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let T=C,R=A;T<R;T+=3){let I=l.getX(T),F=l.getX(T+1),V=l.getX(T+2);r=Ca(this,g,e,n,c,p,u,I,F,V),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let x=_,g=v;x<g;x+=3){let C=l.getX(x),A=l.getX(x+1),T=l.getX(x+2);r=Ca(this,a,e,n,c,p,u,C,A,T),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(a))for(let _=0,v=m.length;_<v;_++){let x=m[_],g=a[x.materialIndex],C=Math.max(x.start,f.start),A=Math.min(h.count,Math.min(x.start+x.count,f.start+f.count));for(let T=C,R=A;T<R;T+=3){let I=T,F=T+1,V=T+2;r=Ca(this,g,e,n,c,p,u,I,F,V),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let _=Math.max(0,f.start),v=Math.min(h.count,f.start+f.count);for(let x=_,g=v;x<g;x+=3){let C=x,A=x+1,T=x+2;r=Ca(this,a,e,n,c,p,u,C,A,T),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function hp(i,e,t,n,r,s,a,l){let h;if(e.side===Sn?h=n.intersectTriangle(a,s,r,!0,l):h=n.intersectTriangle(r,s,a,e.side===Si,l),h===null)return null;Ta.copy(l),Ta.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:i}}function Ca(i,e,t,n,r,s,a,l,h,c){i.getVertexPosition(l,Sa),i.getVertexPosition(h,wa),i.getVertexPosition(c,Ea);let p=hp(i,e,t,n,Sa,wa,Ea,_h);if(p){let u=new Q;bi.getBarycoord(_h,Sa,wa,Ea,u),r&&(p.uv=bi.getInterpolatedAttribute(r,l,h,c,u,new bt)),s&&(p.uv1=bi.getInterpolatedAttribute(s,l,h,c,u,new bt)),a&&(p.normal=bi.getInterpolatedAttribute(a,l,h,c,u,new Q),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let m={a:l,b:h,c,normal:new Q,materialIndex:0};bi.getNormal(Sa,wa,Ea,m.normal),p.face=m,p.barycoord=u}return p}var Yr=class i extends nn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let h=[],c=[],p=[],u=[],m=0,f=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(u,2));function _(v,x,g,C,A,T,R,I,F,V,D){let M=T/F,O=R/V,b=T/2,z=R/2,ee=I/2,H=F+1,j=V+1,K=0,le=0,Y=new Q;for(let q=0;q<j;q++){let Ae=q*O-z;for(let Te=0;Te<H;Te++){let $=Te*M-b;Y[v]=$*C,Y[x]=Ae*A,Y[g]=ee,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[x]=0,Y[g]=I>0?1:-1,p.push(Y.x,Y.y,Y.z),u.push(Te/F),u.push(1-q/V),K+=1}}for(let q=0;q<V;q++)for(let Ae=0;Ae<F;Ae++){let Te=m+Ae+H*q,$=m+Ae+H*(q+1),Ie=m+(Ae+1)+H*(q+1),ke=m+(Ae+1)+H*q;h.push(Te,$,ke),h.push($,Ie,ke),le+=6}l.addGroup(f,le,D),f+=le,m+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=fr(i[t]);for(let r in n)e[r]=n[r]}return e}function up(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var vu={clone:fr,merge:yn},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},As=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new Q,vh=new bt,yh=new bt,vn=class extends As{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,vh,yh),t.subVectors(yh,vh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Br*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/h,t-=a.offsetY*n/c,r*=a.width/h,n*=a.height/c}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=-90,Or=1,Xa=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(Nr,Or,e,t);r.layers=this.layers,this.add(r);let s=new vn(Nr,Or,e,t);s.layers=this.layers,this.add(s);let a=new vn(Nr,Or,e,t);a.layers=this.layers,this.add(a);let l=new vn(Nr,Or,e,t);l.layers=this.layers,this.add(l);let h=new vn(Nr,Or,e,t);h.layers=this.layers,this.add(h);let c=new vn(Nr,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,l,h]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,h,c,p]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,l),e.setRenderTarget(n,3,r),e.render(t,h),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,p),e.setRenderTarget(u,m,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ts=class extends Tn{constructor(e=[],t=cr,n,r,s,a,l,h,c,p){super(e,t,n,r,s,a,l,h,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ts(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yr(5,5,5),s=new Gn({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:li});s.uniforms.tEquirect.value=t;let a=new gn(r,s),l=t.minFilter;return t.minFilter===qi&&(t.minFilter=On),new Xa(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Hn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pp={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,l=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),g=this._getHandJoint(c,v);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let p=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=p.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&m>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return l!==null&&(l.visible=r!==null),h!==null&&(h.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Cs=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ya=class extends Tn{constructor(e=null,t=1,n=1,r,s,a,l,h,c=An,p=An,u,m){super(null,a,l,h,c,p,r,s,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zl=new Q,mp=new Q,gp=new wt,En=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=zl.subVectors(n,t).cross(mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gp.getNormalMatrix(e),r=this.coplanarPoint(zl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new sr,xp=new bt(.5,.5),Ra=new Q,$r=class{constructor(e=new En,t=new En,n=new En,r=new En,s=new En,a=new En){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let r=this.planes,s=e.elements,a=s[0],l=s[1],h=s[2],c=s[3],p=s[4],u=s[5],m=s[6],f=s[7],_=s[8],v=s[9],x=s[10],g=s[11],C=s[12],A=s[13],T=s[14],R=s[15];if(r[0].setComponents(c-a,f-p,g-_,R-C).normalize(),r[1].setComponents(c+a,f+p,g+_,R+C).normalize(),r[2].setComponents(c+l,f+u,g+v,R+A).normalize(),r[3].setComponents(c-l,f-u,g-v,R-A).normalize(),n)r[4].setComponents(h,m,x,T).normalize(),r[5].setComponents(c-h,f-m,g-x,R-T).normalize();else if(r[4].setComponents(c-h,f-m,g-x,R-T).normalize(),t===Qn)r[5].setComponents(c+h,f+m,g+x,R+T).normalize();else if(t===bs)r[5].setComponents(h,m,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=xp.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ra.x=r.normal.x>0?e.max.x:e.min.x,Ra.y=r.normal.y>0?e.max.y:e.min.y,Ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vi=class extends wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Za=new Q,$a=new Q,bh=new Gt,xs=new zi,Ia=new sr,Vl=new Q,Mh=new Q,ja=class extends mn{constructor(e=new nn,t=new Vi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Za.fromBufferAttribute(t,r-1),$a.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Za.distanceTo($a);e.setAttribute("lineDistance",new Vt(n,1))}else yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),Ia.radius+=s,e.ray.intersectsSphere(Ia)===!1)return;bh.copy(r).invert(),xs.copy(e.ray).applyMatrix4(bh);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,c=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){let f=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let v=f,x=_-1;v<x;v+=c){let g=p.getX(v),C=p.getX(v+1),A=Pa(this,e,xs,h,g,C,v);A&&t.push(A)}if(this.isLineLoop){let v=p.getX(_-1),x=p.getX(f),g=Pa(this,e,xs,h,v,x,_-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let v=f,x=_-1;v<x;v+=c){let g=Pa(this,e,xs,h,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Pa(this,e,xs,h,_-1,f,_-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Pa(i,e,t,n,r,s,a){let l=i.geometry.attributes.position;if(Za.fromBufferAttribute(l,r),$a.fromBufferAttribute(l,s),t.distanceSqToSegment(Za,$a,Vl,Mh)>n)return;Vl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vl);if(!(c<e.near||c>e.far))return{distance:c,point:Mh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Sh=new Q,wh=new Q,ar=class extends ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Sh.fromBufferAttribute(t,r),wh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Sh.distanceTo(wh);e.setAttribute("lineDistance",new Vt(n,1))}else yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rs=class extends Tn{constructor(e,t,n=Yi,r,s,a,l=An,h=An,c,p=Vr,u=1){if(p!==Vr&&p!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:u};super(m,r,s,a,l,h,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Is=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ja=class i extends nn{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:h};let c=this;r=Math.floor(r),s=Math.floor(s);let p=[],u=[],m=[],f=[],_=0,v=[],x=n/2,g=0;C(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(p),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(f,2));function C(){let T=new Q,R=new Q,I=0,F=(t-e)/n;for(let V=0;V<=s;V++){let D=[],M=V/s,O=M*(t-e)+e;for(let b=0;b<=r;b++){let z=b/r,ee=z*h+l,H=Math.sin(ee),j=Math.cos(ee);R.x=O*H,R.y=-M*n+x,R.z=O*j,u.push(R.x,R.y,R.z),T.set(H,F,j).normalize(),m.push(T.x,T.y,T.z),f.push(z,1-M),D.push(_++)}v.push(D)}for(let V=0;V<r;V++)for(let D=0;D<s;D++){let M=v[D][V],O=v[D+1][V],b=v[D+1][V+1],z=v[D][V+1];(e>0||D!==0)&&(p.push(M,O,z),I+=3),(t>0||D!==s-1)&&(p.push(O,b,z),I+=3)}c.addGroup(g,I,0),g+=I}function A(T){let R=_,I=new bt,F=new Q,V=0,D=T===!0?e:t,M=T===!0?1:-1;for(let b=1;b<=r;b++)u.push(0,x*M,0),m.push(0,M,0),f.push(.5,.5),_++;let O=_;for(let b=0;b<=r;b++){let ee=b/r*h+l,H=Math.cos(ee),j=Math.sin(ee);F.x=D*j,F.y=x*M,F.z=D*H,u.push(F.x,F.y,F.z),m.push(0,M,0),I.x=H*.5+.5,I.y=j*.5*M+.5,f.push(I.x,I.y),_++}for(let b=0;b<r;b++){let z=R+b,ee=O+b;T===!0?p.push(ee,ee+1,z):p.push(ee+1,ee,z),V+=3}c.addGroup(g,V,T===!0?1:2),g+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ps=class i extends Ja{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,l=Math.PI*2){super(0,e,t,n,r,s,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Da=new Q,La=new Q,Hl=new Q,Fa=new bi,jr=class extends nn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Br*t),a=e.getIndex(),l=e.getAttribute("position"),h=a?a.count:l.count,c=[0,0,0],p=["a","b","c"],u=new Array(3),m={},f=[];for(let _=0;_<h;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:v,b:x,c:g}=Fa;if(v.fromBufferAttribute(l,c[0]),x.fromBufferAttribute(l,c[1]),g.fromBufferAttribute(l,c[2]),Fa.getNormal(Hl),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let C=0;C<3;C++){let A=(C+1)%3,T=u[C],R=u[A],I=Fa[p[C]],F=Fa[p[A]],V=`${T}_${R}`,D=`${R}_${T}`;D in m&&m[D]?(Hl.dot(m[D].normal)<=s&&(f.push(I.x,I.y,I.z),f.push(F.x,F.y,F.z)),m[D]=null):V in m||(m[V]={index0:c[C],index1:c[A],normal:Hl.clone()})}}for(let _ in m)if(m[_]){let{index0:v,index1:x}=m[_];Da.fromBufferAttribute(l,v),La.fromBufferAttribute(l,x),f.push(Da.x,Da.y,Da.z),f.push(La.x,La.y,La.z)}this.setAttribute("position",new Vt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Ds=class i extends nn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,l=Math.floor(n),h=Math.floor(r),c=l+1,p=h+1,u=e/l,m=t/h,f=[],_=[],v=[],x=[];for(let g=0;g<p;g++){let C=g*m-a;for(let A=0;A<c;A++){let T=A*u-s;_.push(T,-C,0),v.push(0,0,1),x.push(A/l),x.push(1-g/h)}}for(let g=0;g<h;g++)for(let C=0;C<l;C++){let A=C+c*g,T=C+c*(g+1),R=C+1+c*(g+1),I=C+1+c*g;f.push(A,T,I),f.push(T,R,I)}this.setIndex(f),this.setAttribute("position",new Vt(_,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ls=class i extends nn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),c=0,p=[],u=new Q,m=new Q,f=[],_=[],v=[],x=[];for(let g=0;g<=n;g++){let C=[],A=g/n,T=0;g===0&&a===0?T=.5/t:g===n&&h===Math.PI&&(T=-.5/t);for(let R=0;R<=t;R++){let I=R/t;u.x=-e*Math.cos(r+I*s)*Math.sin(a+A*l),u.y=e*Math.cos(a+A*l),u.z=e*Math.sin(r+I*s)*Math.sin(a+A*l),_.push(u.x,u.y,u.z),m.copy(u).normalize(),v.push(m.x,m.y,m.z),x.push(I+T,1-A),C.push(c++)}p.push(C)}for(let g=0;g<n;g++)for(let C=0;C<t;C++){let A=p[g][C+1],T=p[g][C],R=p[g+1][C],I=p[g+1][C+1];(g!==0||a>0)&&f.push(A,T,I),(g!==n-1||h<Math.PI)&&f.push(T,R,I)}this.setIndex(f),this.setAttribute("position",new Vt(_,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fs=class extends wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ka=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ua(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var or=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let l=t[1];e<l&&(n=2,s=l);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eo=class extends or{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,l=r[s],h=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case Xl:s=e,l=2*t-n;break;case ql:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Xl:a=e,h=2*n-t;break;case ql:a=1,h=n+r[1]-r[0];break;default:a=e-1,h=t}let c=(n-t)*.5,p=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(h-n),this._offsetPrev=s*p,this._offsetNext=a*p}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,p=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,f=this._weightNext,_=(n-t)/(r-t),v=_*_,x=v*_,g=-m*x+2*m*v-m*_,C=(1+m)*x+(-1.5-2*m)*v+(-.5+m)*_+1,A=(-1-f)*x+(1.5+f)*v+.5*_,T=f*x-f*v;for(let R=0;R!==l;++R)s[R]=g*a[p+R]+C*a[c+R]+A*a[h+R]+T*a[u+R];return s}},to=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,p=(n-t)/(r-t),u=1-p;for(let m=0;m!==l;++m)s[m]=a[c+m]*u+a[h+m]*p;return s}},no=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ua(t,this.TimeBufferType),this.values=Ua(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ua(e.times,Array),values:Ua(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case Va:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return yt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(It("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){It("KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(a!==null&&a>h){It("KeyframeTrack: Out of order keys.",this,l,h,a),e=!1;break}a=h}if(r!==void 0&&_p(r))for(let l=0,h=r.length;l!==h;++l){let c=r[l];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Na,s=e.length-1,a=1;for(let l=1;l<s;++l){let h=!1,c=e[l],p=e[l+1];if(c!==p&&(l!==1||c!==e[0]))if(r)h=!0;else{let u=l*n,m=u-n,f=u+n;for(let _=0;_!==n;++_){let v=t[u+_];if(v!==t[m+_]||v!==t[f+_]){h=!0;break}}}if(h){if(l!==a){e[a]=e[l];let u=l*n,m=a*n;for(let f=0;f!==n;++f)t[m+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let l=s*n,h=a*n,c=0;c!==n;++c)t[h+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Va;var Hi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=vs;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};io.prototype.ValueTypeName="color";var ro=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};ro.prototype.ValueTypeName="number";var so=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-t)/(r-t),c=e*l;for(let p=c+l;c!==p;c+=4)pn.slerpFlat(s,0,a,c-l,a,c,h);return s}},Us=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}};Us.prototype.ValueTypeName="quaternion";Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=vs;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};ao.prototype.ValueTypeName="vector";var oo=class{constructor(e,t,n){let r=this,s=!1,a=0,l=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,s===!1&&r.onStart!==void 0&&r.onStart(p,a,l),s=!0},this.itemEnd=function(p){a++,r.onProgress!==void 0&&r.onProgress(p,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,u){return c.push(p,u),this},this.removeHandler=function(p){let u=c.indexOf(p);return u!==-1&&c.splice(u,2),this},this.getHandler=function(p){for(let u=0,m=c.length;u<m;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yu=new oo,lo=class{constructor(e){this.manager=e!==void 0?e:yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jr=class extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ns=class extends Jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gl=new Gt,Eh=new Q,Ah=new Q,$l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eh),Ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ah),t.updateMatrixWorld(),Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Os=class extends As{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,l=r+t,h=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,l-=p*this.view.offsetY,h=l-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jl=class extends $l{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new jl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ks=class extends Jr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var co=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var yc="\\[\\]\\.:\\/",vp=new RegExp("["+yc+"]","g"),bc="[^"+yc+"]",yp="[^"+yc.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",bc),Mp=/(WCOD+)?/.source.replace("WCOD",yp),Sp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),Ep=new RegExp("^"+bp+Mp+Sp+wp+"$"),Ap=["material","materials","bones","map"],Jl=class{constructor(e,t,n){let r=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(e){let t=Ep.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ap.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===c){c=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Jl;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G_=new Float32Array(1);var Th=new Gt,Bs=class{constructor(e,t,n=0,r=1/0){this.ray=new zi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):It("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Th.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(e,t=!0,n=[]){return Kl(e,this,n,t),n.sort(Ch),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Kl(e[r],this,n,t);return n.sort(Ch),n}};function Ch(i,e){return i.distance-e.distance}function Kl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,l=s.length;a<l;a++)Kl(s[a],e,t,!0)}}var Kr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zs=class extends ar{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new nn;r.setAttribute("position",new Vt(t,3)),r.setAttribute("color",new Vt(n,3));let s=new Vi({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,t,n){let r=new At,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(n),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};var Vs=class extends si{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){yt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Mc(i,e,t,n){let r=Tp(n);switch(t){case hc:return i*e;case dc:return i*e/r.components*r.byteLength;case Eo:return i*e/r.components*r.byteLength;case Ao:return i*e*2/r.components*r.byteLength;case To:return i*e*2/r.components*r.byteLength;case uc:return i*e*3/r.components*r.byteLength;case Wn:return i*e*4/r.components*r.byteLength;case Co:return i*e*4/r.components*r.byteLength;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:case Do:return Math.max(i,16)*Math.max(e,8)/4;case Ro:case Po:return Math.max(i,8)*Math.max(e,8)/2;case Lo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jo:case Jo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tp(i){switch(i){case ei:case ac:return{byteLength:1,components:1};case Qr:case oc:case ur:return{byteLength:2,components:1};case So:case wo:return{byteLength:2,components:4};case Yi:case Mo:case ci:return{byteLength:4,components:1};case lc:case cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ho}}));typeof window<"u"&&(window.__THREE__?yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ho);function Gu(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Cp(i){let e=new WeakMap;function t(l,h){let c=l.array,p=l.usage,u=c.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,c,p),l.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,c){let p=h.array,u=h.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,p);else{u.sort((f,_)=>f.start-_.start);let m=0;for(let f=1;f<u.length;f++){let _=u[m],v=u[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++m,u[m]=v)}u.length=m+1;for(let f=0,_=u.length;f<_;f++){let v=u[f];i.bufferSubData(c,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:s,update:a}}var Rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hp=`#ifdef USE_IRIDESCENCE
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
#endif`,Gp=`#ifdef USE_BUMPMAP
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,Qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,em=`vec3 transformedNormal = objectNormal;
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
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gm=`#ifdef USE_GRADIENTMAP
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
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ym=`uniform bool receiveShadow;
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
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Am=`PhysicalMaterial material;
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
#endif`,Tm=`uniform sampler2D dfgLUT;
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
}`,Cm=`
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`#if defined( USE_POINTS_UV )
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
#endif`,Bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jm=`#ifdef USE_NORMALMAP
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
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f0=`float getShadowMask() {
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
}`,U0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,O0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,$0=`#define NORMAL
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
}`,j0=`#define PHONG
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
}`,J0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,eg=`#define TOON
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
}`,tg=`#define TOON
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
}`,ng=`uniform float size;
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
}`,ig=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,sg=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,og=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Rp,alphahash_pars_fragment:Ip,alphamap_fragment:Pp,alphamap_pars_fragment:Dp,alphatest_fragment:Lp,alphatest_pars_fragment:Fp,aomap_fragment:Up,aomap_pars_fragment:Np,batching_pars_vertex:Op,batching_vertex:kp,begin_vertex:Bp,beginnormal_vertex:zp,bsdfs:Vp,iridescence_fragment:Hp,bumpmap_pars_fragment:Gp,clipping_planes_fragment:Wp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:qp,clipping_planes_vertex:Yp,color_fragment:Zp,color_pars_fragment:$p,color_pars_vertex:jp,color_vertex:Jp,common:Kp,cube_uv_reflection_fragment:Qp,defaultnormal_vertex:em,displacementmap_pars_vertex:tm,displacementmap_vertex:nm,emissivemap_fragment:im,emissivemap_pars_fragment:rm,colorspace_fragment:sm,colorspace_pars_fragment:am,envmap_fragment:om,envmap_common_pars_fragment:lm,envmap_pars_fragment:cm,envmap_pars_vertex:hm,envmap_physical_pars_fragment:bm,envmap_vertex:um,fog_vertex:dm,fog_pars_vertex:fm,fog_fragment:pm,fog_pars_fragment:mm,gradientmap_pars_fragment:gm,lightmap_pars_fragment:xm,lights_lambert_fragment:_m,lights_lambert_pars_fragment:vm,lights_pars_begin:ym,lights_toon_fragment:Mm,lights_toon_pars_fragment:Sm,lights_phong_fragment:wm,lights_phong_pars_fragment:Em,lights_physical_fragment:Am,lights_physical_pars_fragment:Tm,lights_fragment_begin:Cm,lights_fragment_maps:Rm,lights_fragment_end:Im,logdepthbuf_fragment:Pm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Fm,map_fragment:Um,map_pars_fragment:Nm,map_particle_fragment:Om,map_particle_pars_fragment:km,metalnessmap_fragment:Bm,metalnessmap_pars_fragment:zm,morphinstance_vertex:Vm,morphcolor_vertex:Hm,morphnormal_vertex:Gm,morphtarget_pars_vertex:Wm,morphtarget_vertex:Xm,normal_fragment_begin:qm,normal_fragment_maps:Ym,normal_pars_fragment:Zm,normal_pars_vertex:$m,normal_vertex:jm,normalmap_pars_fragment:Jm,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:Qm,clearcoat_pars_fragment:e0,iridescence_pars_fragment:t0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:r0,project_vertex:s0,dithering_fragment:a0,dithering_pars_fragment:o0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:c0,shadowmap_pars_fragment:h0,shadowmap_pars_vertex:u0,shadowmap_vertex:d0,shadowmask_pars_fragment:f0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:x0,specularmap_fragment:_0,specularmap_pars_fragment:v0,tonemapping_fragment:y0,tonemapping_pars_fragment:b0,transmission_fragment:M0,transmission_pars_fragment:S0,uv_pars_fragment:w0,uv_pars_vertex:E0,uv_vertex:A0,worldpos_vertex:T0,background_vert:C0,background_frag:R0,backgroundCube_vert:I0,backgroundCube_frag:P0,cube_vert:D0,cube_frag:L0,depth_vert:F0,depth_frag:U0,distanceRGBA_vert:N0,distanceRGBA_frag:O0,equirect_vert:k0,equirect_frag:B0,linedashed_vert:z0,linedashed_frag:V0,meshbasic_vert:H0,meshbasic_frag:G0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:q0,meshmatcap_frag:Y0,meshnormal_vert:Z0,meshnormal_frag:$0,meshphong_vert:j0,meshphong_frag:J0,meshphysical_vert:K0,meshphysical_frag:Q0,meshtoon_vert:eg,meshtoon_frag:tg,points_vert:ng,points_frag:ig,shadow_vert:rg,shadow_frag:sg,sprite_vert:ag,sprite_frag:og},nt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},hi={basic:{uniforms:yn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:yn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new At(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:yn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:yn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:yn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new At(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:yn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:yn([nt.points,nt.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:yn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:yn([nt.common,nt.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:yn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:yn([nt.sprite,nt.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:yn([nt.common,nt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:yn([nt.lights,nt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};hi.physical={uniforms:yn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var il={r:0,b:0,g:0},pr=new kn,lg=new Gt;function cg(i,e,t,n,r,s,a){let l=new At(0),h=s===!0?0:1,c,p,u=null,m=0,f=null;function _(A){let T=A.isScene===!0?A.background:null;return T&&T.isTexture&&(T=(A.backgroundBlurriness>0?t:e).get(T)),T}function v(A){let T=!1,R=_(A);R===null?g(l,h):R&&R.isColor&&(g(R,1),T=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,T){let R=_(T);R&&(R.isCubeTexture||R.mapping===Hs)?(p===void 0&&(p=new gn(new Yr(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:fr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(I,F,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),pr.copy(T.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),p.material.uniforms.envMap.value=R,p.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(pr)),p.material.toneMapped=Ot.getTransfer(R.colorSpace)!==zt,(u!==R||m!==R.version||f!==i.toneMapping)&&(p.material.needsUpdate=!0,u=R,m=R.version,f=i.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new gn(new Ds(2,2),new Gn({name:"BackgroundMaterial",uniforms:fr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(R.colorSpace)!==zt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||m!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,m=R.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function g(A,T){A.getRGB(il,vc(i)),n.buffers.color.setClear(il.r,il.g,il.b,T,a)}function C(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(A,T=1){l.set(A),h=T,g(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(A){h=A,g(l,h)},render:v,addToRenderList:x,dispose:C}}function hg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,a=!1;function l(M,O,b,z,ee){let H=!1,j=u(z,b,O);s!==j&&(s=j,c(s.object)),H=f(M,z,b,ee),H&&_(M,z,b,ee),ee!==null&&e.update(ee,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,T(M,O,b,z),ee!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function h(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function p(M){return i.deleteVertexArray(M)}function u(M,O,b){let z=b.wireframe===!0,ee=n[M.id];ee===void 0&&(ee={},n[M.id]=ee);let H=ee[O.id];H===void 0&&(H={},ee[O.id]=H);let j=H[z];return j===void 0&&(j=m(h()),H[z]=j),j}function m(M){let O=[],b=[],z=[];for(let ee=0;ee<t;ee++)O[ee]=0,b[ee]=0,z[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:b,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,O,b,z){let ee=s.attributes,H=O.attributes,j=0,K=b.getAttributes();for(let le in K)if(K[le].location>=0){let q=ee[le],Ae=H[le];if(Ae===void 0&&(le==="instanceMatrix"&&M.instanceMatrix&&(Ae=M.instanceMatrix),le==="instanceColor"&&M.instanceColor&&(Ae=M.instanceColor)),q===void 0||q.attribute!==Ae||Ae&&q.data!==Ae.data)return!0;j++}return s.attributesNum!==j||s.index!==z}function _(M,O,b,z){let ee={},H=O.attributes,j=0,K=b.getAttributes();for(let le in K)if(K[le].location>=0){let q=H[le];q===void 0&&(le==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),le==="instanceColor"&&M.instanceColor&&(q=M.instanceColor));let Ae={};Ae.attribute=q,q&&q.data&&(Ae.data=q.data),ee[le]=Ae,j++}s.attributes=ee,s.attributesNum=j,s.index=z}function v(){let M=s.newAttributes;for(let O=0,b=M.length;O<b;O++)M[O]=0}function x(M){g(M,0)}function g(M,O){let b=s.newAttributes,z=s.enabledAttributes,ee=s.attributeDivisors;b[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),ee[M]!==O&&(i.vertexAttribDivisor(M,O),ee[M]=O)}function C(){let M=s.newAttributes,O=s.enabledAttributes;for(let b=0,z=O.length;b<z;b++)O[b]!==M[b]&&(i.disableVertexAttribArray(b),O[b]=0)}function A(M,O,b,z,ee,H,j){j===!0?i.vertexAttribIPointer(M,O,b,ee,H):i.vertexAttribPointer(M,O,b,z,ee,H)}function T(M,O,b,z){v();let ee=z.attributes,H=b.getAttributes(),j=O.defaultAttributeValues;for(let K in H){let le=H[K];if(le.location>=0){let Y=ee[K];if(Y===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){let q=Y.normalized,Ae=Y.itemSize,Te=e.get(Y);if(Te===void 0)continue;let $=Te.buffer,Ie=Te.type,ke=Te.bytesPerElement,oe=Ie===i.INT||Ie===i.UNSIGNED_INT||Y.gpuType===Mo;if(Y.isInterleavedBufferAttribute){let fe=Y.data,Ce=fe.stride,Ze=Y.offset;if(fe.isInstancedInterleavedBuffer){for(let qe=0;qe<le.locationSize;qe++)g(le.location+qe,fe.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let qe=0;qe<le.locationSize;qe++)x(le.location+qe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let qe=0;qe<le.locationSize;qe++)A(le.location+qe,Ae/le.locationSize,Ie,q,Ce*ke,(Ze+Ae/le.locationSize*qe)*ke,oe)}else{if(Y.isInstancedBufferAttribute){for(let fe=0;fe<le.locationSize;fe++)g(le.location+fe,Y.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let fe=0;fe<le.locationSize;fe++)x(le.location+fe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let fe=0;fe<le.locationSize;fe++)A(le.location+fe,Ae/le.locationSize,Ie,q,Ae*ke,Ae/le.locationSize*fe*ke,oe)}}else if(j!==void 0){let q=j[K];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(le.location,q);break;case 3:i.vertexAttrib3fv(le.location,q);break;case 4:i.vertexAttrib4fv(le.location,q);break;default:i.vertexAttrib1fv(le.location,q)}}}}C()}function R(){V();for(let M in n){let O=n[M];for(let b in O){let z=O[b];for(let ee in z)p(z[ee].object),delete z[ee];delete O[b]}delete n[M]}}function I(M){if(n[M.id]===void 0)return;let O=n[M.id];for(let b in O){let z=O[b];for(let ee in z)p(z[ee].object),delete z[ee];delete O[b]}delete n[M.id]}function F(M){for(let O in n){let b=n[O];if(b[M.id]===void 0)continue;let z=b[M.id];for(let ee in z)p(z[ee].object),delete z[ee];delete b[M.id]}}function V(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:V,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:I,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:x,disableUnusedAttributes:C}}function ug(i,e,t){let n;function r(c){n=c}function s(c,p){i.drawArrays(n,c,p),t.update(p,n,1)}function a(c,p,u){u!==0&&(i.drawArraysInstanced(n,c,p,u),t.update(p,n,u))}function l(c,p,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,p,0,u);let f=0;for(let _=0;_<u;_++)f+=p[_];t.update(f,n,1)}function h(c,p,u,m){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)a(c[_],p[_],m[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,p,0,m,0,u);let _=0;for(let v=0;v<u;v++)_+=p[v]*m[v];t.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function dg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(F){return!(F!==Wn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(F){let V=F===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==ei&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==ci&&!V)}function h(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",p=h(c);p!==c&&(yt("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let u=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:C,maxVaryings:A,maxFragmentUniforms:T,vertexTextures:R,maxSamples:I}}function fg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new En,l=new wt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let f=u.length!==0||m||n!==0||r;return r=m,n=u.length,f},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,m){t=p(u,m,0)},this.setState=function(u,m,f){let _=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,g=i.get(u);if(!r||_===null||_.length===0||s&&!x)s?p(null):c();else{let C=s?0:n,A=C*4,T=g.clippingState||null;h.value=T,T=p(_,m,A,f);for(let R=0;R!==A;++R)T[R]=t[R];g.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(u,m,f,_){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=h.value,_!==!0||x===null){let g=f+v*4,C=m.matrixWorldInverse;l.getNormalMatrix(C),(x===null||x.length<g)&&(x=new Float32Array(g));for(let A=0,T=f;A!==v;++A,T+=4)a.copy(u[A]).applyMatrix4(C,l),a.normal.toArray(x,T),x[T+3]=a.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function pg(i){let e=new WeakMap;function t(a,l){return l===vo?a.mapping=cr:l===yo&&(a.mapping=hr),a}function n(a){if(a&&a.isTexture){let l=a.mapping;if(l===vo||l===yo)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new qa(h.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Zi=4,bu=[.125,.215,.35,.446,.526,.582],gr=20,mg=256,Zs=new Os,Mu=new At,Sc=null,wc=0,Ec=0,Ac=!1,gg=new Q,sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:l=gg}=s;Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,r,h,l),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Sc,wc,Ec),this._renderer.xr.enabled=Ac,e.scissorTest=!1,is(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:ur,format:Wn,colorSpace:rr,depthBuffer:!1},r=Su(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=xg(s)),this._blurMaterial=vg(s,e,t),this._ggxMaterial=_g(s,e,t)}return r}_compileMaterial(e){let t=new gn(new nn,e);this._renderer.compile(t,Zs)}_sceneToCubeUV(e,t,n,r,s){let h=new vn(90,1,t,n),c=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,f=u.toneMapping;u.getClearColor(Mu),u.toneMapping=Ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new gn(new Yr,new Ei({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,x=v.material,g=!1,C=e.background;C?C.isColor&&(x.color.copy(C),e.background=null,g=!0):(x.color.copy(Mu),g=!0);for(let A=0;A<6;A++){let T=A%3;T===0?(h.up.set(0,c[A],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+p[A],s.y,s.z)):T===1?(h.up.set(0,0,c[A]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+p[A],s.z)):(h.up.set(0,c[A],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+p[A]));let R=this._cubeSize;is(r,T*R,A>2?R:0,R,R),u.setRenderTarget(r),g&&u.render(v,h),u.render(e,h)}u.toneMapping=f,u.autoClear=m,e.background=C}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===cr||e.mapping===hr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let l=s.uniforms;l.envMap.value=e;let h=this._cubeSize;is(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Zs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[n];l.material=a;let h=a.uniforms,c=n/(this._lodMeshes.length-1),p=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-p*p),m=.05+c*.95,f=u*m,{_lodMax:_}=this,v=this._sizeLods[n],x=3*v*(n>_-Zi?n-_+Zi:0),g=4*(this._cubeSize-v);h.envMap.value=e.texture,h.roughness.value=f,h.mipInt.value=_-t,is(s,x,g,3*v,2*v),r.setRenderTarget(s),r.render(l,Zs),h.envMap.value=s.texture,h.roughness.value=0,h.mipInt.value=_-n,is(e,x,g,3*v,2*v),r.setRenderTarget(e),r.render(l,Zs)}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,l){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&It("blur direction must be either latitudinal or longitudinal!");let p=3,u=this._lodMeshes[r];u.material=c;let m=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*gr-1),v=s/_,x=isFinite(s)?1+Math.floor(p*v):gr;x>gr&&yt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${gr}`);let g=[],C=0;for(let F=0;F<gr;++F){let V=F/v,D=Math.exp(-V*V/2);g.push(D),F===0?C+=D:F<x&&(C+=2*D)}for(let F=0;F<g.length;F++)g[F]=g[F]/C;m.envMap.value=e.texture,m.samples.value=x,m.weights.value=g,m.latitudinal.value=a==="latitudinal",l&&(m.poleAxis.value=l);let{_lodMax:A}=this;m.dTheta.value=_,m.mipInt.value=A-n;let T=this._sizeLods[r],R=3*T*(r>A-Zi?r-A+Zi:0),I=4*(this._cubeSize-T);is(t,R,I,3*T,2*T),h.setRenderTarget(t),h.render(u,Zs)}};function xg(i){let e=[],t=[],n=[],r=i,s=i-Zi+1+bu.length;for(let a=0;a<s;a++){let l=Math.pow(2,r);e.push(l);let h=1/l;a>i-Zi?h=bu[a-i+Zi-1]:a===0&&(h=0),t.push(h);let c=1/(l-2),p=-c,u=1+c,m=[p,p,u,p,u,u,p,p,u,u,p,u],f=6,_=6,v=3,x=2,g=1,C=new Float32Array(v*_*f),A=new Float32Array(x*_*f),T=new Float32Array(g*_*f);for(let I=0;I<f;I++){let F=I%3*2/3-1,V=I>2?0:-1,D=[F,V,0,F+2/3,V,0,F+2/3,V+1,0,F,V,0,F+2/3,V+1,0,F,V+1,0];C.set(D,v*_*I),A.set(m,x*_*I);let M=[I,I,I,I,I,I];T.set(M,g*_*I)}let R=new nn;R.setAttribute("position",new Mn(C,v)),R.setAttribute("uv",new Mn(A,x)),R.setAttribute("faceIndex",new Mn(T,g)),n.push(new gn(R,null)),r>Zi&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Su(i,e,t){let n=new ai(i,e,t);return n.texture.mapping=Hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function is(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function _g(i,e,t){return new Gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:mg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ol(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function vg(i,e,t){let n=new Float32Array(gr),r=new Q(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ol(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function wu(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Eu(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function ol(){return`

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
	`}function yg(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){let h=l.mapping,c=h===vo||h===yo,p=h===cr||h===hr;if(c||p){let u=e.get(l),m=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==m)return t===null&&(t=new sl(i)),u=c?t.fromEquirectangular(l,u):t.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),u.texture;if(u!==void 0)return u.texture;{let f=l.image;return c&&f&&f.height>0||p&&f&&r(f)?(t===null&&(t=new sl(i)),u=c?t.fromEquirectangular(l):t.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),l.addEventListener("dispose",s),u.texture):null}}}return l}function r(l){let h=0,c=6;for(let p=0;p<c;p++)l[p]!==void 0&&h++;return h===c}function s(l){let h=l.target;h.removeEventListener("dispose",s);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Gr("WebGLRenderer: "+n+" extension not supported."),r}}}function Mg(i,e,t,n){let r={},s=new WeakMap;function a(u){let m=u.target;m.index!==null&&e.remove(m.index);for(let _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",a),delete r[m.id];let f=s.get(m);f&&(e.remove(f),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(u,m){return r[m.id]===!0||(m.addEventListener("dispose",a),r[m.id]=!0,t.memory.geometries++),m}function h(u){let m=u.attributes;for(let f in m)e.update(m[f],i.ARRAY_BUFFER)}function c(u){let m=[],f=u.index,_=u.attributes.position,v=0;if(f!==null){let C=f.array;v=f.version;for(let A=0,T=C.length;A<T;A+=3){let R=C[A+0],I=C[A+1],F=C[A+2];m.push(R,I,I,F,F,R)}}else if(_!==void 0){let C=_.array;v=_.version;for(let A=0,T=C.length/3-1;A<T;A+=3){let R=A+0,I=A+1,F=A+2;m.push(R,I,I,F,F,R)}}else return;let x=new(gc(m)?Es:ws)(m,1);x.version=v;let g=s.get(u);g&&e.remove(g),s.set(u,x)}function p(u){let m=s.get(u);if(m){let f=u.index;f!==null&&m.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:l,update:h,getWireframeAttribute:p}}function Sg(i,e,t){let n;function r(m){n=m}let s,a;function l(m){s=m.type,a=m.bytesPerElement}function h(m,f){i.drawElements(n,f,s,m*a),t.update(f,n,1)}function c(m,f,_){_!==0&&(i.drawElementsInstanced(n,f,s,m*a,_),t.update(f,n,_))}function p(m,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,m,0,_);let x=0;for(let g=0;g<_;g++)x+=f[g];t.update(x,n,1)}function u(m,f,_,v){if(_===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<m.length;g++)c(m[g]/a,f[g],v[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,s,m,0,v,0,_);let g=0;for(let C=0;C<_;C++)g+=f[C]*v[C];t.update(g,n,1)}}this.setMode=r,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=u}function wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(s/3);break;case i.LINES:t.lines+=l*(s/2);break;case i.LINE_STRIP:t.lines+=l*(s-1);break;case i.LINE_LOOP:t.lines+=l*s;break;case i.POINTS:t.points+=l*s;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Eg(i,e,t){let n=new WeakMap,r=new Jt;function s(a,l,h){let c=a.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=p!==void 0?p.length:0,m=n.get(l);if(m===void 0||m.count!==u){let D=function(){F.dispose(),n.delete(l),l.removeEventListener("dispose",D)};m!==void 0&&m.texture.dispose();let f=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],C=l.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),v===!0&&(A=3);let T=l.attributes.position.count*A,R=1;T>e.maxTextureSize&&(R=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let I=new Float32Array(T*R*4*u),F=new Ss(I,T,R,u);F.type=ci,F.needsUpdate=!0;let V=A*4;for(let M=0;M<u;M++){let O=x[M],b=g[M],z=C[M],ee=T*R*4*M;for(let H=0;H<O.count;H++){let j=H*V;f===!0&&(r.fromBufferAttribute(O,H),I[ee+j+0]=r.x,I[ee+j+1]=r.y,I[ee+j+2]=r.z,I[ee+j+3]=0),_===!0&&(r.fromBufferAttribute(b,H),I[ee+j+4]=r.x,I[ee+j+5]=r.y,I[ee+j+6]=r.z,I[ee+j+7]=0),v===!0&&(r.fromBufferAttribute(z,H),I[ee+j+8]=r.x,I[ee+j+9]=r.y,I[ee+j+10]=r.z,I[ee+j+11]=z.itemSize===4?r.w:1)}}m={count:u,texture:F,size:new bt(T,R)},n.set(l,m),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let _=l.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function Ag(i,e,t,n){let r=new WeakMap;function s(h){let c=n.render.frame,p=h.geometry,u=e.get(h,p);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return u}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Wu=new Tn,Au=new Rs(1,1),Xu=new Ss,qu=new Wa,Yu=new Ts,Tu=[],Cu=[],Ru=new Float32Array(16),Iu=new Float32Array(9),Pu=new Float32Array(4);function ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Tu[r];if(s===void 0&&(s=new Float32Array(r),Tu[r]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(s,l)}return s}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ll(i,e){let t=Cu[e];t===void 0&&(t=new Int32Array(e),Cu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;Pu.set(n),i.uniformMatrix2fv(this.addr,!1,Pu),sn(t,n)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),sn(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;Ru.set(n),i.uniformMatrix4fv(this.addr,!1,Ru),sn(t,n)}}function Fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Hg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Au.compareFunction=pc,s=Au):s=Wu,t.setTexture2D(e||s,r)}function Gg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||qu,r)}function Wg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Yu,r)}function Xg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Xu,r)}function qg(i){switch(i){case 5126:return Tg;case 35664:return Cg;case 35665:return Rg;case 35666:return Ig;case 35674:return Pg;case 35675:return Dg;case 35676:return Lg;case 5124:case 35670:return Fg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Og;case 5125:return kg;case 36294:return Bg;case 36295:return zg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}function Yg(i,e){i.uniform1fv(this.addr,e)}function Zg(i,e){let t=ss(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){let t=ss(e,this.size,3);i.uniform3fv(this.addr,t)}function jg(i,e){let t=ss(e,this.size,4);i.uniform4fv(this.addr,t)}function Jg(i,e){let t=ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kg(i,e){let t=ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qg(i,e){let t=ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ex(i,e){i.uniform1iv(this.addr,e)}function tx(i,e){i.uniform2iv(this.addr,e)}function nx(i,e){i.uniform3iv(this.addr,e)}function ix(i,e){i.uniform4iv(this.addr,e)}function rx(i,e){i.uniform1uiv(this.addr,e)}function sx(i,e){i.uniform2uiv(this.addr,e)}function ax(i,e){i.uniform3uiv(this.addr,e)}function ox(i,e){i.uniform4uiv(this.addr,e)}function lx(i,e,t){let n=this.cache,r=e.length,s=ll(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Wu,s[a])}function cx(i,e,t){let n=this.cache,r=e.length,s=ll(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||qu,s[a])}function hx(i,e,t){let n=this.cache,r=e.length,s=ll(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Yu,s[a])}function ux(i,e,t){let n=this.cache,r=e.length,s=ll(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Xu,s[a])}function dx(i){switch(i){case 5126:return Yg;case 35664:return Zg;case 35665:return $g;case 35666:return jg;case 35674:return Jg;case 35675:return Kg;case 35676:return Qg;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return rx;case 36294:return sx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}var Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qg(t.type)}},Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dx(t.type)}},Ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let l=r[s];l.setValue(e,t[l.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Du(i,e){i.seq.push(e),i.map[e.id]=e}function fx(i,e,t){let n=i.name,r=n.length;for(Tc.lastIndex=0;;){let s=Tc.exec(n),a=Tc.lastIndex,l=s[1],h=s[2]==="]",c=s[3];if(h&&(l=l|0),c===void 0||c==="["&&a+2===r){Du(t,c===void 0?new Cc(l,i,e):new Rc(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new Ic(l),Du(t,u)),t=u}}}var rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);fx(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let l=t[s],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Lu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var px=37297,mx=0;function gx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Fu=new wt;function xx(i){Ot._getMatrix(Fu,Ot.workingColorSpace,i);let e=`mat3( ${Fu.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case ys:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return yt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+gx(i.getShaderSource(e),l)}else return s}function _x(i,e){let t=xx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vx(i,e){let t;switch(e){case Kh:t="Linear";break;case Qh:t="Reinhard";break;case eu:t="Cineon";break;case tu:t="ACESFilmic";break;case iu:t="AgX";break;case ru:t="Neutral";break;case nu:t="Custom";break;default:yt("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rl=new Q;function yx(){Ot.getLuminanceCoefficients(rl);let i=rl.x.toFixed(4),e=rl.y.toFixed(4),t=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function Mx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function $s(i){return i!==""}function Nu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ou(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pc(i){return i.replace(wx,Ax)}var Ex=new Map;function Ax(i,e){let t=Tt[e];if(t===void 0){let n=Ex.get(e);if(n!==void 0)t=Tt[n],yt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pc(t)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(Tx,Cx)}function Cx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Rx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ec?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ix(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case hr:e="ENVMAP_TYPE_CUBE";break;case Hs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Px(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hr:e="ENVMAP_MODE_REFRACTION";break}return e}function Dx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rc:e="ENVMAP_BLENDING_MULTIPLY";break;case jh:e="ENVMAP_BLENDING_MIX";break;case Jh:e="ENVMAP_BLENDING_ADD";break}return e}function Lx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Fx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,l=t.fragmentShader,h=Rx(t),c=Ix(t),p=Px(t),u=Dx(t),m=Lx(t),f=bx(t),_=Mx(s),v=r.createProgram(),x,g,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter($s).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter($s).join(`
`),g.length>0&&(g+=`
`)):(x=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),g=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,_x("linearToOutputTexel",t.outputColorSpace),yx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),a=Pc(a),a=Nu(a,t),a=Ou(a,t),l=Pc(l),l=Nu(l,t),l=Ou(l,t),a=ku(a),l=ku(l),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=C+x+a,T=C+g+l,R=Lu(r,r.VERTEX_SHADER,A),I=Lu(r,r.FRAGMENT_SHADER,T);r.attachShader(v,R),r.attachShader(v,I),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function F(O){if(i.debug.checkShaderErrors){let b=r.getProgramInfoLog(v)||"",z=r.getShaderInfoLog(R)||"",ee=r.getShaderInfoLog(I)||"",H=b.trim(),j=z.trim(),K=ee.trim(),le=!0,Y=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(le=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,R,I);else{let q=Uu(r,R,"vertex"),Ae=Uu(r,I,"fragment");It("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+H+`
`+q+`
`+Ae)}else H!==""?yt("WebGLProgram: Program Info Log:",H):(j===""||K==="")&&(Y=!1);Y&&(O.diagnostics={runnable:le,programLog:H,vertexShader:{log:j,prefix:x},fragmentShader:{log:K,prefix:g}})}r.deleteShader(R),r.deleteShader(I),V=new rs(r,v),D=Sx(r,v)}let V;this.getUniforms=function(){return V===void 0&&F(this),V};let D;this.getAttributes=function(){return D===void 0&&F(this),D};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,px)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=I,this}var Ux=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lc(e),t.set(e,n)),n}},Lc=class{constructor(e){this.id=Ux++,this.code=e,this.usedTimes=0}};function Nx(i,e,t,n,r,s,a){let l=new qr,h=new Dc,c=new Set,p=[],u=r.logarithmicDepthBuffer,m=r.vertexTextures,f=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(D){return c.add(D),D===0?"uv":`uv${D}`}function x(D,M,O,b,z){let ee=b.fog,H=z.geometry,j=D.isMeshStandardMaterial?b.environment:null,K=(D.isMeshStandardMaterial?t:e).get(D.envMap||j),le=K&&K.mapping===Hs?K.image.height:null,Y=_[D.type];D.precision!==null&&(f=r.getMaxPrecision(D.precision),f!==D.precision&&yt("WebGLProgram.getParameters:",D.precision,"not supported, using",f,"instead."));let q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ae=q!==void 0?q.length:0,Te=0;H.morphAttributes.position!==void 0&&(Te=1),H.morphAttributes.normal!==void 0&&(Te=2),H.morphAttributes.color!==void 0&&(Te=3);let $,Ie,ke,oe;if(Y){let it=hi[Y];$=it.vertexShader,Ie=it.fragmentShader}else $=D.vertexShader,Ie=D.fragmentShader,h.update(D),ke=h.getVertexShaderID(D),oe=h.getFragmentShaderID(D);let fe=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Ze=z.isInstancedMesh===!0,qe=z.isBatchedMesh===!0,ct=!!D.map,E=!!D.matcap,pe=!!K,ie=!!D.aoMap,w=!!D.lightMap,k=!!D.bumpMap,Z=!!D.normalMap,ge=!!D.displacementMap,ce=!!D.emissiveMap,se=!!D.metalnessMap,me=!!D.roughnessMap,Me=D.anisotropy>0,N=D.clearcoat>0,P=D.dispersion>0,re=D.iridescence>0,xe=D.sheen>0,we=D.transmission>0,ue=Me&&!!D.anisotropyMap,Be=N&&!!D.clearcoatMap,Ge=N&&!!D.clearcoatNormalMap,$e=N&&!!D.clearcoatRoughnessMap,rt=re&&!!D.iridescenceMap,be=re&&!!D.iridescenceThicknessMap,Ue=xe&&!!D.sheenColorMap,pt=xe&&!!D.sheenRoughnessMap,lt=!!D.specularMap,Je=!!D.specularColorMap,ft=!!D.specularIntensityMap,J=we&&!!D.transmissionMap,ze=we&&!!D.thicknessMap,Oe=!!D.gradientMap,We=!!D.alphaMap,Fe=D.alphaTest>0,Se=!!D.alphaHash,at=!!D.extensions,_t=Ai;D.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_t=i.toneMapping);let kt={shaderID:Y,shaderType:D.type,shaderName:D.name,vertexShader:$,fragmentShader:Ie,defines:D.defines,customVertexShaderID:ke,customFragmentShaderID:oe,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:f,batching:qe,batchingColor:qe&&z._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&z.instanceColor!==null,instancingMorph:Ze&&z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:rr,alphaToCoverage:!!D.alphaToCoverage,map:ct,matcap:E,envMap:pe,envMapMode:pe&&K.mapping,envMapCubeUVHeight:le,aoMap:ie,lightMap:w,bumpMap:k,normalMap:Z,displacementMap:m&&ge,emissiveMap:ce,normalMapObjectSpace:Z&&D.normalMapType===lu,normalMapTangentSpace:Z&&D.normalMapType===fc,metalnessMap:se,roughnessMap:me,anisotropy:Me,anisotropyMap:ue,clearcoat:N,clearcoatMap:Be,clearcoatNormalMap:Ge,clearcoatRoughnessMap:$e,dispersion:P,iridescence:re,iridescenceMap:rt,iridescenceThicknessMap:be,sheen:xe,sheenColorMap:Ue,sheenRoughnessMap:pt,specularMap:lt,specularColorMap:Je,specularIntensityMap:ft,transmission:we,transmissionMap:J,thicknessMap:ze,gradientMap:Oe,opaque:D.transparent===!1&&D.blending===nr&&D.alphaToCoverage===!1,alphaMap:We,alphaTest:Fe,alphaHash:Se,combine:D.combine,mapUv:ct&&v(D.map.channel),aoMapUv:ie&&v(D.aoMap.channel),lightMapUv:w&&v(D.lightMap.channel),bumpMapUv:k&&v(D.bumpMap.channel),normalMapUv:Z&&v(D.normalMap.channel),displacementMapUv:ge&&v(D.displacementMap.channel),emissiveMapUv:ce&&v(D.emissiveMap.channel),metalnessMapUv:se&&v(D.metalnessMap.channel),roughnessMapUv:me&&v(D.roughnessMap.channel),anisotropyMapUv:ue&&v(D.anisotropyMap.channel),clearcoatMapUv:Be&&v(D.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&v(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&v(D.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&v(D.iridescenceMap.channel),iridescenceThicknessMapUv:be&&v(D.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&v(D.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(D.sheenRoughnessMap.channel),specularMapUv:lt&&v(D.specularMap.channel),specularColorMapUv:Je&&v(D.specularColorMap.channel),specularIntensityMapUv:ft&&v(D.specularIntensityMap.channel),transmissionMapUv:J&&v(D.transmissionMap.channel),thicknessMapUv:ze&&v(D.thicknessMap.channel),alphaMapUv:We&&v(D.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Z||Me),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(ct||We),fog:!!ee,useFog:D.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:D.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:ct&&D.map.isVideoTexture===!0&&Ot.getTransfer(D.map.colorSpace)===zt,decodeVideoTextureEmissive:ce&&D.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(D.emissiveMap.colorSpace)===zt,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Rn,flipSided:D.side===Sn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:at&&D.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&D.extensions.multiDraw===!0||qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function g(D){let M=[];if(D.shaderID?M.push(D.shaderID):(M.push(D.customVertexShaderID),M.push(D.customFragmentShaderID)),D.defines!==void 0)for(let O in D.defines)M.push(O),M.push(D.defines[O]);return D.isRawShaderMaterial===!1&&(C(M,D),A(M,D),M.push(i.outputColorSpace)),M.push(D.customProgramCacheKey),M.join()}function C(D,M){D.push(M.precision),D.push(M.outputColorSpace),D.push(M.envMapMode),D.push(M.envMapCubeUVHeight),D.push(M.mapUv),D.push(M.alphaMapUv),D.push(M.lightMapUv),D.push(M.aoMapUv),D.push(M.bumpMapUv),D.push(M.normalMapUv),D.push(M.displacementMapUv),D.push(M.emissiveMapUv),D.push(M.metalnessMapUv),D.push(M.roughnessMapUv),D.push(M.anisotropyMapUv),D.push(M.clearcoatMapUv),D.push(M.clearcoatNormalMapUv),D.push(M.clearcoatRoughnessMapUv),D.push(M.iridescenceMapUv),D.push(M.iridescenceThicknessMapUv),D.push(M.sheenColorMapUv),D.push(M.sheenRoughnessMapUv),D.push(M.specularMapUv),D.push(M.specularColorMapUv),D.push(M.specularIntensityMapUv),D.push(M.transmissionMapUv),D.push(M.thicknessMapUv),D.push(M.combine),D.push(M.fogExp2),D.push(M.sizeAttenuation),D.push(M.morphTargetsCount),D.push(M.morphAttributeCount),D.push(M.numDirLights),D.push(M.numPointLights),D.push(M.numSpotLights),D.push(M.numSpotLightMaps),D.push(M.numHemiLights),D.push(M.numRectAreaLights),D.push(M.numDirLightShadows),D.push(M.numPointLightShadows),D.push(M.numSpotLightShadows),D.push(M.numSpotLightShadowsWithMaps),D.push(M.numLightProbes),D.push(M.shadowMapType),D.push(M.toneMapping),D.push(M.numClippingPlanes),D.push(M.numClipIntersection),D.push(M.depthPacking)}function A(D,M){l.disableAll(),M.supportsVertexTextures&&l.enable(0),M.instancing&&l.enable(1),M.instancingColor&&l.enable(2),M.instancingMorph&&l.enable(3),M.matcap&&l.enable(4),M.envMap&&l.enable(5),M.normalMapObjectSpace&&l.enable(6),M.normalMapTangentSpace&&l.enable(7),M.clearcoat&&l.enable(8),M.iridescence&&l.enable(9),M.alphaTest&&l.enable(10),M.vertexColors&&l.enable(11),M.vertexAlphas&&l.enable(12),M.vertexUv1s&&l.enable(13),M.vertexUv2s&&l.enable(14),M.vertexUv3s&&l.enable(15),M.vertexTangents&&l.enable(16),M.anisotropy&&l.enable(17),M.alphaHash&&l.enable(18),M.batching&&l.enable(19),M.dispersion&&l.enable(20),M.batchingColor&&l.enable(21),M.gradientMap&&l.enable(22),D.push(l.mask),l.disableAll(),M.fog&&l.enable(0),M.useFog&&l.enable(1),M.flatShading&&l.enable(2),M.logarithmicDepthBuffer&&l.enable(3),M.reversedDepthBuffer&&l.enable(4),M.skinning&&l.enable(5),M.morphTargets&&l.enable(6),M.morphNormals&&l.enable(7),M.morphColors&&l.enable(8),M.premultipliedAlpha&&l.enable(9),M.shadowMapEnabled&&l.enable(10),M.doubleSided&&l.enable(11),M.flipSided&&l.enable(12),M.useDepthPacking&&l.enable(13),M.dithering&&l.enable(14),M.transmission&&l.enable(15),M.sheen&&l.enable(16),M.opaque&&l.enable(17),M.pointsUvs&&l.enable(18),M.decodeVideoTexture&&l.enable(19),M.decodeVideoTextureEmissive&&l.enable(20),M.alphaToCoverage&&l.enable(21),D.push(l.mask)}function T(D){let M=_[D.type],O;if(M){let b=hi[M];O=vu.clone(b.uniforms)}else O=D.uniforms;return O}function R(D,M){let O;for(let b=0,z=p.length;b<z;b++){let ee=p[b];if(ee.cacheKey===M){O=ee,++O.usedTimes;break}}return O===void 0&&(O=new Fx(i,M,D,s),p.push(O)),O}function I(D){if(--D.usedTimes===0){let M=p.indexOf(D);p[M]=p[p.length-1],p.pop(),D.destroy()}}function F(D){h.remove(D)}function V(){h.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:T,acquireProgram:R,releaseProgram:I,releaseShaderCache:F,programs:p,dispose:V}}function Ox(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,h){i.get(a)[l]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function kx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vu(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,m,f,_,v,x){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:m,material:f,groupOrder:_,renderOrder:u.renderOrder,z:v,group:x},i[e]=g):(g.id=u.id,g.object=u,g.geometry=m,g.material=f,g.groupOrder=_,g.renderOrder=u.renderOrder,g.z=v,g.group=x),e++,g}function l(u,m,f,_,v,x){let g=a(u,m,f,_,v,x);f.transmission>0?n.push(g):f.transparent===!0?r.push(g):t.push(g)}function h(u,m,f,_,v,x){let g=a(u,m,f,_,v,x);f.transmission>0?n.unshift(g):f.transparent===!0?r.unshift(g):t.unshift(g)}function c(u,m){t.length>1&&t.sort(u||kx),n.length>1&&n.sort(m||zu),r.length>1&&r.sort(m||zu)}function p(){for(let u=e,m=i.length;u<m;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:h,finish:p,sort:c}}function Bx(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Vu,i.set(n,[a])):r>=s.length?(a=new Vu,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function zx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new At};break;case"SpotLight":t={position:new Q,direction:new Q,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new At,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new At,groundColor:new At};break;case"RectAreaLight":t={color:new At,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function Vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hx=0;function Gx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wx(i){let e=new zx,t=Vx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Q);let r=new Q,s=new Gt,a=new Gt;function l(c){let p=0,u=0,m=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,_=0,v=0,x=0,g=0,C=0,A=0,T=0,R=0,I=0,F=0;c.sort(Gx);for(let D=0,M=c.length;D<M;D++){let O=c[D],b=O.color,z=O.intensity,ee=O.distance,H=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)p+=b.r*z,u+=b.g*z,m+=b.b*z;else if(O.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(O.sh.coefficients[j],z);F++}else if(O.isDirectionalLight){let j=e.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,le=t.get(O);le.shadowIntensity=K.intensity,le.shadowBias=K.bias,le.shadowNormalBias=K.normalBias,le.shadowRadius=K.radius,le.shadowMapSize=K.mapSize,n.directionalShadow[f]=le,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=O.shadow.matrix,C++}n.directional[f]=j,f++}else if(O.isSpotLight){let j=e.get(O);j.position.setFromMatrixPosition(O.matrixWorld),j.color.copy(b).multiplyScalar(z),j.distance=ee,j.coneCos=Math.cos(O.angle),j.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),j.decay=O.decay,n.spot[v]=j;let K=O.shadow;if(O.map&&(n.spotLightMap[R]=O.map,R++,K.updateMatrices(O),O.castShadow&&I++),n.spotLightMatrix[v]=K.matrix,O.castShadow){let le=t.get(O);le.shadowIntensity=K.intensity,le.shadowBias=K.bias,le.shadowNormalBias=K.normalBias,le.shadowRadius=K.radius,le.shadowMapSize=K.mapSize,n.spotShadow[v]=le,n.spotShadowMap[v]=H,T++}v++}else if(O.isRectAreaLight){let j=e.get(O);j.color.copy(b).multiplyScalar(z),j.halfWidth.set(O.width*.5,0,0),j.halfHeight.set(0,O.height*.5,0),n.rectArea[x]=j,x++}else if(O.isPointLight){let j=e.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),j.distance=O.distance,j.decay=O.decay,O.castShadow){let K=O.shadow,le=t.get(O);le.shadowIntensity=K.intensity,le.shadowBias=K.bias,le.shadowNormalBias=K.normalBias,le.shadowRadius=K.radius,le.shadowMapSize=K.mapSize,le.shadowCameraNear=K.camera.near,le.shadowCameraFar=K.camera.far,n.pointShadow[_]=le,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=O.shadow.matrix,A++}n.point[_]=j,_++}else if(O.isHemisphereLight){let j=e.get(O);j.skyColor.copy(O.color).multiplyScalar(z),j.groundColor.copy(O.groundColor).multiplyScalar(z),n.hemi[g]=j,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=u,n.ambient[2]=m;let V=n.hash;(V.directionalLength!==f||V.pointLength!==_||V.spotLength!==v||V.rectAreaLength!==x||V.hemiLength!==g||V.numDirectionalShadows!==C||V.numPointShadows!==A||V.numSpotShadows!==T||V.numSpotMaps!==R||V.numLightProbes!==F)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=x,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=T+R-I,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=F,V.directionalLength=f,V.pointLength=_,V.spotLength=v,V.rectAreaLength=x,V.hemiLength=g,V.numDirectionalShadows=C,V.numPointShadows=A,V.numSpotShadows=T,V.numSpotMaps=R,V.numLightProbes=F,n.version=Hx++)}function h(c,p){let u=0,m=0,f=0,_=0,v=0,x=p.matrixWorldInverse;for(let g=0,C=c.length;g<C;g++){let A=c[g];if(A.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(x),u++}else if(A.isSpotLight){let T=n.spot[f];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(x),f++}else if(A.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(x),a.identity(),s.copy(A.matrixWorld),s.premultiply(x),a.extractRotation(s),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(x),m++}else if(A.isHemisphereLight){let T=n.hemi[v];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(x),v++}}}return{setup:l,setupView:h,state:n}}function Hu(i){let e=new Wx(i),t=[],n=[];function r(p){c.camera=p,t.length=0,n.length=0}function s(p){t.push(p)}function a(p){n.push(p)}function l(){e.setup(t)}function h(p){e.setupView(t,p)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:a}}function Xx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),l;return a===void 0?(l=new Hu(i),e.set(r,[l])):s>=a.length?(l=new Hu(i),a.push(l)):l=a[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`;function Zx(i,e,t){let n=new $r,r=new bt,s=new bt,a=new Jt,l=new Ka({depthPacking:ou}),h=new Qa,c={},p=t.maxTextureSize,u={[Si]:Sn,[Sn]:Si,[Rn]:Rn},m=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:qx,fragmentShader:Yx}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let _=new nn;_.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gn(_,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ec;let g=this.type;this.render=function(I,F,V){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;let D=i.getRenderTarget(),M=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),b=i.state;b.setBlending(li),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let z=g!==oi&&this.type===oi,ee=g===oi&&this.type!==oi;for(let H=0,j=I.length;H<j;H++){let K=I[H],le=K.shadow;if(le===void 0){yt("WebGLShadowMap:",K,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;r.copy(le.mapSize);let Y=le.getFrameExtents();if(r.multiply(Y),s.copy(le.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/Y.x),r.x=s.x*Y.x,le.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/Y.y),r.y=s.y*Y.y,le.mapSize.y=s.y)),le.map===null||z===!0||ee===!0){let Ae=this.type!==oi?{minFilter:An,magFilter:An}:{};le.map!==null&&le.map.dispose(),le.map=new ai(r.x,r.y,Ae),le.map.texture.name=K.name+".shadowMap",le.camera.updateProjectionMatrix()}i.setRenderTarget(le.map),i.clear();let q=le.getViewportCount();for(let Ae=0;Ae<q;Ae++){let Te=le.getViewport(Ae);a.set(s.x*Te.x,s.y*Te.y,s.x*Te.z,s.y*Te.w),b.viewport(a),le.updateMatrices(K,Ae),n=le.getFrustum(),T(F,V,le.camera,K,this.type)}le.isPointLightShadow!==!0&&this.type===oi&&C(le,V),le.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(D,M,O)};function C(I,F){let V=e.update(v);m.defines.VSM_SAMPLES!==I.blurSamples&&(m.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ai(r.x,r.y)),m.uniforms.shadow_pass.value=I.map.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(F,null,V,m,v,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(F,null,V,f,v,null)}function A(I,F,V,D){let M=null,O=V.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)M=O;else if(M=V.isPointLight===!0?h:l,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let b=M.uuid,z=F.uuid,ee=c[b];ee===void 0&&(ee={},c[b]=ee);let H=ee[z];H===void 0&&(H=M.clone(),ee[z]=H,F.addEventListener("dispose",R)),M=H}if(M.visible=F.visible,M.wireframe=F.wireframe,D===oi?M.side=F.shadowSide!==null?F.shadowSide:F.side:M.side=F.shadowSide!==null?F.shadowSide:u[F.side],M.alphaMap=F.alphaMap,M.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,M.map=F.map,M.clipShadows=F.clipShadows,M.clippingPlanes=F.clippingPlanes,M.clipIntersection=F.clipIntersection,M.displacementMap=F.displacementMap,M.displacementScale=F.displacementScale,M.displacementBias=F.displacementBias,M.wireframeLinewidth=F.wireframeLinewidth,M.linewidth=F.linewidth,V.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let b=i.properties.get(M);b.light=V}return M}function T(I,F,V,D,M){if(I.visible===!1)return;if(I.layers.test(F.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===oi)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,I.matrixWorld);let z=e.update(I),ee=I.material;if(Array.isArray(ee)){let H=z.groups;for(let j=0,K=H.length;j<K;j++){let le=H[j],Y=ee[le.materialIndex];if(Y&&Y.visible){let q=A(I,Y,D,M);I.onBeforeShadow(i,I,F,V,z,q,le),i.renderBufferDirect(V,null,z,q,I,le),I.onAfterShadow(i,I,F,V,z,q,le)}}}else if(ee.visible){let H=A(I,ee,D,M);I.onBeforeShadow(i,I,F,V,z,H,null),i.renderBufferDirect(V,null,z,H,I,null),I.onAfterShadow(i,I,F,V,z,H,null)}}let b=I.children;for(let z=0,ee=b.length;z<ee;z++)T(b[z],F,V,D,M)}function R(I){I.target.removeEventListener("dispose",R);for(let V in c){let D=c[V],M=I.target.uuid;M in D&&(D[M].dispose(),delete D[M])}}}var $x={[uo]:fo,[po]:xo,[mo]:_o,[ir]:go,[fo]:uo,[xo]:po,[_o]:mo,[go]:ir};function jx(i,e){function t(){let J=!1,ze=new Jt,Oe=null,We=new Jt(0,0,0,0);return{setMask:function(Fe){Oe!==Fe&&!J&&(i.colorMask(Fe,Fe,Fe,Fe),Oe=Fe)},setLocked:function(Fe){J=Fe},setClear:function(Fe,Se,at,_t,kt){kt===!0&&(Fe*=_t,Se*=_t,at*=_t),ze.set(Fe,Se,at,_t),We.equals(ze)===!1&&(i.clearColor(Fe,Se,at,_t),We.copy(ze))},reset:function(){J=!1,Oe=null,We.set(-1,0,0,0)}}}function n(){let J=!1,ze=!1,Oe=null,We=null,Fe=null;return{setReversed:function(Se){if(ze!==Se){let at=e.get("EXT_clip_control");Se?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ze=Se;let _t=Fe;Fe=null,this.setClear(_t)}},getReversed:function(){return ze},setTest:function(Se){Se?fe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Se){Oe!==Se&&!J&&(i.depthMask(Se),Oe=Se)},setFunc:function(Se){if(ze&&(Se=$x[Se]),We!==Se){switch(Se){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}We=Se}},setLocked:function(Se){J=Se},setClear:function(Se){Fe!==Se&&(ze&&(Se=1-Se),i.clearDepth(Se),Fe=Se)},reset:function(){J=!1,Oe=null,We=null,Fe=null,ze=!1}}}function r(){let J=!1,ze=null,Oe=null,We=null,Fe=null,Se=null,at=null,_t=null,kt=null;return{setTest:function(it){J||(it?fe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(it){ze!==it&&!J&&(i.stencilMask(it),ze=it)},setFunc:function(it,wn,un){(Oe!==it||We!==wn||Fe!==un)&&(i.stencilFunc(it,wn,un),Oe=it,We=wn,Fe=un)},setOp:function(it,wn,un){(Se!==it||at!==wn||_t!==un)&&(i.stencilOp(it,wn,un),Se=it,at=wn,_t=un)},setLocked:function(it){J=it},setClear:function(it){kt!==it&&(i.clearStencil(it),kt=it)},reset:function(){J=!1,ze=null,Oe=null,We=null,Fe=null,Se=null,at=null,_t=null,kt=null}}}let s=new t,a=new n,l=new r,h=new WeakMap,c=new WeakMap,p={},u={},m=new WeakMap,f=[],_=null,v=!1,x=null,g=null,C=null,A=null,T=null,R=null,I=null,F=new At(0,0,0),V=0,D=!1,M=null,O=null,b=null,z=null,ee=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,K=0,le=i.getParameter(i.VERSION);le.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(le)[1]),j=K>=1):le.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),j=K>=2);let Y=null,q={},Ae=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),$=new Jt().fromArray(Ae),Ie=new Jt().fromArray(Te);function ke(J,ze,Oe,We){let Fe=new Uint8Array(4),Se=i.createTexture();i.bindTexture(J,Se),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<Oe;at++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(ze,0,i.RGBA,1,1,We,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(ze+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Se}let oe={};oe[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),fe(i.DEPTH_TEST),a.setFunc(ir),k(!1),Z(Ql),fe(i.CULL_FACE),ie(li);function fe(J){p[J]!==!0&&(i.enable(J),p[J]=!0)}function Ce(J){p[J]!==!1&&(i.disable(J),p[J]=!1)}function Ze(J,ze){return u[J]!==ze?(i.bindFramebuffer(J,ze),u[J]=ze,J===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ze),J===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ze),!0):!1}function qe(J,ze){let Oe=f,We=!1;if(J){Oe=m.get(ze),Oe===void 0&&(Oe=[],m.set(ze,Oe));let Fe=J.textures;if(Oe.length!==Fe.length||Oe[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,at=Fe.length;Se<at;Se++)Oe[Se]=i.COLOR_ATTACHMENT0+Se;Oe.length=Fe.length,We=!0}}else Oe[0]!==i.BACK&&(Oe[0]=i.BACK,We=!0);We&&i.drawBuffers(Oe)}function ct(J){return _!==J?(i.useProgram(J),_=J,!0):!1}let E={[Bi]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};E[Uh]=i.MIN,E[Nh]=i.MAX;let pe={[Oh]:i.ZERO,[kh]:i.ONE,[Bh]:i.SRC_COLOR,[Oa]:i.SRC_ALPHA,[Xh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[Wh]:i.ONE_MINUS_DST_COLOR,[Hh]:i.ONE_MINUS_DST_ALPHA,[qh]:i.CONSTANT_COLOR,[Yh]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(J,ze,Oe,We,Fe,Se,at,_t,kt,it){if(J===li){v===!0&&(Ce(i.BLEND),v=!1);return}if(v===!1&&(fe(i.BLEND),v=!0),J!==Dh){if(J!==x||it!==D){if((g!==Bi||T!==Bi)&&(i.blendEquation(i.FUNC_ADD),g=Bi,T=Bi),it)switch(J){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",J);break}else switch(J){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",J);break}C=null,A=null,R=null,I=null,F.set(0,0,0),V=0,x=J,D=it}return}Fe=Fe||ze,Se=Se||Oe,at=at||We,(ze!==g||Fe!==T)&&(i.blendEquationSeparate(E[ze],E[Fe]),g=ze,T=Fe),(Oe!==C||We!==A||Se!==R||at!==I)&&(i.blendFuncSeparate(pe[Oe],pe[We],pe[Se],pe[at]),C=Oe,A=We,R=Se,I=at),(_t.equals(F)===!1||kt!==V)&&(i.blendColor(_t.r,_t.g,_t.b,kt),F.copy(_t),V=kt),x=J,D=!1}function w(J,ze){J.side===Rn?Ce(i.CULL_FACE):fe(i.CULL_FACE);let Oe=J.side===Sn;ze&&(Oe=!Oe),k(Oe),J.blending===nr&&J.transparent===!1?ie(li):ie(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),s.setMask(J.colorWrite);let We=J.stencilWrite;l.setTest(We),We&&(l.setMask(J.stencilWriteMask),l.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),l.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),ce(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function k(J){M!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),M=J)}function Z(J){J!==Rh?(fe(i.CULL_FACE),J!==O&&(J===Ql?i.cullFace(i.BACK):J===Ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),O=J}function ge(J){J!==b&&(j&&i.lineWidth(J),b=J)}function ce(J,ze,Oe){J?(fe(i.POLYGON_OFFSET_FILL),(z!==ze||ee!==Oe)&&(i.polygonOffset(ze,Oe),z=ze,ee=Oe)):Ce(i.POLYGON_OFFSET_FILL)}function se(J){J?fe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function me(J){J===void 0&&(J=i.TEXTURE0+H-1),Y!==J&&(i.activeTexture(J),Y=J)}function Me(J,ze,Oe){Oe===void 0&&(Y===null?Oe=i.TEXTURE0+H-1:Oe=Y);let We=q[Oe];We===void 0&&(We={type:void 0,texture:void 0},q[Oe]=We),(We.type!==J||We.texture!==ze)&&(Y!==Oe&&(i.activeTexture(Oe),Y=Oe),i.bindTexture(J,ze||oe[J]),We.type=J,We.texture=ze)}function N(){let J=q[Y];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(J){J("WebGLState:",J)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(J){J("WebGLState:",J)}}function xe(){try{i.texSubImage2D(...arguments)}catch(J){J("WebGLState:",J)}}function we(){try{i.texSubImage3D(...arguments)}catch(J){J("WebGLState:",J)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(J){J("WebGLState:",J)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(J){J("WebGLState:",J)}}function Ge(){try{i.texStorage2D(...arguments)}catch(J){J("WebGLState:",J)}}function $e(){try{i.texStorage3D(...arguments)}catch(J){J("WebGLState:",J)}}function rt(){try{i.texImage2D(...arguments)}catch(J){J("WebGLState:",J)}}function be(){try{i.texImage3D(...arguments)}catch(J){J("WebGLState:",J)}}function Ue(J){$.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),$.copy(J))}function pt(J){Ie.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),Ie.copy(J))}function lt(J,ze){let Oe=c.get(ze);Oe===void 0&&(Oe=new WeakMap,c.set(ze,Oe));let We=Oe.get(J);We===void 0&&(We=i.getUniformBlockIndex(ze,J.name),Oe.set(J,We))}function Je(J,ze){let We=c.get(ze).get(J);h.get(ze)!==We&&(i.uniformBlockBinding(ze,We,J.__bindingPointIndex),h.set(ze,We))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},Y=null,q={},u={},m=new WeakMap,f=[],_=null,v=!1,x=null,g=null,C=null,A=null,T=null,R=null,I=null,F=new At(0,0,0),V=0,D=!1,M=null,O=null,b=null,z=null,ee=null,$.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:fe,disable:Ce,bindFramebuffer:Ze,drawBuffers:qe,useProgram:ct,setBlending:ie,setMaterial:w,setFlipSided:k,setCullFace:Z,setLineWidth:ge,setPolygonOffset:ce,setScissorTest:se,activeTexture:me,bindTexture:Me,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:re,texImage2D:rt,texImage3D:be,updateUBOMapping:lt,uniformBlockBinding:Je,texStorage2D:Ge,texStorage3D:$e,texSubImage2D:xe,texSubImage3D:we,compressedTexSubImage2D:ue,compressedTexSubImage3D:Be,scissor:Ue,viewport:pt,reset:ft}}function Jx(i,e,t,n,r,s,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,p=new WeakMap,u,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,P){return f?new OffscreenCanvas(N,P):Ms("canvas")}function v(N,P,re){let xe=1,we=Me(N);if((we.width>re||we.height>re)&&(xe=re/Math.max(we.width,we.height)),xe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ue=Math.floor(xe*we.width),Be=Math.floor(xe*we.height);u===void 0&&(u=_(ue,Be));let Ge=P?_(ue,Be):u;return Ge.width=ue,Ge.height=Be,Ge.getContext("2d").drawImage(N,0,0,ue,Be),yt("WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+ue+"x"+Be+")."),Ge}else return"data"in N&&yt("WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),N;return N}function x(N){return N.generateMipmaps}function g(N){i.generateMipmap(N)}function C(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(N,P,re,xe,we=!1){if(N!==null){if(i[N]!==void 0)return i[N];yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ue=P;if(P===i.RED&&(re===i.FLOAT&&(ue=i.R32F),re===i.HALF_FLOAT&&(ue=i.R16F),re===i.UNSIGNED_BYTE&&(ue=i.R8)),P===i.RED_INTEGER&&(re===i.UNSIGNED_BYTE&&(ue=i.R8UI),re===i.UNSIGNED_SHORT&&(ue=i.R16UI),re===i.UNSIGNED_INT&&(ue=i.R32UI),re===i.BYTE&&(ue=i.R8I),re===i.SHORT&&(ue=i.R16I),re===i.INT&&(ue=i.R32I)),P===i.RG&&(re===i.FLOAT&&(ue=i.RG32F),re===i.HALF_FLOAT&&(ue=i.RG16F),re===i.UNSIGNED_BYTE&&(ue=i.RG8)),P===i.RG_INTEGER&&(re===i.UNSIGNED_BYTE&&(ue=i.RG8UI),re===i.UNSIGNED_SHORT&&(ue=i.RG16UI),re===i.UNSIGNED_INT&&(ue=i.RG32UI),re===i.BYTE&&(ue=i.RG8I),re===i.SHORT&&(ue=i.RG16I),re===i.INT&&(ue=i.RG32I)),P===i.RGB_INTEGER&&(re===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),re===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),re===i.UNSIGNED_INT&&(ue=i.RGB32UI),re===i.BYTE&&(ue=i.RGB8I),re===i.SHORT&&(ue=i.RGB16I),re===i.INT&&(ue=i.RGB32I)),P===i.RGBA_INTEGER&&(re===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),re===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),re===i.UNSIGNED_INT&&(ue=i.RGBA32UI),re===i.BYTE&&(ue=i.RGBA8I),re===i.SHORT&&(ue=i.RGBA16I),re===i.INT&&(ue=i.RGBA32I)),P===i.RGB&&(re===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),re===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),P===i.RGBA){let Be=we?ys:Ot.getTransfer(xe);re===i.FLOAT&&(ue=i.RGBA32F),re===i.HALF_FLOAT&&(ue=i.RGBA16F),re===i.UNSIGNED_BYTE&&(ue=Be===zt?i.SRGB8_ALPHA8:i.RGBA8),re===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),re===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function T(N,P){let re;return N?P===null||P===Yi||P===es?re=i.DEPTH24_STENCIL8:P===ci?re=i.DEPTH32F_STENCIL8:P===Qr&&(re=i.DEPTH24_STENCIL8,yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Yi||P===es?re=i.DEPTH_COMPONENT24:P===ci?re=i.DEPTH_COMPONENT32F:P===Qr&&(re=i.DEPTH_COMPONENT16),re}function R(N,P){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==An&&N.minFilter!==On?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function I(N){let P=N.target;P.removeEventListener("dispose",I),V(P),P.isVideoTexture&&p.delete(P)}function F(N){let P=N.target;P.removeEventListener("dispose",F),M(P)}function V(N){let P=n.get(N);if(P.__webglInit===void 0)return;let re=N.source,xe=m.get(re);if(xe){let we=xe[P.__cacheKey];we.usedTimes--,we.usedTimes===0&&D(N),Object.keys(xe).length===0&&m.delete(re)}n.remove(N)}function D(N){let P=n.get(N);i.deleteTexture(P.__webglTexture);let re=N.source,xe=m.get(re);delete xe[P.__cacheKey],a.memory.textures--}function M(N){let P=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(P.__webglFramebuffer[xe]))for(let we=0;we<P.__webglFramebuffer[xe].length;we++)i.deleteFramebuffer(P.__webglFramebuffer[xe][we]);else i.deleteFramebuffer(P.__webglFramebuffer[xe]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[xe])}else{if(Array.isArray(P.__webglFramebuffer))for(let xe=0;xe<P.__webglFramebuffer.length;xe++)i.deleteFramebuffer(P.__webglFramebuffer[xe]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let xe=0;xe<P.__webglColorRenderbuffer.length;xe++)P.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[xe]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let re=N.textures;for(let xe=0,we=re.length;xe<we;xe++){let ue=n.get(re[xe]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(re[xe])}n.remove(N)}let O=0;function b(){O=0}function z(){let N=O;return N>=r.maxTextures&&yt("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),O+=1,N}function ee(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function H(N,P){let re=n.get(N);if(N.isVideoTexture&&se(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&re.__version!==N.version){let xe=N.image;if(xe===null)yt("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)yt("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(re,N,P);return}}else N.isExternalTexture&&(re.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,re.__webglTexture,i.TEXTURE0+P)}function j(N,P){let re=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&re.__version!==N.version){oe(re,N,P);return}else N.isExternalTexture&&(re.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,re.__webglTexture,i.TEXTURE0+P)}function K(N,P){let re=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&re.__version!==N.version){oe(re,N,P);return}t.bindTexture(i.TEXTURE_3D,re.__webglTexture,i.TEXTURE0+P)}function le(N,P){let re=n.get(N);if(N.version>0&&re.__version!==N.version){fe(re,N,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture,i.TEXTURE0+P)}let Y={[Ba]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},q={[An]:i.NEAREST,[su]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},Ae={[cu]:i.NEVER,[mu]:i.ALWAYS,[hu]:i.LESS,[pc]:i.LEQUAL,[uu]:i.EQUAL,[pu]:i.GEQUAL,[du]:i.GREATER,[fu]:i.NOTEQUAL};function Te(N,P){if(P.type===ci&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===On||P.magFilter===bo||P.magFilter===Gs||P.magFilter===qi||P.minFilter===On||P.minFilter===bo||P.minFilter===Gs||P.minFilter===qi)&&yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Y[P.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Y[P.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Y[P.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,q[P.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,q[P.minFilter]),P.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ae[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===An||P.minFilter!==Gs&&P.minFilter!==qi||P.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function $(N,P){let re=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",I));let xe=P.source,we=m.get(xe);we===void 0&&(we={},m.set(xe,we));let ue=ee(P);if(ue!==N.__cacheKey){we[ue]===void 0&&(we[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,re=!0),we[ue].usedTimes++;let Be=we[N.__cacheKey];Be!==void 0&&(we[N.__cacheKey].usedTimes--,Be.usedTimes===0&&D(P)),N.__cacheKey=ue,N.__webglTexture=we[ue].texture}return re}function Ie(N,P,re){return Math.floor(Math.floor(N/re)/P)}function ke(N,P,re,xe){let ue=N.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,re,xe,P.data);else{ue.sort((be,Ue)=>be.start-Ue.start);let Be=0;for(let be=1;be<ue.length;be++){let Ue=ue[Be],pt=ue[be],lt=Ue.start+Ue.count,Je=Ie(pt.start,P.width,4),ft=Ie(Ue.start,P.width,4);pt.start<=lt+1&&Je===ft&&Ie(pt.start+pt.count-1,P.width,4)===Je?Ue.count=Math.max(Ue.count,pt.start+pt.count-Ue.start):(++Be,ue[Be]=pt)}ue.length=Be+1;let Ge=i.getParameter(i.UNPACK_ROW_LENGTH),$e=i.getParameter(i.UNPACK_SKIP_PIXELS),rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let be=0,Ue=ue.length;be<Ue;be++){let pt=ue[be],lt=Math.floor(pt.start/4),Je=Math.ceil(pt.count/4),ft=lt%P.width,J=Math.floor(lt/P.width),ze=Je,Oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,ft,J,ze,Oe,re,xe,P.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function oe(N,P,re){let xe=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(xe=i.TEXTURE_3D);let we=$(N,P),ue=P.source;t.bindTexture(xe,N.__webglTexture,i.TEXTURE0+re);let Be=n.get(ue);if(ue.version!==Be.__version||we===!0){t.activeTexture(i.TEXTURE0+re);let Ge=Ot.getPrimaries(Ot.workingColorSpace),$e=P.colorSpace===Ti?null:Ot.getPrimaries(P.colorSpace),rt=P.colorSpace===Ti||Ge===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let be=v(P.image,!1,r.maxTextureSize);be=me(P,be);let Ue=s.convert(P.format,P.colorSpace),pt=s.convert(P.type),lt=A(P.internalFormat,Ue,pt,P.colorSpace,P.isVideoTexture);Te(xe,P);let Je,ft=P.mipmaps,J=P.isVideoTexture!==!0,ze=Be.__version===void 0||we===!0,Oe=ue.dataReady,We=R(P,be);if(P.isDepthTexture)lt=T(P.format===ts,P.type),ze&&(J?t.texStorage2D(i.TEXTURE_2D,1,lt,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,lt,be.width,be.height,0,Ue,pt,null));else if(P.isDataTexture)if(ft.length>0){J&&ze&&t.texStorage2D(i.TEXTURE_2D,We,lt,ft[0].width,ft[0].height);for(let Fe=0,Se=ft.length;Fe<Se;Fe++)Je=ft[Fe],J?Oe&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,Je.width,Je.height,Ue,pt,Je.data):t.texImage2D(i.TEXTURE_2D,Fe,lt,Je.width,Je.height,0,Ue,pt,Je.data);P.generateMipmaps=!1}else J?(ze&&t.texStorage2D(i.TEXTURE_2D,We,lt,be.width,be.height),Oe&&ke(P,be,Ue,pt)):t.texImage2D(i.TEXTURE_2D,0,lt,be.width,be.height,0,Ue,pt,be.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){J&&ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,lt,ft[0].width,ft[0].height,be.depth);for(let Fe=0,Se=ft.length;Fe<Se;Fe++)if(Je=ft[Fe],P.format!==Wn)if(Ue!==null)if(J){if(Oe)if(P.layerUpdates.size>0){let at=Mc(Je.width,Je.height,P.format,P.type);for(let _t of P.layerUpdates){let kt=Je.data.subarray(_t*at/Je.data.BYTES_PER_ELEMENT,(_t+1)*at/Je.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,_t,Je.width,Je.height,1,Ue,kt)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,0,Je.width,Je.height,be.depth,Ue,Je.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Fe,lt,Je.width,Je.height,be.depth,0,Je.data,0,0);else yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,0,Je.width,Je.height,be.depth,Ue,pt,Je.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Fe,lt,Je.width,Je.height,be.depth,0,Ue,pt,Je.data)}else{J&&ze&&t.texStorage2D(i.TEXTURE_2D,We,lt,ft[0].width,ft[0].height);for(let Fe=0,Se=ft.length;Fe<Se;Fe++)Je=ft[Fe],P.format!==Wn?Ue!==null?J?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Fe,0,0,Je.width,Je.height,Ue,Je.data):t.compressedTexImage2D(i.TEXTURE_2D,Fe,lt,Je.width,Je.height,0,Je.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Oe&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,Je.width,Je.height,Ue,pt,Je.data):t.texImage2D(i.TEXTURE_2D,Fe,lt,Je.width,Je.height,0,Ue,pt,Je.data)}else if(P.isDataArrayTexture)if(J){if(ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,lt,be.width,be.height,be.depth),Oe)if(P.layerUpdates.size>0){let Fe=Mc(be.width,be.height,P.format,P.type);for(let Se of P.layerUpdates){let at=be.data.subarray(Se*Fe/be.data.BYTES_PER_ELEMENT,(Se+1)*Fe/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,be.width,be.height,1,Ue,pt,at)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ue,pt,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,be.width,be.height,be.depth,0,Ue,pt,be.data);else if(P.isData3DTexture)J?(ze&&t.texStorage3D(i.TEXTURE_3D,We,lt,be.width,be.height,be.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ue,pt,be.data)):t.texImage3D(i.TEXTURE_3D,0,lt,be.width,be.height,be.depth,0,Ue,pt,be.data);else if(P.isFramebufferTexture){if(ze)if(J)t.texStorage2D(i.TEXTURE_2D,We,lt,be.width,be.height);else{let Fe=be.width,Se=be.height;for(let at=0;at<We;at++)t.texImage2D(i.TEXTURE_2D,at,lt,Fe,Se,0,Ue,pt,null),Fe>>=1,Se>>=1}}else if(ft.length>0){if(J&&ze){let Fe=Me(ft[0]);t.texStorage2D(i.TEXTURE_2D,We,lt,Fe.width,Fe.height)}for(let Fe=0,Se=ft.length;Fe<Se;Fe++)Je=ft[Fe],J?Oe&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,Ue,pt,Je):t.texImage2D(i.TEXTURE_2D,Fe,lt,Ue,pt,Je);P.generateMipmaps=!1}else if(J){if(ze){let Fe=Me(be);t.texStorage2D(i.TEXTURE_2D,We,lt,Fe.width,Fe.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,pt,be)}else t.texImage2D(i.TEXTURE_2D,0,lt,Ue,pt,be);x(P)&&g(xe),Be.__version=ue.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function fe(N,P,re){if(P.image.length!==6)return;let xe=$(N,P),we=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+re);let ue=n.get(we);if(we.version!==ue.__version||xe===!0){t.activeTexture(i.TEXTURE0+re);let Be=Ot.getPrimaries(Ot.workingColorSpace),Ge=P.colorSpace===Ti?null:Ot.getPrimaries(P.colorSpace),$e=P.colorSpace===Ti||Be===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let rt=P.isCompressedTexture||P.image[0].isCompressedTexture,be=P.image[0]&&P.image[0].isDataTexture,Ue=[];for(let Se=0;Se<6;Se++)!rt&&!be?Ue[Se]=v(P.image[Se],!0,r.maxCubemapSize):Ue[Se]=be?P.image[Se].image:P.image[Se],Ue[Se]=me(P,Ue[Se]);let pt=Ue[0],lt=s.convert(P.format,P.colorSpace),Je=s.convert(P.type),ft=A(P.internalFormat,lt,Je,P.colorSpace),J=P.isVideoTexture!==!0,ze=ue.__version===void 0||xe===!0,Oe=we.dataReady,We=R(P,pt);Te(i.TEXTURE_CUBE_MAP,P);let Fe;if(rt){J&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ft,pt.width,pt.height);for(let Se=0;Se<6;Se++){Fe=Ue[Se].mipmaps;for(let at=0;at<Fe.length;at++){let _t=Fe[at];P.format!==Wn?lt!==null?J?Oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,at,0,0,_t.width,_t.height,lt,_t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,at,ft,_t.width,_t.height,0,_t.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,at,0,0,_t.width,_t.height,lt,Je,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,at,ft,_t.width,_t.height,0,lt,Je,_t.data)}}}else{if(Fe=P.mipmaps,J&&ze){Fe.length>0&&We++;let Se=Me(Ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ft,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(be){J?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Ue[Se].width,Ue[Se].height,lt,Je,Ue[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ft,Ue[Se].width,Ue[Se].height,0,lt,Je,Ue[Se].data);for(let at=0;at<Fe.length;at++){let kt=Fe[at].image[Se].image;J?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,at+1,0,0,kt.width,kt.height,lt,Je,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,at+1,ft,kt.width,kt.height,0,lt,Je,kt.data)}}else{J?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,lt,Je,Ue[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ft,lt,Je,Ue[Se]);for(let at=0;at<Fe.length;at++){let _t=Fe[at];J?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,at+1,0,0,lt,Je,_t.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,at+1,ft,lt,Je,_t.image[Se])}}}x(P)&&g(i.TEXTURE_CUBE_MAP),ue.__version=we.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function Ce(N,P,re,xe,we,ue){let Be=s.convert(re.format,re.colorSpace),Ge=s.convert(re.type),$e=A(re.internalFormat,Be,Ge,re.colorSpace),rt=n.get(P),be=n.get(re);if(be.__renderTarget=P,!rt.__hasExternalTextures){let Ue=Math.max(1,P.width>>ue),pt=Math.max(1,P.height>>ue);we===i.TEXTURE_3D||we===i.TEXTURE_2D_ARRAY?t.texImage3D(we,ue,$e,Ue,pt,P.depth,0,Be,Ge,null):t.texImage2D(we,ue,$e,Ue,pt,0,Be,Ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ce(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,we,be.__webglTexture,0,ge(P)):(we===i.TEXTURE_2D||we>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,we,be.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(N,P,re){if(i.bindRenderbuffer(i.RENDERBUFFER,N),P.depthBuffer){let xe=P.depthTexture,we=xe&&xe.isDepthTexture?xe.type:null,ue=T(P.stencilBuffer,we),Be=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=ge(P);ce(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge,ue,P.width,P.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,ue,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ue,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,N)}else{let xe=P.textures;for(let we=0;we<xe.length;we++){let ue=xe[we],Be=s.convert(ue.format,ue.colorSpace),Ge=s.convert(ue.type),$e=A(ue.internalFormat,Be,Ge,ue.colorSpace),rt=ge(P);re&&ce(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,$e,P.width,P.height):ce(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,$e,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,$e,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xe=n.get(P.depthTexture);xe.__renderTarget=P,(!xe.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),H(P.depthTexture,0);let we=xe.__webglTexture,ue=ge(P);if(P.depthTexture.format===Vr)ce(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0);else if(P.depthTexture.format===ts)ce(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function ct(N){let P=n.get(N),re=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let xe=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),xe){let we=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,xe.removeEventListener("dispose",we)};xe.addEventListener("dispose",we),P.__depthDisposeCallback=we}P.__boundDepthTexture=xe}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");let xe=N.texture.mipmaps;xe&&xe.length>0?qe(P.__webglFramebuffer[0],N):qe(P.__webglFramebuffer,N)}else if(re){P.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[xe]),P.__webglDepthbuffer[xe]===void 0)P.__webglDepthbuffer[xe]=i.createRenderbuffer(),Ze(P.__webglDepthbuffer[xe],N,!1);else{let we=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=P.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,ue)}}else{let xe=N.texture.mipmaps;if(xe&&xe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Ze(P.__webglDepthbuffer,N,!1);else{let we=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,ue)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function E(N,P,re){let xe=n.get(N);P!==void 0&&Ce(xe.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),re!==void 0&&ct(N)}function pe(N){let P=N.texture,re=n.get(N),xe=n.get(P);N.addEventListener("dispose",F);let we=N.textures,ue=N.isWebGLCubeRenderTarget===!0,Be=we.length>1;if(Be||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=P.version,a.memory.textures++),ue){re.__webglFramebuffer=[];for(let Ge=0;Ge<6;Ge++)if(P.mipmaps&&P.mipmaps.length>0){re.__webglFramebuffer[Ge]=[];for(let $e=0;$e<P.mipmaps.length;$e++)re.__webglFramebuffer[Ge][$e]=i.createFramebuffer()}else re.__webglFramebuffer[Ge]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){re.__webglFramebuffer=[];for(let Ge=0;Ge<P.mipmaps.length;Ge++)re.__webglFramebuffer[Ge]=i.createFramebuffer()}else re.__webglFramebuffer=i.createFramebuffer();if(Be)for(let Ge=0,$e=we.length;Ge<$e;Ge++){let rt=n.get(we[Ge]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ce(N)===!1){re.__webglMultisampledFramebuffer=i.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Ge=0;Ge<we.length;Ge++){let $e=we[Ge];re.__webglColorRenderbuffer[Ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,re.__webglColorRenderbuffer[Ge]);let rt=s.convert($e.format,$e.colorSpace),be=s.convert($e.type),Ue=A($e.internalFormat,rt,be,$e.colorSpace,N.isXRRenderTarget===!0),pt=ge(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Ue,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,re.__webglColorRenderbuffer[Ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(re.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(re.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),Te(i.TEXTURE_CUBE_MAP,P);for(let Ge=0;Ge<6;Ge++)if(P.mipmaps&&P.mipmaps.length>0)for(let $e=0;$e<P.mipmaps.length;$e++)Ce(re.__webglFramebuffer[Ge][$e],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,$e);else Ce(re.__webglFramebuffer[Ge],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0);x(P)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let Ge=0,$e=we.length;Ge<$e;Ge++){let rt=we[Ge],be=n.get(rt),Ue=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ue=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ue,be.__webglTexture),Te(Ue,rt),Ce(re.__webglFramebuffer,N,rt,i.COLOR_ATTACHMENT0+Ge,Ue,0),x(rt)&&g(Ue)}t.unbindTexture()}else{let Ge=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ge=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ge,xe.__webglTexture),Te(Ge,P),P.mipmaps&&P.mipmaps.length>0)for(let $e=0;$e<P.mipmaps.length;$e++)Ce(re.__webglFramebuffer[$e],N,P,i.COLOR_ATTACHMENT0,Ge,$e);else Ce(re.__webglFramebuffer,N,P,i.COLOR_ATTACHMENT0,Ge,0);x(P)&&g(Ge),t.unbindTexture()}N.depthBuffer&&ct(N)}function ie(N){let P=N.textures;for(let re=0,xe=P.length;re<xe;re++){let we=P[re];if(x(we)){let ue=C(N),Be=n.get(we).__webglTexture;t.bindTexture(ue,Be),g(ue),t.unbindTexture()}}}let w=[],k=[];function Z(N){if(N.samples>0){if(ce(N)===!1){let P=N.textures,re=N.width,xe=N.height,we=i.COLOR_BUFFER_BIT,ue=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(N),Ge=P.length>1;if(Ge)for(let rt=0;rt<P.length;rt++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let $e=N.texture.mipmaps;$e&&$e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let rt=0;rt<P.length;rt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(we|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(we|=i.STENCIL_BUFFER_BIT)),Ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[rt]);let be=n.get(P[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,re,xe,0,0,re,xe,we,i.NEAREST),h===!0&&(w.length=0,k.length=0,w.push(i.COLOR_ATTACHMENT0+rt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(w.push(ue),k.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,w))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ge)for(let rt=0;rt<P.length;rt++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Be.__webglColorRenderbuffer[rt]);let be=n.get(P[rt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){let P=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ge(N){return Math.min(r.maxSamples,N.samples)}function ce(N){let P=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function se(N){let P=a.render.frame;p.get(N)!==P&&(p.set(N,P),N.update())}function me(N,P){let re=N.colorSpace,xe=N.format,we=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||re!==rr&&re!==Ti&&(Ot.getTransfer(re)===zt?(xe!==Wn||we!==ei)&&yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",re)),P}function Me(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=b,this.setTexture2D=H,this.setTexture2DArray=j,this.setTexture3D=K,this.setTextureCube=le,this.rebindTextures=E,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ce}function Kx(i,e){function t(n,r=Ti){let s,a=Ot.getTransfer(r);if(n===ei)return i.UNSIGNED_BYTE;if(n===So)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ac)return i.BYTE;if(n===oc)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===Mo)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===ur)return i.HALF_FLOAT;if(n===hc)return i.ALPHA;if(n===uc)return i.RGB;if(n===Wn)return i.RGBA;if(n===Vr)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===dc)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===Ao)return i.RG;if(n===To)return i.RG_INTEGER;if(n===Co)return i.RGBA_INTEGER;if(n===Ws||n===Xs||n===qs||n===Ys)if(a===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ws)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ws)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Io||n===Po||n===Do)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ro)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Fo||n===Uo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Lo||n===Fo)return a===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Uo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===No||n===Oo||n===ko||n===Bo||n===zo||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===$o)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===No)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===Jo||n===Ko)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===jo)return a===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===el||n===tl||n===nl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===el)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Is(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:Qx,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gn(new Ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends si{constructor(e,t){super();let n=this,r=null,s=1,a=null,l="local-floor",h=1,c=null,p=null,u=null,m=null,f=null,_=null,v=typeof XRWebGLBinding<"u",x=new Fc,g={},C=t.getContextAttributes(),A=null,T=null,R=[],I=[],F=new bt,V=null,D=new vn;D.viewport=new Jt;let M=new vn;M.viewport=new Jt;let O=[D,M],b=new co,z=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let fe=R[oe];return fe===void 0&&(fe=new Zr,R[oe]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(oe){let fe=R[oe];return fe===void 0&&(fe=new Zr,R[oe]=fe),fe.getGripSpace()},this.getHand=function(oe){let fe=R[oe];return fe===void 0&&(fe=new Zr,R[oe]=fe),fe.getHandSpace()};function H(oe){let fe=I.indexOf(oe.inputSource);if(fe===-1)return;let Ce=R[fe];Ce!==void 0&&(Ce.update(oe.inputSource,oe.frame,c||a),Ce.dispatchEvent({type:oe.type,data:oe.inputSource}))}function j(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",K);for(let oe=0;oe<R.length;oe++){let fe=I[oe];fe!==null&&(I[oe]=null,R[oe].disconnect(fe))}z=null,ee=null,x.reset();for(let oe in g)delete g[oe];e.setRenderTarget(A),f=null,m=null,u=null,r=null,T=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(V),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){s=oe,n.isPresenting===!0&&yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){l=oe,n.isPresenting===!0&&yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(oe){if(r=oe,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",j),r.addEventListener("inputsourceschange",K),C.xrCompatible!==!0&&await t.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(F),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ze=null,qe=null;C.depth&&(qe=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=C.stencil?ts:Vr,Ze=C.stencil?es:Yi);let ct={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:s};u=this.getBinding(),m=u.createProjectionLayer(ct),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),T=new ai(m.textureWidth,m.textureHeight,{format:Wn,type:ei,depthTexture:new Rs(m.textureWidth,m.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let Ce={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Ce),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new ai(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await r.requestReferenceSpace(l),ke.setContext(r),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(oe){for(let fe=0;fe<oe.removed.length;fe++){let Ce=oe.removed[fe],Ze=I.indexOf(Ce);Ze>=0&&(I[Ze]=null,R[Ze].disconnect(Ce))}for(let fe=0;fe<oe.added.length;fe++){let Ce=oe.added[fe],Ze=I.indexOf(Ce);if(Ze===-1){for(let ct=0;ct<R.length;ct++)if(ct>=I.length){I.push(Ce),Ze=ct;break}else if(I[ct]===null){I[ct]=Ce,Ze=ct;break}if(Ze===-1)break}let qe=R[Ze];qe&&qe.connect(Ce)}}let le=new Q,Y=new Q;function q(oe,fe,Ce){le.setFromMatrixPosition(fe.matrixWorld),Y.setFromMatrixPosition(Ce.matrixWorld);let Ze=le.distanceTo(Y),qe=fe.projectionMatrix.elements,ct=Ce.projectionMatrix.elements,E=qe[14]/(qe[10]-1),pe=qe[14]/(qe[10]+1),ie=(qe[9]+1)/qe[5],w=(qe[9]-1)/qe[5],k=(qe[8]-1)/qe[0],Z=(ct[8]+1)/ct[0],ge=E*k,ce=E*Z,se=Ze/(-k+Z),me=se*-k;if(fe.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(me),oe.translateZ(se),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),qe[10]===-1)oe.projectionMatrix.copy(fe.projectionMatrix),oe.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let Me=E+se,N=pe+se,P=ge-me,re=ce+(Ze-me),xe=ie*pe/N*Me,we=w*pe/N*Me;oe.projectionMatrix.makePerspective(P,re,xe,we,Me,N),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function Ae(oe,fe){fe===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(fe.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(r===null)return;let fe=oe.near,Ce=oe.far;x.texture!==null&&(x.depthNear>0&&(fe=x.depthNear),x.depthFar>0&&(Ce=x.depthFar)),b.near=M.near=D.near=fe,b.far=M.far=D.far=Ce,(z!==b.near||ee!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),z=b.near,ee=b.far),b.layers.mask=oe.layers.mask|6,D.layers.mask=b.layers.mask&3,M.layers.mask=b.layers.mask&5;let Ze=oe.parent,qe=b.cameras;Ae(b,Ze);for(let ct=0;ct<qe.length;ct++)Ae(qe[ct],Ze);qe.length===2?q(b,D,M):b.projectionMatrix.copy(D.projectionMatrix),Te(oe,b,Ze)};function Te(oe,fe,Ce){Ce===null?oe.matrix.copy(fe.matrixWorld):(oe.matrix.copy(Ce.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(fe.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(fe.projectionMatrix),oe.projectionMatrixInverse.copy(fe.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Wr*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(m===null&&f===null))return h},this.setFoveation=function(oe){h=oe,m!==null&&(m.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)},this.getCameraTexture=function(oe){return g[oe]};let $=null;function Ie(oe,fe){if(p=fe.getViewerPose(c||a),_=fe,p!==null){let Ce=p.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let Ze=!1;Ce.length!==b.cameras.length&&(b.cameras.length=0,Ze=!0);for(let pe=0;pe<Ce.length;pe++){let ie=Ce[pe],w=null;if(f!==null)w=f.getViewport(ie);else{let Z=u.getViewSubImage(m,ie);w=Z.viewport,pe===0&&(e.setRenderTargetTextures(T,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(T))}let k=O[pe];k===void 0&&(k=new vn,k.layers.enable(pe),k.viewport=new Jt,O[pe]=k),k.matrix.fromArray(ie.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(ie.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(w.x,w.y,w.width,w.height),pe===0&&(b.matrix.copy(k.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ze===!0&&b.cameras.push(k)}let qe=r.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let pe=u.getDepthInformation(Ce[0]);pe&&pe.isValid&&pe.texture&&x.init(pe,r.renderState)}if(qe&&qe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let pe=0;pe<Ce.length;pe++){let ie=Ce[pe].camera;if(ie){let w=g[ie];w||(w=new Is,g[ie]=w);let k=u.getCameraImage(ie);w.sourceTexture=k}}}}for(let Ce=0;Ce<R.length;Ce++){let Ze=I[Ce],qe=R[Ce];Ze!==null&&qe!==void 0&&qe.update(Ze,fe,c||a)}$&&$(oe,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),_=null}let ke=new Gu;ke.setAnimationLoop(Ie),this.setAnimationLoop=function(oe){$=oe},this.dispose=function(){}}},mr=new kn,t_=new Gt;function n_(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,vc(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function r(x,g,C,A,T){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(x,g):g.isMeshToonMaterial?(s(x,g),u(x,g)):g.isMeshPhongMaterial?(s(x,g),p(x,g)):g.isMeshStandardMaterial?(s(x,g),m(x,g),g.isMeshPhysicalMaterial&&f(x,g,T)):g.isMeshMatcapMaterial?(s(x,g),_(x,g)):g.isMeshDepthMaterial?s(x,g):g.isMeshDistanceMaterial?(s(x,g),v(x,g)):g.isMeshNormalMaterial?s(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&l(x,g)):g.isPointsMaterial?h(x,g,C,A):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Sn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Sn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let C=e.get(g),A=C.envMap,T=C.envMapRotation;A&&(x.envMap.value=A,mr.copy(T),mr.x*=-1,mr.y*=-1,mr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),x.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(mr)),x.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function l(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function h(x,g,C,A){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*C,x.scale.value=A*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function p(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function m(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,C){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=C.texture,x.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,g){g.matcap&&(x.matcap.value=g.matcap)}function v(x,g){let C=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(C.matrixWorld),x.nearDistance.value=C.shadow.camera.near,x.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function i_(i,e,t,n){let r={},s={},a=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(C,A){let T=A.program;n.uniformBlockBinding(C,T)}function c(C,A){let T=r[C.id];T===void 0&&(_(C),T=p(C),r[C.id]=T,C.addEventListener("dispose",x));let R=A.program;n.updateUBOMapping(C,R);let I=e.render.frame;s[C.id]!==I&&(m(C),s[C.id]=I)}function p(C){let A=u();C.__bindingPointIndex=A;let T=i.createBuffer(),R=C.__size,I=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,R,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,T),T}function u(){for(let C=0;C<l;C++)if(a.indexOf(C)===-1)return a.push(C),C;return It("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(C){let A=r[C.id],T=C.uniforms,R=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let I=0,F=T.length;I<F;I++){let V=Array.isArray(T[I])?T[I]:[T[I]];for(let D=0,M=V.length;D<M;D++){let O=V[D];if(f(O,I,D,R)===!0){let b=O.__offset,z=Array.isArray(O.value)?O.value:[O.value],ee=0;for(let H=0;H<z.length;H++){let j=z[H],K=v(j);typeof j=="number"||typeof j=="boolean"?(O.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,b+ee,O.__data)):j.isMatrix3?(O.__data[0]=j.elements[0],O.__data[1]=j.elements[1],O.__data[2]=j.elements[2],O.__data[3]=0,O.__data[4]=j.elements[3],O.__data[5]=j.elements[4],O.__data[6]=j.elements[5],O.__data[7]=0,O.__data[8]=j.elements[6],O.__data[9]=j.elements[7],O.__data[10]=j.elements[8],O.__data[11]=0):(j.toArray(O.__data,ee),ee+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,b,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(C,A,T,R){let I=C.value,F=A+"_"+T;if(R[F]===void 0)return typeof I=="number"||typeof I=="boolean"?R[F]=I:R[F]=I.clone(),!0;{let V=R[F];if(typeof I=="number"||typeof I=="boolean"){if(V!==I)return R[F]=I,!0}else if(V.equals(I)===!1)return V.copy(I),!0}return!1}function _(C){let A=C.uniforms,T=0,R=16;for(let F=0,V=A.length;F<V;F++){let D=Array.isArray(A[F])?A[F]:[A[F]];for(let M=0,O=D.length;M<O;M++){let b=D[M],z=Array.isArray(b.value)?b.value:[b.value];for(let ee=0,H=z.length;ee<H;ee++){let j=z[ee],K=v(j),le=T%R,Y=le%K.boundary,q=le+Y;T+=Y,q!==0&&R-q<K.storage&&(T+=R-q),b.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=T,T+=K.storage}}}let I=T%R;return I>0&&(T+=R-I),C.__size=T,C.__cache={},this}function v(C){let A={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(A.boundary=4,A.storage=4):C.isVector2?(A.boundary=8,A.storage=8):C.isVector3||C.isColor?(A.boundary=16,A.storage=12):C.isVector4?(A.boundary=16,A.storage=16):C.isMatrix3?(A.boundary=48,A.storage=48):C.isMatrix4?(A.boundary=64,A.storage=64):C.isTexture?yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):yt("WebGLRenderer: Unsupported uniform value type.",C),A}function x(C){let A=C.target;A.removeEventListener("dispose",x);let T=a.indexOf(A.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function g(){for(let C in r)i.deleteBuffer(r[C]);a=[],r={},s={}}return{bind:h,update:c,dispose:g}}var r_=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ci=null;function s_(){return Ci===null&&(Ci=new Ya(r_,32,32,Ao,ur),Ci.minFilter=On,Ci.magFilter=On,Ci.wrapS=ri,Ci.wrapT=ri,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var al=class{constructor(e={}){let{canvas:t=gu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=new Set([Co,To,Eo]),v=new Set([ei,Yi,Qr,es,So,wo]),x=new Uint32Array(4),g=new Int32Array(4),C=null,A=null,T=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1;this._outputColorSpace=Nn;let V=0,D=0,M=null,O=-1,b=null,z=new Jt,ee=new Jt,H=null,j=new At(0),K=0,le=t.width,Y=t.height,q=1,Ae=null,Te=null,$=new Jt(0,0,le,Y),Ie=new Jt(0,0,le,Y),ke=!1,oe=new $r,fe=!1,Ce=!1,Ze=new Gt,qe=new Q,ct=new Jt,E={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function ie(){return M===null?q:1}let w=n;function k(B,he){return t.getContext(B,he)}try{let B={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ho}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",at,!1),w===null){let he="webgl2";if(w=k(he,B),w===null)throw k(he)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw B("WebGLRenderer: "+B.message),B}let Z,ge,ce,se,me,Me,N,P,re,xe,we,ue,Be,Ge,$e,rt,be,Ue,pt,lt,Je,ft,J,ze;function Oe(){Z=new bg(w),Z.init(),ft=new Kx(w,Z),ge=new dg(w,Z,e,ft),ce=new jx(w,Z),ge.reversedDepthBuffer&&m&&ce.buffers.depth.setReversed(!0),se=new wg(w),me=new Ox,Me=new Jx(w,Z,ce,me,ge,ft,se),N=new pg(I),P=new yg(I),re=new Cp(w),J=new hg(w,re),xe=new Mg(w,re,se,J),we=new Ag(w,xe,re,se),pt=new Eg(w,ge,Me),rt=new fg(me),ue=new Nx(I,N,P,Z,ge,J,rt),Be=new n_(I,me),Ge=new Bx,$e=new Xx(Z),Ue=new cg(I,N,P,ce,we,f,h),be=new Zx(I,we,ge),ze=new i_(w,se,ge,ce),lt=new ug(w,Z,se),Je=new Sg(w,Z,se),se.programs=ue.programs,I.capabilities=ge,I.extensions=Z,I.properties=me,I.renderLists=Ge,I.shadowMap=be,I.state=ce,I.info=se}Oe();let We=new Uc(I,w);this.xr=We,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let B=Z.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Z.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(B){B!==void 0&&(q=B,this.setSize(le,Y,!1))},this.getSize=function(B){return B.set(le,Y)},this.setSize=function(B,he,_e=!0){if(We.isPresenting){yt("WebGLRenderer: Can't change size while VR device is presenting.");return}le=B,Y=he,t.width=Math.floor(B*q),t.height=Math.floor(he*q),_e===!0&&(t.style.width=B+"px",t.style.height=he+"px"),this.setViewport(0,0,B,he)},this.getDrawingBufferSize=function(B){return B.set(le*q,Y*q).floor()},this.setDrawingBufferSize=function(B,he,_e){le=B,Y=he,q=_e,t.width=Math.floor(B*_e),t.height=Math.floor(he*_e),this.setViewport(0,0,B,he)},this.getCurrentViewport=function(B){return B.copy(z)},this.getViewport=function(B){return B.copy($)},this.setViewport=function(B,he,_e,ye){B.isVector4?$.set(B.x,B.y,B.z,B.w):$.set(B,he,_e,ye),ce.viewport(z.copy($).multiplyScalar(q).round())},this.getScissor=function(B){return B.copy(Ie)},this.setScissor=function(B,he,_e,ye){B.isVector4?Ie.set(B.x,B.y,B.z,B.w):Ie.set(B,he,_e,ye),ce.scissor(ee.copy(Ie).multiplyScalar(q).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(B){ce.setScissorTest(ke=B)},this.setOpaqueSort=function(B){Ae=B},this.setTransparentSort=function(B){Te=B},this.getClearColor=function(B){return B.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(B=!0,he=!0,_e=!0){let ye=0;if(B){let de=!1;if(M!==null){let Ve=M.texture.format;de=_.has(Ve)}if(de){let Ve=M.texture.type,Qe=v.has(Ve),Ke=Ue.getClearColor(),et=Ue.getClearAlpha(),ut=Ke.r,mt=Ke.g,dt=Ke.b;Qe?(x[0]=ut,x[1]=mt,x[2]=dt,x[3]=et,w.clearBufferuiv(w.COLOR,0,x)):(g[0]=ut,g[1]=mt,g[2]=dt,g[3]=et,w.clearBufferiv(w.COLOR,0,g))}else ye|=w.COLOR_BUFFER_BIT}he&&(ye|=w.DEPTH_BUFFER_BIT),_e&&(ye|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",at,!1),Ue.dispose(),Ge.dispose(),$e.dispose(),me.dispose(),N.dispose(),P.dispose(),we.dispose(),J.dispose(),ze.dispose(),ue.dispose(),We.dispose(),We.removeEventListener("sessionstart",ui),We.removeEventListener("sessionend",Ii),zn.stop()};function Fe(B){B.preventDefault(),xc("WebGLRenderer: Context Lost."),F=!0}function Se(){xc("WebGLRenderer: Context Restored."),F=!1;let B=se.autoReset,he=be.enabled,_e=be.autoUpdate,ye=be.needsUpdate,de=be.type;Oe(),se.autoReset=B,be.enabled=he,be.autoUpdate=_e,be.needsUpdate=ye,be.type=de}function at(B){It("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function _t(B){let he=B.target;he.removeEventListener("dispose",_t),kt(he)}function kt(B){it(B),me.remove(B)}function it(B){let he=me.get(B).programs;he!==void 0&&(he.forEach(function(_e){ue.releaseProgram(_e)}),B.isShaderMaterial&&ue.releaseShaderCache(B))}this.renderBufferDirect=function(B,he,_e,ye,de,Ve){he===null&&(he=E);let Qe=de.isMesh&&de.matrixWorld.determinant()<0,Ke=ji(B,he,_e,ye,de);ce.setMaterial(ye,Qe);let et=_e.index,ut=1;if(ye.wireframe===!0){if(et=xe.getWireframeAttribute(_e),et===void 0)return;ut=2}let mt=_e.drawRange,dt=_e.attributes.position,gt=mt.start*ut,Nt=(mt.start+mt.count)*ut;Ve!==null&&(gt=Math.max(gt,Ve.start*ut),Nt=Math.min(Nt,(Ve.start+Ve.count)*ut)),et!==null?(gt=Math.max(gt,0),Nt=Math.min(Nt,et.count)):dt!=null&&(gt=Math.max(gt,0),Nt=Math.min(Nt,dt.count));let Xt=Nt-gt;if(Xt<0||Xt===1/0)return;J.setup(de,ye,Ke,_e,et);let Yt,Bt=lt;if(et!==null&&(Yt=re.get(et),Bt=Je,Bt.setIndex(Yt)),de.isMesh)ye.wireframe===!0?(ce.setLineWidth(ye.wireframeLinewidth*ie()),Bt.setMode(w.LINES)):Bt.setMode(w.TRIANGLES);else if(de.isLine){let ht=ye.linewidth;ht===void 0&&(ht=1),ce.setLineWidth(ht*ie()),de.isLineSegments?Bt.setMode(w.LINES):de.isLineLoop?Bt.setMode(w.LINE_LOOP):Bt.setMode(w.LINE_STRIP)}else de.isPoints?Bt.setMode(w.POINTS):de.isSprite&&Bt.setMode(w.TRIANGLES);if(de.isBatchedMesh)if(de._multiDrawInstances!==null)Gr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Bt.renderMultiDrawInstances(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount,de._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Bt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let ht=de._multiDrawStarts,Ft=de._multiDrawCounts,Dt=de._multiDrawCount,en=et?re.get(et).bytesPerElement:1,on=me.get(ye).currentProgram.getUniforms();for(let tn=0;tn<Dt;tn++)on.setValue(w,"_gl_DrawID",tn),Bt.render(ht[tn]/en,Ft[tn])}else if(de.isInstancedMesh)Bt.renderInstances(gt,Xt,de.count);else if(_e.isInstancedBufferGeometry){let ht=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,Ft=Math.min(_e.instanceCount,ht);Bt.renderInstances(gt,Xt,Ft)}else Bt.render(gt,Xt)};function wn(B,he,_e){B.transparent===!0&&B.side===Rn&&B.forceSinglePass===!1?(B.side=Sn,B.needsUpdate=!0,di(B,he,_e),B.side=Si,B.needsUpdate=!0,di(B,he,_e),B.side=Rn):di(B,he,_e)}this.compile=function(B,he,_e=null){_e===null&&(_e=B),A=$e.get(_e),A.init(he),R.push(A),_e.traverseVisible(function(de){de.isLight&&de.layers.test(he.layers)&&(A.pushLight(de),de.castShadow&&A.pushShadow(de))}),B!==_e&&B.traverseVisible(function(de){de.isLight&&de.layers.test(he.layers)&&(A.pushLight(de),de.castShadow&&A.pushShadow(de))}),A.setupLights();let ye=new Set;return B.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Ve=de.material;if(Ve)if(Array.isArray(Ve))for(let Qe=0;Qe<Ve.length;Qe++){let Ke=Ve[Qe];wn(Ke,_e,de),ye.add(Ke)}else wn(Ve,_e,de),ye.add(Ve)}),A=R.pop(),ye},this.compileAsync=function(B,he,_e=null){let ye=this.compile(B,he,_e);return new Promise(de=>{function Ve(){if(ye.forEach(function(Qe){me.get(Qe).currentProgram.isReady()&&ye.delete(Qe)}),ye.size===0){de(B);return}setTimeout(Ve,10)}Z.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let un=null;function ti(B){un&&un(B)}function ui(){zn.stop()}function Ii(){zn.start()}let zn=new Gu;zn.setAnimationLoop(ti),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(B){un=B,We.setAnimationLoop(B),B===null?zn.stop():zn.start()},We.addEventListener("sessionstart",ui),We.addEventListener("sessionend",Ii),this.render=function(B,he){if(he!==void 0&&he.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),he.parent===null&&he.matrixWorldAutoUpdate===!0&&he.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(We.cameraAutoUpdate===!0&&We.updateCamera(he),he=We.getCamera()),B.isScene===!0&&B.onBeforeRender(I,B,he,M),A=$e.get(B,R.length),A.init(he),R.push(A),Ze.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),oe.setFromProjectionMatrix(Ze,Qn,he.reversedDepth),Ce=this.localClippingEnabled,fe=rt.init(this.clippingPlanes,Ce),C=Ge.get(B,T.length),C.init(),T.push(C),We.enabled===!0&&We.isPresenting===!0){let Ve=I.xr.getDepthSensingMesh();Ve!==null&&Xn(Ve,he,-1/0,I.sortObjects)}Xn(B,he,0,I.sortObjects),C.finish(),I.sortObjects===!0&&C.sort(Ae,Te),pe=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,pe&&Ue.addToRenderList(C,B),this.info.render.frame++,fe===!0&&rt.beginShadows();let _e=A.state.shadowsArray;be.render(_e,B,he),fe===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=C.opaque,de=C.transmissive;if(A.setupLights(),he.isArrayCamera){let Ve=he.cameras;if(de.length>0)for(let Qe=0,Ke=Ve.length;Qe<Ke;Qe++){let et=Ve[Qe];ni(ye,de,B,et)}pe&&Ue.render(B);for(let Qe=0,Ke=Ve.length;Qe<Ke;Qe++){let et=Ve[Qe];L(C,B,et,et.viewport)}}else de.length>0&&ni(ye,de,B,he),pe&&Ue.render(B),L(C,B,he);M!==null&&D===0&&(Me.updateMultisampleRenderTarget(M),Me.updateRenderTargetMipmap(M)),B.isScene===!0&&B.onAfterRender(I,B,he),J.resetDefaultState(),O=-1,b=null,R.pop(),R.length>0?(A=R[R.length-1],fe===!0&&rt.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,T.pop(),T.length>0?C=T[T.length-1]:C=null};function Xn(B,he,_e,ye){if(B.visible===!1)return;if(B.layers.test(he.layers)){if(B.isGroup)_e=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(he);else if(B.isLight)A.pushLight(B),B.castShadow&&A.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||oe.intersectsSprite(B)){ye&&ct.setFromMatrixPosition(B.matrixWorld).applyMatrix4(Ze);let Qe=we.update(B),Ke=B.material;Ke.visible&&C.push(B,Qe,Ke,_e,ct.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||oe.intersectsObject(B))){let Qe=we.update(B),Ke=B.material;if(ye&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),ct.copy(B.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),ct.copy(Qe.boundingSphere.center)),ct.applyMatrix4(B.matrixWorld).applyMatrix4(Ze)),Array.isArray(Ke)){let et=Qe.groups;for(let ut=0,mt=et.length;ut<mt;ut++){let dt=et[ut],gt=Ke[dt.materialIndex];gt&&gt.visible&&C.push(B,Qe,gt,_e,ct.z,dt)}}else Ke.visible&&C.push(B,Qe,Ke,_e,ct.z,null)}}let Ve=B.children;for(let Qe=0,Ke=Ve.length;Qe<Ke;Qe++)Xn(Ve[Qe],he,_e,ye)}function L(B,he,_e,ye){let{opaque:de,transmissive:Ve,transparent:Qe}=B;A.setupLightsView(_e),fe===!0&&rt.setGlobalState(I.clippingPlanes,_e),ye&&ce.viewport(z.copy(ye)),de.length>0&&Ct(de,he,_e),Ve.length>0&&Ct(Ve,he,_e),Qe.length>0&&Ct(Qe,he,_e),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function ni(B,he,_e,ye){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;A.state.transmissionRenderTarget[ye.id]===void 0&&(A.state.transmissionRenderTarget[ye.id]=new ai(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?ur:ei,minFilter:qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));let Ve=A.state.transmissionRenderTarget[ye.id],Qe=ye.viewport||z;Ve.setSize(Qe.z*I.transmissionResolutionScale,Qe.w*I.transmissionResolutionScale);let Ke=I.getRenderTarget(),et=I.getActiveCubeFace(),ut=I.getActiveMipmapLevel();I.setRenderTarget(Ve),I.getClearColor(j),K=I.getClearAlpha(),K<1&&I.setClearColor(16777215,.5),I.clear(),pe&&Ue.render(_e);let mt=I.toneMapping;I.toneMapping=Ai;let dt=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),A.setupLightsView(ye),fe===!0&&rt.setGlobalState(I.clippingPlanes,ye),Ct(B,_e,ye),Me.updateMultisampleRenderTarget(Ve),Me.updateRenderTargetMipmap(Ve),Z.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Nt=0,Xt=he.length;Nt<Xt;Nt++){let Yt=he[Nt],{object:Bt,geometry:ht,material:Ft,group:Dt}=Yt;if(Ft.side===Rn&&Bt.layers.test(ye.layers)){let en=Ft.side;Ft.side=Sn,Ft.needsUpdate=!0,qn(Bt,_e,ye,ht,Ft,Dt),Ft.side=en,Ft.needsUpdate=!0,gt=!0}}gt===!0&&(Me.updateMultisampleRenderTarget(Ve),Me.updateRenderTargetMipmap(Ve))}I.setRenderTarget(Ke,et,ut),I.setClearColor(j,K),dt!==void 0&&(ye.viewport=dt),I.toneMapping=mt}function Ct(B,he,_e){let ye=he.isScene===!0?he.overrideMaterial:null;for(let de=0,Ve=B.length;de<Ve;de++){let Qe=B[de],{object:Ke,geometry:et,group:ut}=Qe,mt=Qe.material;mt.allowOverride===!0&&ye!==null&&(mt=ye),Ke.layers.test(_e.layers)&&qn(Ke,he,_e,et,mt,ut)}}function qn(B,he,_e,ye,de,Ve){B.onBeforeRender(I,he,_e,ye,de,Ve),B.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),de.onBeforeRender(I,he,_e,ye,B,Ve),de.transparent===!0&&de.side===Rn&&de.forceSinglePass===!1?(de.side=Sn,de.needsUpdate=!0,I.renderBufferDirect(_e,he,ye,de,B,Ve),de.side=Si,de.needsUpdate=!0,I.renderBufferDirect(_e,he,ye,de,B,Ve),de.side=Rn):I.renderBufferDirect(_e,he,ye,de,B,Ve),B.onAfterRender(I,he,_e,ye,de,Ve)}function di(B,he,_e){he.isScene!==!0&&(he=E);let ye=me.get(B),de=A.state.lights,Ve=A.state.shadowsArray,Qe=de.state.version,Ke=ue.getParameters(B,de.state,Ve,he,_e),et=ue.getProgramCacheKey(Ke),ut=ye.programs;ye.environment=B.isMeshStandardMaterial?he.environment:null,ye.fog=he.fog,ye.envMap=(B.isMeshStandardMaterial?P:N).get(B.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&B.envMap===null?he.environmentRotation:B.envMapRotation,ut===void 0&&(B.addEventListener("dispose",_t),ut=new Map,ye.programs=ut);let mt=ut.get(et);if(mt!==void 0){if(ye.currentProgram===mt&&ye.lightsStateVersion===Qe)return Yn(B,Ke),mt}else Ke.uniforms=ue.getUniforms(B),B.onBeforeCompile(Ke,I),mt=ue.acquireProgram(Ke,et),ut.set(et,mt),ye.uniforms=Ke.uniforms;let dt=ye.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(dt.clippingPlanes=rt.uniform),Yn(B,Ke),ye.needsLights=Pi(B),ye.lightsStateVersion=Qe,ye.needsLights&&(dt.ambientLightColor.value=de.state.ambient,dt.lightProbe.value=de.state.probe,dt.directionalLights.value=de.state.directional,dt.directionalLightShadows.value=de.state.directionalShadow,dt.spotLights.value=de.state.spot,dt.spotLightShadows.value=de.state.spotShadow,dt.rectAreaLights.value=de.state.rectArea,dt.ltc_1.value=de.state.rectAreaLTC1,dt.ltc_2.value=de.state.rectAreaLTC2,dt.pointLights.value=de.state.point,dt.pointLightShadows.value=de.state.pointShadow,dt.hemisphereLights.value=de.state.hemi,dt.directionalShadowMap.value=de.state.directionalShadowMap,dt.directionalShadowMatrix.value=de.state.directionalShadowMatrix,dt.spotShadowMap.value=de.state.spotShadowMap,dt.spotLightMatrix.value=de.state.spotLightMatrix,dt.spotLightMap.value=de.state.spotLightMap,dt.pointShadowMap.value=de.state.pointShadowMap,dt.pointShadowMatrix.value=de.state.pointShadowMatrix),ye.currentProgram=mt,ye.uniformsList=null,mt}function fi(B){if(B.uniformsList===null){let he=B.currentProgram.getUniforms();B.uniformsList=rs.seqWithValue(he.seq,B.uniforms)}return B.uniformsList}function Yn(B,he){let _e=me.get(B);_e.outputColorSpace=he.outputColorSpace,_e.batching=he.batching,_e.batchingColor=he.batchingColor,_e.instancing=he.instancing,_e.instancingColor=he.instancingColor,_e.instancingMorph=he.instancingMorph,_e.skinning=he.skinning,_e.morphTargets=he.morphTargets,_e.morphNormals=he.morphNormals,_e.morphColors=he.morphColors,_e.morphTargetsCount=he.morphTargetsCount,_e.numClippingPlanes=he.numClippingPlanes,_e.numIntersection=he.numClipIntersection,_e.vertexAlphas=he.vertexAlphas,_e.vertexTangents=he.vertexTangents,_e.toneMapping=he.toneMapping}function ji(B,he,_e,ye,de){he.isScene!==!0&&(he=E),Me.resetTextureUnits();let Ve=he.fog,Qe=ye.isMeshStandardMaterial?he.environment:null,Ke=M===null?I.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:rr,et=(ye.isMeshStandardMaterial?P:N).get(ye.envMap||Qe),ut=ye.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,mt=!!_e.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),dt=!!_e.morphAttributes.position,gt=!!_e.morphAttributes.normal,Nt=!!_e.morphAttributes.color,Xt=Ai;ye.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Xt=I.toneMapping);let Yt=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,Bt=Yt!==void 0?Yt.length:0,ht=me.get(ye),Ft=A.state.lights;if(fe===!0&&(Ce===!0||B!==b)){let Ee=B===b&&ye.id===O;rt.setState(ye,B,Ee)}let Dt=!1;ye.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Ft.state.version||ht.outputColorSpace!==Ke||de.isBatchedMesh&&ht.batching===!1||!de.isBatchedMesh&&ht.batching===!0||de.isBatchedMesh&&ht.batchingColor===!0&&de.colorTexture===null||de.isBatchedMesh&&ht.batchingColor===!1&&de.colorTexture!==null||de.isInstancedMesh&&ht.instancing===!1||!de.isInstancedMesh&&ht.instancing===!0||de.isSkinnedMesh&&ht.skinning===!1||!de.isSkinnedMesh&&ht.skinning===!0||de.isInstancedMesh&&ht.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&ht.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&ht.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&ht.instancingMorph===!1&&de.morphTexture!==null||ht.envMap!==et||ye.fog===!0&&ht.fog!==Ve||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==rt.numPlanes||ht.numIntersection!==rt.numIntersection)||ht.vertexAlphas!==ut||ht.vertexTangents!==mt||ht.morphTargets!==dt||ht.morphNormals!==gt||ht.morphColors!==Nt||ht.toneMapping!==Xt||ht.morphTargetsCount!==Bt)&&(Dt=!0):(Dt=!0,ht.__version=ye.version);let en=ht.currentProgram;Dt===!0&&(en=di(ye,he,de));let on=!1,tn=!1,W=!1,te=en.getUniforms(),ae=ht.uniforms;if(ce.useProgram(en.program)&&(on=!0,tn=!0,W=!0),ye.id!==O&&(O=ye.id,tn=!0),on||b!==B){ce.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),te.setValue(w,"projectionMatrix",B.projectionMatrix),te.setValue(w,"viewMatrix",B.matrixWorldInverse);let Pe=te.map.cameraPosition;Pe!==void 0&&Pe.setValue(w,qe.setFromMatrixPosition(B.matrixWorld)),ge.logarithmicDepthBuffer&&te.setValue(w,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&te.setValue(w,"isOrthographic",B.isOrthographicCamera===!0),b!==B&&(b=B,tn=!0,W=!0)}if(de.isSkinnedMesh){te.setOptional(w,de,"bindMatrix"),te.setOptional(w,de,"bindMatrixInverse");let Ee=de.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),te.setValue(w,"boneTexture",Ee.boneTexture,Me))}de.isBatchedMesh&&(te.setOptional(w,de,"batchingTexture"),te.setValue(w,"batchingTexture",de._matricesTexture,Me),te.setOptional(w,de,"batchingIdTexture"),te.setValue(w,"batchingIdTexture",de._indirectTexture,Me),te.setOptional(w,de,"batchingColorTexture"),de._colorsTexture!==null&&te.setValue(w,"batchingColorTexture",de._colorsTexture,Me));let Re=_e.morphAttributes;if((Re.position!==void 0||Re.normal!==void 0||Re.color!==void 0)&&pt.update(de,_e,en),(tn||ht.receiveShadow!==de.receiveShadow)&&(ht.receiveShadow=de.receiveShadow,te.setValue(w,"receiveShadow",de.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(ae.envMap.value=et,ae.flipEnvMap.value=et.isCubeTexture&&et.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&he.environment!==null&&(ae.envMapIntensity.value=he.environmentIntensity),ae.dfgLUT!==void 0&&(ae.dfgLUT.value=s_()),tn&&(te.setValue(w,"toneMappingExposure",I.toneMappingExposure),ht.needsLights&&as(ae,W),Ve&&ye.fog===!0&&Be.refreshFogUniforms(ae,Ve),Be.refreshMaterialUniforms(ae,ye,q,Y,A.state.transmissionRenderTarget[B.id]),rs.upload(w,fi(ht),ae,Me)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(rs.upload(w,fi(ht),ae,Me),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&te.setValue(w,"center",de.center),te.setValue(w,"modelViewMatrix",de.modelViewMatrix),te.setValue(w,"normalMatrix",de.normalMatrix),te.setValue(w,"modelMatrix",de.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let Ee=ye.uniformsGroups;for(let Pe=0,Ne=Ee.length;Pe<Ne;Pe++){let De=Ee[Pe];ze.update(De,en),ze.bind(De,en)}}return en}function as(B,he){B.ambientLightColor.needsUpdate=he,B.lightProbe.needsUpdate=he,B.directionalLights.needsUpdate=he,B.directionalLightShadows.needsUpdate=he,B.pointLights.needsUpdate=he,B.pointLightShadows.needsUpdate=he,B.spotLights.needsUpdate=he,B.spotLightShadows.needsUpdate=he,B.rectAreaLights.needsUpdate=he,B.hemisphereLights.needsUpdate=he}function Pi(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(B,he,_e){let ye=me.get(B);ye.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),me.get(B.texture).__webglTexture=he,me.get(B.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:_e,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,he){let _e=me.get(B);_e.__webglFramebuffer=he,_e.__useDefaultFramebuffer=he===void 0};let vr=w.createFramebuffer();this.setRenderTarget=function(B,he=0,_e=0){M=B,V=he,D=_e;let ye=!0,de=null,Ve=!1,Qe=!1;if(B){let et=me.get(B);if(et.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(w.FRAMEBUFFER,null),ye=!1;else if(et.__webglFramebuffer===void 0)Me.setupRenderTarget(B);else if(et.__hasExternalTextures)Me.rebindTextures(B,me.get(B.texture).__webglTexture,me.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let dt=B.depthTexture;if(et.__boundDepthTexture!==dt){if(dt!==null&&me.has(dt)&&(B.width!==dt.image.width||B.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(B)}}let ut=B.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Qe=!0);let mt=me.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(mt[he])?de=mt[he][_e]:de=mt[he],Ve=!0):B.samples>0&&Me.useMultisampledRTT(B)===!1?de=me.get(B).__webglMultisampledFramebuffer:Array.isArray(mt)?de=mt[_e]:de=mt,z.copy(B.viewport),ee.copy(B.scissor),H=B.scissorTest}else z.copy($).multiplyScalar(q).floor(),ee.copy(Ie).multiplyScalar(q).floor(),H=ke;if(_e!==0&&(de=vr),ce.bindFramebuffer(w.FRAMEBUFFER,de)&&ye&&ce.drawBuffers(B,de),ce.viewport(z),ce.scissor(ee),ce.setScissorTest(H),Ve){let et=me.get(B.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+he,et.__webglTexture,_e)}else if(Qe){let et=he;for(let ut=0;ut<B.textures.length;ut++){let mt=me.get(B.textures[ut]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+ut,mt.__webglTexture,_e,et)}}else if(B!==null&&_e!==0){let et=me.get(B.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,et.__webglTexture,_e)}O=-1},this.readRenderTargetPixels=function(B,he,_e,ye,de,Ve,Qe,Ke=0){if(!(B&&B.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=me.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Qe!==void 0&&(et=et[Qe]),et){ce.bindFramebuffer(w.FRAMEBUFFER,et);try{let ut=B.textures[Ke],mt=ut.format,dt=ut.type;if(!ge.textureFormatReadable(mt)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(dt)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}he>=0&&he<=B.width-ye&&_e>=0&&_e<=B.height-de&&(B.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Ke),w.readPixels(he,_e,ye,de,ft.convert(mt),ft.convert(dt),Ve))}finally{let ut=M!==null?me.get(M).__webglFramebuffer:null;ce.bindFramebuffer(w.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(B,he,_e,ye,de,Ve,Qe,Ke=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=me.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Qe!==void 0&&(et=et[Qe]),et)if(he>=0&&he<=B.width-ye&&_e>=0&&_e<=B.height-de){ce.bindFramebuffer(w.FRAMEBUFFER,et);let ut=B.textures[Ke],mt=ut.format,dt=ut.type;if(!ge.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,gt),w.bufferData(w.PIXEL_PACK_BUFFER,Ve.byteLength,w.STREAM_READ),B.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Ke),w.readPixels(he,_e,ye,de,ft.convert(mt),ft.convert(dt),0);let Nt=M!==null?me.get(M).__webglFramebuffer:null;ce.bindFramebuffer(w.FRAMEBUFFER,Nt);let Xt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await xu(w,Xt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,gt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Ve),w.deleteBuffer(gt),w.deleteSync(Xt),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,he=null,_e=0){let ye=Math.pow(2,-_e),de=Math.floor(B.image.width*ye),Ve=Math.floor(B.image.height*ye),Qe=he!==null?he.x:0,Ke=he!==null?he.y:0;Me.setTexture2D(B,0),w.copyTexSubImage2D(w.TEXTURE_2D,_e,0,0,Qe,Ke,de,Ve),ce.unbindTexture()};let yr=w.createFramebuffer(),os=w.createFramebuffer();this.copyTextureToTexture=function(B,he,_e=null,ye=null,de=0,Ve=null){Ve===null&&(de!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ve=de,de=0):Ve=0);let Qe,Ke,et,ut,mt,dt,gt,Nt,Xt,Yt=B.isCompressedTexture?B.mipmaps[Ve]:B.image;if(_e!==null)Qe=_e.max.x-_e.min.x,Ke=_e.max.y-_e.min.y,et=_e.isBox3?_e.max.z-_e.min.z:1,ut=_e.min.x,mt=_e.min.y,dt=_e.isBox3?_e.min.z:0;else{let Re=Math.pow(2,-de);Qe=Math.floor(Yt.width*Re),Ke=Math.floor(Yt.height*Re),B.isDataArrayTexture?et=Yt.depth:B.isData3DTexture?et=Math.floor(Yt.depth*Re):et=1,ut=0,mt=0,dt=0}ye!==null?(gt=ye.x,Nt=ye.y,Xt=ye.z):(gt=0,Nt=0,Xt=0);let Bt=ft.convert(he.format),ht=ft.convert(he.type),Ft;he.isData3DTexture?(Me.setTexture3D(he,0),Ft=w.TEXTURE_3D):he.isDataArrayTexture||he.isCompressedArrayTexture?(Me.setTexture2DArray(he,0),Ft=w.TEXTURE_2D_ARRAY):(Me.setTexture2D(he,0),Ft=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,he.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,he.unpackAlignment);let Dt=w.getParameter(w.UNPACK_ROW_LENGTH),en=w.getParameter(w.UNPACK_IMAGE_HEIGHT),on=w.getParameter(w.UNPACK_SKIP_PIXELS),tn=w.getParameter(w.UNPACK_SKIP_ROWS),W=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Yt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Yt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,ut),w.pixelStorei(w.UNPACK_SKIP_ROWS,mt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,dt);let te=B.isDataArrayTexture||B.isData3DTexture,ae=he.isDataArrayTexture||he.isData3DTexture;if(B.isDepthTexture){let Re=me.get(B),Ee=me.get(he),Pe=me.get(Re.__renderTarget),Ne=me.get(Ee.__renderTarget);ce.bindFramebuffer(w.READ_FRAMEBUFFER,Pe.__webglFramebuffer),ce.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let De=0;De<et;De++)te&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,me.get(B).__webglTexture,de,dt+De),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,me.get(he).__webglTexture,Ve,Xt+De)),w.blitFramebuffer(ut,mt,Qe,Ke,gt,Nt,Qe,Ke,w.DEPTH_BUFFER_BIT,w.NEAREST);ce.bindFramebuffer(w.READ_FRAMEBUFFER,null),ce.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(de!==0||B.isRenderTargetTexture||me.has(B)){let Re=me.get(B),Ee=me.get(he);ce.bindFramebuffer(w.READ_FRAMEBUFFER,yr),ce.bindFramebuffer(w.DRAW_FRAMEBUFFER,os);for(let Pe=0;Pe<et;Pe++)te?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Re.__webglTexture,de,dt+Pe):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Re.__webglTexture,de),ae?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ee.__webglTexture,Ve,Xt+Pe):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ee.__webglTexture,Ve),de!==0?w.blitFramebuffer(ut,mt,Qe,Ke,gt,Nt,Qe,Ke,w.COLOR_BUFFER_BIT,w.NEAREST):ae?w.copyTexSubImage3D(Ft,Ve,gt,Nt,Xt+Pe,ut,mt,Qe,Ke):w.copyTexSubImage2D(Ft,Ve,gt,Nt,ut,mt,Qe,Ke);ce.bindFramebuffer(w.READ_FRAMEBUFFER,null),ce.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else ae?B.isDataTexture||B.isData3DTexture?w.texSubImage3D(Ft,Ve,gt,Nt,Xt,Qe,Ke,et,Bt,ht,Yt.data):he.isCompressedArrayTexture?w.compressedTexSubImage3D(Ft,Ve,gt,Nt,Xt,Qe,Ke,et,Bt,Yt.data):w.texSubImage3D(Ft,Ve,gt,Nt,Xt,Qe,Ke,et,Bt,ht,Yt):B.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Ve,gt,Nt,Qe,Ke,Bt,ht,Yt.data):B.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Ve,gt,Nt,Yt.width,Yt.height,Bt,Yt.data):w.texSubImage2D(w.TEXTURE_2D,Ve,gt,Nt,Qe,Ke,Bt,ht,Yt);w.pixelStorei(w.UNPACK_ROW_LENGTH,Dt),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,en),w.pixelStorei(w.UNPACK_SKIP_PIXELS,on),w.pixelStorei(w.UNPACK_SKIP_ROWS,tn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,W),Ve===0&&he.generateMipmaps&&w.generateMipmap(Ft),ce.unbindTexture()},this.initRenderTarget=function(B){me.get(B).__webglFramebuffer===void 0&&Me.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Me.setTextureCube(B,0):B.isData3DTexture?Me.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Me.setTexture2DArray(B,0):Me.setTexture2D(B,0),ce.unbindTexture()},this.resetState=function(){V=0,D=0,M=null,ce.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var Ku=nh(Ju()),Ri=null,cl=!1;async function Js(){if(cl)return Ri;if(Ri=await(0,Ku.default)({locateFile:()=>typeof window<"u"&&window.STEPVIEWER_WASM_URL||typeof globalThis<"u"&&globalThis.STEPVIEWER_WASM_URL||"/vendor/stepviewer/occt-import-js.wasm"}),!Ri||typeof Ri.ReadStepFile!="function")throw new Error("WASM \u521D\u59CB\u5316\u5931\u8D25\uFF1AReadStepFile \u65B9\u6CD5\u4E0D\u53EF\u7528");return cl=!0,Ri}function kc(i){if(!cl||!Ri)throw new Error("StepParser \u672A\u521D\u59CB\u5316\uFF0C\u8BF7\u5148\u8C03\u7528 await initParser()");let e=i instanceof ArrayBuffer?new Uint8Array(i):i;if(!e||e.byteLength===0)throw new Error("STEP \u6587\u4EF6\u4E3A\u7A7A");let t=0;for(e.length>=3&&e[0]===239&&e[1]===187&&e[2]===191&&(t=3);t<e.length&&(e[t]===32||e[t]===9||e[t]===10||e[t]===13);)t++;let n=Math.min(e.length-t,32),r=new TextDecoder("ascii").decode(e.slice(t,t+n));if(!r.startsWith("ISO-10303-21"))throw new Error(`\u6587\u4EF6\u5934\u4E0D\u662F ISO-10303-21\uFF08\u9996\u6BB5: ${JSON.stringify(r.slice(0,24))}\uFF09\uFF0C\u8BF7\u786E\u8BA4\u4E0A\u4F20\u7684\u662F\u5408\u6CD5 STEP \u6587\u4EF6`);try{return Ri.ReadStepFile(e,null)}catch(s){throw new Error("STEP \u89E3\u6790\u5F02\u5E38\uFF08occt \u629B\u51FA\uFF09: "+(s?.message||String(s)))}}function Qu(i,e){if(!cl||!Ri)throw new Error("StepParser \u672A\u521D\u59CB\u5316\uFF0C\u8BF7\u5148\u8C03\u7528 await initParser()");let t=i instanceof Uint8Array?i:new Uint8Array(i);if(!t||t.byteLength===0)throw new Error("BREP \u6587\u4EF6\u4E3A\u7A7A");return Ri.ReadBrepFile(t,e||null)}function ed(i,e,t={}){let{scene:n,camera:r,controls:s}=e,{showEdges:a=!0,asyncEdges:l=!0,batchSize:h=1,onProgress:c}=t;if(!i)throw new Error("\u89E3\u6790\u7ED3\u679C\u4E3A\u7A7A");if(i.success===!1){let u=!!(i.root&&(i.root.name||Array.isArray(i.root.meshes)&&i.root.meshes.length>0||Array.isArray(i.root.children)&&i.root.children.length>0)),m=Array.isArray(i.meshes)?i.meshes.length:0,f;throw!u&&m===0?f="\u672A\u8BC6\u522B\u5230\u4EFB\u4F55\u51E0\u4F55\u4F53\uFF08STEP \u7ED3\u6784\u635F\u574F / \u8BED\u6CD5\u9519\u8BEF\uFF0C\u8BE6\u89C1\u6D4F\u89C8\u5668\u63A7\u5236\u53F0\uFF09":m===0?f="\u8BC6\u522B\u5230\u6811\u7ED3\u6784\u4F46\u672A\u751F\u6210\u4EFB\u4F55 mesh\uFF08\u53EF\u80FD\u51E0\u4F55\u7C7B\u578B\u4E0D\u88AB occt \u652F\u6301\uFF09":f="\u89E3\u6790\u4E2D\u9014\u5931\u8D25\uFF08\u90E8\u5206 mesh \u5DF2\u751F\u6210\u4F46\u672A\u5B8C\u6574\uFF0C\u8BE6\u89C1\u6D4F\u89C8\u5668\u63A7\u5236\u53F0 occt \u9519\u8BEF\u65E5\u5FD7\uFF09",new Error("STEP \u89E3\u6790\u5931\u8D25\uFF1A"+f)}if(!i.meshes||!Array.isArray(i.meshes)||i.meshes.length===0)throw new Error("\u89E3\u6790\u7ED3\u679C\u4E0D\u5305\u542B\u4EFB\u4F55 mesh");let p=i.meshes.length;return new Promise(u=>{let m=new Map,f=new Hn,_=new Hn;_.visible=a&&!l,f.add(_);let v=0,x=0,g=new Map,C=new Map;(function b(z){Array.isArray(z)&&z.forEach((ee,H)=>{let j=(ee.name||"body_"+H)+"|"+H+"|"+Math.random().toString(36).slice(2,7);Array.isArray(ee.meshes)&&ee.meshes.forEach(K=>{g.set(K,j),C.set(K,ee.name||"\u96F6\u4EF6 "+(H+1))}),ee.children&&ee.children.length>0&&b(ee.children)})})(i.root?i.root.children||[]:[]);let A=new Map;function T(b,z,ee){return Math.round(b/1)+"|"+Math.round(z/1)+"|"+Math.round(ee/1)}c&&c({phase:"render",current:0,total:p,message:"\u5F00\u59CB\u6E32\u67D3\u6A21\u578B..."});let R=new Set;(function b(z){Array.isArray(z)&&z.forEach(ee=>{Array.isArray(ee.meshes)&&ee.meshes.forEach(H=>R.add(H)),ee.children&&ee.children.length>0&&b(ee.children)})})(i.root?i.root.children||[]:[]);let I=(i.meshes||[]).length,F=0,V=0,D=[];for(let b=0;b<I;b++)R.has(b)||(F++,D.length<5&&D.push(b));R.forEach(b=>{(b<0||b>=I)&&V++}),console.log("[StepParser] mesh \u5BF9\u8D26: result.meshes="+I+" treeNode.meshes \u7D22\u5F15="+R.size+" mesh \u5728 tree \u4E2D\u7F3A\u5931="+F+" tree \u7D22\u5F15\u8D85\u51FA result.meshes="+V,"\u793A\u4F8B\u7F3A\u5931 mesh \u4E0B\u6807:",D),console.log("[StepParser] occt root \u5B50\u8282\u70B9\u6570\u91CF:",Array.isArray(i.root&&i.root.children)?i.root.children.length:0);function M(){if(!n||!r||!s||s._aifixDisposed){O();return}let b=0;for(;b<h&&v<p;){let z=i.meshes[v];c&&c({phase:"render",current:v+1,total:p,message:`\u6E32\u67D3\u96F6\u4EF6 ${v+1}/${p}`,percent:Math.round((v+1)/p*100)});let ee=new Map,H=z.attributes.position.array,j=z.attributes.normal?z.attributes.normal.array:null,K=z.index?z.index.array:null,le=[],Y=[],q=[],Ae=[],Te=0,$=!1,Ie=[1,1,1];if(!!(z.brep_faces&&z.brep_faces.length>0))for(let ie=0;ie<z.brep_faces.length;ie++){let w=z.brep_faces[ie],k;w.color&&Array.isArray(w.color)&&w.color.length>=3?(k=[w.color[0],w.color[1],w.color[2]],$=!0):z.color&&Array.isArray(z.color)&&z.color.length>=3?k=[z.color[0],z.color[1],z.color[2]]:k=Ie,ee.set(x+ie,{r:k[0],g:k[1],b:k[2]});let Z=K?Math.max(0,Math.min(w.last,K.length/3-1)-w.first+1):0;for(let ge=0;ge<Z;ge++){let ce=w.first+ge,se=K[ce*3],me=K[ce*3+1],Me=K[ce*3+2];for(let N of[se,me,Me])le.push(H[N*3],H[N*3+1],H[N*3+2]),j&&Y.push(j[N*3],j[N*3+1],j[N*3+2]),q.push(k[0],k[1],k[2]);Ae.push(Te,Te+1,Te+2),Te+=3}w.first=Te/3-Z,w.last=w.first+Z-1}else{let ie;z.color?ie=[z.color[0],z.color[1],z.color[2]]:ie=Ie;let w=H.length/3;for(let k=0;k<w;k++)q.push(ie[0],ie[1],ie[2]);for(let k=0;k<H.length;k++)le.push(H[k]);if(j)for(let k=0;k<j.length;k++)Y.push(j[k]);if(K)for(let k=0;k<K.length;k++)Ae.push(K[k]);else for(let k=0;k<w;k++)Ae.push(k)}let oe=new nn;oe.setAttribute("position",new Vt(new Float32Array(le),3)),Y.length>0?oe.setAttribute("normal",new Vt(new Float32Array(Y),3)):z.attributes.normal&&oe.setAttribute("normal",new Vt(z.attributes.normal.array,3)),oe.setAttribute("color",new Vt(new Float32Array(q),3)),Ae.length>0&&oe.setIndex(new Mn(new Uint32Array(Ae),1)),!oe.attributes.normal&&oe.attributes.position&&oe.computeVertexNormals();let fe=new Fs({color:16777215,vertexColors:!0,side:Rn,polygonOffset:!0,polygonOffsetFactor:1,metalness:.3,roughness:.4});fe.polygonOffsetUnit=1;let Ce=new gn(oe,fe);Ce.userData.meshIndex=v;let Ze=0,qe=0,ct=0;if(z.attributes.position){let ie=z.attributes.position.array;if(ie.length/3>0){let k=1/0,Z=1/0,ge=1/0,ce=-1/0,se=-1/0,me=-1/0;for(let Me=0;Me<ie.length;Me+=3){let N=ie[Me],P=ie[Me+1],re=ie[Me+2];N<k&&(k=N),N>ce&&(ce=N),P<Z&&(Z=P),P>se&&(se=P),re<ge&&(ge=re),re>me&&(me=re)}Ze=(k+ce)/2,qe=(Z+se)/2,ct=(ge+me)/2}}let E=g.get(v);if(!E){let ie=T(Ze,qe,ct);A.has(ie)?E=A.get(ie):(E="geomhash_"+ie,A.set(ie,E))}Ce.userData.bodyId=E;let pe=C.get(v);if(pe&&(Ce.userData.bodyLabel=pe,Ce.userData.productName=pe,Ce.name||(Ce.name=pe)),f.add(Ce),z.brep_faces&&z.brep_faces.length>0){for(let ie=0;ie<z.brep_faces.length;ie++)z.brep_faces[ie].globalId=x+ie;m.set(Ce,{faces:z.brep_faces,geometry:oe,baseColors:new Float32Array(q),stpFaceColorMap:ee,occtPerFaceColorUsed:$}),x+=z.brep_faces.length}if(a&&!l){let ie=new Vi({color:2236962}),w=null;z.brep_faces&&z.brep_faces.length>0&&(w=td(oe,z.brep_faces)),w||(w=new jr(oe,5));let k=new ar(w,ie);k.userData.meshIndex=v,_.add(k)}v++,b++}v<p?requestAnimationFrame(M):O()}function O(){if(!n||!r||!s||s._aifixDisposed){u({meshBrepMap:m,meshes:i.meshes,treeData:[],currentModel:f});return}let b=new Cn().setFromObject(f),z=b.getCenter(new Q);f.position.sub(z);let ee=b.getSize(new Q),j=Math.max(ee.x,ee.y,ee.z)*2;r.position.set(j,j,j),s.target.set(0,0,0),s.update(),n.add(f);let K=nd(i.root?i.root.children||[]:[],0,g);c&&c({phase:"complete",current:p,total:p,message:"\u52A0\u8F7D\u5B8C\u6210",percent:100}),a&&l&&a_(f,_,p,c,m),u({meshBrepMap:m,meshes:i.meshes,treeData:K,currentModel:f})}requestAnimationFrame(M)})}function td(i,e){if(!e||!Array.isArray(e)||e.length===0||!i||!i.attributes||!i.attributes.position)return null;let t=i.attributes.position.array,n=i.index?i.index.array:null,r=n?n.length/3:t.length/9;if(r===0)return null;let s=new Int32Array(r).fill(-1);for(let f=0;f<e.length;f++){let _=e[f];if(typeof _.first!="number"||typeof _.last!="number")continue;let v=Math.min(_.last,r-1);for(let x=_.first;x<=v;x++)s[x]=f}let a=1e4,l=new Map;function h(f){return Math.round(t[f*3]*a)+","+Math.round(t[f*3+1]*a)+","+Math.round(t[f*3+2]*a)}function c(f,_,v){let x=h(f),g=h(_),C=x<g?x+"|"+g:g+"|"+x,A=l.get(C);A||(A=[],l.set(C,A));let T=x<g?f:_,R=x<g?_:f;A.push({triIdx:v,faceId:s[v],a:T,b:R})}for(let f=0;f<r;f++){let _=n?n[f*3]:f*3,v=n?n[f*3+1]:f*3+1,x=n?n[f*3+2]:f*3+2;c(_,v,f),c(v,x,f),c(_,x,f)}let p=[];for(let[,f]of l){if(f.length===1){p.push(f[0].a,f[0].b);continue}new Set(f.map(v=>v.faceId)).size>1&&p.push(f[0].a,f[0].b)}if(p.length===0)return null;let u=new Float32Array(p.length*3);for(let f=0;f<p.length;f++){let _=p[f];u[f*3]=t[_*3],u[f*3+1]=t[_*3+1],u[f*3+2]=t[_*3+2]}let m=new nn;return m.setAttribute("position",new Vt(u,3)),m}function a_(i,e,t,n,r){n&&n({phase:"edges",current:0,total:t,message:"\u751F\u6210\u8FB9\u7F18\u7EBF...",percent:95});let s=i.children.filter(c=>c.isMesh),a=0,l=5;function h(){let c=0;for(;c<l&&a<s.length;){let p=s[a],u=new Vi({color:2236962}),m=r?r.get(p):null,f=null;m&&m.faces&&m.faces.length>0&&(f=td(p.geometry,m.faces)),f||(f=new jr(p.geometry,5));let _=new ar(f,u);_.userData.meshIndex=p.userData.meshIndex,(p.visible===!1||p.userData.bodyHidden===!0)&&(_.visible=!1),e.add(_),n&&n({phase:"edges",current:a+1,total:s.length,message:`\u751F\u6210\u8FB9\u7F18\u7EBF ${a+1}/${s.length}`,percent:95+Math.round((a+1)/s.length*5)}),a++,c++}a<s.length?requestAnimationFrame(h):(e.visible=!0,n&&n({phase:"edges",current:s.length,total:s.length,message:"\u8FB9\u7F18\u7EBF\u751F\u6210\u5B8C\u6210",percent:100}))}setTimeout(()=>requestAnimationFrame(h),50)}function nd(i,e=0,t=null){return(i||[]).map((n,r)=>{let s=null;t&&Array.isArray(n.meshes)&&n.meshes.length>0&&(s=t.get(n.meshes[0])||null);let a={id:e+"_"+r+"_"+Math.random().toString(36).substr(2,5),bodyId:s,label:n.name||"\u96F6\u4EF6 "+(r+1),type:n.children&&n.children.length>0?"assembly":"part",level:e,meshIndices:Array.isArray(n.meshes)?[...n.meshes]:[],raw:n};return n.children&&n.children.length>0&&(a.children=nd(n.children,e+1,t)),a})}var ld=nh(rd());var o_=/^(Part|PartDesign)::/,l_=/Part2D/;var zc={linearDeflectionType:"bounding_box_ratio",linearDeflection:.0012,angularDeflection:.28};function xr(i,e){if(!i)return null;for(let t of i.children||[])if(t.tagName===e)return t;return null}function sd(i){let e=new Map,t=xr(i,"Properties");if(!t)return e;for(let n of t.children)(n.tagName==="Property"||n.tagName==="_Property")&&e.set(n.getAttribute("name"),n);return e}function ad(i){let e=xr(i,"String");return e?e.getAttribute("value"):void 0}function od(i,e){let t=xr(i,"Bool");return t?t.getAttribute("value")!=="false":e}function c_(i){let e=i?i.querySelector("PropertyPlacement"):null;if(!e)return null;let t=(s,a=0)=>{let l=parseFloat(e.getAttribute(s));return Number.isFinite(l)?l:a},n=new Q(t("Px"),t("Py"),t("Pz")),r=new pn(t("Q0"),t("Q1"),t("Q2"),t("Q3",1));return r.lengthSq()<1e-12&&r.set(0,0,0,1),r.normalize(),new Gt().compose(n,r,new Q(1,1,1))}function h_(i){let e=[];if(!i)return e;for(let t of i.querySelectorAll("Link")){let n=t.getAttribute("value");n&&e.push(n)}return e}function hl(i){let e=Number(i);return Number.isFinite(e)?(e>>>=0,[(e>>>24&255)/255,(e>>>16&255)/255,(e>>>8&255)/255]):null}async function u_(i,e){if(!e)return null;let t=xr(e,"ColorList");if(!t)return null;let n=[];for(let p of t.children||[])if(p.tagName==="Color"){let u=hl(p.getAttribute("value"));u&&n.push(u)}if(n.length)return n;let r=t.getAttribute("file");if(!r)return null;let s=i.file(r);if(!s)return null;let a=await s.async("uint8array");if(a.byteLength<4)return null;let l=new DataView(a.buffer,a.byteOffset,a.byteLength),h=l.getUint32(0,!0),c=[];for(let p=0;p<h;p++){let u=4+p*4;if(u+4>a.byteLength)break;let m=hl(l.getUint32(u,!0));m&&c.push(m)}return c.length?c:null}async function d_(i,e){if(!e)return null;let t=xr(e,"MaterialList");if(!t)return null;let n=t.getAttribute("file");if(!n)return null;let r=i.file(n);if(!r)return null;let s=await r.async("uint8array");if(s.byteLength<4)return null;let a=new DataView(s.buffer,s.byteOffset,s.byteLength),l=a.getUint32(0,!0),h=[];for(let c=0;c<l;c++){let p=4+c*24;if(p+24>s.byteLength)break;let u=hl(a.getUint32(p+4,!0));u&&h.push(u)}return h.length?h:null}function f_(i){let e=new Map;for(let n of i||[]){let r=n.slice(0,3).map(a=>Math.round(a*1e3)).join(","),s=e.get(r);s?s.count+=1:e.set(r,{count:1,color:n})}let t=null;for(let n of e.values())(!t||n.count>t.count)&&(t=n);return t?t.color:null}function cd(i,e){let t=e.matrix;if(t){let n=i.attributes&&i.attributes.position&&i.attributes.position.array;if(n)for(let s=0;s<n.length;s+=3){let a=n[s],l=n[s+1],h=n[s+2];n[s]=t[0]*a+t[4]*l+t[8]*h+t[12],n[s+1]=t[1]*a+t[5]*l+t[9]*h+t[13],n[s+2]=t[2]*a+t[6]*l+t[10]*h+t[14]}let r=i.attributes&&i.attributes.normal&&i.attributes.normal.array;if(r)for(let s=0;s<r.length;s+=3){let a=r[s],l=r[s+1],h=r[s+2],c=t[0]*a+t[4]*l+t[8]*h,p=t[1]*a+t[5]*l+t[9]*h,u=t[2]*a+t[6]*l+t[10]*h,m=Math.hypot(c,p,u)||1;r[s]=c/m,r[s+1]=p/m,r[s+2]=u/m}}if(e.faceColors&&e.faceColors.length){let n=Array.isArray(i.brep_faces)?i.brep_faces:null;if(e.faceColors.length>1&&n&&n.length===e.faceColors.length)for(let r=0;r<n.length;r++)n[r].color=e.faceColors[r];else i.color=f_(e.faceColors)||e.faceColors[0]}else e.color&&(i.color=e.color)}async function hd(i,e={}){let t=performance.now(),n=($,Ie)=>{e.onPhase&&e.onPhase($,Ie)};n("\u89E3\u538B FCStd\u2026",2);let r;try{r=await ld.default.loadAsync(i,{onUpdate($){$&&$.percent&&n("\u89E3\u538B FCStd\u2026",2+Math.min(13,$.percent*.13))}})}catch($){throw new Error("\u4E0D\u662F\u6709\u6548\u7684 FCStd/ZIP \u6587\u4EF6: "+($.message||$))}let s=r.file("Document.xml");if(!s)throw new Error("FCStd \u4E2D\u7F3A\u5C11 Document.xml");let a=await s.async("string"),l=r.file("GuiDocument.xml"),h=l?await l.async("string"):null;n("\u89E3\u6790\u6587\u6863\u7ED3\u6784\u2026",18);let c=new DOMParser,p=c.parseFromString(a,"text/xml");if(p.querySelector("parsererror"))throw new Error("Document.xml \u89E3\u6790\u5931\u8D25");let u=new Map;for(let $ of p.querySelectorAll("Objects > Object")){let Ie=$.getAttribute("name");Ie&&u.set(Ie,$.getAttribute("type")||"")}let m=new Map;if(h){let $=c.parseFromString(h,"text/xml");if(!$.querySelector("parsererror"))for(let Ie of $.querySelectorAll("ViewProviderData > ViewProvider")){let ke=Ie.getAttribute("name");ke&&m.set(ke,sd(Ie))}}let f=p.querySelector("ObjectData");if(!f)throw new Error("Document.xml \u4E2D\u7F3A\u5C11 ObjectData");let _=[...f.children].filter($=>$.tagName==="Object"),v=[],x=new Map,g=new Map,C=[],A="",T=xr(p.documentElement,"Properties");if(T)for(let $ of T.children)$.getAttribute&&$.getAttribute("name")==="Label"&&(A=ad($)||"");for(let $=0;$<_.length;$++){let Ie=_[$],ke=Ie.getAttribute("name");if(!ke)continue;g.set(ke,$);let oe=u.get(ke)||"",fe=sd(Ie),Ce=ad(fe.get("Label"))||ke,Ze=h_(fe.get("Group"));Ze.length&&x.set(ke,{name:ke,label:Ce,type:oe,children:Ze});let qe=fe.get("Shape"),ct=qe?qe.querySelector("[file]"):null,E=ct?ct.getAttribute("file"):"",pe=c_(fe.get("Placement"))||new Gt;if(!(o_.test(oe)&&!l_.test(oe))||!E){v.push({name:ke,label:Ce,type:oe,renderable:!1,shapeFile:"",local:pe,meshIndices:[],triangleCount:0});continue}let w=od(fe.get("Visibility"),!0),k=null,Z=null,ge=m.get(ke);if(ge&&(ge.has("Visibility")&&(w=od(ge.get("Visibility"),w)),k=await d_(r,ge.get("ShapeAppearance")),k||(k=await u_(r,ge.get("DiffuseColor"))),!k)){let se=ge.get("ShapeColor"),me=se?xr(se,"PropertyColor"):null;me&&(Z=hl(me.getAttribute("value")))}!Z&&k&&k.length===1&&(Z=k[0]);let ce={name:ke,label:Ce,type:oe,renderable:!0,visible:w,shapeFile:E,local:pe,world:null,color:Z||null,colorSpace:"srgb",faceColors:k,meshIndices:[],triangleCount:0,status:"pending",order:$};v.push(ce)}let R=new Map;for(let $ of x.values())for(let Ie of $.children)R.has(Ie)||R.set(Ie,$.name);let I=new Map(v.map($=>[$.name,$])),F=new Map,V=($,Ie=new Set)=>{if(F.has($))return F.get($);let ke=I.get($),oe=ke&&ke.local?ke.local:new Gt;if(Ie.has($))return oe.clone();Ie.add($);let fe=R.get($),Ce=fe?V(fe,Ie).clone().multiply(oe):oe.clone();return Ie.delete($),F.set($,Ce),Ce},D=$=>{let Ie=R.get($);return Ie?V(Ie):new Gt},M=[],O=[];for(let $ of v){if(!$.renderable)continue;$.world=D($.name);let Ie=r.file($.shapeFile);if(!Ie){$.status="missing",C.push(`${$.label}: \u7F3A\u5C11\u51E0\u4F55\u6587\u4EF6 ${$.shapeFile}`);continue}if(/\.bin$/i.test($.shapeFile)){$.status="binary",C.push(`${$.label}: \u4F7F\u7528\u4E8C\u8FDB\u5236 BREP (.bin)\uFF0C\u5F53\u524D\u7248\u672C\u4E0D\u652F\u6301\uFF0C\u8BF7\u5173\u95ED SaveBinaryBrep \u540E\u91CD\u5B58`);continue}if(!$.visible){$.status="hidden";continue}let ke=await Ie.async("uint8array");M.push({brep:ke,matrix:new Float32Array($.world.elements),name:$.label,color:$.faceColors&&$.faceColors.length===1?$.faceColors[0]:$.color,faceColors:$.faceColors&&$.faceColors.length>1?$.faceColors:null}),O.push($)}n("\u7F51\u683C\u5316\u5B9E\u4F53 0/"+M.length,24);let b={results:[],meshes:[]};M.length&&(b=await e.parseBrepJobs(M,($,Ie,ke)=>{n("\u7F51\u683C\u5316 "+(ke||"")+" ("+($+1)+"/"+Ie+")\u2026",24+$/Math.max(1,Ie)*70)})),n("\u6784\u5EFA\u573A\u666F\u6570\u636E\u2026",96);let z=[];b.results.forEach(($,Ie)=>{let ke=O[Ie];if(ke){if(!$.ok){ke.status="error",C.push(`${ke.label}: ${$.error||"BREP \u89E3\u6790\u5931\u8D25"}`);return}if($.meshCount===0){ke.status="empty",C.push(`${ke.label}: \u51E0\u4F55\u4E3A\u7A7A\uFF08\u53EF\u80FD\u662F\u7EBF\u6846/\u8349\u56FE\uFF09`);return}for(let oe=0;oe<$.meshCount;oe++){let fe=b.meshes[$.meshStart+oe];if(!fe)continue;fe.objectIndex=v.indexOf(ke),ke.meshIndices.push(z.length);let Ce=fe.index&&fe.index.array?fe.index.array.length:0;ke.triangleCount+=Ce/3,z.push(fe)}ke.status="ok"}});let ee=new Map(v.map($=>[$.name,$])),H=new Set(v.filter($=>$.meshIndices.length).map($=>$.name)),j=($,Ie)=>{if(Ie.has($))return null;Ie.add($);let ke=ee.get($);if(ke&&ke.meshIndices.length)return Ie.delete($),{id:"part:"+$,kind:"part",label:ke.label,objectIndex:v.indexOf(ke),triangleCount:ke.triangleCount,children:null};let oe=x.get($);if(!oe)return Ie.delete($),null;let fe=[];for(let Ce of oe.children){let Ze=j(Ce,Ie);Ze&&fe.push(Ze)}return Ie.delete($),fe.length?{id:"group:"+$,kind:"group",label:oe.label,type:oe.type,triangleCount:fe.reduce((Ce,Ze)=>Ce+Ze.triangleCount,0),children:fe}:null},K=[];for(let $ of v){if(R.has($.name))continue;let Ie=j($.name,new Set);Ie&&K.push(Ie)}let le=v.filter($=>$.meshIndices.length),Y=z.reduce(($,Ie)=>$+(Ie.index&&Ie.index.array?Ie.index.array.length:0)/3,0),q=z.reduce(($,Ie)=>$+(Ie.attributes&&Ie.attributes.position?Ie.attributes.position.array.length:0)/3,0),Ae=v.filter($=>$.status==="hidden").length,Te=v.filter($=>$.status==="missing"||$.status==="binary"||$.status==="error"||$.status==="empty").length;return n("\u5B8C\u6210",100),{objects:v,renderedObjects:le,meshes:z,tree:K,meta:{label:A,objects:v.length,renderableObjects:v.filter($=>$.renderable).length,renderedObjects:le.length,triangles:Y,vertices:q,hidden:Ae,skipped:Te,parseMs:Math.round(performance.now()-t),hasGui:!!h,warnings:C}}}var ud={type:"change"},Hc={type:"start"},fd={type:"end"},ul=new zi,dd=new En,p_=Math.cos(70*dr.DEG2RAD),an=new Q,In=2*Math.PI,Wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vc=1e-6,dl=class extends Vs{constructor(e,t=null){super(e,t),this.state=Wt.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wi.ROTATE,MIDDLE:Wi.DOLLY,RIGHT:Wi.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new pn,this._lastTargetPosition=new Q,this._quat=new pn().setFromUnitVectors(e.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kr,this._sphericalDelta=new Kr,this._scale=1,this._panOffset=new Q,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new Q,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=g_.bind(this),this._onPointerDown=m_.bind(this),this._onPointerUp=x_.bind(this),this._onContextMenu=w_.bind(this),this._onMouseWheel=y_.bind(this),this._onKeyDown=b_.bind(this),this._onTouchStart=M_.bind(this),this._onTouchMove=S_.bind(this),this._onMouseDown=__.bind(this),this._onMouseMove=v_.bind(this),this._interceptControlDown=E_.bind(this),this._interceptControlUp=A_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ud),this.update(),this.state=Wt.NONE}update(e=null){let t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),r<-Math.PI?r+=In:r>Math.PI&&(r-=In),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=an.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),s=!!h}else if(this.object.isOrthographicCamera){let l=new Q(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=h!==this.object.zoom;let c=new Q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),a=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ul.origin.copy(this.object.position),ul.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ul.direction))<p_?this.object.lookAt(this.target):(dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ul.intersectPlane(dd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Vc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vc||this._lastTargetPosition.distanceToSquared(this.target)>Vc?(this.dispatchEvent(ud),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;an.copy(r).sub(this.target);let s=an.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,l=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new bt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function m_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function g_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function x_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fd),this.state=Wt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function __(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Wi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Wt.DOLLY;break;case Wi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Wt.ROTATE}break;case Wi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Wt.PAN}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(Hc)}function v_(i){switch(this.state){case Wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function y_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Wt.NONE||(i.preventDefault(),this.dispatchEvent(Hc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(fd))}function b_(i){this.enabled!==!1&&this._handleKeyDown(i)}function M_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Wt.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Wt.TOUCH_PAN;break;default:this.state=Wt.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Wt.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Wt.TOUCH_DOLLY_ROTATE;break;default:this.state=Wt.NONE}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(Hc)}function S_(i){switch(this._trackPointer(i),this.state){case Wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Wt.NONE}}function w_(i){this.enabled!==!1&&i.preventDefault()}function E_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function A_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _r=Math.PI*2,$i=1e-9;function T_(i){return!i||i.lengthSq()<$i?null:(i.normalize(),(i.z<-1e-7||Math.abs(i.z)<=1e-7&&i.y<-1e-7||Math.abs(i.z)<=1e-7&&Math.abs(i.y)<=1e-7&&i.x<0)&&i.negate(),i)}function C_(i){let e=Math.abs(i.z)<.9?new Q(0,0,1):new Q(1,0,0),t=new Q().crossVectors(i,e).normalize(),n=new Q().crossVectors(i,t).normalize();return{u:t,v:n}}function pd(i,e){let t=i,n=t[0][0]*(t[1][1]*t[2][2]-t[1][2]*t[2][1])-t[0][1]*(t[1][0]*t[2][2]-t[1][2]*t[2][0])+t[0][2]*(t[1][0]*t[2][1]-t[1][1]*t[2][0]);if(Math.abs(n)<1e-10)return null;let r=e[0]*(t[1][1]*t[2][2]-t[1][2]*t[2][1])-t[0][1]*(e[1]*t[2][2]-t[1][2]*e[2])+t[0][2]*(e[1]*t[2][1]-t[1][1]*e[2]),s=t[0][0]*(e[1]*t[2][2]-t[1][2]*e[2])-e[0]*(t[1][0]*t[2][2]-t[1][2]*t[2][0])+t[0][2]*(t[1][0]*e[2]-e[1]*t[2][0]),a=t[0][0]*(t[1][1]*e[2]-e[1]*t[2][1])-t[0][1]*(t[1][0]*e[2]-e[1]*t[2][0])+e[0]*(t[1][0]*t[2][1]-t[1][1]*t[2][0]);return[r/n,s/n,a/n]}function R_(i){let e=i.length;if(e<3)return null;let t=0,n=0,r=0,s=0,a=0,l=0,h=0,c=0;for(let A of i){let T=A.x,R=A.y,I=T*T+R*R;t+=T,n+=R,r+=T*T,s+=R*R,a+=T*R,l+=T*I,h+=R*I,c+=I}let p=pd([[r,a,t],[a,s,n],[t,n,e]],[-l,-h,-c]);if(!p)return null;let[u,m,f]=p,_=-u/2,v=-m/2,x=_*_+v*v-f;if(!(x>$i))return null;let g=Math.sqrt(x),C=0;for(let A of i){let T=Math.hypot(A.x-_,A.y-v)-g;C+=T*T}return{cx:_,cy:v,r:g,rms:Math.sqrt(C/e)}}function I_(i,e){let t=i.length;if(t<3)return null;let n=0,r=0,s=0,a=0;for(let u=0;u<t;u++)n+=i[u],r+=e[u],s+=i[u]*i[u],a+=i[u]*e[u];let l=t*s-n*n;if(Math.abs(l)<1e-10)return null;let h=(t*a-n*r)/l,c=(r-h*n)/t,p=0;for(let u=0;u<t;u++){let m=e[u]-(h*i[u]+c);p+=m*m}return{slope:h,intercept:c,rms:Math.sqrt(p/t)}}function md(i,e,t){if(i.length<3)return{coverage:0,maxGap:_r};let n=i.map(s=>Math.atan2(s.y-t,s.x-e)).sort((s,a)=>s-a),r=0;for(let s=1;s<n.length;s++)r=Math.max(r,n[s]-n[s-1]);return r=Math.max(r,n[0]+_r-n[n.length-1]),{coverage:Math.max(0,_r-r),maxGap:r}}function P_(i,e,t){return md(i.map(n=>({x:n.x,y:n.y})),e,t)}function D_(i,e,t){if(!e||!e.attributes||!e.attributes.position)return null;let n=e.attributes.position.array,r=e.index&&e.index.array?e.index.array:null,s=Math.floor(r?r.length/3:n.length/9),a=Math.max(0,Number(t.first)||0),l=Math.min(s-1,Number(t.last));if(!(l>=a))return null;i.updateWorldMatrix(!0,!1);let h=i.matrixWorld,c=[],p=Math.max(1,Math.ceil((l-a+1)/4e3)),u=0,m=0,f=new Q,_=new Q,v=new Q(1/0,1/0,1/0),x=new Q(-1/0,-1/0,-1/0),g=new Q,C=new Q,A=new Q,T=new Q,R=new Q,I=new Q,F=new Q;for(let V=a;V<=l;V++){let D=r?r[V*3]:V*3,M=r?r[V*3+1]:V*3+1,O=r?r[V*3+2]:V*3+2;if(D==null||M==null||O==null)continue;g.set(n[D*3],n[D*3+1],n[D*3+2]).applyMatrix4(h),C.set(n[M*3],n[M*3+1],n[M*3+2]).applyMatrix4(h),A.set(n[O*3],n[O*3+1],n[O*3+2]).applyMatrix4(h),T.subVectors(C,g),R.subVectors(A,g),I.crossVectors(T,R);let b=I.length()*.5;if(!(b>1e-12))continue;let z=I.normalize().clone();m++,u+=b,F.copy(g).add(C).add(A).multiplyScalar(1/3),_.addScaledVector(F,b),f.addScaledVector(z,b),v.min(g).min(C).min(A),x.max(g).max(C).max(A),(V-a)%p===0&&c.length<4e3&&c.push({p0:g.clone(),p1:C.clone(),p2:A.clone(),n:z,area:b,c:F.clone()})}return!m||u<=0?null:{samples:c,area:u,triangleCount:m,centroid:_.multiplyScalar(1/u),avgNormal:f.lengthSq()>$i?f.normalize():null,bbox:{min:v.clone(),max:x.clone()}}}function L_(i,e){if(!e)return 180;let t=0;for(let n of i){let r=Math.min(1,Math.abs(n.n.dot(e)));t=Math.max(t,Math.acos(r)*180/Math.PI)}return t}function F_(i){if(i.length<4)return null;let e=[[0,0,0],[0,0,0],[0,0,0]],t=[0,0,0];for(let h of i){let c=h.n,p=h.c,u=c.x,m=c.y,f=c.z;e[0][0]+=u*u,e[0][1]+=u*m,e[0][2]+=u*f,e[1][0]+=m*u,e[1][1]+=m*m,e[1][2]+=m*f,e[2][0]+=f*u,e[2][1]+=f*m,e[2][2]+=f*f;let _=c.dot(p);t[0]+=u*_,t[1]+=m*_,t[2]+=f*_}let n=pd(e,t);if(!n)return null;let r=new Q(n[0],n[1],n[2]),s=0;for(let h of i)s+=h.c.distanceTo(r);let a=s/i.length;if(!(a>$i))return null;let l=0;for(let h of i){let c=h.c.distanceTo(r)-a;l+=c*c}return{center:r,radius:a,rms:Math.sqrt(l/i.length)}}function U_(i){let e=i.map(r=>r.slice()),t=[[1,0,0],[0,1,0],[0,0,1]];for(let r=0;r<18;r++){let s=0,a=1,l=Math.abs(e[0][1]);if(Math.abs(e[0][2])>l&&(s=0,a=2,l=Math.abs(e[0][2])),Math.abs(e[1][2])>l&&(s=1,a=2,l=Math.abs(e[1][2])),l<1e-12)break;let h=.5*Math.atan2(2*e[s][a],e[a][a]-e[s][s]),c=Math.cos(h),p=Math.sin(h);for(let u=0;u<3;u++){let m=e[u][s],f=e[u][a];e[u][s]=c*m-p*f,e[u][a]=p*m+c*f}for(let u=0;u<3;u++){let m=e[s][u],f=e[a][u];e[s][u]=c*m-p*f,e[a][u]=p*m+c*f}for(let u=0;u<3;u++){let m=t[u][s],f=t[u][a];t[u][s]=c*m-p*f,t[u][a]=p*m+c*f}}let n=0;for(let r=1;r<3;r++)e[r][r]<e[n][n]&&(n=r);return new Q(t[0][n],t[1][n],t[2][n])}function N_(i){let e=0,t=new Q;for(let r of i){let s=r.area||1;e+=s,t.addScaledVector(r.n,s)}if(!(e>$i))return null;t.multiplyScalar(1/e);let n=[[0,0,0],[0,0,0],[0,0,0]];for(let r of i){let s=r.area||1,a=r.n,l=a.x-t.x,h=a.y-t.y,c=a.z-t.z;n[0][0]+=s*l*l,n[0][1]+=s*l*h,n[0][2]+=s*l*c,n[1][1]+=s*h*h,n[1][2]+=s*h*c,n[2][2]+=s*c*c}return n[1][0]=n[0][1],n[2][0]=n[0][2],n[2][1]=n[1][2],T_(U_(n))}function O_(i,e){let t=i.map(s=>Math.abs(s.n.dot(e))).sort((s,a)=>s-a);if(!t.length)return{mean:1,p90:1,max:1};let n=t.reduce((s,a)=>s+a,0)/t.length,r=t[Math.min(t.length-1,Math.floor(t.length*.9))];return{mean:n,p90:r,max:t[t.length-1]}}function Ks(i,e,t,n,r){let s=t.bbox.max.clone().sub(t.bbox.min);return{faceId:e.globalId,bodyId:i.userData&&i.userData.bodyId||"",bodyLabel:i.userData&&(i.userData.bodyLabel||i.userData.productName)||i.name||"",meshIndex:i.userData?i.userData.meshIndex:null,triangleCount:t.triangleCount,area:t.area,centroid:[t.centroid.x,t.centroid.y,t.centroid.z],bboxSize:[s.x,s.y,s.z],type:n,typeLabel:{plane:"\u5E73\u9762",cylinder:"\u5706\u67F1\u9762",cone:"\u5706\u9525\u9762",sphere:"\u7403\u9762",freeform:"\u81EA\u7531\u66F2\u9762"}[n],normalVariationDeg:r.normalVariationDeg,fitted:!0,...r}}function gd(i,e,t,n,r){if(!i||!i.isMesh||!t)return{error:"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u9762"};let s=D_(i,e,t);if(!s||!s.samples.length)return{error:"\u8BE5\u9762\u6CA1\u6709\u53EF\u5206\u6790\u7684\u4E09\u89D2\u9762"};let a=s.avgNormal||s.samples[0].n.clone(),l=L_(s.samples,a),h=n&&Number.isFinite(n.x)?new Q(n.x,n.y,n.z):s.centroid.clone(),c=r&&Number.isFinite(r.x)?new Q(r.x,r.y,r.z).normalize():a.clone();if(l<=2)return Ks(i,t,s,"plane",{normalVariationDeg:l,normal:[a.x,a.y,a.z],planePoint:[s.centroid.x,s.centroid.y,s.centroid.z],clickPoint:[h.x,h.y,h.z],normalAtClick:[c.x,c.y,c.z],completionLabel:"\u2014"});let p=N_(s.samples);if(p){let{u:f,v:_}=C_(p),v=s.centroid,x=s.samples.map(V=>{let D=V.c.clone().sub(v);return{x:D.dot(f),y:D.dot(_)}}),g=R_(x),C=[],A=[];for(let V of s.samples){let D=V.c.clone().sub(v),M=D.dot(p),O=D.clone().addScaledVector(p,-M);C.push(M),A.push(O.length())}let T=I_(C,A),R=null;if(T&&Math.abs(T.slope)>.02){let V=A.reduce((M,O)=>M+O,0)/A.length,D=Math.abs(T.slope)*(Math.max(...C)-Math.min(...C));V>$i&&T.rms/V<.035&&D/V>.05&&(R={...T,meanR:V,halfAngle:Math.atan(Math.abs(T.slope))*180/Math.PI})}let I=null,F=null;if(g&&g.r>$i){let V=v.clone().addScaledVector(f,g.cx).addScaledVector(_,g.cy),D=0;for(let O of s.samples){let b=O.c.clone().sub(V),z=b.dot(p),H=b.clone().addScaledVector(p,-z).length()-g.r;D+=H*H}let M=Math.sqrt(D/s.samples.length);F=O_(s.samples,p),M/g.r<.035&&F.mean<.08&&F.p90<.25&&(I={...g,rms:M,axisDot:F.mean,axisDotP90:F.p90})}if(R&&(!I||R.rms/R.meanR<=I.rms/I.r+.008)){let V=-R.intercept/R.slope,D=v.clone().addScaledVector(p,V),M={x:0,y:0},O=P_(x,M.x,M.y),b=Math.min(100,Math.round(O.coverage/_r*100));return Ks(i,t,s,"cone",{normalVariationDeg:l,normal:[c.x,c.y,c.z],axis:[p.x,p.y,p.z],apex:[D.x,D.y,D.z],axisPoint:[v.x,v.y,v.z],radius:Math.abs(R.intercept),diameter:Math.abs(R.intercept)*2,height:Math.max(...C)-Math.min(...C),halfAngleDeg:R.halfAngle,fullAngleDeg:R.halfAngle*2,coveragePct:b,coverageDeg:Math.round(O.coverage/_r*360),partial:b<95,completionLabel:b<95?"\u90E8\u5206":"\u5B8C\u6574",clickPoint:[h.x,h.y,h.z]})}if(I){let V=v.clone().addScaledVector(f,g.cx).addScaledVector(_,g.cy),D=md(x,g.cx,g.cy),M=Math.min(100,Math.round(D.coverage/_r*100)),O=s.samples.map(H=>H.c.clone().sub(V).dot(p)),b=c.clone(),z=h.clone().sub(V),ee=z.clone().addScaledVector(p,-z.dot(p));return ee.lengthSq()>$i&&(b=ee.normalize()),Ks(i,t,s,"cylinder",{normalVariationDeg:l,normal:[b.x,b.y,b.z],normalAtClick:[c.x,c.y,c.z],axis:[p.x,p.y,p.z],axisPoint:[V.x,V.y,V.z],radius:g.r,diameter:g.r*2,height:Math.max(...O)-Math.min(...O),coveragePct:M,coverageDeg:Math.round(D.coverage/_r*360),partial:M<95,completionLabel:M<95?"\u90E8\u5206":"\u5B8C\u6574",clickPoint:[h.x,h.y,h.z]})}}let u=F_(s.samples),m=s.bbox.max.clone().sub(s.bbox.min).length();if(u&&u.rms/u.radius<.03&&u.radius<=m*10){let f=Math.min(100,s.area/(4*Math.PI*u.radius*u.radius)*100);return Ks(i,t,s,"sphere",{normalVariationDeg:l,normal:[c.x,c.y,c.z],normalAtClick:[c.x,c.y,c.z],center:[u.center.x,u.center.y,u.center.z],radius:u.radius,diameter:u.radius*2,coveragePct:Math.round(f),coverageDeg:Math.round(f*3.6),partial:f<95,completionLabel:f<95?"\u90E8\u5206":"\u5B8C\u6574",clickPoint:[h.x,h.y,h.z]})}return Ks(i,t,s,"freeform",{normalVariationDeg:l,normal:[c.x,c.y,c.z],normalAtClick:[c.x,c.y,c.z],clickPoint:[h.x,h.y,h.z],completionLabel:"\u2014"})}function Gc(i,e,t=.6){if(t<0||t>1)throw new Error("alpha must be in [0, 1], got "+t);return[i[0]*(1-t)+e[0]*t,i[1]*(1-t)+e[1]*t,i[2]*(1-t)+e[2]*t]}function xd(i,e){let t=Array.isArray(i)?i:[],n=Array.isArray(e)?e:[],r=new Map;n.forEach((l,h)=>{let c=Number(l&&l.faceCount);!Number.isFinite(c)||c<=0||(r.has(c)||r.set(c,[]),r.get(c).push(h))});let s=new Map,a=[];return t.forEach((l,h)=>{let c=Number(l&&l.face_count);if(!Number.isFinite(c)||c<=0)return;let p=r.get(c)||[],u=s.get(c)||0;u>=p.length||(a.push({shellIndex:h,meshIndex:p[u],face_count:c}),s.set(c,u+1))}),a}function _d(){let i=null,e=null,t=null,n=null,r=null,s=null,a=null,l=null,h=null,c=null,p=new Map,u=[],m=null,f=[],_=new pn,v=200,x=200,g=new Q,C=new Q,A={x:0,y:0},T=new Q,R=new Q,I=new Q,F=new Q,V=new Q(0,0,1),D=new Q,M=new Q,O=new Q,b=new Q,z=new En,ee=new Q,H=new Q(1,1,1).normalize(),j=4,K=null,le=null,Y=null,q=0,Ae=new At(16715792);function Te(W,te){W.up.set(0,0,1);let ae=new dl(W,te);return ae.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},ae.enableRotate=!1,ae.enableZoom=!1,ae.enablePan=!1,ae.zoomToCursor=!1,ae.enableDamping=!1,ae.rotateSpeed=0,ae.zoomSpeed=0,ae.target.copy(g),Me(ae),w(ae,W,te),ae}let $=new Q,Ie=new Q,ke=new pn,oe=0,fe=0,Ce=1,Ze=.0012*Math.PI,qe=new kn,ct=new Q,E=!1,pe=0;function ie(){return qe.setFromQuaternion(_,"YXZ"),ct.set(0,0,1).applyQuaternion(_),{orient:[_.x,_.y,_.z,_.w],eulerYXZ_deg:[qe.x*180/Math.PI,qe.y*180/Math.PI,qe.z*180/Math.PI],eyeDir:[ct.x,ct.y,ct.z],radius:v,rotateDx:oe,rotateDy:fe}}function w(W,te,ae){let Re=De=>{((De.buttons||0)&2?2:De.button)===0&&(De.button===0&&De.preventDefault(),ae.setPointerCapture?.(De.pointerId))},Ee=De=>{(De.buttons||0)&1&&(oe+=De.movementX??0,fe+=De.movementY??0)},Pe=De=>{ae.releasePointerCapture?.(De.pointerId)},Ne=De=>{De.preventDefault();let je=ze(De,!0);je&&We(je);let Ye=De.deltaY>0?1.1:1/1.1;Ce*=Ye};ae.addEventListener("pointerdown",Re),ae.addEventListener("pointermove",Ee),ae.addEventListener("pointerup",Pe),ae.addEventListener("pointercancel",Pe),ae.addEventListener("wheel",Ne,{passive:!1});{let De=new Q().subVectors(te.position,g).normalize();De.lengthSq()>1e-6&&_.setFromUnitVectors(V,De)}W.quaternionRotateRig={setOrientFromEyeDir(De){_.setFromUnitVectors(V,De.clone().normalize())},getEyeDir(){return new Q(0,0,1).applyQuaternion(_)}}}function k(){!oe&&!fe||(Ie.set(0,1,0).applyQuaternion(_).normalize(),ke.setFromAxisAngle(Ie,-oe*Ze),_.premultiply(ke),$.set(1,0,0).applyQuaternion(_).normalize(),ke.setFromAxisAngle($,-fe*Ze),_.premultiply(ke),oe=0,fe=0)}function Z(){Ce!==1&&(ge(Ce),Ce=1)}function ge(W){v=Math.max(v*W,.001),x=Math.max(x*W,.001)}function ce(){l&&l.position.copy(C)}function se(){A.x=0,A.y=0,T.set(0,0,0)}function me(){if(!A.x&&!A.y){T.set(0,0,0);return}let W=t?.domElement?.clientHeight||1,te=2*v*Math.tan(dr.degToRad(e.fov*.5))/W;R.setFromMatrixColumn(e.matrixWorld,0),I.setFromMatrixColumn(e.matrixWorld,1),T.copy(R).multiplyScalar(-A.x*te).addScaledVector(I,A.y*te)}function Me(W){W.update=function(){return!e||W._aifixDisposed?!1:(k(),Z(),D.copy(V).applyQuaternion(_).multiplyScalar(v),e.quaternion.copy(_),e.position.copy(g).add(D).sub(T),e.updateMatrixWorld(),me(),e.position.copy(g).add(D).add(T),e.updateMatrixWorld(),xe(),!0)}}function N(){return x}function P(){return new Q(0,0,1).applyQuaternion(_)}function re(W){n?.quaternionRotateRig&&n.quaternionRotateRig.setOrientFromEyeDir(W)}function xe(){if(typeof Y!="function")return;let W=N();q&&Math.abs(W-q)/q<.005||(q=W,Y(W,!1))}function we(W,te,ae,Re){let Ee=W.get(te),Pe=Ee?.geometry?.attributes?.color;if(!Pe||!ae)return!1;let Ne=Pe.array,De=Ee.geometry.index?Ee.geometry.index.array:null,je=!1;for(let Ye=ae.first;Ye<=ae.last;Ye++){let Xe,He,xt;De?(Xe=De[Ye*3],He=De[Ye*3+1],xt=De[Ye*3+2]):(Xe=Ye*3,He=Ye*3+1,xt=Ye*3+2),Ne[Xe*3]=Re.r,Ne[Xe*3+1]=Re.g,Ne[Xe*3+2]=Re.b,Ne[He*3]=Re.r,Ne[He*3+1]=Re.g,Ne[He*3+2]=Re.b,Ne[xt*3]=Re.r,Ne[xt*3+1]=Re.g,Ne[xt*3+2]=Re.b,je=!0}return je}function ue(W){let te=W.clientWidth||W.offsetWidth||1,ae=W.clientHeight||W.offsetHeight||1;i=new Cs,i.background=null,e=new vn(45,te/ae,.1,1e4),e.position.set(100,100,100),t=new al({antialias:!0,alpha:!0}),t.setSize(te,ae),t.setPixelRatio(window.devicePixelRatio),W.appendChild(t.domElement),n=Te(e,t.domElement);let Re=new ks(16777215,.7);i.add(Re);let Ee=new Ns(16777215,5592405,.5);i.add(Ee);let Pe=new lr(16777215,.4);Pe.position.set(100,100,100),i.add(Pe);let Ne=new lr(16777215,.4);Ne.position.set(-100,100,-100),i.add(Ne);let De=new lr(16777215,.3);De.position.set(0,-100,0),i.add(De),l=new zs(80),l.visible=!0,i.add(l),s=new Bs,a=new bt;let je=t.domElement;return je.addEventListener("pointerdown",J),je.addEventListener("pointermove",Fe),je.addEventListener("pointerup",Se),je.addEventListener("pointercancel",at),je.addEventListener("lostpointercapture",at),{scene:i,camera:e,renderer:t,controls:n}}function Be(){if(r=requestAnimationFrame(Be),!n||!t||!i||!e)return;n.update(),t.render(i,e),(oe!==0||fe!==0||E)&&performance.now()-pe>100&&(pe=performance.now(),console.log("[3D debug]",ie()))}function Ge(){r&&(cancelAnimationFrame(r),r=null)}function $e(W){if(!W||!e||!t)return;let te=W.clientWidth||W.offsetWidth||1,ae=W.clientHeight||W.offsetHeight||1;e.aspect=te/ae,e.updateProjectionMatrix(),t.setSize(te,ae),n&&typeof n.handleResize=="function"&&n.handleResize()}function rt(){c&&(i.remove(c),c.geometry.dispose(),c.material.dispose(),c=null)}function be(){rt(),qn(),Ft(),p.clear(),i&&i.children.filter(te=>te.isGroup).forEach(te=>{i.remove(te),te.traverse(ae=>{(ae.isMesh||ae.isLineSegments||ae.isLine)&&(ae.geometry&&ae.geometry.dispose(),ae.material&&ae.material.dispose())})}),h&&(h=null)}function Ue(W){p=W}function pt(W){h=W,W&&lt()}function lt(){if(!h||!n||!e)return;h.updateMatrixWorld(!0);let W=new Cn().setFromObject(h);W.isEmpty()||(W.getCenter(C),g.copy(C),n.target.copy(g),se(),x=v,ce(),n.update(),typeof Y=="function"&&(q=x,Y(x,!0)))}function Je(W){let te=t.domElement.getBoundingClientRect();return{x:W.clientX-te.left,y:W.clientY-te.top}}function ft(W){return(W.buttons||0)&2?2:W.button}function J(W){if(!t)return;(W.button===0||ft(W)===2)&&W.preventDefault();let te=Je(W);K={pointerId:W.pointerId,button:ft(W),startX:te.x,startY:te.y,lastX:te.x,lastY:te.y,moved:!1},K.button===0&&Oe(W)}function ze(W,te){if(!e||!s)return null;let ae=_t(W);if(!ae)return null;if(h){s.setFromCamera(ae,e);let Re=h.children.length?h.children:[h],Ee=s.intersectObjects(Re,!0);for(let Pe=0;Pe<Ee.length;Pe++){let Ne=Ee[Pe];if(Ne&&Ne.object&&Ne.object.isMesh&&kt(Ne.object)&&Ne.point)return Ne.point}}return!te||(M.copy(V).applyQuaternion(_).normalize(),z.setFromNormalAndCoplanarPoint(M,g),s.setFromCamera(ae,e),!s.ray.intersectPlane(z,ee))?null:ee}function Oe(W){let te=ze(W,!1);te&&We(te)}function We(W){if(!e||!t||!n)return!1;M.copy(V).applyQuaternion(_).normalize(),me(),O.copy(g).addScaledVector(M,v).add(T).sub(W);let te=O.dot(M);if(!(te>.001))return!1;b.copy(O).addScaledVector(M,-te),R.set(1,0,0).applyQuaternion(_).normalize(),I.set(0,1,0).applyQuaternion(_).normalize();let ae=t.domElement.clientHeight||1,Re=2*te*Math.tan(dr.degToRad(e.fov*.5))/ae;return Re>1e-12?(g.copy(W),v=te,A.x=-b.dot(R)/Re,A.y=b.dot(I)/Re,n.target.copy(g),e.quaternion.copy(_),e.updateMatrixWorld(),me(),e.position.copy(g).addScaledVector(M,v).add(T),e.updateMatrixWorld(),!0):!1}function Fe(W){if(!K||W.pointerId!==K.pointerId)return;let te=Je(W);if(!K.moved){let ae=te.x-K.startX,Re=te.y-K.startY;Math.sqrt(ae*ae+Re*Re)>=j&&(K.moved=!0)}K.button===2&&(A.x+=te.x-K.lastX,A.y+=te.y-K.lastY),K.lastX=te.x,K.lastY=te.y}function Se(W){if(!K||W.pointerId!==K.pointerId)return;let te=!K.moved&&K.button===0;K=null,te&&typeof le=="function"&&le(W)}function at(){K=null}function _t(W){if(!t||!a)return a;let te=t.domElement.getBoundingClientRect();return a.x=(W.clientX-te.left)/te.width*2-1,a.y=-((W.clientY-te.top)/te.height)*2+1,a}function kt(W){let te=W;for(;te;){if(te.visible===!1)return!1;te=te.parent}return!0}function it(W){if(!h||!Array.isArray(W)||W.length===0)return;qn();let te=new Set;h.traverse(ae=>{if(ae.isMesh&&W.includes(ae.userData.meshIndex)){let Re=ae.userData.bodyId||"mesh_"+ae.userData.meshIndex;Re&&te.add(Re)}}),te.forEach(ae=>Xn(ae,null))}function wn(W){if(!h||!Array.isArray(W)||W.length===0)return 0;let te=W.map(Ee=>String(Ee||"").trim().toLowerCase()).filter(Boolean);if(te.length===0)return 0;qn(),Pi();let ae=new Set;h.traverse(Ee=>{if(!Ee.isMesh)return;let Pe=String(Ee.userData?.bodyId||""),Ne=Pe.includes("|")?Pe.split("|")[0]:Pe,De=[Ee.name,Ee.userData?.label,Ee.userData?.name,Ee.userData?.bodyLabel,Ee.userData?.productName,Ee.userData?.stepName,Ne,Pe].map(Xe=>String(Xe||"").trim().toLowerCase()).filter(Boolean);if(!te.some(Xe=>De.some(He=>He===Xe||He.startsWith(Xe))))return;let Ye=Ee.userData?.bodyId||`mesh_${Ee.userData?.meshIndex??Ee.uuid}`;Ye&&ae.add(Ye)});let Re=0;return ae.forEach(Ee=>{Xn(Ee,null)&&(Re+=1)}),Re}let un=new At(16715792),ti=new Set,ui=new Map;function Ii(W){return W&&W.userData?W.userData.bodyId:null}function zn(W){let te=[];return!W||!h||h.traverse(ae=>{ae.isMesh&&ae.userData&&ae.userData.bodyId===W&&te.push(ae)}),te}function Xn(W,te){if(!W||ti.has(W))return!1;let ae=zn(W),Re=ae.length>0?ae:te&&te.isMesh?[te]:[];return Re.length===0?!1:(Re.forEach(Ee=>{let Pe=p.get(Ee),De=(Pe?.geometry||Ee.geometry)?.attributes?.color;if(!De)return;Pe&&!Pe.baseColors&&(Pe.baseColors=new Float32Array(De.array));let je=De.array,Ye=Pe&&Pe.baseColors?Pe.baseColors:new Float32Array(De.array);for(let Xe=0;Xe<je.length;Xe+=3)je[Xe]=Ye[Xe]*.4+un.r*.6,je[Xe+1]=Ye[Xe+1]*.4+un.g*.6,je[Xe+2]=Ye[Xe+2]*.4+un.b*.6;De.needsUpdate=!0}),ui.set(W,Re),ti.add(W),!0)}function L(W){if(!W||!W.isMesh)return!1;let te=Ii(W)||W.uuid;return Xn(te,W)}function ni(W){if(!W||!ti.has(W))return;(ui.get(W)||[]).forEach(ae=>{let Re=p.get(ae);if(Re&&Re.geometry&&Re.baseColors){let Ee=Re.geometry.attributes.color;Ee&&(Ee.array.set(Re.baseColors),Ee.needsUpdate=!0)}ae.material&&ae.userData.__origEmissive&&(ae.material.emissive.copy(ae.userData.__origEmissive),ae.material.emissiveIntensity=ae.userData.__origEmissiveIntensity??0,ae.userData.__origEmissive=null,ae.userData.__origEmissiveIntensity=null)}),ti.delete(W),ui.delete(W)}function Ct(W){if(!W)return;if(typeof W=="string"){ni(W);return}let te=Ii(W)||W.uuid;ni(te)}function qn(){Array.from(ti).forEach(W=>ni(W)),ti.clear(),ui.clear()}function di(){rt(),qn(),Ke(),Pi()}function fi(){let W=[];for(let te of f)te&&te.userData&&te.userData.faceId!==void 0&&W.push(te.userData.faceId);return W}function Yn(W){if(!Array.isArray(W)||W.length===0)return 0;let te=0;for(let ae of W)Number.isFinite(ae)&&ji(ae)&&te++;return te}function ji(W){if(W==null)return!1;let te=vr(W);if(!te)return!1;let{mesh:ae,localFaceId:Re}=te,Ee=p.get(ae);if(!Ee||!Ee.faces||Re<0||Re>=Ee.faces.length)return!1;let Pe=Ee.faces[Re],Ne=Ee.geometry,De=Ne.attributes.position,je=Ne.index?Ne.index.array:null,Ye=Pe.last-Pe.first+1;if(Ye<=0)return!1;ae.updateMatrixWorld();let Xe=ae.matrixWorld,He=new Float32Array(Ye*9),xt=0,St=0,Ut=new Q;for(let Zt=Pe.first;Zt<=Pe.last;Zt++){let Pn,Ht,ln;if(je){let hs=Zt*3;Pn=je[hs],Ht=je[hs+1],ln=je[hs+2]}else Pn=Zt*3,Ht=Zt*3+1,ln=Zt*3+2;Ut.fromBufferAttribute(De,Pn).applyMatrix4(Xe);let Dn=Ut.x,Ln=Ut.y,Qs=Ut.z;Ut.fromBufferAttribute(De,Ht).applyMatrix4(Xe);let br=Ut.x,Mr=Ut.y,ls=Ut.z;Ut.fromBufferAttribute(De,ln).applyMatrix4(Xe);let ea=Ut.x,ta=Ut.y,na=Ut.z,ia=ea-br,ra=ta-Mr,pi=na-ls,sa=Dn-br,cs=Ln-Mr,aa=Qs-ls,oa=ra*aa-pi*cs,la=pi*sa-ia*aa,ca=ia*cs-ra*sa;oa*oa+la*la+ca*ca<1e-18||(He[xt++]=Dn,He[xt++]=Ln,He[xt++]=Qs,He[xt++]=br,He[xt++]=Mr,He[xt++]=ls,He[xt++]=ea,He[xt++]=ta,He[xt++]=na,St++)}if(St===0)return!1;let Rt=St===Ye?He:He.slice(0,St*9),$t=new nn;$t.setAttribute("position",new Vt(Rt,3)),$t.computeBoundingSphere();let qt=new Ei({color:16711680,side:Rn,transparent:!1,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-20,polygonOffsetUnits:-20}),Et=new gn($t,qt);return Et.renderOrder=999,Et.userData={faceId:W},i.add(Et),f.push(Et),!0}function as(W){if(W==null)return;let te=f.findIndex(ae=>ae.userData&&ae.userData.faceId===W);if(te!==-1){let ae=f.splice(te,1)[0];i&&i.remove(ae),ae.geometry&&ae.geometry.dispose(),ae.material&&ae.material.dispose()}}function Pi(){f.forEach(W=>{i&&i.remove(W),W.geometry&&W.geometry.dispose(),W.material&&W.material.dispose()}),f=[]}function vr(W){let te=null;for(let[ae,Re]of p.entries()){if(te)break;let Ee=Re?.faces;if(Array.isArray(Ee)){for(let Pe=0;Pe<Ee.length;Pe++)if(Ee[Pe].globalId===W){te={mesh:ae,localFaceId:Pe};break}}}return te}function yr(W){let te=W?.geometry?.attributes?.color;return te?(W.baseColors||(W.baseColors=new Float32Array(te.array)),te):null}function os(){let W=0;return p.forEach(te=>{let ae=te?.geometry?.attributes?.color;!ae||!te.baseColors||(ae.array.set(te.baseColors),ae.needsUpdate=!0,W++)}),W}function B(W,te,ae=.6){if(!Array.isArray(W)||W.length===0)return 0;let Re=Array.isArray(te)?te:[te?.r??1,te?.g??0,te?.b??0],Ee=0;return W.forEach(Pe=>{let Ne=vr(Pe);if(!Ne)return;let{mesh:De,localFaceId:je}=Ne,Ye=p.get(De),Xe=Ye?.faces?.[je],He=yr(Ye);if(!Xe||!He)return;let xt=He.array,St=Ye.baseColors,Ut=Ye.geometry.index?Ye.geometry.index.array:null;for(let Rt=Xe.first;Rt<=Xe.last;Rt++)(Ut?[Ut[Rt*3],Ut[Rt*3+1],Ut[Rt*3+2]]:[Rt*3,Rt*3+1,Rt*3+2]).forEach(qt=>{let Et=qt*3,Zt=Gc([St[Et],St[Et+1],St[Et+2]],Re,ae);xt[Et]=Zt[0],xt[Et+1]=Zt[1],xt[Et+2]=Zt[2]});He.needsUpdate=!0,Ee++}),Ee}function he(W,te,ae,Re=.85){if(!Array.isArray(te)||te.length===0)return 0;let Ee=(W||[]).map(Xe=>String(Xe||"").toLowerCase()).filter(Boolean),Pe=Array.isArray(ae)?ae:[ae?.r??1,ae?.g??0,ae?.b??0],Ne=new Set(te.map(Xe=>Number(Xe)).filter(Xe=>Number.isFinite(Xe))),De=[];for(let[Xe,He]of p.entries()){let xt=String(Xe.name||Xe.userData?.name||Xe.userData?.label||"").toLowerCase(),St=He?.faces;if(!Array.isArray(St)||St.length===0)continue;let Ut=Ee.length===0||Ee.some(Rt=>xt.includes(Rt));De.push({brepInfo:He,faces:St,nameHit:Ut,faceCount:St.length})}let je=De.filter(Xe=>Xe.nameHit);je.length===0&&(je=[...De].sort((Xe,He)=>He.faceCount-Xe.faceCount).slice(0,1));let Ye=0;return je.forEach(({brepInfo:Xe,faces:He})=>{let xt=yr(Xe);if(!xt)return;let St=xt.array,Ut=Xe.baseColors,Rt=Xe.geometry.index?Xe.geometry.index.array:null;Ne.forEach($t=>{let qt=He[$t];if(qt){for(let Et=qt.first;Et<=qt.last;Et++)(Rt?[Rt[Et*3],Rt[Et*3+1],Rt[Et*3+2]]:[Et*3,Et*3+1,Et*3+2]).forEach(Pn=>{let Ht=Pn*3,ln=Gc([Ut[Ht],Ut[Ht+1],Ut[Ht+2]],Pe,Re);St[Ht]=ln[0],St[Ht+1]=ln[1],St[Ht+2]=ln[2]});Ye++}}),xt.needsUpdate=!0}),Ye}function _e(){for(let[,W]of p.entries())if(W?.occtPerFaceColorUsed)return!0;return!1}function ye(){return _e()}function de(W){let te=Array.isArray(W)?W:[];if(te.length===0)return{painted:0,meshCount:0,faceCount:0,matchedShells:0};let ae=[];for(let[,De]of p.entries()){let je=De?.faces;!Array.isArray(je)||je.length===0||ae.push({brepInfo:De,faces:je,faceCount:je.length})}if(ae.length===0)return{painted:0,meshCount:0,faceCount:0,matchedShells:0};let Re=xd(te,ae),Ee=0,Pe=0;ae.forEach(De=>{Pe+=De.faceCount});let Ne=(De,je,Ye)=>{let Xe=De?.geometry?.attributes?.color;if(!Xe||!je||!Array.isArray(Ye)||Ye.length<3)return!1;let He=Xe.array,xt=De.geometry.index?De.geometry.index.array:null,St=Number(Ye[0]),Ut=Number(Ye[1]),Rt=Number(Ye[2]);for(let $t=je.first;$t<=je.last;$t++)(xt?[xt[$t*3],xt[$t*3+1],xt[$t*3+2]]:[$t*3,$t*3+1,$t*3+2]).forEach(Et=>{let Zt=Et*3;He[Zt]=St,He[Zt+1]=Ut,He[Zt+2]=Rt});return Xe.needsUpdate=!0,!0};for(let{shellIndex:De,meshIndex:je}of Re){let Ye=te[De],Xe=ae[je];if(!Ye||!Xe)continue;let He=Array.isArray(Ye.rgb_by_local)?Ye.rgb_by_local:[],{brepInfo:xt,faces:St}=Xe,Ut=0,Rt=Math.min(St.length,He.length);for(let qt=0;qt<Rt;qt++){let Et=He[qt];!Array.isArray(Et)||Et.length<3||Ne(xt,St[qt],Et)&&(Ut++,Ee++)}let $t=xt?.geometry?.attributes?.color;if($t&&Ut>0&&(xt.baseColors=new Float32Array($t.array),xt.stpFaceColorMap&&typeof xt.stpFaceColorMap.set=="function"))for(let qt=0;qt<Rt;qt++){let Et=He[qt];if(!Array.isArray(Et)||Et.length<3)continue;let Zt=St[qt],Pn=Number.isFinite(Number(Zt?.globalId))?Number(Zt.globalId):qt;xt.stpFaceColorMap.set(Pn,{r:Et[0],g:Et[1],b:Et[2]})}}return{painted:Ee,meshCount:ae.length,faceCount:Pe,matchedShells:Re.length}}function Ve(W){let te=new Map;if(W instanceof Map?W.forEach((Ne,De)=>te.set(Number(De),Ne)):Array.isArray(W)?W.forEach(Ne=>{Ne&&Number.isFinite(Number(Ne.face_index))&&Array.isArray(Ne.rgb)&&te.set(Number(Ne.face_index),Ne.rgb)}):W&&typeof W=="object"&&Object.keys(W).forEach(Ne=>{te.set(Number(Ne),W[Ne])}),te.size===0)return{painted:0,meshCount:0,faceCount:0};let ae=0,Re=0,Ee=0,Pe=(Ne,De,je)=>{let Ye=Ne?.geometry?.attributes?.color;if(!Ye||!De||!Array.isArray(je)||je.length<3)return!1;let Xe=Ye.array,He=Ne.geometry.index?Ne.geometry.index.array:null,xt=Number(je[0]),St=Number(je[1]),Ut=Number(je[2]);for(let Rt=De.first;Rt<=De.last;Rt++)(He?[He[Rt*3],He[Rt*3+1],He[Rt*3+2]]:[Rt*3,Rt*3+1,Rt*3+2]).forEach(qt=>{let Et=qt*3;Xe[Et]=xt,Xe[Et+1]=St,Xe[Et+2]=Ut});return Ye.needsUpdate=!0,!0};for(let[,Ne]of p.entries()){let De=Ne?.faces;if(!Array.isArray(De)||De.length===0)continue;Re++,Ee+=De.length;let je=0;for(let Xe=0;Xe<De.length;Xe++){let He=De[Xe],xt=Number.isFinite(Number(He?.globalId))?Number(He.globalId):Xe,St=te.get(xt);St&&Pe(Ne,He,St)&&(je++,ae++)}let Ye=Ne?.geometry?.attributes?.color;if(Ye&&je>0&&(Ne.baseColors=new Float32Array(Ye.array),Ne.stpFaceColorMap&&typeof Ne.stpFaceColorMap.set=="function"))for(let Xe=0;Xe<De.length;Xe++){let He=De[Xe],xt=Number.isFinite(Number(He?.globalId))?Number(He.globalId):Xe,St=te.get(xt);St&&Ne.stpFaceColorMap.set(xt,{r:St[0],g:St[1],b:St[2]})}}return{painted:ae,meshCount:Re,faceCount:Ee}}function Qe(W){if(!W||!m)return;let te=W.userData?.associatedCone;te&&(m.remove(te),te.geometry&&te.geometry.dispose(),te.material&&te.material.dispose()),m.remove(W),W.geometry&&W.geometry.dispose(),W.material&&W.material.dispose()}function Ke(){m&&i&&(i.remove(m),m.traverse(W=>{W.isMesh&&(W.geometry&&W.geometry.dispose(),W.material&&W.material.dispose())}),m=null)}function et(W){let te={vertexCount:0,triangleCount:0,surfaceArea:0,volume:0,bbox:null,bboxSize:null,bboxCenter:null,bboxDiagonal:0};if(!W||!W.attributes||!W.attributes.position)return te;let ae=W.attributes.position,Re=ae.array,Ee=Re.length/3;te.vertexCount=Ee;let Pe=1/0,Ne=1/0,De=1/0,je=-1/0,Ye=-1/0,Xe=-1/0;for(let Ht=0;Ht<Re.length;Ht+=3){let ln=Re[Ht],Dn=Re[Ht+1],Ln=Re[Ht+2];ln<Pe&&(Pe=ln),ln>je&&(je=ln),Dn<Ne&&(Ne=Dn),Dn>Ye&&(Ye=Dn),Ln<De&&(De=Ln),Ln>Xe&&(Xe=Ln)}te.bbox={min:{x:Pe,y:Ne,z:De},max:{x:je,y:Ye,z:Xe}},te.bboxSize={x:je-Pe,y:Ye-Ne,z:Xe-De},te.bboxCenter={x:(Pe+je)/2,y:(Ne+Ye)/2,z:(De+Xe)/2},te.bboxDiagonal=Math.sqrt(Math.pow(je-Pe,2)+Math.pow(Ye-Ne,2)+Math.pow(Xe-De,2));let He=W.index?W.index.array:null,xt=He?He.length/3:Ee/3;te.triangleCount=xt;let St=0,Ut=0,Rt=new Q,$t=new Q,qt=new Q,Et=new Q,Zt=new Q,Pn=new Q;for(let Ht=0;Ht<xt;Ht++){let ln,Dn,Ln;He?(ln=He[Ht*3],Dn=He[Ht*3+1],Ln=He[Ht*3+2]):(ln=Ht*3,Dn=Ht*3+1,Ln=Ht*3+2),Rt.fromBufferAttribute(ae,ln),$t.fromBufferAttribute(ae,Dn),qt.fromBufferAttribute(ae,Ln),Et.subVectors($t,Rt),Zt.subVectors(qt,Rt),Pn.crossVectors(Et,Zt),St+=Pn.length()*.5,Ut+=Rt.dot(new Q().crossVectors($t,qt))/6}return te.surfaceArea=St,te.volume=Math.abs(Ut),te}function ut(W){if(!W||!W.isMesh)return null;let te=Ii(W),ae;te?ae=zn(te):ae=[W],ae.length===0&&(ae=[W]);let Re={bodyId:te,meshCount:ae.length,vertexCount:0,triangleCount:0,surfaceArea:0,volume:0,bbox:null,bboxSize:null,bboxCenter:null,bboxDiagonal:0,meshIndex:W.userData?W.userData.meshIndex:null},Ee=1/0,Pe=1/0,Ne=1/0,De=-1/0,je=-1/0,Ye=-1/0;return ae.forEach(Xe=>{let He=et(Xe.geometry);Re.vertexCount+=He.vertexCount,Re.triangleCount+=He.triangleCount,Re.surfaceArea+=He.surfaceArea,Re.volume+=He.volume,He.bbox&&(He.bbox.min.x<Ee&&(Ee=He.bbox.min.x),He.bbox.min.y<Pe&&(Pe=He.bbox.min.y),He.bbox.min.z<Ne&&(Ne=He.bbox.min.z),He.bbox.max.x>De&&(De=He.bbox.max.x),He.bbox.max.y>je&&(je=He.bbox.max.y),He.bbox.max.z>Ye&&(Ye=He.bbox.max.z))}),Ee!==1/0&&(Re.bbox={min:{x:Ee,y:Pe,z:Ne},max:{x:De,y:je,z:Ye}},Re.bboxSize={x:De-Ee,y:je-Pe,z:Ye-Ne},Re.bboxCenter={x:(Ee+De)/2,y:(Pe+je)/2,z:(Ne+Ye)/2},Re.bboxDiagonal=Math.sqrt(Math.pow(De-Ee,2)+Math.pow(je-Pe,2)+Math.pow(Ye-Ne,2))),Re}function mt(W,te,ae,Re){if(!W||!W.isMesh)return{error:"\u8BE5\u5BF9\u8C61\u4E0D\u662F\u53EF\u9009\u7684\u7F51\u683C"};let Ee=p.get(W);if(!Ee||!Array.isArray(Ee.faces)||!Ee.faces.length)return{error:"\u8BE5\u6A21\u578B\u6CA1\u6709\u9762\u62D3\u6251\u4FE1\u606F\uFF0C\u65E0\u6CD5\u9009\u9762"};let Pe=null;for(let Ne of Ee.faces)if(te>=Ne.first&&te<=Ne.last){Pe=Ne;break}return Pe?gd(W,Ee.geometry||W.geometry,Pe,ae,Re):{error:"\u672A\u627E\u5230\u5BF9\u5E94\u7684 CAD \u9762"}}function dt(){if(!h)return .5;let te=new Cn().setFromObject(h).getSize(new Q),ae=Math.max(te.x,te.y,te.z);return Math.max(.1,ae*.005)}function gt({position:W,normal:te,radius:ae,color:Re,showNormal:Ee=!0}){if(!i)return null;m||(m=new Hn,i.add(m));let Pe=typeof ae=="number"&&ae>0?ae:dt(),Ne=typeof Re=="number"?Re:16739125,De=new Ls(Pe,16,16),je=new Ei({color:Ne,depthTest:!1}),Ye=new gn(De,je);if(Ye.position.copy(W),Ye.renderOrder=1e3,Ye.userData.markerRadius=Pe,m.add(Ye),Ee&&te){let Xe=Pe*2,He=new Ps(Pe*.45,Xe,8),xt=new Ei({color:Ne,depthTest:!1}),St=new gn(He,xt);St.position.copy(W).add(te.clone().normalize().multiplyScalar(Pe*1.5)),St.lookAt(W),St.rotateX(Math.PI/2),St.renderOrder=999,m.add(St),Ye.userData.associatedCone=St}return Ye}function Nt(){if(!h||!e||!n)return;h.updateMatrixWorld(!0);let W=new Cn().setFromObject(h);if(W.isEmpty())return;let te=W.getSize(new Q),ae=W.getCenter(new Q),Re=Math.max(te.x,te.y,te.z),Ee=dr.degToRad(e.fov),Pe=Math.max(Re/(2*Math.tan(Ee/2))*1.5,.001);return v=Pe*2,x=v,C.copy(ae),g.copy(C),n.target.copy(g),ce(),se(),re(H),n.update(),{center:ae,maxDim:Re,radius:v,fitRadius:Pe}}function Xt(){if(!h){if(!e||!n)return;g.set(0,0,0),C.set(0,0,0),n.target.copy(g),ce(),se(),v=Math.sqrt(3)*100,x=v,re(H),n.update();return}return Nt()}function Yt(W,te,ae,Re){if(!(!e||!n))return g.copy(C),n.target.copy(g),v=Math.max(x,.001),se(),F.set(te,ae,Re),F.lengthSq()===0||(re(F.normalize()),n.update()),W}function Bt(W){if(!(!e||!n||!W))return ge(1/W),n.update(),v}function ht(W,te=!1){te||(rt(),Pi());let ae=W.object,Re=p.get(ae),Ee=W.faceIndex;if(!Re||!Re.faces)return{error:"\u65E0\u6CD5\u83B7\u53D6\u9762\u4FE1\u606F"};let Pe=null;for(let je=0;je<Re.faces.length;je++){let Ye=Re.faces[je];if(Ee>=Ye.first&&Ee<=Ye.last){Pe=Ye;break}}if(!Pe)return{error:`\u672A\u627E\u5230\u5BF9\u5E94\u7684 CAD \u9762 (\u70B9\u51FB\u7D22\u5F15: ${Ee})`};let Ne=Pe.globalId;return te&&f.findIndex(Ye=>Ye.userData&&Ye.userData.faceId===Ne)!==-1?{faceId:Ne,alreadyHighlighted:!0}:ji(Ne)?{faceId:Ne}:{error:`\u9AD8\u4EAE\u9762\u5931\u8D25 (faceId: ${Ne})`}}function Ft(){[...u].forEach(te=>{i&&i.remove(te),te.geometry&&te.geometry.dispose(),te.material&&te.material.dispose()}),u=[],p.forEach(te=>{let ae=te?.geometry?.attributes?.color;!ae||!te.baseColors||(ae.array.set(te.baseColors),ae.needsUpdate=!0)})}function Dt(W,te){if(Ft(),!W||W.length===0)return 0;let ae=new At(te),Re=0;return p.forEach((Ee,Pe)=>{if(!Ee?.geometry?.attributes?.color)return;let De=!1;W.forEach(je=>{let Ye=Ee.faces,Xe=null;for(let He=0;He<Ye.length;He++)if(Ye[He].globalId===je){Xe=Ye[He];break}Xe&&we(p,Pe,Xe,ae)&&(De=!0,Re++)}),De&&(Ee.geometry.attributes.color.needsUpdate=!0)}),Re}function en(W,te){if(!h)return 0;let ae=Math.max(0,Math.min(1,Number(te)));if(Number.isNaN(ae))return 0;let Re=0;return h.traverse(Ee=>{if(Ee.isMesh&&Ee.userData&&Ee.userData.meshIndex===W){let Pe=Ee.material;if(Pe){let Ne=ae<1;Pe.transparent!==Ne&&(Pe.transparent=Ne),Pe.opacity!==ae&&(Pe.opacity=ae),Pe.needsUpdate=!0}Ee.userData.bodyOpacity=ae,Re++}}),Re}function on(W,te){if(!h)return 0;let ae=!!te,Re=0;return h.traverse(Ee=>{!Ee.isMesh&&!Ee.isLineSegments&&!Ee.isLine||Ee.userData&&Ee.userData.meshIndex===W&&(Ee.visible!==ae&&(Ee.visible=ae),Ee.userData.bodyHidden=!ae,Re++)}),Re}function tn(){if(Ge(),t){let W=t.domElement;W.removeEventListener("pointerdown",J),W.removeEventListener("pointermove",Fe),W.removeEventListener("pointerup",Se),W.removeEventListener("pointercancel",at),W.removeEventListener("lostpointercapture",at),W.remove()}n&&(n._aifixDisposed=!0,n.dispose(),n=null),t&&(t.dispose(),t=null),di(),be(),K=null,le=null,Y=null,se(),i=null,e=null,s=null,a=null,l=null}return{get scene(){return i},get camera(){return e},get renderer(){return t},get controls(){return n},get currentModel(){return h},get raycaster(){return s},get mouse(){return a},get pivot(){return g},get modelCenter(){return C},get radius(){return v},get orient(){return _},meshBrepMap:p,RULE_HIGHLIGHT_COLOR:Ae,init:ue,animate:Be,stopAnimate:Ge,onWindowResize:$e,clearSelection:rt,clear3DModel:be,setMeshBrepMap:Ue,setOrbitTargetToModelCenter:lt,screenToNdc:_t,isVisibleInScene:kt,getOrbitRadius:N,getOrbitDirection:P,resetPan:se,fitView:Nt,resetView:Xt,setStandardView:Yt,zoomBy:Bt,handleFaceSelection:ht,handleBodySelection:L,removeBodyHighlight:Ct,clearBodySelection:qn,clearAllSelections:di,getHighlightedFaceIds:fi,restoreFaceHighlights:Yn,clearAllFaceHighlights:Pi,highlightFace:ji,unhighlightFace:as,restoreImportedModelColors:os,colorFacesOnInputModel:B,colorLocalFacesOnNamedMeshes:he,hasDistinctOcctFaceColors:ye,hasOcctPerFaceColors:_e,applyAbsoluteFaceColorsByGlobalIndex:Ve,applyFaceColorsByShellSegments:de,clearRuleHighlightMeshes:Ft,applyHighlights:Dt,highlightNode:it,clearNodeHighlight:qn,setMeshOpacity:en,setMeshVisible:on,highlightBodiesByNamePrefixes:wn,setCurrentModel:pt,addPointMarker:gt,clearPointMarkers:Ke,removePointMarker:Qe,estimatePointMarkerSize:dt,getBodyDetail:ut,getFaceDetail:mt,computeMeshStats:et,dispose:tn,setPickHandler(W){le=W},setCameraChangeHandler(W){Y=W,q=0},debug3D:{snapshot:ie,setLogging:W=>{E=!!W,pe=0},isLogging:()=>E}}}var Wc=(()=>{try{let i=document.currentScript;if(i&&i.src)return i.src.replace(/[^/]*$/,"")}catch{}return"/vendor/stepviewer/"})(),vd={iso:[1,1,1],top:[0,0,1],bottom:[0,0,-1],front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0]};function k_(i){let e=_d(),t=!1,n="body",r=null,s=null;e.init(i),e.animate();let a=()=>{try{e.onWindowResize(i)}catch{}};typeof ResizeObserver<"u"&&(s=new ResizeObserver(a),s.observe(i)),window.addEventListener("resize",a);let l=()=>{try{let T=e.renderer;T&&e.scene&&e.camera&&T.render(e.scene,e.camera)}catch{}};i.addEventListener("pointerup",l),i.addEventListener("wheel",l,{passive:!0});let h=null,c=0,p=null;function u(){if(h)return h;if(typeof Worker>"u")throw new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Worker");return h=new Worker(Wc+"step-worker.js?v=20261214s17"),h.onmessage=T=>{let R=T.data||{};if(!p||R.id!==p.id)return;if(R.progress){p.onProgress&&p.onProgress(R.progress);return}let I=p;p=null,R.ok?I.resolve(R.result):I.reject(new Error(R.error||"\u6A21\u578B\u89E3\u6790\u5931\u8D25"))},h.onerror=T=>{let R=p;p=null;try{h.terminate()}catch{}h=null,R&&R.reject(new Error(T&&T.message||"Worker \u89E3\u6790\u5931\u8D25"))},h}function m(T,R){let I=u(),F=++c;return new Promise((V,D)=>{p={id:F,resolve:V,reject:D,onProgress:R},I.postMessage({id:F,buffer:T,wasmUrl:Wc+"occt-import-js.wasm"})})}function f(T,R){let I=u(),F=++c;return new Promise((V,D)=>{p={id:F,resolve:V,reject:D,onProgress:R},I.postMessage({id:F,type:"brep",jobs:T,wasmUrl:Wc+"occt-import-js.wasm",params:zc})})}async function _(T,R){if(R&&R.mainThread)return await Js(),kc(T);let I=Date.now();try{let F=await m(T,R&&R.onProgress);try{window.__stepParseMode="worker",window.__stepParseMs=Date.now()-I}catch{}return F}catch(F){if(F&&F.cancelled)throw F;console.warn("[stepviewer] worker parse failed, fallback to main thread:",F&&F.message||F);try{window.__stepParseMode="main",window.__stepParseErr=String(F&&F.message||F)}catch{}return await Js(),kc(T)}}function v(T){let R=new Uint8Array(T,0,Math.min(4,T.byteLength));return R.length>=4&&R[0]===80&&R[1]===75&&(R[2]===3||R[2]===5||R[2]===7)}async function x(T,R){await Js();let I=[],F=[];for(let V=0;V<T.length;V++){let D=T[V];R&&R(V,T.length,D.name);let M=null;try{M=Qu(D.brep,zc)}catch(b){I.push({ok:!1,error:String(b&&b.message||b),meshStart:F.length,meshCount:0});continue}if(!M||M.success!==!0){I.push({ok:!1,error:"BREP \u89E3\u6790\u5931\u8D25",meshStart:F.length,meshCount:0});continue}let O=F.length;for(let b of M.meshes||[])cd(b,D),b.name||(b.name=D.name||""),F.push(b);I.push({ok:!0,meshStart:O,meshCount:F.length-O})}return{results:I,meshes:F}}async function g(T,R={}){let I=R.onProgress;try{let F=await hd(T,{onPhase:(V,D)=>{I&&I({phase:"parse",message:V,percent:D})},parseBrepJobs:async(V,D)=>{try{return await f(V,D)}catch(M){if(M&&M.cancelled)throw M;return console.warn("[stepviewer] BREP worker failed, fallback to main thread:",M&&M.message||M),x(V,D)}}});if(!F.meshes||!F.meshes.length){let V=(F.warnings||[]).slice(0,3).join("\uFF1B"),D=new Error("FCStd \u4E2D\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5B9E\u4F53"+(V?"\uFF1A"+V:"\uFF08\u53EF\u80FD\u5168\u662F\u8349\u56FE\u3001\u9690\u85CF\u5BF9\u8C61\u6216\u4E8C\u8FDB\u5236 BREP\uFF09"));throw D.code="EMPTY_MESH",D}try{window.__stepParseMode="fcstd",window.__fcstdWarnings=(F.warnings||[]).slice(0,20)}catch{}return{success:!0,meshes:F.meshes,source:"fcstd",warnings:F.warnings,meta:F.meta}}catch(F){throw F&&F.code==="EMPTY_MESH"?F:new Error("FCStd \u89E3\u6790\u5931\u8D25\uFF1A"+(F&&F.message||F))}}function C(T){try{let R=e.screenToNdc(T);e.raycaster.setFromCamera(R,e.camera);let I=e.raycaster.intersectObjects(e.currentModel.children,!0).filter(O=>O.object&&O.object.isMesh&&e.isVisibleInScene(O.object));if(!I.length)return null;let F=I[0],V=F.object,D=V.userData||{},M=null;return F.face&&F.face.normal&&(M=F.face.normal.clone().applyMatrix3(new wt().getNormalMatrix(V.matrixWorld)).normalize()),{object:V,meshIndex:D.meshIndex,bodyId:D.bodyId,label:D.bodyLabel||D.productName||"",faceIndex:F.faceIndex,point:F.point?F.point.clone():null,faceNormal:M}}catch{return null}}async function A(T,R={}){if(t){let M=new Error("\u5DF2\u53D6\u6D88\u89E3\u6790");throw M.cancelled=!0,M}let I=window.requestAnimationFrame,F="raf",V=new Set,D=M=>{if(F==="micro")return Promise.resolve().then(()=>M(performance.now())),0;let O=!1,b=ee=>{O||(O=!0,V.delete(M),M(ee))};V.add(M);let z=I.call(window,b);return setTimeout(()=>{O||(F="micro",b(performance.now()))},600),z};window.requestAnimationFrame=D;try{e.stopAnimate()}catch{}try{let M=await ed(T,{scene:e.scene,camera:e.camera,controls:e.controls},{showEdges:!0,asyncEdges:!0,batchSize:2,onProgress:R.onProgress});if(t){let H=new Error("\u5DF2\u53D6\u6D88\u89E3\u6790");throw H.cancelled=!0,H}e.setMeshBrepMap(M.meshBrepMap),e.setCurrentModel(M.currentModel);let O=new Map;for(let H of T.meshes||[]){let j=H&&H.name||"";j&&O.set(j,(O.get(j)||0)+1)}let b=new Map,z=[];M.currentModel.traverse(H=>{if(!H.isMesh)return;let j=H.userData||{};if(typeof j.meshIndex!="number")return;let K=T.meshes[j.meshIndex]&&T.meshes[j.meshIndex].name||"\u4F53 "+(j.meshIndex+1),le=(b.get(K)||0)+1;b.set(K,le);let Y=(O.get(K)||0)>1?K+" #"+le:K;j.bodyId="mesh-"+j.meshIndex,j.bodyLabel=Y,z.push({id:"mesh-"+j.meshIndex,label:Y,type:"part",level:0,meshIndices:[j.meshIndex]})}),z.sort((H,j)=>H.meshIndices[0]-j.meshIndices[0]);let ee=0;if(M.currentModel.traverse(H=>{if(!H.isMesh||!H.geometry)return;let j=H.geometry;ee+=j.index?j.index.count/3:j.attributes.position?j.attributes.position.count/3:0}),ee<=0){let H=new Error("\u5DF2\u8BFB\u53D6 "+z.length+" \u4E2A\u4F53\uFF0C\u4F46\u6CA1\u6709\u751F\u6210\u4EFB\u4F55\u4E09\u89D2\u9762\uFF1A\u8BE5 STEP \u7684\u51E0\u4F55\u53EF\u80FD\u65E0\u6548\u6216\u8F6C\u6362\u635F\u574F\uFF0C\u5EFA\u8BAE\u5728 CAD \u4E2D\u91CD\u65B0\u5BFC\u51FA\uFF08AP203/AP214\uFF0Cmm\uFF09\u540E\u518D\u8BD5");throw H.code="EMPTY_MESH",H}e.fitView();try{e.zoomBy(1.15)}catch{}try{e.renderer.render(e.scene,e.camera)}catch{}return{bodies:z,meshCount:(M.meshes||[]).length}}finally{window.requestAnimationFrame=I;try{e.animate()}catch{}}}return{async load(T,R={}){let I=v(T)?await g(T,R):await _(T,R);return A(I,R)},async loadConverted(T,R,I={}){let F=(T.meshes||[]).map(V=>({name:V.name,attributes:{position:{array:new Float32Array(R,V.posOffset,V.nv*3)}},index:{array:new Uint32Array(R,V.idxOffset,V.ni)}}));return A({success:!0,meshes:F,source:"server-ocp"},I)},setVisible(T,R){e.setMeshVisible(T,!!R),this.renderOnce()},setOpacity(T,R){e.setMeshOpacity(T,R),this.renderOnce()},onPick(T){e.setPickHandler(R=>{let I=C(R);if(n==="face"){try{e.clearBodySelection()}catch{}if(!I){try{e.clearAllFaceHighlights()}catch{}this.renderOnce(),typeof r=="function"&&r(null);return}let F=e.handleFaceSelection({object:I.object,faceIndex:I.faceIndex},!1);if(F&&F.error){try{e.clearAllFaceHighlights()}catch{}this.renderOnce(),typeof r=="function"&&r({error:F.error});return}let V=e.getFaceDetail(I.object,I.faceIndex,I.point,I.faceNormal);this.renderOnce(),typeof r=="function"&&r(V&&V.error?V:{...V,faceId:F.faceId});return}if(I)try{e.handleBodySelection(I.object)}catch{}else try{e.clearBodySelection()}catch{}this.renderOnce(),typeof T=="function"&&T(I?{meshIndex:I.meshIndex,bodyId:I.bodyId,label:I.label}:null)})},setPickMode(T){n=T==="face"?"face":"body";try{n==="face"?e.clearBodySelection():e.clearAllFaceHighlights()}catch{}return this.renderOnce(),n},onFacePick(T){r=typeof T=="function"?T:null},clearFaceSelection(){try{e.clearAllFaceHighlights()}catch{}this.renderOnce()},selectMesh(T){let R=null;try{e.currentModel.traverse(I=>{!R&&I.isMesh&&I.userData&&I.userData.meshIndex===T&&(R=I)})}catch{}if(R)try{e.handleBodySelection(R)}catch{}this.renderOnce()},clearSelect(){try{e.clearBodySelection()}catch{}this.renderOnce()},renderOnce(){try{let T=e.renderer;T&&e.scene&&e.camera&&T.render(e.scene,e.camera)}catch{}},fitView(){e.fitView(),this.renderOnce()},zoomBy(T){e.zoomBy(T),this.renderOnce()},resetView(){e.resetView(),this.renderOnce()},setStandardView(T){let R=vd[T]||vd.iso;e.setStandardView(T,R[0],R[1],R[2]),this.renderOnce()},resize:a,dispose(){if(!t){if(t=!0,window.removeEventListener("resize",a),i.removeEventListener("pointerup",l),i.removeEventListener("wheel",l),s){try{s.disconnect()}catch{}s=null}try{if(p){let T=new Error("\u5DF2\u53D6\u6D88\u89E3\u6790");T.cancelled=!0,p.reject(T),p=null}}catch{}try{h&&(h.terminate(),h=null)}catch{}try{e.dispose()}catch(T){console.warn("[stepviewer] dispose",T)}try{let T=e.renderer;T&&T.forceContextLoss&&T.forceContextLoss()}catch{}}}}}var yd={initParser:Js,createViewer:k_};typeof window<"u"&&(window.StepViewer=yd);var B_=yd;return Ff(z_);})();
