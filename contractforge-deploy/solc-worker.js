/* Compiles Solidity off the main thread so the page stays responsive.
   Protocol: postMessage({id,type:'load'}) then postMessage({id,type:'compile',input}).
   The compiler is a self-hosted same-origin file under vendor/ (no CDN). Before running it the worker fetches the
   file, checks its sha256 against vendor/MANIFEST.json with crypto.subtle, and refuses on any mismatch. There is no
   remote fallback: a failed check is an error, not a chance to download a different compiler.
   Replies: {id,ok:true,output?} or {id,ok:false,error}. */
let compileJson = null, loading = false;
const loaders = Object.create(null);
const approved = {
  "0.8.24": {
    "version": "0.8.24+commit.e11b9ed9",
    "file": "solc/soljson-v0.8.24+commit.e11b9ed9.js",
    "size": 8875313,
    "sha256": "fb59b825b7d57f9de89cd9de2415b12aab1fcc7eb2573fd2bf5c9b969eacf4d9"
  },
  "0.8.30": {
    "version": "0.8.30+commit.73712a01",
    "file": "solc/soljson-v0.8.30+commit.73712a01.js",
    "size": 9591828,
    "sha256": "81475c98b6d2094a821fd9d7b6278556d8095ccc23e0b8a1029b1c08a89cd4b2"
  }
};

function whenReady(M){
  return new Promise((resolve,reject)=>{
    if(!M){ reject(new Error('solc module did not initialize')); return; }
    if(M.calledRun){ resolve(); return; }
    M.onRuntimeInitialized = resolve;
  });
}

async function sha256hex(buf){
  const digest = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

self.onmessage = async (ev)=>{
  const { id, type, input } = ev.data || {};
  try{
    if(type === 'load'){
      const manifest = await (await fetch('vendor/MANIFEST.json')).json();
      const version = ev.data.version || '0.8.24';
      if (!Object.hasOwn(approved, version) || compileJson || loading) throw new Error('Unsupported compiler or worker reuse');
      loading = true;
      const pin = approved[version];
      const entry = Object.values(manifest).find(m => m.version === pin.version);
      if (!entry || entry.file !== pin.file || entry.sha256 !== pin.sha256 || entry.size !== pin.size)
        throw new Error('Compiler integrity check failed: unapproved version or manifest');
      if(!entry || !entry.file || !entry.sha256) throw new Error('Compiler manifest is missing or incomplete');
      const resp = await fetch('vendor/' + entry.file,{redirect:'error',credentials:'omit',cache:'no-store'});
      if(!resp.ok) throw new Error('Could not load the self-hosted compiler (' + resp.status + ')');
      const buf = await resp.arrayBuffer();
      const actual = await sha256hex(buf);
      if(actual !== entry.sha256 || buf.byteLength !== pin.size) throw new Error('Compiler integrity check failed: the file does not match the manifest sha256. Refusing to run it.');
      // Function.toString retains the exact JS bytes of the compiled loader.
      // Check its entire body against this pinned file before passing in any WASM.
      const loader=loaders[pin.version], text=new TextDecoder('utf-8',{fatal:true}).decode(buf);
      const left='function(verifiedPayload){',right='return Module;}';
      const code=Function.prototype.toString.call(loader);
      const parts=code.slice(left.length,-right.length).split('verifiedPayload');
      if(!code.startsWith(left)||!code.endsWith(right)||parts.length!==2||!text.startsWith(parts[0])||!text.endsWith(parts[1]))
        throw Error('Compiler integrity check failed: loader mismatch');
      const payload=text.slice(parts[0].length,text.length-parts[1].length);
      if(!/^"[A-Za-z0-9+/]+=*"$/.test(payload))throw Error('Compiler integrity check failed: invalid payload');
      const compiled=loader(payload.slice(1,-1));
      await whenReady(compiled);
      compileJson=compiled.cwrap('solidity_compile','string',['string','number','number']);
      self.postMessage({ id, ok:true, compiler:pin });
    } else if(type === 'compile'){
      if(!compileJson) throw new Error('Compiler is not loaded');
      self.postMessage({ id, ok:true, output: compileJson(input, 0, 0) });
    } else {
      throw new Error('Unknown message type');
    }
  }catch(e){
    self.postMessage({ id, ok:false, error: String((e && e.message) || e) });
  }
};
// GENERATED SOLJSON LOADERS
loaders["0.8.24+commit.e11b9ed9"] = function(verifiedPayload){var Module = Module || {};
Module["wasmBinary"] = (function (source, uncompressedSize) {
    function base64DecToArr(sBase64) {
        function b64ToUint6(nChr) {
            return nChr > 64 && nChr < 91 ?
                nChr - 65
                : nChr > 96 && nChr < 123 ?
                    nChr - 71
                    : nChr > 47 && nChr < 58 ?
                        nChr + 4
                        : nChr === 43 ?
                            62
                            : nChr === 47 ?
                                63
                                :
                                    0;
        }
        var nInLen = sBase64.length, nOutLen = nInLen * 3 + 1 >> 2, taBytes = new Uint8Array(nOutLen);
        for (var nMod3, nMod4, nUint24 = 0, nOutIdx = 0, nInIdx = 0; nInIdx < nInLen; nInIdx++) {
            nMod4 = nInIdx & 3;
            nUint24 |= b64ToUint6(sBase64.charCodeAt(nInIdx)) << 6 * (3 - nMod4);
            if (nMod4 === 3 || nInLen - nInIdx === 1) {
                for (nMod3 = 0; nMod3 < 3 && nOutIdx < nOutLen; nMod3++, nOutIdx++) {
                    taBytes[nOutIdx] = nUint24 >>> (16 >>> nMod3 & 24) & 255;
                }
                nUint24 = 0;
            }
        }
        return taBytes;
    }
    function uncompress(source, uncompressedSize) {
        function uncompressBlock(input, output, sIdx, eIdx) {
            sIdx = sIdx || 0;
            eIdx = eIdx || (input.length - sIdx);
            for (var i = sIdx, n = eIdx, j = 0; i < n;) {
                var token = input[i++];
                var literals_length = (token >> 4);
                if (literals_length > 0) {
                    var l = literals_length + 240;
                    while (l === 255) {
                        l = input[i++];
                        literals_length += l;
                    }
                    var end = i + literals_length;
                    while (i < end)
                        output[j++] = input[i++];
                    if (i === n)
                        return j;
                }
                var offset = input[i++] | (input[i++] << 8);
                if (offset === 0)
                    return j;
                if (offset > j)
                    return -(i - 2);
                var match_length = (token & 0xf);
                var l = match_length + 240;
                while (l === 255) {
                    l = input[i++];
                    match_length += l;
                }
                var pos = j - offset;
                var end = j + match_length + 4;
                while (j < end)
                    output[j++] = output[pos++];
            }
            return j;
        }
        var result = new ArrayBuffer(uncompressedSize);
        var sourceIndex = 0;
        var destIndex = 0;
        var blockSize;
        while ((blockSize = (source[sourceIndex] | (source[sourceIndex + 1] << 8) | (source[sourceIndex + 2] << 16) | (source[sourceIndex + 3] << 24))) > 0) {
            sourceIndex += 4;
            if (blockSize & 0x80000000) {
                blockSize &= 0x7FFFFFFFF;
                for (var i = 0; i < blockSize; i++) {
                    result[destIndex++] = source[sourceIndex++];
                }
            }
            else {
                destIndex += uncompressBlock(source, new Uint8Array(result, destIndex, uncompressedSize - destIndex), sourceIndex, sourceIndex + blockSize);
                sourceIndex += blockSize;
            }
        }
        return new Uint8Array(result, 0, uncompressedSize);
    }
    return uncompress(base64DecToArr(source), uncompressedSize);
})(verifiedPayload, 21944772);
var Module = typeof Module != "undefined" ? Module : {};
var moduleOverrides = Object.assign({}, Module);
var arguments_ = [];
var thisProgram = "./this.program";
var quit_ = (status, toThrow) => { throw toThrow; };
var ENVIRONMENT_IS_WEB = typeof window == "object";
var ENVIRONMENT_IS_WORKER = typeof importScripts == "function";
var ENVIRONMENT_IS_NODE = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string";
var scriptDirectory = "";
function locateFile(path) { if (Module["locateFile"]) {
    return Module["locateFile"](path, scriptDirectory);
} return scriptDirectory + path; }
var read_, readAsync, readBinary, setWindowTitle;
function logExceptionOnExit(e) { if (e instanceof ExitStatus)
    return; let toLog = e; err("exiting due to exception: " + toLog); }
var fs;
var nodePath;
var requireNodeFS;
if (ENVIRONMENT_IS_NODE) {
    if (ENVIRONMENT_IS_WORKER) {
        scriptDirectory = require("path").dirname(scriptDirectory) + "/";
    }
    else {
        scriptDirectory = __dirname + "/";
    }
    requireNodeFS = () => { if (!nodePath) {
        fs = require("fs");
        nodePath = require("path");
    } };
    read_ = function shell_read(filename, binary) { requireNodeFS(); filename = nodePath["normalize"](filename); return fs.readFileSync(filename, binary ? undefined : "utf8"); };
    readBinary = filename => { var ret = read_(filename, true); if (!ret.buffer) {
        ret = new Uint8Array(ret);
    } return ret; };
    readAsync = (filename, onload, onerror) => { requireNodeFS(); filename = nodePath["normalize"](filename); fs.readFile(filename, function (err, data) { if (err)
        onerror(err);
    else
        onload(data.buffer); }); };
    if (process["argv"].length > 1) {
        thisProgram = process["argv"][1].replace(/\\/g, "/");
    }
    arguments_ = process["argv"].slice(2);
    if (typeof module != "undefined") {
        module["exports"] = Module;
    }
    process["on"]("unhandledRejection", function (reason) { throw reason; });
    quit_ = (status, toThrow) => { if (keepRuntimeAlive()) {
        process["exitCode"] = status;
        throw toThrow;
    } logExceptionOnExit(toThrow); process["exit"](status); };
    Module["inspect"] = function () { return "[Emscripten Module object]"; };
}
else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
    if (ENVIRONMENT_IS_WORKER) {
        scriptDirectory = self.location.href;
    }
    else if (typeof document != "undefined" && document.currentScript) {
        scriptDirectory = document.currentScript.src;
    }
    if (scriptDirectory.indexOf("blob:") !== 0) {
        scriptDirectory = scriptDirectory.substr(0, scriptDirectory.replace(/[?#].*/, "").lastIndexOf("/") + 1);
    }
    else {
        scriptDirectory = "";
    }
    {
        read_ = url => { var xhr = new XMLHttpRequest; xhr.open("GET", url, false); xhr.send(null); return xhr.responseText; };
        if (ENVIRONMENT_IS_WORKER) {
            readBinary = url => { var xhr = new XMLHttpRequest; xhr.open("GET", url, false); xhr.responseType = "arraybuffer"; xhr.send(null); return new Uint8Array(xhr.response); };
        }
        readAsync = (url, onload, onerror) => { var xhr = new XMLHttpRequest; xhr.open("GET", url, true); xhr.responseType = "arraybuffer"; xhr.onload = () => { if (xhr.status == 200 || xhr.status == 0 && xhr.response) {
            onload(xhr.response);
            return;
        } onerror(); }; xhr.onerror = onerror; xhr.send(null); };
    }
    setWindowTitle = title => document.title = title;
}
else { }
var out = Module["print"] || console.log.bind(console);
var err = Module["printErr"] || console.warn.bind(console);
Object.assign(Module, moduleOverrides);
moduleOverrides = null;
if (Module["arguments"])
    arguments_ = Module["arguments"];
if (Module["thisProgram"])
    thisProgram = Module["thisProgram"];
if (Module["quit"])
    quit_ = Module["quit"];
var wasmBinary;
if (Module["wasmBinary"])
    wasmBinary = Module["wasmBinary"];
var noExitRuntime = Module["noExitRuntime"] || true;
if (typeof WebAssembly != "object") {
    abort("no native wasm support detected");
}
var wasmMemory;
var ABORT = false;
var EXITSTATUS;
var UTF8Decoder = typeof TextDecoder != "undefined" ? new TextDecoder("utf8") : undefined;
function UTF8ArrayToString(heapOrArray, idx, maxBytesToRead) { var endIdx = idx + maxBytesToRead; var endPtr = idx; while (heapOrArray[endPtr] && !(endPtr >= endIdx))
    ++endPtr; if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) {
    return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
} var str = ""; while (idx < endPtr) {
    var u0 = heapOrArray[idx++];
    if (!(u0 & 128)) {
        str += String.fromCharCode(u0);
        continue;
    }
    var u1 = heapOrArray[idx++] & 63;
    if ((u0 & 224) == 192) {
        str += String.fromCharCode((u0 & 31) << 6 | u1);
        continue;
    }
    var u2 = heapOrArray[idx++] & 63;
    if ((u0 & 240) == 224) {
        u0 = (u0 & 15) << 12 | u1 << 6 | u2;
    }
    else {
        u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
    }
    if (u0 < 65536) {
        str += String.fromCharCode(u0);
    }
    else {
        var ch = u0 - 65536;
        str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
    }
} return str; }
function UTF8ToString(ptr, maxBytesToRead) { return ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead) : ""; }
function stringToUTF8Array(str, heap, outIdx, maxBytesToWrite) { if (!(maxBytesToWrite > 0))
    return 0; var startIdx = outIdx; var endIdx = outIdx + maxBytesToWrite - 1; for (var i = 0; i < str.length; ++i) {
    var u = str.charCodeAt(i);
    if (u >= 55296 && u <= 57343) {
        var u1 = str.charCodeAt(++i);
        u = 65536 + ((u & 1023) << 10) | u1 & 1023;
    }
    if (u <= 127) {
        if (outIdx >= endIdx)
            break;
        heap[outIdx++] = u;
    }
    else if (u <= 2047) {
        if (outIdx + 1 >= endIdx)
            break;
        heap[outIdx++] = 192 | u >> 6;
        heap[outIdx++] = 128 | u & 63;
    }
    else if (u <= 65535) {
        if (outIdx + 2 >= endIdx)
            break;
        heap[outIdx++] = 224 | u >> 12;
        heap[outIdx++] = 128 | u >> 6 & 63;
        heap[outIdx++] = 128 | u & 63;
    }
    else {
        if (outIdx + 3 >= endIdx)
            break;
        heap[outIdx++] = 240 | u >> 18;
        heap[outIdx++] = 128 | u >> 12 & 63;
        heap[outIdx++] = 128 | u >> 6 & 63;
        heap[outIdx++] = 128 | u & 63;
    }
} heap[outIdx] = 0; return outIdx - startIdx; }
function stringToUTF8(str, outPtr, maxBytesToWrite) { return stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite); }
function lengthBytesUTF8(str) { var len = 0; for (var i = 0; i < str.length; ++i) {
    var c = str.charCodeAt(i);
    if (c <= 127) {
        len++;
    }
    else if (c <= 2047) {
        len += 2;
    }
    else if (c >= 55296 && c <= 57343) {
        len += 4;
        ++i;
    }
    else {
        len += 3;
    }
} return len; }
var buffer, HEAP8, HEAPU8, HEAP16, HEAPU16, HEAP32, HEAPU32, HEAPF32, HEAPF64;
function updateGlobalBufferAndViews(buf) { buffer = buf; Module["HEAP8"] = HEAP8 = new Int8Array(buf); Module["HEAP16"] = HEAP16 = new Int16Array(buf); Module["HEAP32"] = HEAP32 = new Int32Array(buf); Module["HEAPU8"] = HEAPU8 = new Uint8Array(buf); Module["HEAPU16"] = HEAPU16 = new Uint16Array(buf); Module["HEAPU32"] = HEAPU32 = new Uint32Array(buf); Module["HEAPF32"] = HEAPF32 = new Float32Array(buf); Module["HEAPF64"] = HEAPF64 = new Float64Array(buf); }
var INITIAL_MEMORY = Module["INITIAL_MEMORY"] || 16777216;
var wasmTable;
var __ATPRERUN__ = [];
var __ATINIT__ = [];
var __ATPOSTRUN__ = [];
var runtimeInitialized = false;
function keepRuntimeAlive() { return noExitRuntime; }
function preRun() { if (Module["preRun"]) {
    if (typeof Module["preRun"] == "function")
        Module["preRun"] = [Module["preRun"]];
    while (Module["preRun"].length) {
        addOnPreRun(Module["preRun"].shift());
    }
} callRuntimeCallbacks(__ATPRERUN__); }
function initRuntime() { runtimeInitialized = true; callRuntimeCallbacks(__ATINIT__); }
function postRun() { if (Module["postRun"]) {
    if (typeof Module["postRun"] == "function")
        Module["postRun"] = [Module["postRun"]];
    while (Module["postRun"].length) {
        addOnPostRun(Module["postRun"].shift());
    }
} callRuntimeCallbacks(__ATPOSTRUN__); }
function addOnPreRun(cb) { __ATPRERUN__.unshift(cb); }
function addOnInit(cb) { __ATINIT__.unshift(cb); }
function addOnPostRun(cb) { __ATPOSTRUN__.unshift(cb); }
var runDependencies = 0;
var runDependencyWatcher = null;
var dependenciesFulfilled = null;
function addRunDependency(id) { runDependencies++; if (Module["monitorRunDependencies"]) {
    Module["monitorRunDependencies"](runDependencies);
} }
function removeRunDependency(id) { runDependencies--; if (Module["monitorRunDependencies"]) {
    Module["monitorRunDependencies"](runDependencies);
} if (runDependencies == 0) {
    if (runDependencyWatcher !== null) {
        clearInterval(runDependencyWatcher);
        runDependencyWatcher = null;
    }
    if (dependenciesFulfilled) {
        var callback = dependenciesFulfilled;
        dependenciesFulfilled = null;
        callback();
    }
} }
function abort(what) { {
    if (Module["onAbort"]) {
        Module["onAbort"](what);
    }
} what = "Aborted(" + what + ")"; err(what); ABORT = true; EXITSTATUS = 1; what += ". Build with -sASSERTIONS for more info."; var e = new WebAssembly.RuntimeError(what); throw e; }
var dataURIPrefix = "data:application/octet-stream;base64,";
function isDataURI(filename) { return filename.startsWith(dataURIPrefix); }
var wasmBinaryFile;
wasmBinaryFile = "soljson.wasm";
if (!isDataURI(wasmBinaryFile)) {
    wasmBinaryFile = locateFile(wasmBinaryFile);
}
function getBinary(file) { try {
    if (file == wasmBinaryFile && wasmBinary) {
        return new Uint8Array(wasmBinary);
    }
    if (readBinary) {
        return readBinary(file);
    }
    throw "sync fetching of the wasm failed: you can preload it to Module['wasmBinary'] manually, or emcc.py will do that for you when generating HTML (but not JS)";
}
catch (err) {
    abort(err);
} }
function instantiateSync(file, info) { var instance; var module; var binary; try {
    binary = getBinary(file);
    module = new WebAssembly.Module(binary);
    instance = new WebAssembly.Instance(module, info);
}
catch (e) {
    var str = e.toString();
    err("failed to compile wasm module: " + str);
    if (str.includes("imported Memory") || str.includes("memory import")) {
        err("Memory size incompatibility issues may be due to changing INITIAL_MEMORY at runtime to something too large. Use ALLOW_MEMORY_GROWTH to allow any size memory (and also make sure not to set INITIAL_MEMORY at runtime to something smaller than it was at compile time).");
    }
    throw e;
} return [instance, module]; }
function createWasm() { var info = { "a": asmLibraryArg }; function receiveInstance(instance, module) { var exports = instance.exports; Module["asm"] = exports; wasmMemory = Module["asm"]["Bb"]; updateGlobalBufferAndViews(wasmMemory.buffer); wasmTable = Module["asm"]["Jb"]; addOnInit(Module["asm"]["Cb"]); removeRunDependency("wasm-instantiate"); } addRunDependency("wasm-instantiate"); if (Module["instantiateWasm"]) {
    try {
        var exports = Module["instantiateWasm"](info, receiveInstance);
        return exports;
    }
    catch (e) {
        err("Module.instantiateWasm callback failed with error: " + e);
        return false;
    }
} var result = instantiateSync(wasmBinaryFile, info); receiveInstance(result[0]); return Module["asm"]; }
var tempDouble;
var tempI64;
function ExitStatus(status) { this.name = "ExitStatus"; this.message = "Program terminated with exit(" + status + ")"; this.status = status; }
function callRuntimeCallbacks(callbacks) { while (callbacks.length > 0) {
    callbacks.shift()(Module);
} }
function setValue(ptr, value, type = "i8") { if (type.endsWith("*"))
    type = "*"; switch (type) {
    case "i1":
        HEAP8[ptr >> 0] = value;
        break;
    case "i8":
        HEAP8[ptr >> 0] = value;
        break;
    case "i16":
        HEAP16[ptr >> 1] = value;
        break;
    case "i32":
        HEAP32[ptr >> 2] = value;
        break;
    case "i64":
        tempI64 = [value >>> 0, (tempDouble = value, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? (Math.min(+Math.floor(tempDouble / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[ptr >> 2] = tempI64[0], HEAP32[ptr + 4 >> 2] = tempI64[1];
        break;
    case "float":
        HEAPF32[ptr >> 2] = value;
        break;
    case "double":
        HEAPF64[ptr >> 3] = value;
        break;
    case "*":
        HEAPU32[ptr >> 2] = value;
        break;
    default: abort("invalid type for setValue: " + type);
} }
function writeArrayToMemory(array, buffer) { HEAP8.set(array, buffer); }
function getWasmTableEntry(funcPtr) { return wasmTable.get(funcPtr); }
function ___call_sighandler(fp, sig) { getWasmTableEntry(fp)(sig); }
function ___cxa_allocate_exception(size) { return _malloc(size + 24) + 24; }
var exceptionCaught = [];
function exception_addRef(info) { info.add_ref(); }
var uncaughtExceptionCount = 0;
function ___cxa_begin_catch(ptr) { var info = new ExceptionInfo(ptr); if (!info.get_caught()) {
    info.set_caught(true);
    uncaughtExceptionCount--;
} info.set_rethrown(false); exceptionCaught.push(info); exception_addRef(info); return info.get_exception_ptr(); }
var exceptionLast = 0;
function ExceptionInfo(excPtr) { this.excPtr = excPtr; this.ptr = excPtr - 24; this.set_type = function (type) { HEAPU32[this.ptr + 4 >> 2] = type; }; this.get_type = function () { return HEAPU32[this.ptr + 4 >> 2]; }; this.set_destructor = function (destructor) { HEAPU32[this.ptr + 8 >> 2] = destructor; }; this.get_destructor = function () { return HEAPU32[this.ptr + 8 >> 2]; }; this.set_refcount = function (refcount) { HEAP32[this.ptr >> 2] = refcount; }; this.set_caught = function (caught) { caught = caught ? 1 : 0; HEAP8[this.ptr + 12 >> 0] = caught; }; this.get_caught = function () { return HEAP8[this.ptr + 12 >> 0] != 0; }; this.set_rethrown = function (rethrown) { rethrown = rethrown ? 1 : 0; HEAP8[this.ptr + 13 >> 0] = rethrown; }; this.get_rethrown = function () { return HEAP8[this.ptr + 13 >> 0] != 0; }; this.init = function (type, destructor) { this.set_adjusted_ptr(0); this.set_type(type); this.set_destructor(destructor); this.set_refcount(0); this.set_caught(false); this.set_rethrown(false); }; this.add_ref = function () { var value = HEAP32[this.ptr >> 2]; HEAP32[this.ptr >> 2] = value + 1; }; this.release_ref = function () { var prev = HEAP32[this.ptr >> 2]; HEAP32[this.ptr >> 2] = prev - 1; return prev === 1; }; this.set_adjusted_ptr = function (adjustedPtr) { HEAPU32[this.ptr + 16 >> 2] = adjustedPtr; }; this.get_adjusted_ptr = function () { return HEAPU32[this.ptr + 16 >> 2]; }; this.get_exception_ptr = function () { var isPointer = ___cxa_is_pointer_type(this.get_type()); if (isPointer) {
    return HEAPU32[this.excPtr >> 2];
} var adjusted = this.get_adjusted_ptr(); if (adjusted !== 0)
    return adjusted; return this.excPtr; }; }
function ___cxa_free_exception(ptr) { return _free(new ExceptionInfo(ptr).ptr); }
function exception_decRef(info) { if (info.release_ref() && !info.get_rethrown()) {
    var destructor = info.get_destructor();
    if (destructor) {
        getWasmTableEntry(destructor)(info.excPtr);
    }
    ___cxa_free_exception(info.excPtr);
} }
function ___cxa_end_catch() { _setThrew(0); var info = exceptionCaught.pop(); exception_decRef(info); exceptionLast = 0; }
function ___resumeException(ptr) { if (!exceptionLast) {
    exceptionLast = ptr;
} throw ptr; }
function ___cxa_find_matching_catch_12() { var thrown = exceptionLast; if (!thrown) {
    setTempRet0(0);
    return 0;
} var info = new ExceptionInfo(thrown); info.set_adjusted_ptr(thrown); var thrownType = info.get_type(); if (!thrownType) {
    setTempRet0(0);
    return thrown;
} var typeArray = Array.prototype.slice.call(arguments); for (var i = 0; i < typeArray.length; i++) {
    var caughtType = typeArray[i];
    if (caughtType === 0 || caughtType === thrownType) {
        break;
    }
    var adjusted_ptr_addr = info.ptr + 16;
    if (___cxa_can_catch(caughtType, thrownType, adjusted_ptr_addr)) {
        setTempRet0(caughtType);
        return thrown;
    }
} setTempRet0(thrownType); return thrown; }
function ___cxa_find_matching_catch_2() { var thrown = exceptionLast; if (!thrown) {
    setTempRet0(0);
    return 0;
} var info = new ExceptionInfo(thrown); info.set_adjusted_ptr(thrown); var thrownType = info.get_type(); if (!thrownType) {
    setTempRet0(0);
    return thrown;
} var typeArray = Array.prototype.slice.call(arguments); for (var i = 0; i < typeArray.length; i++) {
    var caughtType = typeArray[i];
    if (caughtType === 0 || caughtType === thrownType) {
        break;
    }
    var adjusted_ptr_addr = info.ptr + 16;
    if (___cxa_can_catch(caughtType, thrownType, adjusted_ptr_addr)) {
        setTempRet0(caughtType);
        return thrown;
    }
} setTempRet0(thrownType); return thrown; }
function ___cxa_find_matching_catch_3() { var thrown = exceptionLast; if (!thrown) {
    setTempRet0(0);
    return 0;
} var info = new ExceptionInfo(thrown); info.set_adjusted_ptr(thrown); var thrownType = info.get_type(); if (!thrownType) {
    setTempRet0(0);
    return thrown;
} var typeArray = Array.prototype.slice.call(arguments); for (var i = 0; i < typeArray.length; i++) {
    var caughtType = typeArray[i];
    if (caughtType === 0 || caughtType === thrownType) {
        break;
    }
    var adjusted_ptr_addr = info.ptr + 16;
    if (___cxa_can_catch(caughtType, thrownType, adjusted_ptr_addr)) {
        setTempRet0(caughtType);
        return thrown;
    }
} setTempRet0(thrownType); return thrown; }
function ___cxa_find_matching_catch_4() { var thrown = exceptionLast; if (!thrown) {
    setTempRet0(0);
    return 0;
} var info = new ExceptionInfo(thrown); info.set_adjusted_ptr(thrown); var thrownType = info.get_type(); if (!thrownType) {
    setTempRet0(0);
    return thrown;
} var typeArray = Array.prototype.slice.call(arguments); for (var i = 0; i < typeArray.length; i++) {
    var caughtType = typeArray[i];
    if (caughtType === 0 || caughtType === thrownType) {
        break;
    }
    var adjusted_ptr_addr = info.ptr + 16;
    if (___cxa_can_catch(caughtType, thrownType, adjusted_ptr_addr)) {
        setTempRet0(caughtType);
        return thrown;
    }
} setTempRet0(thrownType); return thrown; }
function ___cxa_find_matching_catch_5() { var thrown = exceptionLast; if (!thrown) {
    setTempRet0(0);
    return 0;
} var info = new ExceptionInfo(thrown); info.set_adjusted_ptr(thrown); var thrownType = info.get_type(); if (!thrownType) {
    setTempRet0(0);
    return thrown;
} var typeArray = Array.prototype.slice.call(arguments); for (var i = 0; i < typeArray.length; i++) {
    var caughtType = typeArray[i];
    if (caughtType === 0 || caughtType === thrownType) {
        break;
    }
    var adjusted_ptr_addr = info.ptr + 16;
    if (___cxa_can_catch(caughtType, thrownType, adjusted_ptr_addr)) {
        setTempRet0(caughtType);
        return thrown;
    }
} setTempRet0(thrownType); return thrown; }
function ___cxa_find_matching_catch_6() { var thrown = exceptionLast; if (!thrown) {
    setTempRet0(0);
    return 0;
} var info = new ExceptionInfo(thrown); info.set_adjusted_ptr(thrown); var thrownType = info.get_type(); if (!thrownType) {
    setTempRet0(0);
    return thrown;
} var typeArray = Array.prototype.slice.call(arguments); for (var i = 0; i < typeArray.length; i++) {
    var caughtType = typeArray[i];
    if (caughtType === 0 || caughtType === thrownType) {
        break;
    }
    var adjusted_ptr_addr = info.ptr + 16;
    if (___cxa_can_catch(caughtType, thrownType, adjusted_ptr_addr)) {
        setTempRet0(caughtType);
        return thrown;
    }
} setTempRet0(thrownType); return thrown; }
function ___cxa_find_matching_catch_7() { var thrown = exceptionLast; if (!thrown) {
    setTempRet0(0);
    return 0;
} var info = new ExceptionInfo(thrown); info.set_adjusted_ptr(thrown); var thrownType = info.get_type(); if (!thrownType) {
    setTempRet0(0);
    return thrown;
} var typeArray = Array.prototype.slice.call(arguments); for (var i = 0; i < typeArray.length; i++) {
    var caughtType = typeArray[i];
    if (caughtType === 0 || caughtType === thrownType) {
        break;
    }
    var adjusted_ptr_addr = info.ptr + 16;
    if (___cxa_can_catch(caughtType, thrownType, adjusted_ptr_addr)) {
        setTempRet0(caughtType);
        return thrown;
    }
} setTempRet0(thrownType); return thrown; }
function ___cxa_find_matching_catch_8() { var thrown = exceptionLast; if (!thrown) {
    setTempRet0(0);
    return 0;
} var info = new ExceptionInfo(thrown); info.set_adjusted_ptr(thrown); var thrownType = info.get_type(); if (!thrownType) {
    setTempRet0(0);
    return thrown;
} var typeArray = Array.prototype.slice.call(arguments); for (var i = 0; i < typeArray.length; i++) {
    var caughtType = typeArray[i];
    if (caughtType === 0 || caughtType === thrownType) {
        break;
    }
    var adjusted_ptr_addr = info.ptr + 16;
    if (___cxa_can_catch(caughtType, thrownType, adjusted_ptr_addr)) {
        setTempRet0(caughtType);
        return thrown;
    }
} setTempRet0(thrownType); return thrown; }
function ___cxa_rethrow() { var info = exceptionCaught.pop(); if (!info) {
    abort("no exception to throw");
} var ptr = info.excPtr; if (!info.get_rethrown()) {
    exceptionCaught.push(info);
    info.set_rethrown(true);
    info.set_caught(false);
    uncaughtExceptionCount++;
} exceptionLast = ptr; throw ptr; }
function ___cxa_throw(ptr, type, destructor) { var info = new ExceptionInfo(ptr); info.init(type, destructor); exceptionLast = ptr; uncaughtExceptionCount++; throw ptr; }
function ___cxa_uncaught_exceptions() { return uncaughtExceptionCount; }
var SYSCALLS = { varargs: undefined, get: function () { SYSCALLS.varargs += 4; var ret = HEAP32[SYSCALLS.varargs - 4 >> 2]; return ret; }, getStr: function (ptr) { var ret = UTF8ToString(ptr); return ret; } };
function ___syscall_fcntl64(fd, cmd, varargs) { SYSCALLS.varargs = varargs; return 0; }
function ___syscall_ioctl(fd, op, varargs) { SYSCALLS.varargs = varargs; return 0; }
function ___syscall_openat(dirfd, path, flags, varargs) { SYSCALLS.varargs = varargs; }
function __emscripten_date_now() { return Date.now(); }
var nowIsMonotonic = true;
function __emscripten_get_now_is_monotonic() { return nowIsMonotonic; }
function _abort() { abort(""); }
var _emscripten_get_now;
if (ENVIRONMENT_IS_NODE) {
    _emscripten_get_now = () => { var t = process["hrtime"](); return t[0] * 1e3 + t[1] / 1e6; };
}
else
    _emscripten_get_now = () => performance.now();
function _emscripten_memcpy_big(dest, src, num) { HEAPU8.copyWithin(dest, src, src + num); }
function getHeapMax() { return 2147483648; }
function emscripten_realloc_buffer(size) { try {
    wasmMemory.grow(size - buffer.byteLength + 65535 >>> 16);
    updateGlobalBufferAndViews(wasmMemory.buffer);
    return 1;
}
catch (e) { } }
function _emscripten_resize_heap(requestedSize) { var oldSize = HEAPU8.length; requestedSize = requestedSize >>> 0; var maxHeapSize = getHeapMax(); if (requestedSize > maxHeapSize) {
    return false;
} let alignUp = (x, multiple) => x + (multiple - x % multiple) % multiple; for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
    var overGrownHeapSize = oldSize * (1 + .2 / cutDown);
    overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
    var newSize = Math.min(maxHeapSize, alignUp(Math.max(requestedSize, overGrownHeapSize), 65536));
    var replacement = emscripten_realloc_buffer(newSize);
    if (replacement) {
        return true;
    }
} return false; }
var ENV = {};
function getExecutableName() { return thisProgram || "./this.program"; }
function getEnvStrings() { if (!getEnvStrings.strings) {
    var lang = (typeof navigator == "object" && navigator.languages && navigator.languages[0] || "C").replace("-", "_") + ".UTF-8";
    var env = { "USER": "web_user", "LOGNAME": "web_user", "PATH": "/", "PWD": "/", "HOME": "/home/web_user", "LANG": lang, "_": getExecutableName() };
    for (var x in ENV) {
        if (ENV[x] === undefined)
            delete env[x];
        else
            env[x] = ENV[x];
    }
    var strings = [];
    for (var x in env) {
        strings.push(x + "=" + env[x]);
    }
    getEnvStrings.strings = strings;
} return getEnvStrings.strings; }
function writeAsciiToMemory(str, buffer, dontAddNull) { for (var i = 0; i < str.length; ++i) {
    HEAP8[buffer++ >> 0] = str.charCodeAt(i);
} if (!dontAddNull)
    HEAP8[buffer >> 0] = 0; }
function _environ_get(__environ, environ_buf) { var bufSize = 0; getEnvStrings().forEach(function (string, i) { var ptr = environ_buf + bufSize; HEAPU32[__environ + i * 4 >> 2] = ptr; writeAsciiToMemory(string, ptr); bufSize += string.length + 1; }); return 0; }
function _environ_sizes_get(penviron_count, penviron_buf_size) { var strings = getEnvStrings(); HEAPU32[penviron_count >> 2] = strings.length; var bufSize = 0; strings.forEach(function (string) { bufSize += string.length + 1; }); HEAPU32[penviron_buf_size >> 2] = bufSize; return 0; }
function _proc_exit(code) { EXITSTATUS = code; if (!keepRuntimeAlive()) {
    if (Module["onExit"])
        Module["onExit"](code);
    ABORT = true;
} quit_(code, new ExitStatus(code)); }
function exitJS(status, implicit) { EXITSTATUS = status; _proc_exit(status); }
var _exit = exitJS;
function _fd_close(fd) { return 52; }
function _fd_read(fd, iov, iovcnt, pnum) { return 52; }
function _fd_seek(fd, offset_low, offset_high, whence, newOffset) { return 70; }
var printCharBuffers = [null, [], []];
function printChar(stream, curr) { var buffer = printCharBuffers[stream]; if (curr === 0 || curr === 10) {
    (stream === 1 ? out : err)(UTF8ArrayToString(buffer, 0));
    buffer.length = 0;
}
else {
    buffer.push(curr);
} }
function _fd_write(fd, iov, iovcnt, pnum) { var num = 0; for (var i = 0; i < iovcnt; i++) {
    var ptr = HEAPU32[iov >> 2];
    var len = HEAPU32[iov + 4 >> 2];
    iov += 8;
    for (var j = 0; j < len; j++) {
        printChar(fd, HEAPU8[ptr + j]);
    }
    num += len;
} HEAPU32[pnum >> 2] = num; return 0; }
var tempRet0 = 0;
function getTempRet0() { return tempRet0; }
var _getTempRet0 = getTempRet0;
function _llvm_eh_typeid_for(type) { return type; }
function setTempRet0(val) { tempRet0 = val; }
var _setTempRet0 = setTempRet0;
function __isLeapYear(year) { return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0); }
function __arraySum(array, index) { var sum = 0; for (var i = 0; i <= index; sum += array[i++]) { } return sum; }
var __MONTH_DAYS_LEAP = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var __MONTH_DAYS_REGULAR = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function __addDays(date, days) { var newDate = new Date(date.getTime()); while (days > 0) {
    var leap = __isLeapYear(newDate.getFullYear());
    var currentMonth = newDate.getMonth();
    var daysInCurrentMonth = (leap ? __MONTH_DAYS_LEAP : __MONTH_DAYS_REGULAR)[currentMonth];
    if (days > daysInCurrentMonth - newDate.getDate()) {
        days -= daysInCurrentMonth - newDate.getDate() + 1;
        newDate.setDate(1);
        if (currentMonth < 11) {
            newDate.setMonth(currentMonth + 1);
        }
        else {
            newDate.setMonth(0);
            newDate.setFullYear(newDate.getFullYear() + 1);
        }
    }
    else {
        newDate.setDate(newDate.getDate() + days);
        return newDate;
    }
} return newDate; }
function intArrayFromString(stringy, dontAddNull, length) { var len = length > 0 ? length : lengthBytesUTF8(stringy) + 1; var u8array = new Array(len); var numBytesWritten = stringToUTF8Array(stringy, u8array, 0, u8array.length); if (dontAddNull)
    u8array.length = numBytesWritten; return u8array; }
function _strftime(s, maxsize, format, tm) { var tm_zone = HEAP32[tm + 40 >> 2]; var date = { tm_sec: HEAP32[tm >> 2], tm_min: HEAP32[tm + 4 >> 2], tm_hour: HEAP32[tm + 8 >> 2], tm_mday: HEAP32[tm + 12 >> 2], tm_mon: HEAP32[tm + 16 >> 2], tm_year: HEAP32[tm + 20 >> 2], tm_wday: HEAP32[tm + 24 >> 2], tm_yday: HEAP32[tm + 28 >> 2], tm_isdst: HEAP32[tm + 32 >> 2], tm_gmtoff: HEAP32[tm + 36 >> 2], tm_zone: tm_zone ? UTF8ToString(tm_zone) : "" }; var pattern = UTF8ToString(format); var EXPANSION_RULES_1 = { "%c": "%a %b %d %H:%M:%S %Y", "%D": "%m/%d/%y", "%F": "%Y-%m-%d", "%h": "%b", "%r": "%I:%M:%S %p", "%R": "%H:%M", "%T": "%H:%M:%S", "%x": "%m/%d/%y", "%X": "%H:%M:%S", "%Ec": "%c", "%EC": "%C", "%Ex": "%m/%d/%y", "%EX": "%H:%M:%S", "%Ey": "%y", "%EY": "%Y", "%Od": "%d", "%Oe": "%e", "%OH": "%H", "%OI": "%I", "%Om": "%m", "%OM": "%M", "%OS": "%S", "%Ou": "%u", "%OU": "%U", "%OV": "%V", "%Ow": "%w", "%OW": "%W", "%Oy": "%y" }; for (var rule in EXPANSION_RULES_1) {
    pattern = pattern.replace(new RegExp(rule, "g"), EXPANSION_RULES_1[rule]);
} var WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]; var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]; function leadingSomething(value, digits, character) { var str = typeof value == "number" ? value.toString() : value || ""; while (str.length < digits) {
    str = character[0] + str;
} return str; } function leadingNulls(value, digits) { return leadingSomething(value, digits, "0"); } function compareByDay(date1, date2) { function sgn(value) { return value < 0 ? -1 : value > 0 ? 1 : 0; } var compare; if ((compare = sgn(date1.getFullYear() - date2.getFullYear())) === 0) {
    if ((compare = sgn(date1.getMonth() - date2.getMonth())) === 0) {
        compare = sgn(date1.getDate() - date2.getDate());
    }
} return compare; } function getFirstWeekStartDate(janFourth) { switch (janFourth.getDay()) {
    case 0: return new Date(janFourth.getFullYear() - 1, 11, 29);
    case 1: return janFourth;
    case 2: return new Date(janFourth.getFullYear(), 0, 3);
    case 3: return new Date(janFourth.getFullYear(), 0, 2);
    case 4: return new Date(janFourth.getFullYear(), 0, 1);
    case 5: return new Date(janFourth.getFullYear() - 1, 11, 31);
    case 6: return new Date(janFourth.getFullYear() - 1, 11, 30);
} } function getWeekBasedYear(date) { var thisDate = __addDays(new Date(date.tm_year + 1900, 0, 1), date.tm_yday); var janFourthThisYear = new Date(thisDate.getFullYear(), 0, 4); var janFourthNextYear = new Date(thisDate.getFullYear() + 1, 0, 4); var firstWeekStartThisYear = getFirstWeekStartDate(janFourthThisYear); var firstWeekStartNextYear = getFirstWeekStartDate(janFourthNextYear); if (compareByDay(firstWeekStartThisYear, thisDate) <= 0) {
    if (compareByDay(firstWeekStartNextYear, thisDate) <= 0) {
        return thisDate.getFullYear() + 1;
    }
    return thisDate.getFullYear();
} return thisDate.getFullYear() - 1; } var EXPANSION_RULES_2 = { "%a": function (date) { return WEEKDAYS[date.tm_wday].substring(0, 3); }, "%A": function (date) { return WEEKDAYS[date.tm_wday]; }, "%b": function (date) { return MONTHS[date.tm_mon].substring(0, 3); }, "%B": function (date) { return MONTHS[date.tm_mon]; }, "%C": function (date) { var year = date.tm_year + 1900; return leadingNulls(year / 100 | 0, 2); }, "%d": function (date) { return leadingNulls(date.tm_mday, 2); }, "%e": function (date) { return leadingSomething(date.tm_mday, 2, " "); }, "%g": function (date) { return getWeekBasedYear(date).toString().substring(2); }, "%G": function (date) { return getWeekBasedYear(date); }, "%H": function (date) { return leadingNulls(date.tm_hour, 2); }, "%I": function (date) { var twelveHour = date.tm_hour; if (twelveHour == 0)
        twelveHour = 12;
    else if (twelveHour > 12)
        twelveHour -= 12; return leadingNulls(twelveHour, 2); }, "%j": function (date) { return leadingNulls(date.tm_mday + __arraySum(__isLeapYear(date.tm_year + 1900) ? __MONTH_DAYS_LEAP : __MONTH_DAYS_REGULAR, date.tm_mon - 1), 3); }, "%m": function (date) { return leadingNulls(date.tm_mon + 1, 2); }, "%M": function (date) { return leadingNulls(date.tm_min, 2); }, "%n": function () { return "\n"; }, "%p": function (date) { if (date.tm_hour >= 0 && date.tm_hour < 12) {
        return "AM";
    } return "PM"; }, "%S": function (date) { return leadingNulls(date.tm_sec, 2); }, "%t": function () { return "\t"; }, "%u": function (date) { return date.tm_wday || 7; }, "%U": function (date) { var days = date.tm_yday + 7 - date.tm_wday; return leadingNulls(Math.floor(days / 7), 2); }, "%V": function (date) { var val = Math.floor((date.tm_yday + 7 - (date.tm_wday + 6) % 7) / 7); if ((date.tm_wday + 371 - date.tm_yday - 2) % 7 <= 2) {
        val++;
    } if (!val) {
        val = 52;
        var dec31 = (date.tm_wday + 7 - date.tm_yday - 1) % 7;
        if (dec31 == 4 || dec31 == 5 && __isLeapYear(date.tm_year % 400 - 1)) {
            val++;
        }
    }
    else if (val == 53) {
        var jan1 = (date.tm_wday + 371 - date.tm_yday) % 7;
        if (jan1 != 4 && (jan1 != 3 || !__isLeapYear(date.tm_year)))
            val = 1;
    } return leadingNulls(val, 2); }, "%w": function (date) { return date.tm_wday; }, "%W": function (date) { var days = date.tm_yday + 7 - (date.tm_wday + 6) % 7; return leadingNulls(Math.floor(days / 7), 2); }, "%y": function (date) { return (date.tm_year + 1900).toString().substring(2); }, "%Y": function (date) { return date.tm_year + 1900; }, "%z": function (date) { var off = date.tm_gmtoff; var ahead = off >= 0; off = Math.abs(off) / 60; off = off / 60 * 100 + off % 60; return (ahead ? "+" : "-") + String("0000" + off).slice(-4); }, "%Z": function (date) { return date.tm_zone; }, "%%": function () { return "%"; } }; pattern = pattern.replace(/%%/g, "\0\0"); for (var rule in EXPANSION_RULES_2) {
    if (pattern.includes(rule)) {
        pattern = pattern.replace(new RegExp(rule, "g"), EXPANSION_RULES_2[rule](date));
    }
} pattern = pattern.replace(/\0\0/g, "%"); var bytes = intArrayFromString(pattern, false); if (bytes.length > maxsize) {
    return 0;
} writeArrayToMemory(bytes, s); return bytes.length - 1; }
function _strftime_l(s, maxsize, format, tm) { return _strftime(s, maxsize, format, tm); }
function getCFunc(ident) { var func = Module["_" + ident]; return func; }
function ccall(ident, returnType, argTypes, args, opts) { var toC = { "string": str => { var ret = 0; if (str !== null && str !== undefined && str !== 0) {
        var len = (str.length << 2) + 1;
        ret = stackAlloc(len);
        stringToUTF8(str, ret, len);
    } return ret; }, "array": arr => { var ret = stackAlloc(arr.length); writeArrayToMemory(arr, ret); return ret; } }; function convertReturnValue(ret) { if (returnType === "string") {
    return UTF8ToString(ret);
} if (returnType === "boolean")
    return Boolean(ret); return ret; } var func = getCFunc(ident); var cArgs = []; var stack = 0; if (args) {
    for (var i = 0; i < args.length; i++) {
        var converter = toC[argTypes[i]];
        if (converter) {
            if (stack === 0)
                stack = stackSave();
            cArgs[i] = converter(args[i]);
        }
        else {
            cArgs[i] = args[i];
        }
    }
} var ret = func.apply(null, cArgs); function onDone(ret) { if (stack !== 0)
    stackRestore(stack); return convertReturnValue(ret); } ret = onDone(ret); return ret; }
function cwrap(ident, returnType, argTypes, opts) { argTypes = argTypes || []; var numericArgs = argTypes.every(type => type === "number" || type === "boolean"); var numericRet = returnType !== "string"; if (numericRet && numericArgs && !opts) {
    return getCFunc(ident);
} return function () { return ccall(ident, returnType, argTypes, arguments, opts); }; }
function uleb128Encode(n, target) { if (n < 128) {
    target.push(n);
}
else {
    target.push(n % 128 | 128, n >> 7);
} }
function sigToWasmTypes(sig) { var typeNames = { "i": "i32", "j": "i64", "f": "f32", "d": "f64", "p": "i32" }; var type = { parameters: [], results: sig[0] == "v" ? [] : [typeNames[sig[0]]] }; for (var i = 1; i < sig.length; ++i) {
    type.parameters.push(typeNames[sig[i]]);
} return type; }
function convertJsFunctionToWasm(func, sig) { if (typeof WebAssembly.Function == "function") {
    return new WebAssembly.Function(sigToWasmTypes(sig), func);
} var typeSectionBody = [1, 96]; var sigRet = sig.slice(0, 1); var sigParam = sig.slice(1); var typeCodes = { "i": 127, "p": 127, "j": 126, "f": 125, "d": 124 }; uleb128Encode(sigParam.length, typeSectionBody); for (var i = 0; i < sigParam.length; ++i) {
    typeSectionBody.push(typeCodes[sigParam[i]]);
} if (sigRet == "v") {
    typeSectionBody.push(0);
}
else {
    typeSectionBody.push(1, typeCodes[sigRet]);
} var bytes = [0, 97, 115, 109, 1, 0, 0, 0, 1]; uleb128Encode(typeSectionBody.length, bytes); bytes.push.apply(bytes, typeSectionBody); bytes.push(2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0); var module = new WebAssembly.Module(new Uint8Array(bytes)); var instance = new WebAssembly.Instance(module, { "e": { "f": func } }); var wrappedFunc = instance.exports["f"]; return wrappedFunc; }
function updateTableMap(offset, count) { if (functionsInTableMap) {
    for (var i = offset; i < offset + count; i++) {
        var item = getWasmTableEntry(i);
        if (item) {
            functionsInTableMap.set(item, i);
        }
    }
} }
var functionsInTableMap = undefined;
var freeTableIndexes = [];
function getEmptyTableSlot() { if (freeTableIndexes.length) {
    return freeTableIndexes.pop();
} try {
    wasmTable.grow(1);
}
catch (err) {
    if (!(err instanceof RangeError)) {
        throw err;
    }
    throw "Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.";
} return wasmTable.length - 1; }
function setWasmTableEntry(idx, func) { wasmTable.set(idx, func); }
function addFunction(func, sig) { if (!functionsInTableMap) {
    functionsInTableMap = new WeakMap;
    updateTableMap(0, wasmTable.length);
} if (functionsInTableMap.has(func)) {
    return functionsInTableMap.get(func);
} var ret = getEmptyTableSlot(); try {
    setWasmTableEntry(ret, func);
}
catch (err) {
    if (!(err instanceof TypeError)) {
        throw err;
    }
    var wrapped = convertJsFunctionToWasm(func, sig);
    setWasmTableEntry(ret, wrapped);
} functionsInTableMap.set(func, ret); return ret; }
function removeFunction(index) { functionsInTableMap.delete(getWasmTableEntry(index)); freeTableIndexes.push(index); }
var asmLibraryArg = { "Ca": ___call_sighandler, "o": ___cxa_allocate_exception, "v": ___cxa_begin_catch, "A": ___cxa_end_catch, "M": ___cxa_find_matching_catch_12, "b": ___cxa_find_matching_catch_2, "k": ___cxa_find_matching_catch_3, "I": ___cxa_find_matching_catch_4, "Ta": ___cxa_find_matching_catch_5, "Q": ___cxa_find_matching_catch_6, "ba": ___cxa_find_matching_catch_7, "Na": ___cxa_find_matching_catch_8, "q": ___cxa_free_exception, "ma": ___cxa_rethrow, "y": ___cxa_throw, "wa": ___cxa_uncaught_exceptions, "g": ___resumeException, "ea": ___syscall_fcntl64, "Aa": ___syscall_ioctl, "Da": ___syscall_openat, "ya": __emscripten_date_now, "xa": __emscripten_get_now_is_monotonic, "ca": _abort, "Ea": _emscripten_get_now, "Ha": _emscripten_memcpy_big, "za": _emscripten_resize_heap, "Fa": _environ_get, "Ga": _environ_sizes_get, "r": _exit, "ha": _fd_close, "Ba": _fd_read, "Wa": _fd_seek, "ga": _fd_write, "a": _getTempRet0, "ia": invoke_d, "C": invoke_di, "T": invoke_dii, "La": invoke_diid, "Z": invoke_diii, "Ka": invoke_diiii, "S": invoke_fii, "da": invoke_fiii, "s": invoke_i, "Y": invoke_id, "$": invoke_idiii, "d": invoke_ii, "F": invoke_iid, "V": invoke_iidi, "c": invoke_iii, "Ja": invoke_iiid, "h": invoke_iiii, "Oa": invoke_iiiif, "l": invoke_iiiii, "fa": invoke_iiiiid, "n": invoke_iiiiii, "t": invoke_iiiiiii, "w": invoke_iiiiiiii, "B": invoke_iiiiiiiii, "G": invoke_iiiiiiiiii, "O": invoke_iiiiiiiiiii, "L": invoke_iiiiiiiiiiii, "E": invoke_iiiiiiiiiiiii, "J": invoke_iiiiiiiiiiiiii, "Qa": invoke_iiiiiiiiiiiiiii, "Sa": invoke_iiiiiiiiiiiiiiiii, "Ra": invoke_iiiiiiiiiiiiiiiiii, "Za": invoke_iiiiiiiji, "Va": invoke_iiiiij, "ib": invoke_iiiij, "ab": invoke_iiiijiii, "rb": invoke_iiij, "Ya": invoke_iiijii, "mb": invoke_iij, "wb": invoke_iiji, "Ab": invoke_iijii, "na": invoke_iijiii, "vb": invoke_iijiiii, "xb": invoke_iijiiiii, "yb": invoke_iijiiiiii, "sb": invoke_iijiiiiiii, "zb": invoke_iijiiiiiiii, "tb": invoke_iijiiiiiiiiiiii, "ub": invoke_iijiiiiiiiiiiiiiii, "ob": invoke_iijjiii, "pb": invoke_ijjiii, "hb": invoke_j, "bb": invoke_ji, "jb": invoke_jii, "$a": invoke_jiii, "Ua": invoke_jiiii, "cb": invoke_jiij, "p": invoke_v, "i": invoke_vi, "Ma": invoke_vidii, "e": invoke_vii, "K": invoke_viid, "X": invoke_viidd, "P": invoke_viidi, "ja": invoke_viifi, "f": invoke_viii, "j": invoke_viiii, "aa": invoke_viiiid, "m": invoke_viiiii, "u": invoke_viiiiii, "z": invoke_viiiiiii, "D": invoke_viiiiiiii, "H": invoke_viiiiiiiii, "N": invoke_viiiiiiiiii, "_": invoke_viiiiiiiiiii, "U": invoke_viiiiiiiiiiii, "ka": invoke_viiiiiiiiiiiii, "W": invoke_viiiiiiiiiiiiiii, "la": invoke_viiiiiiiiiiiiiiii, "Pa": invoke_viiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii, "lb": invoke_viiiiiiji, "nb": invoke_viiiiiijjii, "db": invoke_viiiiiji, "fb": invoke_viiiij, "eb": invoke_viiiiji, "_a": invoke_viiij, "kb": invoke_viiiji, "qb": invoke_viiijii, "gb": invoke_viij, "sa": invoke_viiji, "qa": invoke_vij, "oa": invoke_viji, "ta": invoke_vijii, "pa": invoke_vijiii, "ra": invoke_vijj, "Xa": invoke_vijji, "ua": invoke_vjii, "x": _llvm_eh_typeid_for, "Ia": _proc_exit, "R": _setTempRet0, "va": _strftime_l };
var asm = createWasm();
var ___wasm_call_ctors = Module["___wasm_call_ctors"] = asm["Cb"];
var _solidity_license = Module["_solidity_license"] = asm["Db"];
var _solidity_version = Module["_solidity_version"] = asm["Eb"];
var _solidity_compile = Module["_solidity_compile"] = asm["Fb"];
var _solidity_alloc = Module["_solidity_alloc"] = asm["Gb"];
var _solidity_free = Module["_solidity_free"] = asm["Hb"];
var _solidity_reset = Module["_solidity_reset"] = asm["Ib"];
var _free = Module["_free"] = asm["Kb"];
var _malloc = Module["_malloc"] = asm["Lb"];
var _setThrew = Module["_setThrew"] = asm["Mb"];
var stackSave = Module["stackSave"] = asm["Nb"];
var stackRestore = Module["stackRestore"] = asm["Ob"];
var stackAlloc = Module["stackAlloc"] = asm["Pb"];
var ___cxa_can_catch = Module["___cxa_can_catch"] = asm["Qb"];
var ___cxa_is_pointer_type = Module["___cxa_is_pointer_type"] = asm["Rb"];
var dynCall_vijii = Module["dynCall_vijii"] = asm["Sb"];
var dynCall_vjii = Module["dynCall_vjii"] = asm["Tb"];
var dynCall_vijj = Module["dynCall_vijj"] = asm["Ub"];
var dynCall_vij = Module["dynCall_vij"] = asm["Vb"];
var dynCall_viiji = Module["dynCall_viiji"] = asm["Wb"];
var dynCall_iijiii = Module["dynCall_iijiii"] = asm["Xb"];
var dynCall_iijii = Module["dynCall_iijii"] = asm["Yb"];
var dynCall_iijiiiiiiii = Module["dynCall_iijiiiiiiii"] = asm["Zb"];
var dynCall_iijiiiiii = Module["dynCall_iijiiiiii"] = asm["_b"];
var dynCall_iijiiiii = Module["dynCall_iijiiiii"] = asm["$b"];
var dynCall_iiji = Module["dynCall_iiji"] = asm["ac"];
var dynCall_iijiiii = Module["dynCall_iijiiii"] = asm["bc"];
var dynCall_iijiiiiiiiiiiiiiii = Module["dynCall_iijiiiiiiiiiiiiiii"] = asm["cc"];
var dynCall_iijiiiiiiiiiiii = Module["dynCall_iijiiiiiiiiiiii"] = asm["dc"];
var dynCall_iijiiiiiii = Module["dynCall_iijiiiiiii"] = asm["ec"];
var dynCall_vijiii = Module["dynCall_vijiii"] = asm["fc"];
var dynCall_viiijii = Module["dynCall_viiijii"] = asm["gc"];
var dynCall_viji = Module["dynCall_viji"] = asm["hc"];
var dynCall_viiiiiijjii = Module["dynCall_viiiiiijjii"] = asm["ic"];
var dynCall_iij = Module["dynCall_iij"] = asm["jc"];
var dynCall_iiij = Module["dynCall_iiij"] = asm["kc"];
var dynCall_ijjiii = Module["dynCall_ijjiii"] = asm["lc"];
var dynCall_iijjiii = Module["dynCall_iijjiii"] = asm["mc"];
var dynCall_viiiiiiji = Module["dynCall_viiiiiiji"] = asm["nc"];
var dynCall_viiiji = Module["dynCall_viiiji"] = asm["oc"];
var dynCall_jii = Module["dynCall_jii"] = asm["pc"];
var dynCall_iiiij = Module["dynCall_iiiij"] = asm["qc"];
var dynCall_j = Module["dynCall_j"] = asm["rc"];
var dynCall_viij = Module["dynCall_viij"] = asm["sc"];
var dynCall_viiiij = Module["dynCall_viiiij"] = asm["tc"];
var dynCall_viiiiji = Module["dynCall_viiiiji"] = asm["uc"];
var dynCall_viiiiiji = Module["dynCall_viiiiiji"] = asm["vc"];
var dynCall_jiij = Module["dynCall_jiij"] = asm["wc"];
var dynCall_ji = Module["dynCall_ji"] = asm["xc"];
var dynCall_iiiijiii = Module["dynCall_iiiijiii"] = asm["yc"];
var dynCall_jiii = Module["dynCall_jiii"] = asm["zc"];
var dynCall_viiij = Module["dynCall_viiij"] = asm["Ac"];
var dynCall_iiiiiiiji = Module["dynCall_iiiiiiiji"] = asm["Bc"];
var dynCall_iiijii = Module["dynCall_iiijii"] = asm["Cc"];
var dynCall_vijji = Module["dynCall_vijji"] = asm["Dc"];
var dynCall_iiiiij = Module["dynCall_iiiiij"] = asm["Ec"];
var dynCall_jiiii = Module["dynCall_jiiii"] = asm["Fc"];
function invoke_viii(index, a1, a2, a3) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_vi(index, a1) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_ii(index, a1) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiii(index, a1, a2, a3) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_vii(index, a1, a2) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_v(index) { var sp = stackSave(); try {
    getWasmTableEntry(index)();
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iii(index, a1, a2) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiii(index, a1, a2, a3, a4, a5) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiii(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiii(index, a1, a2, a3, a4, a5) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiii(index, a1, a2, a3, a4, a5, a6, a7) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiii(index, a1, a2, a3, a4, a5, a6) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiii(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiii(index, a1, a2, a3, a4, a5, a6) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_i(index) { var sp = stackSave(); try {
    return getWasmTableEntry(index)();
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iidi(index, a1, a2, a3) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiiii(index, a1, a2, a3, a4, a5, a6, a7) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_idiii(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiiiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16, a17) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16, a17);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16, a17, a18, a19, a20, a21, a22, a23, a24, a25, a26, a27, a28, a29, a30, a31, a32, a33) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16, a17, a18, a19, a20, a21, a22, a23, a24, a25, a26, a27, a28, a29, a30, a31, a32, a33);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iid(index, a1, a2) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_dii(index, a1, a2) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_di(index, a1) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viifi(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiif(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viid(index, a1, a2, a3) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viidi(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_diii(index, a1, a2, a3) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_d(index) { var sp = stackSave(); try {
    return getWasmTableEntry(index)();
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_vidii(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiid(index, a1, a2, a3, a4, a5) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_fii(index, a1, a2) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_diid(index, a1, a2, a3) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_diiii(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_id(index, a1) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiid(index, a1, a2, a3) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viidd(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiid(index, a1, a2, a3, a4, a5) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3, a4, a5);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_fiii(index, a1, a2, a3) { var sp = stackSave(); try {
    return getWasmTableEntry(index)(a1, a2, a3);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15) { var sp = stackSave(); try {
    getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_vjii(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    dynCall_vjii(index, a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_vijii(index, a1, a2, a3, a4, a5) { var sp = stackSave(); try {
    dynCall_vijii(index, a1, a2, a3, a4, a5);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiji(index, a1, a2, a3, a4, a5) { var sp = stackSave(); try {
    dynCall_viiji(index, a1, a2, a3, a4, a5);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_vijj(index, a1, a2, a3, a4, a5) { var sp = stackSave(); try {
    dynCall_vijj(index, a1, a2, a3, a4, a5);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_vij(index, a1, a2, a3) { var sp = stackSave(); try {
    dynCall_vij(index, a1, a2, a3);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_vijiii(index, a1, a2, a3, a4, a5, a6) { var sp = stackSave(); try {
    dynCall_vijiii(index, a1, a2, a3, a4, a5, a6);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viji(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    dynCall_viji(index, a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iijiii(index, a1, a2, a3, a4, a5, a6) { var sp = stackSave(); try {
    return dynCall_iijiii(index, a1, a2, a3, a4, a5, a6);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iijii(index, a1, a2, a3, a4, a5) { var sp = stackSave(); try {
    return dynCall_iijii(index, a1, a2, a3, a4, a5);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iijiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11) { var sp = stackSave(); try {
    return dynCall_iijiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iijiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9) { var sp = stackSave(); try {
    return dynCall_iijiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iijiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8) { var sp = stackSave(); try {
    return dynCall_iijiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiji(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    return dynCall_iiji(index, a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iijiiii(index, a1, a2, a3, a4, a5, a6, a7) { var sp = stackSave(); try {
    return dynCall_iijiiii(index, a1, a2, a3, a4, a5, a6, a7);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iijiiiiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16, a17, a18) { var sp = stackSave(); try {
    return dynCall_iijiiiiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16, a17, a18);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iijiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15) { var sp = stackSave(); try {
    return dynCall_iijiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iijiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10) { var sp = stackSave(); try {
    return dynCall_iijiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiij(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    return dynCall_iiij(index, a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiijii(index, a1, a2, a3, a4, a5, a6, a7) { var sp = stackSave(); try {
    dynCall_viiijii(index, a1, a2, a3, a4, a5, a6, a7);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_ijjiii(index, a1, a2, a3, a4, a5, a6, a7) { var sp = stackSave(); try {
    return dynCall_ijjiii(index, a1, a2, a3, a4, a5, a6, a7);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iijjiii(index, a1, a2, a3, a4, a5, a6, a7, a8) { var sp = stackSave(); try {
    return dynCall_iijjiii(index, a1, a2, a3, a4, a5, a6, a7, a8);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiijjii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12) { var sp = stackSave(); try {
    dynCall_viiiiiijjii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iij(index, a1, a2, a3) { var sp = stackSave(); try {
    return dynCall_iij(index, a1, a2, a3);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiiji(index, a1, a2, a3, a4, a5, a6, a7, a8, a9) { var sp = stackSave(); try {
    dynCall_viiiiiiji(index, a1, a2, a3, a4, a5, a6, a7, a8, a9);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiji(index, a1, a2, a3, a4, a5, a6) { var sp = stackSave(); try {
    dynCall_viiiji(index, a1, a2, a3, a4, a5, a6);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_jii(index, a1, a2) { var sp = stackSave(); try {
    return dynCall_jii(index, a1, a2);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiij(index, a1, a2, a3, a4, a5) { var sp = stackSave(); try {
    return dynCall_iiiij(index, a1, a2, a3, a4, a5);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_j(index) { var sp = stackSave(); try {
    return dynCall_j(index);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viij(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    dynCall_viij(index, a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiij(index, a1, a2, a3, a4, a5, a6) { var sp = stackSave(); try {
    dynCall_viiiij(index, a1, a2, a3, a4, a5, a6);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiji(index, a1, a2, a3, a4, a5, a6, a7) { var sp = stackSave(); try {
    dynCall_viiiiji(index, a1, a2, a3, a4, a5, a6, a7);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiiiiji(index, a1, a2, a3, a4, a5, a6, a7, a8) { var sp = stackSave(); try {
    dynCall_viiiiiji(index, a1, a2, a3, a4, a5, a6, a7, a8);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_jiij(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    return dynCall_jiij(index, a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_ji(index, a1) { var sp = stackSave(); try {
    return dynCall_ji(index, a1);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiijiii(index, a1, a2, a3, a4, a5, a6, a7, a8) { var sp = stackSave(); try {
    return dynCall_iiiijiii(index, a1, a2, a3, a4, a5, a6, a7, a8);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_jiii(index, a1, a2, a3) { var sp = stackSave(); try {
    return dynCall_jiii(index, a1, a2, a3);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_viiij(index, a1, a2, a3, a4, a5) { var sp = stackSave(); try {
    dynCall_viiij(index, a1, a2, a3, a4, a5);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiiiiji(index, a1, a2, a3, a4, a5, a6, a7, a8, a9) { var sp = stackSave(); try {
    return dynCall_iiiiiiiji(index, a1, a2, a3, a4, a5, a6, a7, a8, a9);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiijii(index, a1, a2, a3, a4, a5, a6) { var sp = stackSave(); try {
    return dynCall_iiijii(index, a1, a2, a3, a4, a5, a6);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_vijji(index, a1, a2, a3, a4, a5, a6) { var sp = stackSave(); try {
    dynCall_vijji(index, a1, a2, a3, a4, a5, a6);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_iiiiij(index, a1, a2, a3, a4, a5, a6) { var sp = stackSave(); try {
    return dynCall_iiiiij(index, a1, a2, a3, a4, a5, a6);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
function invoke_jiiii(index, a1, a2, a3, a4) { var sp = stackSave(); try {
    return dynCall_jiiii(index, a1, a2, a3, a4);
}
catch (e) {
    stackRestore(sp);
    if (e !== e + 0)
        throw e;
    _setThrew(1, 0);
} }
Module["UTF8ToString"] = UTF8ToString;
Module["stringToUTF8"] = stringToUTF8;
Module["lengthBytesUTF8"] = lengthBytesUTF8;
Module["cwrap"] = cwrap;
Module["addFunction"] = addFunction;
Module["removeFunction"] = removeFunction;
Module["setValue"] = setValue;
var calledRun;
dependenciesFulfilled = function runCaller() { if (!calledRun)
    run(); if (!calledRun)
    dependenciesFulfilled = runCaller; };
function run(args) { args = args || arguments_; if (runDependencies > 0) {
    return;
} preRun(); if (runDependencies > 0) {
    return;
} function doRun() { if (calledRun)
    return; calledRun = true; Module["calledRun"] = true; if (ABORT)
    return; initRuntime(); if (Module["onRuntimeInitialized"])
    Module["onRuntimeInitialized"](); postRun(); } if (Module["setStatus"]) {
    Module["setStatus"]("Running...");
    setTimeout(function () { setTimeout(function () { Module["setStatus"](""); }, 1); doRun(); }, 1);
}
else {
    doRun();
} }
if (Module["preInit"]) {
    if (typeof Module["preInit"] == "function")
        Module["preInit"] = [Module["preInit"]];
    while (Module["preInit"].length > 0) {
        Module["preInit"].pop()();
    }
}
run();
Module["wasmBinary"] = undefined;
return Module;};
loaders["0.8.30+commit.73712a01"] = function(verifiedPayload){var Module = Module || {}; Module["wasmBinary"] = (function(source, uncompressedSize) {function base64DecToArr (sBase64) {
function b64ToUint6 (nChr) {

  return nChr > 64 && nChr < 91 ?
      nChr - 65
    : nChr > 96 && nChr < 123 ?
      nChr - 71
    : nChr > 47 && nChr < 58 ?
      nChr + 4
    : nChr === 43 ?
      62
    : nChr === 47 ?
      63
    :
      0;

}

  var
    nInLen = sBase64.length,
    nOutLen = nInLen * 3 + 1 >> 2, taBytes = new Uint8Array(nOutLen);

  for (var nMod3, nMod4, nUint24 = 0, nOutIdx = 0, nInIdx = 0; nInIdx < nInLen; nInIdx++) {
    nMod4 = nInIdx & 3;
    nUint24 |= b64ToUint6(sBase64.charCodeAt(nInIdx)) << 6 * (3 - nMod4);
    if (nMod4 === 3 || nInLen - nInIdx === 1) {
      for (nMod3 = 0; nMod3 < 3 && nOutIdx < nOutLen; nMod3++, nOutIdx++) {
        taBytes[nOutIdx] = nUint24 >>> (16 >>> nMod3 & 24) & 255;
      }
      nUint24 = 0;

    }
  }

  return taBytes;
}
function uncompress(source, uncompressedSize) {
function uncompressBlock (input, output, sIdx, eIdx) {
 sIdx = sIdx || 0
 eIdx = eIdx || (input.length - sIdx)

 for (var i = sIdx, n = eIdx, j = 0; i < n;) {
  var token = input[i++]


  var literals_length = (token >> 4)
  if (literals_length > 0) {

   var l = literals_length + 240
   while (l === 255) {
    l = input[i++]
    literals_length += l
   }


   var end = i + literals_length
   while (i < end) output[j++] = input[i++]


   if (i === n) return j
  }



  var offset = input[i++] | (input[i++] << 8)


  if (offset === 0) return j
  if (offset > j) return -(i-2)


  var match_length = (token & 0xf)
  var l = match_length + 240
  while (l === 255) {
   l = input[i++]
   match_length += l
  }

  var pos = j - offset
  var end = j + match_length + 4
  while (j < end) output[j++] = output[pos++]
 }

 return j
}
var result = new ArrayBuffer(uncompressedSize);
var sourceIndex = 0;
var destIndex = 0;
var blockSize;
while((blockSize = (source[sourceIndex] | (source[sourceIndex + 1] << 8) | (source[sourceIndex + 2] << 16) | (source[sourceIndex + 3] << 24))) > 0)
{
 sourceIndex += 4;
 if (blockSize & 0x80000000)
 {
  blockSize &= 0x7FFFFFFFF;
  for (var i = 0; i < blockSize; i++) {
   result[destIndex++] = source[sourceIndex++];
  }
 }
 else
 {
  destIndex += uncompressBlock(source, new Uint8Array(result, destIndex, uncompressedSize - destIndex), sourceIndex, sourceIndex + blockSize);
  sourceIndex += blockSize;
 }
}
return new Uint8Array(result, 0, uncompressedSize);
}
return uncompress(base64DecToArr(source), uncompressedSize);})(
verifiedPayload,
23631901);var Module=typeof Module!="undefined"?Module:{};var moduleOverrides=Object.assign({},Module);var arguments_=[];var thisProgram="./this.program";var quit_=(status,toThrow)=>{throw toThrow};var ENVIRONMENT_IS_WEB=typeof window=="object";var ENVIRONMENT_IS_WORKER=typeof importScripts=="function";var ENVIRONMENT_IS_NODE=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";var scriptDirectory="";function locateFile(path){if(Module["locateFile"]){return Module["locateFile"](path,scriptDirectory)}return scriptDirectory+path}var read_,readAsync,readBinary,setWindowTitle;function logExceptionOnExit(e){if(e instanceof ExitStatus)return;let toLog=e;err("exiting due to exception: "+toLog)}var fs;var nodePath;var requireNodeFS;if(ENVIRONMENT_IS_NODE){if(ENVIRONMENT_IS_WORKER){scriptDirectory=require("path").dirname(scriptDirectory)+"/"}else{scriptDirectory=__dirname+"/"}requireNodeFS=()=>{if(!nodePath){fs=require("fs");nodePath=require("path")}};read_=function shell_read(filename,binary){requireNodeFS();filename=nodePath["normalize"](filename);return fs.readFileSync(filename,binary?undefined:"utf8")};readBinary=filename=>{var ret=read_(filename,true);if(!ret.buffer){ret=new Uint8Array(ret)}return ret};readAsync=(filename,onload,onerror)=>{requireNodeFS();filename=nodePath["normalize"](filename);fs.readFile(filename,function(err,data){if(err)onerror(err);else onload(data.buffer)})};if(process["argv"].length>1){thisProgram=process["argv"][1].replace(/\\/g,"/")}arguments_=process["argv"].slice(2);if(typeof module!="undefined"){module["exports"]=Module}process["on"]("unhandledRejection",function(reason){throw reason});quit_=(status,toThrow)=>{if(keepRuntimeAlive()){process["exitCode"]=status;throw toThrow}logExceptionOnExit(toThrow);process["exit"](status)};Module["inspect"]=function(){return"[Emscripten Module object]"}}else if(ENVIRONMENT_IS_WEB||ENVIRONMENT_IS_WORKER){if(ENVIRONMENT_IS_WORKER){scriptDirectory=self.location.href}else if(typeof document!="undefined"&&document.currentScript){scriptDirectory=document.currentScript.src}if(scriptDirectory.indexOf("blob:")!==0){scriptDirectory=scriptDirectory.substr(0,scriptDirectory.replace(/[?#].*/,"").lastIndexOf("/")+1)}else{scriptDirectory=""}{read_=url=>{var xhr=new XMLHttpRequest;xhr.open("GET",url,false);xhr.send(null);return xhr.responseText};if(ENVIRONMENT_IS_WORKER){readBinary=url=>{var xhr=new XMLHttpRequest;xhr.open("GET",url,false);xhr.responseType="arraybuffer";xhr.send(null);return new Uint8Array(xhr.response)}}readAsync=(url,onload,onerror)=>{var xhr=new XMLHttpRequest;xhr.open("GET",url,true);xhr.responseType="arraybuffer";xhr.onload=()=>{if(xhr.status==200||xhr.status==0&&xhr.response){onload(xhr.response);return}onerror()};xhr.onerror=onerror;xhr.send(null)}}setWindowTitle=title=>document.title=title}else{}var out=Module["print"]||console.log.bind(console);var err=Module["printErr"]||console.warn.bind(console);Object.assign(Module,moduleOverrides);moduleOverrides=null;if(Module["arguments"])arguments_=Module["arguments"];if(Module["thisProgram"])thisProgram=Module["thisProgram"];if(Module["quit"])quit_=Module["quit"];var wasmBinary;if(Module["wasmBinary"])wasmBinary=Module["wasmBinary"];var noExitRuntime=Module["noExitRuntime"]||true;if(typeof WebAssembly!="object"){abort("no native wasm support detected")}var wasmMemory;var ABORT=false;var EXITSTATUS;var UTF8Decoder=typeof TextDecoder!="undefined"?new TextDecoder("utf8"):undefined;function UTF8ArrayToString(heapOrArray,idx,maxBytesToRead){var endIdx=idx+maxBytesToRead;var endPtr=idx;while(heapOrArray[endPtr]&&!(endPtr>=endIdx))++endPtr;if(endPtr-idx>16&&heapOrArray.buffer&&UTF8Decoder){return UTF8Decoder.decode(heapOrArray.subarray(idx,endPtr))}var str="";while(idx<endPtr){var u0=heapOrArray[idx++];if(!(u0&128)){str+=String.fromCharCode(u0);continue}var u1=heapOrArray[idx++]&63;if((u0&224)==192){str+=String.fromCharCode((u0&31)<<6|u1);continue}var u2=heapOrArray[idx++]&63;if((u0&240)==224){u0=(u0&15)<<12|u1<<6|u2}else{u0=(u0&7)<<18|u1<<12|u2<<6|heapOrArray[idx++]&63}if(u0<65536){str+=String.fromCharCode(u0)}else{var ch=u0-65536;str+=String.fromCharCode(55296|ch>>10,56320|ch&1023)}}return str}function UTF8ToString(ptr,maxBytesToRead){return ptr?UTF8ArrayToString(HEAPU8,ptr,maxBytesToRead):""}function stringToUTF8Array(str,heap,outIdx,maxBytesToWrite){if(!(maxBytesToWrite>0))return 0;var startIdx=outIdx;var endIdx=outIdx+maxBytesToWrite-1;for(var i=0;i<str.length;++i){var u=str.charCodeAt(i);if(u>=55296&&u<=57343){var u1=str.charCodeAt(++i);u=65536+((u&1023)<<10)|u1&1023}if(u<=127){if(outIdx>=endIdx)break;heap[outIdx++]=u}else if(u<=2047){if(outIdx+1>=endIdx)break;heap[outIdx++]=192|u>>6;heap[outIdx++]=128|u&63}else if(u<=65535){if(outIdx+2>=endIdx)break;heap[outIdx++]=224|u>>12;heap[outIdx++]=128|u>>6&63;heap[outIdx++]=128|u&63}else{if(outIdx+3>=endIdx)break;heap[outIdx++]=240|u>>18;heap[outIdx++]=128|u>>12&63;heap[outIdx++]=128|u>>6&63;heap[outIdx++]=128|u&63}}heap[outIdx]=0;return outIdx-startIdx}function stringToUTF8(str,outPtr,maxBytesToWrite){return stringToUTF8Array(str,HEAPU8,outPtr,maxBytesToWrite)}function lengthBytesUTF8(str){var len=0;for(var i=0;i<str.length;++i){var c=str.charCodeAt(i);if(c<=127){len++}else if(c<=2047){len+=2}else if(c>=55296&&c<=57343){len+=4;++i}else{len+=3}}return len}var buffer,HEAP8,HEAPU8,HEAP16,HEAPU16,HEAP32,HEAPU32,HEAPF32,HEAPF64;function updateGlobalBufferAndViews(buf){buffer=buf;Module["HEAP8"]=HEAP8=new Int8Array(buf);Module["HEAP16"]=HEAP16=new Int16Array(buf);Module["HEAP32"]=HEAP32=new Int32Array(buf);Module["HEAPU8"]=HEAPU8=new Uint8Array(buf);Module["HEAPU16"]=HEAPU16=new Uint16Array(buf);Module["HEAPU32"]=HEAPU32=new Uint32Array(buf);Module["HEAPF32"]=HEAPF32=new Float32Array(buf);Module["HEAPF64"]=HEAPF64=new Float64Array(buf)}var INITIAL_MEMORY=Module["INITIAL_MEMORY"]||33554432;var wasmTable;var __ATPRERUN__=[];var __ATINIT__=[];var __ATPOSTRUN__=[];var runtimeInitialized=false;function keepRuntimeAlive(){return noExitRuntime}function preRun(){if(Module["preRun"]){if(typeof Module["preRun"]=="function")Module["preRun"]=[Module["preRun"]];while(Module["preRun"].length){addOnPreRun(Module["preRun"].shift())}}callRuntimeCallbacks(__ATPRERUN__)}function initRuntime(){runtimeInitialized=true;callRuntimeCallbacks(__ATINIT__)}function postRun(){if(Module["postRun"]){if(typeof Module["postRun"]=="function")Module["postRun"]=[Module["postRun"]];while(Module["postRun"].length){addOnPostRun(Module["postRun"].shift())}}callRuntimeCallbacks(__ATPOSTRUN__)}function addOnPreRun(cb){__ATPRERUN__.unshift(cb)}function addOnInit(cb){__ATINIT__.unshift(cb)}function addOnPostRun(cb){__ATPOSTRUN__.unshift(cb)}var runDependencies=0;var runDependencyWatcher=null;var dependenciesFulfilled=null;function addRunDependency(id){runDependencies++;if(Module["monitorRunDependencies"]){Module["monitorRunDependencies"](runDependencies)}}function removeRunDependency(id){runDependencies--;if(Module["monitorRunDependencies"]){Module["monitorRunDependencies"](runDependencies)}if(runDependencies==0){if(runDependencyWatcher!==null){clearInterval(runDependencyWatcher);runDependencyWatcher=null}if(dependenciesFulfilled){var callback=dependenciesFulfilled;dependenciesFulfilled=null;callback()}}}function abort(what){{if(Module["onAbort"]){Module["onAbort"](what)}}what="Aborted("+what+")";err(what);ABORT=true;EXITSTATUS=1;what+=". Build with -sASSERTIONS for more info.";var e=new WebAssembly.RuntimeError(what);throw e}var dataURIPrefix="data:application/octet-stream;base64,";function isDataURI(filename){return filename.startsWith(dataURIPrefix)}var wasmBinaryFile;wasmBinaryFile="soljson.wasm";if(!isDataURI(wasmBinaryFile)){wasmBinaryFile=locateFile(wasmBinaryFile)}function getBinary(file){try{if(file==wasmBinaryFile&&wasmBinary){return new Uint8Array(wasmBinary)}if(readBinary){return readBinary(file)}throw"sync fetching of the wasm failed: you can preload it to Module['wasmBinary'] manually, or emcc.py will do that for you when generating HTML (but not JS)"}catch(err){abort(err)}}function instantiateSync(file,info){var instance;var module;var binary;try{binary=getBinary(file);module=new WebAssembly.Module(binary);instance=new WebAssembly.Instance(module,info)}catch(e){var str=e.toString();err("failed to compile wasm module: "+str);if(str.includes("imported Memory")||str.includes("memory import")){err("Memory size incompatibility issues may be due to changing INITIAL_MEMORY at runtime to something too large. Use ALLOW_MEMORY_GROWTH to allow any size memory (and also make sure not to set INITIAL_MEMORY at runtime to something smaller than it was at compile time).")}throw e}return[instance,module]}function createWasm(){var info={"a":asmLibraryArg};function receiveInstance(instance,module){var exports=instance.exports;Module["asm"]=exports;wasmMemory=Module["asm"]["Fb"];updateGlobalBufferAndViews(wasmMemory.buffer);wasmTable=Module["asm"]["Nb"];addOnInit(Module["asm"]["Gb"]);removeRunDependency("wasm-instantiate")}addRunDependency("wasm-instantiate");if(Module["instantiateWasm"]){try{var exports=Module["instantiateWasm"](info,receiveInstance);return exports}catch(e){err("Module.instantiateWasm callback failed with error: "+e);return false}}var result=instantiateSync(wasmBinaryFile,info);receiveInstance(result[0]);return Module["asm"]}var tempDouble;var tempI64;function ExitStatus(status){this.name="ExitStatus";this.message="Program terminated with exit("+status+")";this.status=status}function callRuntimeCallbacks(callbacks){while(callbacks.length>0){callbacks.shift()(Module)}}function setValue(ptr,value,type="i8"){if(type.endsWith("*"))type="*";switch(type){case"i1":HEAP8[ptr>>0]=value;break;case"i8":HEAP8[ptr>>0]=value;break;case"i16":HEAP16[ptr>>1]=value;break;case"i32":HEAP32[ptr>>2]=value;break;case"i64":tempI64=[value>>>0,(tempDouble=value,+Math.abs(tempDouble)>=1?tempDouble>0?(Math.min(+Math.floor(tempDouble/4294967296),4294967295)|0)>>>0:~~+Math.ceil((tempDouble-+(~~tempDouble>>>0))/4294967296)>>>0:0)],HEAP32[ptr>>2]=tempI64[0],HEAP32[ptr+4>>2]=tempI64[1];break;case"float":HEAPF32[ptr>>2]=value;break;case"double":HEAPF64[ptr>>3]=value;break;case"*":HEAPU32[ptr>>2]=value;break;default:abort("invalid type for setValue: "+type)}}function writeArrayToMemory(array,buffer){HEAP8.set(array,buffer)}function getWasmTableEntry(funcPtr){return wasmTable.get(funcPtr)}function ___call_sighandler(fp,sig){getWasmTableEntry(fp)(sig)}function ___cxa_allocate_exception(size){return _malloc(size+24)+24}var exceptionCaught=[];function exception_addRef(info){info.add_ref()}var uncaughtExceptionCount=0;function ___cxa_begin_catch(ptr){var info=new ExceptionInfo(ptr);if(!info.get_caught()){info.set_caught(true);uncaughtExceptionCount--}info.set_rethrown(false);exceptionCaught.push(info);exception_addRef(info);return info.get_exception_ptr()}var exceptionLast=0;function ExceptionInfo(excPtr){this.excPtr=excPtr;this.ptr=excPtr-24;this.set_type=function(type){HEAPU32[this.ptr+4>>2]=type};this.get_type=function(){return HEAPU32[this.ptr+4>>2]};this.set_destructor=function(destructor){HEAPU32[this.ptr+8>>2]=destructor};this.get_destructor=function(){return HEAPU32[this.ptr+8>>2]};this.set_refcount=function(refcount){HEAP32[this.ptr>>2]=refcount};this.set_caught=function(caught){caught=caught?1:0;HEAP8[this.ptr+12>>0]=caught};this.get_caught=function(){return HEAP8[this.ptr+12>>0]!=0};this.set_rethrown=function(rethrown){rethrown=rethrown?1:0;HEAP8[this.ptr+13>>0]=rethrown};this.get_rethrown=function(){return HEAP8[this.ptr+13>>0]!=0};this.init=function(type,destructor){this.set_adjusted_ptr(0);this.set_type(type);this.set_destructor(destructor);this.set_refcount(0);this.set_caught(false);this.set_rethrown(false)};this.add_ref=function(){var value=HEAP32[this.ptr>>2];HEAP32[this.ptr>>2]=value+1};this.release_ref=function(){var prev=HEAP32[this.ptr>>2];HEAP32[this.ptr>>2]=prev-1;return prev===1};this.set_adjusted_ptr=function(adjustedPtr){HEAPU32[this.ptr+16>>2]=adjustedPtr};this.get_adjusted_ptr=function(){return HEAPU32[this.ptr+16>>2]};this.get_exception_ptr=function(){var isPointer=___cxa_is_pointer_type(this.get_type());if(isPointer){return HEAPU32[this.excPtr>>2]}var adjusted=this.get_adjusted_ptr();if(adjusted!==0)return adjusted;return this.excPtr}}function ___cxa_free_exception(ptr){return _free(new ExceptionInfo(ptr).ptr)}function exception_decRef(info){if(info.release_ref()&&!info.get_rethrown()){var destructor=info.get_destructor();if(destructor){getWasmTableEntry(destructor)(info.excPtr)}___cxa_free_exception(info.excPtr)}}function ___cxa_end_catch(){_setThrew(0);var info=exceptionCaught.pop();exception_decRef(info);exceptionLast=0}function ___resumeException(ptr){if(!exceptionLast){exceptionLast=ptr}throw ptr}function ___cxa_find_matching_catch_10(){var thrown=exceptionLast;if(!thrown){setTempRet0(0);return 0}var info=new ExceptionInfo(thrown);info.set_adjusted_ptr(thrown);var thrownType=info.get_type();if(!thrownType){setTempRet0(0);return thrown}var typeArray=Array.prototype.slice.call(arguments);for(var i=0;i<typeArray.length;i++){var caughtType=typeArray[i];if(caughtType===0||caughtType===thrownType){break}var adjusted_ptr_addr=info.ptr+16;if(___cxa_can_catch(caughtType,thrownType,adjusted_ptr_addr)){setTempRet0(caughtType);return thrown}}setTempRet0(thrownType);return thrown}function ___cxa_find_matching_catch_2(){var thrown=exceptionLast;if(!thrown){setTempRet0(0);return 0}var info=new ExceptionInfo(thrown);info.set_adjusted_ptr(thrown);var thrownType=info.get_type();if(!thrownType){setTempRet0(0);return thrown}var typeArray=Array.prototype.slice.call(arguments);for(var i=0;i<typeArray.length;i++){var caughtType=typeArray[i];if(caughtType===0||caughtType===thrownType){break}var adjusted_ptr_addr=info.ptr+16;if(___cxa_can_catch(caughtType,thrownType,adjusted_ptr_addr)){setTempRet0(caughtType);return thrown}}setTempRet0(thrownType);return thrown}function ___cxa_find_matching_catch_3(){var thrown=exceptionLast;if(!thrown){setTempRet0(0);return 0}var info=new ExceptionInfo(thrown);info.set_adjusted_ptr(thrown);var thrownType=info.get_type();if(!thrownType){setTempRet0(0);return thrown}var typeArray=Array.prototype.slice.call(arguments);for(var i=0;i<typeArray.length;i++){var caughtType=typeArray[i];if(caughtType===0||caughtType===thrownType){break}var adjusted_ptr_addr=info.ptr+16;if(___cxa_can_catch(caughtType,thrownType,adjusted_ptr_addr)){setTempRet0(caughtType);return thrown}}setTempRet0(thrownType);return thrown}function ___cxa_find_matching_catch_4(){var thrown=exceptionLast;if(!thrown){setTempRet0(0);return 0}var info=new ExceptionInfo(thrown);info.set_adjusted_ptr(thrown);var thrownType=info.get_type();if(!thrownType){setTempRet0(0);return thrown}var typeArray=Array.prototype.slice.call(arguments);for(var i=0;i<typeArray.length;i++){var caughtType=typeArray[i];if(caughtType===0||caughtType===thrownType){break}var adjusted_ptr_addr=info.ptr+16;if(___cxa_can_catch(caughtType,thrownType,adjusted_ptr_addr)){setTempRet0(caughtType);return thrown}}setTempRet0(thrownType);return thrown}function ___cxa_find_matching_catch_7(){var thrown=exceptionLast;if(!thrown){setTempRet0(0);return 0}var info=new ExceptionInfo(thrown);info.set_adjusted_ptr(thrown);var thrownType=info.get_type();if(!thrownType){setTempRet0(0);return thrown}var typeArray=Array.prototype.slice.call(arguments);for(var i=0;i<typeArray.length;i++){var caughtType=typeArray[i];if(caughtType===0||caughtType===thrownType){break}var adjusted_ptr_addr=info.ptr+16;if(___cxa_can_catch(caughtType,thrownType,adjusted_ptr_addr)){setTempRet0(caughtType);return thrown}}setTempRet0(thrownType);return thrown}function ___cxa_find_matching_catch_8(){var thrown=exceptionLast;if(!thrown){setTempRet0(0);return 0}var info=new ExceptionInfo(thrown);info.set_adjusted_ptr(thrown);var thrownType=info.get_type();if(!thrownType){setTempRet0(0);return thrown}var typeArray=Array.prototype.slice.call(arguments);for(var i=0;i<typeArray.length;i++){var caughtType=typeArray[i];if(caughtType===0||caughtType===thrownType){break}var adjusted_ptr_addr=info.ptr+16;if(___cxa_can_catch(caughtType,thrownType,adjusted_ptr_addr)){setTempRet0(caughtType);return thrown}}setTempRet0(thrownType);return thrown}function ___cxa_find_matching_catch_9(){var thrown=exceptionLast;if(!thrown){setTempRet0(0);return 0}var info=new ExceptionInfo(thrown);info.set_adjusted_ptr(thrown);var thrownType=info.get_type();if(!thrownType){setTempRet0(0);return thrown}var typeArray=Array.prototype.slice.call(arguments);for(var i=0;i<typeArray.length;i++){var caughtType=typeArray[i];if(caughtType===0||caughtType===thrownType){break}var adjusted_ptr_addr=info.ptr+16;if(___cxa_can_catch(caughtType,thrownType,adjusted_ptr_addr)){setTempRet0(caughtType);return thrown}}setTempRet0(thrownType);return thrown}function ___cxa_rethrow(){var info=exceptionCaught.pop();if(!info){abort("no exception to throw")}var ptr=info.excPtr;if(!info.get_rethrown()){exceptionCaught.push(info);info.set_rethrown(true);info.set_caught(false);uncaughtExceptionCount++}exceptionLast=ptr;throw ptr}function ___cxa_throw(ptr,type,destructor){var info=new ExceptionInfo(ptr);info.init(type,destructor);exceptionLast=ptr;uncaughtExceptionCount++;throw ptr}function ___cxa_uncaught_exceptions(){return uncaughtExceptionCount}var SYSCALLS={varargs:undefined,get:function(){SYSCALLS.varargs+=4;var ret=HEAP32[SYSCALLS.varargs-4>>2];return ret},getStr:function(ptr){var ret=UTF8ToString(ptr);return ret}};function ___syscall_faccessat(dirfd,path,amode,flags){}function ___syscall_fcntl64(fd,cmd,varargs){SYSCALLS.varargs=varargs;return 0}function ___syscall_ioctl(fd,op,varargs){SYSCALLS.varargs=varargs;return 0}function ___syscall_openat(dirfd,path,flags,varargs){SYSCALLS.varargs=varargs}function ___syscall_stat64(path,buf){}function __emscripten_date_now(){return Date.now()}var nowIsMonotonic=true;function __emscripten_get_now_is_monotonic(){return nowIsMonotonic}function _abort(){abort("")}var _emscripten_get_now;if(ENVIRONMENT_IS_NODE){_emscripten_get_now=()=>{var t=process["hrtime"]();return t[0]*1e3+t[1]/1e6}}else _emscripten_get_now=()=>performance.now();function _emscripten_memcpy_big(dest,src,num){HEAPU8.copyWithin(dest,src,src+num)}function getHeapMax(){return 2147483648}function emscripten_realloc_buffer(size){try{wasmMemory.grow(size-buffer.byteLength+65535>>>16);updateGlobalBufferAndViews(wasmMemory.buffer);return 1}catch(e){}}function _emscripten_resize_heap(requestedSize){var oldSize=HEAPU8.length;requestedSize=requestedSize>>>0;var maxHeapSize=getHeapMax();if(requestedSize>maxHeapSize){return false}let alignUp=(x,multiple)=>x+(multiple-x%multiple)%multiple;for(var cutDown=1;cutDown<=4;cutDown*=2){var overGrownHeapSize=oldSize*(1+.2/cutDown);overGrownHeapSize=Math.min(overGrownHeapSize,requestedSize+100663296);var newSize=Math.min(maxHeapSize,alignUp(Math.max(requestedSize,overGrownHeapSize),65536));var replacement=emscripten_realloc_buffer(newSize);if(replacement){return true}}return false}var ENV={};function getExecutableName(){return thisProgram||"./this.program"}function getEnvStrings(){if(!getEnvStrings.strings){var lang=(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8";var env={"USER":"web_user","LOGNAME":"web_user","PATH":"/","PWD":"/","HOME":"/home/web_user","LANG":lang,"_":getExecutableName()};for(var x in ENV){if(ENV[x]===undefined)delete env[x];else env[x]=ENV[x]}var strings=[];for(var x in env){strings.push(x+"="+env[x])}getEnvStrings.strings=strings}return getEnvStrings.strings}function writeAsciiToMemory(str,buffer,dontAddNull){for(var i=0;i<str.length;++i){HEAP8[buffer++>>0]=str.charCodeAt(i)}if(!dontAddNull)HEAP8[buffer>>0]=0}function _environ_get(__environ,environ_buf){var bufSize=0;getEnvStrings().forEach(function(string,i){var ptr=environ_buf+bufSize;HEAPU32[__environ+i*4>>2]=ptr;writeAsciiToMemory(string,ptr);bufSize+=string.length+1});return 0}function _environ_sizes_get(penviron_count,penviron_buf_size){var strings=getEnvStrings();HEAPU32[penviron_count>>2]=strings.length;var bufSize=0;strings.forEach(function(string){bufSize+=string.length+1});HEAPU32[penviron_buf_size>>2]=bufSize;return 0}function _proc_exit(code){EXITSTATUS=code;if(!keepRuntimeAlive()){if(Module["onExit"])Module["onExit"](code);ABORT=true}quit_(code,new ExitStatus(code))}function exitJS(status,implicit){EXITSTATUS=status;_proc_exit(status)}var _exit=exitJS;function _fd_close(fd){return 52}function _fd_read(fd,iov,iovcnt,pnum){return 52}function _fd_seek(fd,offset_low,offset_high,whence,newOffset){return 70}var printCharBuffers=[null,[],[]];function printChar(stream,curr){var buffer=printCharBuffers[stream];if(curr===0||curr===10){(stream===1?out:err)(UTF8ArrayToString(buffer,0));buffer.length=0}else{buffer.push(curr)}}function _fd_write(fd,iov,iovcnt,pnum){var num=0;for(var i=0;i<iovcnt;i++){var ptr=HEAPU32[iov>>2];var len=HEAPU32[iov+4>>2];iov+=8;for(var j=0;j<len;j++){printChar(fd,HEAPU8[ptr+j])}num+=len}HEAPU32[pnum>>2]=num;return 0}var tempRet0=0;function getTempRet0(){return tempRet0}var _getTempRet0=getTempRet0;function _llvm_eh_typeid_for(type){return type}function setTempRet0(val){tempRet0=val}var _setTempRet0=setTempRet0;function __isLeapYear(year){return year%4===0&&(year%100!==0||year%400===0)}function __arraySum(array,index){var sum=0;for(var i=0;i<=index;sum+=array[i++]){}return sum}var __MONTH_DAYS_LEAP=[31,29,31,30,31,30,31,31,30,31,30,31];var __MONTH_DAYS_REGULAR=[31,28,31,30,31,30,31,31,30,31,30,31];function __addDays(date,days){var newDate=new Date(date.getTime());while(days>0){var leap=__isLeapYear(newDate.getFullYear());var currentMonth=newDate.getMonth();var daysInCurrentMonth=(leap?__MONTH_DAYS_LEAP:__MONTH_DAYS_REGULAR)[currentMonth];if(days>daysInCurrentMonth-newDate.getDate()){days-=daysInCurrentMonth-newDate.getDate()+1;newDate.setDate(1);if(currentMonth<11){newDate.setMonth(currentMonth+1)}else{newDate.setMonth(0);newDate.setFullYear(newDate.getFullYear()+1)}}else{newDate.setDate(newDate.getDate()+days);return newDate}}return newDate}function intArrayFromString(stringy,dontAddNull,length){var len=length>0?length:lengthBytesUTF8(stringy)+1;var u8array=new Array(len);var numBytesWritten=stringToUTF8Array(stringy,u8array,0,u8array.length);if(dontAddNull)u8array.length=numBytesWritten;return u8array}function _strftime(s,maxsize,format,tm){var tm_zone=HEAP32[tm+40>>2];var date={tm_sec:HEAP32[tm>>2],tm_min:HEAP32[tm+4>>2],tm_hour:HEAP32[tm+8>>2],tm_mday:HEAP32[tm+12>>2],tm_mon:HEAP32[tm+16>>2],tm_year:HEAP32[tm+20>>2],tm_wday:HEAP32[tm+24>>2],tm_yday:HEAP32[tm+28>>2],tm_isdst:HEAP32[tm+32>>2],tm_gmtoff:HEAP32[tm+36>>2],tm_zone:tm_zone?UTF8ToString(tm_zone):""};var pattern=UTF8ToString(format);var EXPANSION_RULES_1={"%c":"%a %b %d %H:%M:%S %Y","%D":"%m/%d/%y","%F":"%Y-%m-%d","%h":"%b","%r":"%I:%M:%S %p","%R":"%H:%M","%T":"%H:%M:%S","%x":"%m/%d/%y","%X":"%H:%M:%S","%Ec":"%c","%EC":"%C","%Ex":"%m/%d/%y","%EX":"%H:%M:%S","%Ey":"%y","%EY":"%Y","%Od":"%d","%Oe":"%e","%OH":"%H","%OI":"%I","%Om":"%m","%OM":"%M","%OS":"%S","%Ou":"%u","%OU":"%U","%OV":"%V","%Ow":"%w","%OW":"%W","%Oy":"%y"};for(var rule in EXPANSION_RULES_1){pattern=pattern.replace(new RegExp(rule,"g"),EXPANSION_RULES_1[rule])}var WEEKDAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];var MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];function leadingSomething(value,digits,character){var str=typeof value=="number"?value.toString():value||"";while(str.length<digits){str=character[0]+str}return str}function leadingNulls(value,digits){return leadingSomething(value,digits,"0")}function compareByDay(date1,date2){function sgn(value){return value<0?-1:value>0?1:0}var compare;if((compare=sgn(date1.getFullYear()-date2.getFullYear()))===0){if((compare=sgn(date1.getMonth()-date2.getMonth()))===0){compare=sgn(date1.getDate()-date2.getDate())}}return compare}function getFirstWeekStartDate(janFourth){switch(janFourth.getDay()){case 0:return new Date(janFourth.getFullYear()-1,11,29);case 1:return janFourth;case 2:return new Date(janFourth.getFullYear(),0,3);case 3:return new Date(janFourth.getFullYear(),0,2);case 4:return new Date(janFourth.getFullYear(),0,1);case 5:return new Date(janFourth.getFullYear()-1,11,31);case 6:return new Date(janFourth.getFullYear()-1,11,30)}}function getWeekBasedYear(date){var thisDate=__addDays(new Date(date.tm_year+1900,0,1),date.tm_yday);var janFourthThisYear=new Date(thisDate.getFullYear(),0,4);var janFourthNextYear=new Date(thisDate.getFullYear()+1,0,4);var firstWeekStartThisYear=getFirstWeekStartDate(janFourthThisYear);var firstWeekStartNextYear=getFirstWeekStartDate(janFourthNextYear);if(compareByDay(firstWeekStartThisYear,thisDate)<=0){if(compareByDay(firstWeekStartNextYear,thisDate)<=0){return thisDate.getFullYear()+1}return thisDate.getFullYear()}return thisDate.getFullYear()-1}var EXPANSION_RULES_2={"%a":function(date){return WEEKDAYS[date.tm_wday].substring(0,3)},"%A":function(date){return WEEKDAYS[date.tm_wday]},"%b":function(date){return MONTHS[date.tm_mon].substring(0,3)},"%B":function(date){return MONTHS[date.tm_mon]},"%C":function(date){var year=date.tm_year+1900;return leadingNulls(year/100|0,2)},"%d":function(date){return leadingNulls(date.tm_mday,2)},"%e":function(date){return leadingSomething(date.tm_mday,2," ")},"%g":function(date){return getWeekBasedYear(date).toString().substring(2)},"%G":function(date){return getWeekBasedYear(date)},"%H":function(date){return leadingNulls(date.tm_hour,2)},"%I":function(date){var twelveHour=date.tm_hour;if(twelveHour==0)twelveHour=12;else if(twelveHour>12)twelveHour-=12;return leadingNulls(twelveHour,2)},"%j":function(date){return leadingNulls(date.tm_mday+__arraySum(__isLeapYear(date.tm_year+1900)?__MONTH_DAYS_LEAP:__MONTH_DAYS_REGULAR,date.tm_mon-1),3)},"%m":function(date){return leadingNulls(date.tm_mon+1,2)},"%M":function(date){return leadingNulls(date.tm_min,2)},"%n":function(){return"\n"},"%p":function(date){if(date.tm_hour>=0&&date.tm_hour<12){return"AM"}return"PM"},"%S":function(date){return leadingNulls(date.tm_sec,2)},"%t":function(){return"\t"},"%u":function(date){return date.tm_wday||7},"%U":function(date){var days=date.tm_yday+7-date.tm_wday;return leadingNulls(Math.floor(days/7),2)},"%V":function(date){var val=Math.floor((date.tm_yday+7-(date.tm_wday+6)%7)/7);if((date.tm_wday+371-date.tm_yday-2)%7<=2){val++}if(!val){val=52;var dec31=(date.tm_wday+7-date.tm_yday-1)%7;if(dec31==4||dec31==5&&__isLeapYear(date.tm_year%400-1)){val++}}else if(val==53){var jan1=(date.tm_wday+371-date.tm_yday)%7;if(jan1!=4&&(jan1!=3||!__isLeapYear(date.tm_year)))val=1}return leadingNulls(val,2)},"%w":function(date){return date.tm_wday},"%W":function(date){var days=date.tm_yday+7-(date.tm_wday+6)%7;return leadingNulls(Math.floor(days/7),2)},"%y":function(date){return(date.tm_year+1900).toString().substring(2)},"%Y":function(date){return date.tm_year+1900},"%z":function(date){var off=date.tm_gmtoff;var ahead=off>=0;off=Math.abs(off)/60;off=off/60*100+off%60;return(ahead?"+":"-")+String("0000"+off).slice(-4)},"%Z":function(date){return date.tm_zone},"%%":function(){return"%"}};pattern=pattern.replace(/%%/g,"\0\0");for(var rule in EXPANSION_RULES_2){if(pattern.includes(rule)){pattern=pattern.replace(new RegExp(rule,"g"),EXPANSION_RULES_2[rule](date))}}pattern=pattern.replace(/\0\0/g,"%");var bytes=intArrayFromString(pattern,false);if(bytes.length>maxsize){return 0}writeArrayToMemory(bytes,s);return bytes.length-1}function _strftime_l(s,maxsize,format,tm){return _strftime(s,maxsize,format,tm)}function getCFunc(ident){var func=Module["_"+ident];return func}function ccall(ident,returnType,argTypes,args,opts){var toC={"string":str=>{var ret=0;if(str!==null&&str!==undefined&&str!==0){var len=(str.length<<2)+1;ret=stackAlloc(len);stringToUTF8(str,ret,len)}return ret},"array":arr=>{var ret=stackAlloc(arr.length);writeArrayToMemory(arr,ret);return ret}};function convertReturnValue(ret){if(returnType==="string"){return UTF8ToString(ret)}if(returnType==="boolean")return Boolean(ret);return ret}var func=getCFunc(ident);var cArgs=[];var stack=0;if(args){for(var i=0;i<args.length;i++){var converter=toC[argTypes[i]];if(converter){if(stack===0)stack=stackSave();cArgs[i]=converter(args[i])}else{cArgs[i]=args[i]}}}var ret=func.apply(null,cArgs);function onDone(ret){if(stack!==0)stackRestore(stack);return convertReturnValue(ret)}ret=onDone(ret);return ret}function cwrap(ident,returnType,argTypes,opts){argTypes=argTypes||[];var numericArgs=argTypes.every(type=>type==="number"||type==="boolean");var numericRet=returnType!=="string";if(numericRet&&numericArgs&&!opts){return getCFunc(ident)}return function(){return ccall(ident,returnType,argTypes,arguments,opts)}}function uleb128Encode(n,target){if(n<128){target.push(n)}else{target.push(n%128|128,n>>7)}}function sigToWasmTypes(sig){var typeNames={"i":"i32","j":"i64","f":"f32","d":"f64","p":"i32"};var type={parameters:[],results:sig[0]=="v"?[]:[typeNames[sig[0]]]};for(var i=1;i<sig.length;++i){type.parameters.push(typeNames[sig[i]])}return type}function convertJsFunctionToWasm(func,sig){if(typeof WebAssembly.Function=="function"){return new WebAssembly.Function(sigToWasmTypes(sig),func)}var typeSectionBody=[1,96];var sigRet=sig.slice(0,1);var sigParam=sig.slice(1);var typeCodes={"i":127,"p":127,"j":126,"f":125,"d":124};uleb128Encode(sigParam.length,typeSectionBody);for(var i=0;i<sigParam.length;++i){typeSectionBody.push(typeCodes[sigParam[i]])}if(sigRet=="v"){typeSectionBody.push(0)}else{typeSectionBody.push(1,typeCodes[sigRet])}var bytes=[0,97,115,109,1,0,0,0,1];uleb128Encode(typeSectionBody.length,bytes);bytes.push.apply(bytes,typeSectionBody);bytes.push(2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0);var module=new WebAssembly.Module(new Uint8Array(bytes));var instance=new WebAssembly.Instance(module,{"e":{"f":func}});var wrappedFunc=instance.exports["f"];return wrappedFunc}function updateTableMap(offset,count){if(functionsInTableMap){for(var i=offset;i<offset+count;i++){var item=getWasmTableEntry(i);if(item){functionsInTableMap.set(item,i)}}}}var functionsInTableMap=undefined;var freeTableIndexes=[];function getEmptyTableSlot(){if(freeTableIndexes.length){return freeTableIndexes.pop()}try{wasmTable.grow(1)}catch(err){if(!(err instanceof RangeError)){throw err}throw"Unable to grow wasm table. Set ALLOW_TABLE_GROWTH."}return wasmTable.length-1}function setWasmTableEntry(idx,func){wasmTable.set(idx,func)}function addFunction(func,sig){if(!functionsInTableMap){functionsInTableMap=new WeakMap;updateTableMap(0,wasmTable.length)}if(functionsInTableMap.has(func)){return functionsInTableMap.get(func)}var ret=getEmptyTableSlot();try{setWasmTableEntry(ret,func)}catch(err){if(!(err instanceof TypeError)){throw err}var wrapped=convertJsFunctionToWasm(func,sig);setWasmTableEntry(ret,wrapped)}functionsInTableMap.set(func,ret);return ret}function removeFunction(index){functionsInTableMap.delete(getWasmTableEntry(index));freeTableIndexes.push(index)}var asmLibraryArg={"Da":___call_sighandler,"o":___cxa_allocate_exception,"v":___cxa_begin_catch,"A":___cxa_end_catch,"S":___cxa_find_matching_catch_10,"b":___cxa_find_matching_catch_2,"k":___cxa_find_matching_catch_3,"B":___cxa_find_matching_catch_4,"$":___cxa_find_matching_catch_7,"Pa":___cxa_find_matching_catch_8,"P":___cxa_find_matching_catch_9,"p":___cxa_free_exception,"na":___cxa_rethrow,"x":___cxa_throw,"xa":___cxa_uncaught_exceptions,"g":___resumeException,"Ia":___syscall_faccessat,"fa":___syscall_fcntl64,"Ba":___syscall_ioctl,"Ea":___syscall_openat,"Ga":___syscall_stat64,"za":__emscripten_date_now,"ya":__emscripten_get_now_is_monotonic,"aa":_abort,"Fa":_emscripten_get_now,"Ha":_emscripten_memcpy_big,"Aa":_emscripten_resize_heap,"Ja":_environ_get,"Ka":_environ_sizes_get,"Q":_exit,"ga":_fd_close,"Ca":_fd_read,"Wa":_fd_seek,"ea":_fd_write,"a":_getTempRet0,"C":invoke_di,"U":invoke_dii,"Na":invoke_diid,"ba":invoke_diii,"T":invoke_fii,"ca":invoke_fiii,"r":invoke_i,"Z":invoke_id,"ja":invoke_idiiii,"d":invoke_ii,"H":invoke_iid,"W":invoke_iidi,"c":invoke_iii,"Ma":invoke_iiid,"h":invoke_iiii,"Oa":invoke_iiiif,"l":invoke_iiiii,"da":invoke_iiiiid,"n":invoke_iiiiii,"s":invoke_iiiiiii,"u":invoke_iiiiiiii,"z":invoke_iiiiiiiii,"G":invoke_iiiiiiiiii,"O":invoke_iiiiiiiiiii,"K":invoke_iiiiiiiiiiii,"F":invoke_iiiiiiiiiiiii,"I":invoke_iiiiiiiiiiiiii,"Ra":invoke_iiiiiiiiiiiiiii,"Ta":invoke_iiiiiiiiiiiiiiiii,"Sa":invoke_iiiiiiiiiiiiiiiiii,"Za":invoke_iiiiiiiji,"Va":invoke_iiiiij,"jb":invoke_iiiij,"$a":invoke_iiiijiii,"vb":invoke_iiij,"Xa":invoke_iiijii,"ob":invoke_iij,"Bb":invoke_iiji,"pa":invoke_iijii,"oa":invoke_iijiii,"Ab":invoke_iijiiii,"Cb":invoke_iijiiiii,"Db":invoke_iijiiiiii,"wb":invoke_iijiiiiiii,"Eb":invoke_iijiiiiiiii,"zb":invoke_iijiiiiiiiii,"xb":invoke_iijiiiiiiiiiiii,"yb":invoke_iijiiiiiiiiiiiiiii,"sb":invoke_iijji,"tb":invoke_iijjiii,"qb":invoke_ijjiiii,"gb":invoke_j,"ab":invoke_ji,"lb":invoke_jii,"hb":invoke_jiii,"Ua":invoke_jiiii,"bb":invoke_jiij,"q":invoke_v,"ka":invoke_vdii,"i":invoke_vi,"e":invoke_vii,"J":invoke_viid,"Y":invoke_viidd,"N":invoke_viidi,"ha":invoke_viifi,"f":invoke_viii,"j":invoke_viiii,"ia":invoke_viiiid,"m":invoke_viiiii,"t":invoke_viiiiii,"w":invoke_viiiiiii,"D":invoke_viiiiiiii,"E":invoke_viiiiiiiii,"M":invoke_viiiiiiiiii,"V":invoke_viiiiiiiiiii,"_":invoke_viiiiiiiiiiii,"la":invoke_viiiiiiiiiiiii,"X":invoke_viiiiiiiiiiiiiii,"ma":invoke_viiiiiiiiiiiiiiii,"Qa":invoke_viiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii,"nb":invoke_viiiiiiji,"pb":invoke_viiiiiijjii,"_a":invoke_viiiiij,"cb":invoke_viiiiiji,"eb":invoke_viiiij,"db":invoke_viiiiji,"Ya":invoke_viiij,"kb":invoke_viiiji,"ub":invoke_viiijii,"fb":invoke_viij,"sa":invoke_viiji,"mb":invoke_viijjii,"ra":invoke_vij,"wa":invoke_viji,"ta":invoke_vijii,"qa":invoke_vijiii,"ua":invoke_vijj,"ib":invoke_vijji,"va":invoke_vjii,"rb":invoke_vjjii,"y":_llvm_eh_typeid_for,"La":_proc_exit,"R":_setTempRet0,"L":_strftime_l};var asm=createWasm();var ___wasm_call_ctors=Module["___wasm_call_ctors"]=asm["Gb"];var _solidity_license=Module["_solidity_license"]=asm["Hb"];var _solidity_version=Module["_solidity_version"]=asm["Ib"];var _solidity_compile=Module["_solidity_compile"]=asm["Jb"];var _solidity_alloc=Module["_solidity_alloc"]=asm["Kb"];var _solidity_free=Module["_solidity_free"]=asm["Lb"];var _solidity_reset=Module["_solidity_reset"]=asm["Mb"];var _free=Module["_free"]=asm["Ob"];var _malloc=Module["_malloc"]=asm["Pb"];var _setThrew=Module["_setThrew"]=asm["Qb"];var stackSave=Module["stackSave"]=asm["Rb"];var stackRestore=Module["stackRestore"]=asm["Sb"];var stackAlloc=Module["stackAlloc"]=asm["Tb"];var ___cxa_can_catch=Module["___cxa_can_catch"]=asm["Ub"];var ___cxa_is_pointer_type=Module["___cxa_is_pointer_type"]=asm["Vb"];var dynCall_vijii=Module["dynCall_vijii"]=asm["Wb"];var dynCall_vjii=Module["dynCall_vjii"]=asm["Xb"];var dynCall_vijj=Module["dynCall_vijj"]=asm["Yb"];var dynCall_vij=Module["dynCall_vij"]=asm["Zb"];var dynCall_viiji=Module["dynCall_viiji"]=asm["_b"];var dynCall_iijiii=Module["dynCall_iijiii"]=asm["$b"];var dynCall_iijiiiiiiii=Module["dynCall_iijiiiiiiii"]=asm["ac"];var dynCall_iijiiiiii=Module["dynCall_iijiiiiii"]=asm["bc"];var dynCall_iijiiiii=Module["dynCall_iijiiiii"]=asm["cc"];var dynCall_iijii=Module["dynCall_iijii"]=asm["dc"];var dynCall_iiji=Module["dynCall_iiji"]=asm["ec"];var dynCall_iijiiii=Module["dynCall_iijiiii"]=asm["fc"];var dynCall_iijiiiiiiiii=Module["dynCall_iijiiiiiiiii"]=asm["gc"];var dynCall_iijiiiiiiiiiiiiiii=Module["dynCall_iijiiiiiiiiiiiiiii"]=asm["hc"];var dynCall_iijiiiiiiiiiiii=Module["dynCall_iijiiiiiiiiiiii"]=asm["ic"];var dynCall_iijiiiiiii=Module["dynCall_iijiiiiiii"]=asm["jc"];var dynCall_vijiii=Module["dynCall_vijiii"]=asm["kc"];var dynCall_viiijii=Module["dynCall_viiijii"]=asm["lc"];var dynCall_vjjii=Module["dynCall_vjjii"]=asm["mc"];var dynCall_ijjiiii=Module["dynCall_ijjiiii"]=asm["nc"];var dynCall_iijjiii=Module["dynCall_iijjiii"]=asm["oc"];var dynCall_iijji=Module["dynCall_iijji"]=asm["pc"];var dynCall_viji=Module["dynCall_viji"]=asm["qc"];var dynCall_viiiiiijjii=Module["dynCall_viiiiiijjii"]=asm["rc"];var dynCall_iij=Module["dynCall_iij"]=asm["sc"];var dynCall_iiij=Module["dynCall_iiij"]=asm["tc"];var dynCall_viiiiiiji=Module["dynCall_viiiiiiji"]=asm["uc"];var dynCall_viijjii=Module["dynCall_viijjii"]=asm["vc"];var dynCall_jii=Module["dynCall_jii"]=asm["wc"];var dynCall_viiiji=Module["dynCall_viiiji"]=asm["xc"];var dynCall_iiiij=Module["dynCall_iiiij"]=asm["yc"];var dynCall_vijji=Module["dynCall_vijji"]=asm["zc"];var dynCall_j=Module["dynCall_j"]=asm["Ac"];var dynCall_viij=Module["dynCall_viij"]=asm["Bc"];var dynCall_viiiij=Module["dynCall_viiiij"]=asm["Cc"];var dynCall_viiiiji=Module["dynCall_viiiiji"]=asm["Dc"];var dynCall_viiiiiji=Module["dynCall_viiiiiji"]=asm["Ec"];var dynCall_jiij=Module["dynCall_jiij"]=asm["Fc"];var dynCall_ji=Module["dynCall_ji"]=asm["Gc"];var dynCall_iiiijiii=Module["dynCall_iiiijiii"]=asm["Hc"];var dynCall_jiii=Module["dynCall_jiii"]=asm["Ic"];var dynCall_viiiiij=Module["dynCall_viiiiij"]=asm["Jc"];var dynCall_iiiiiiiji=Module["dynCall_iiiiiiiji"]=asm["Kc"];var dynCall_viiij=Module["dynCall_viiij"]=asm["Lc"];var dynCall_iiijii=Module["dynCall_iiijii"]=asm["Mc"];var dynCall_iiiiij=Module["dynCall_iiiiij"]=asm["Nc"];var dynCall_jiiii=Module["dynCall_jiiii"]=asm["Oc"];function invoke_viii(index,a1,a2,a3){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_vi(index,a1){var sp=stackSave();try{getWasmTableEntry(index)(a1)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_ii(index,a1){var sp=stackSave();try{return getWasmTableEntry(index)(a1)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiii(index,a1,a2,a3){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_vii(index,a1,a2){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_v(index){var sp=stackSave();try{getWasmTableEntry(index)()}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iii(index,a1,a2){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiii(index,a1,a2,a3,a4,a5){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiii(index,a1,a2,a3,a4){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiii(index,a1,a2,a3,a4){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiii(index,a1,a2,a3,a4,a5){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiii(index,a1,a2,a3,a4,a5,a6,a7){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiii(index,a1,a2,a3,a4,a5,a6){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiii(index,a1,a2,a3,a4,a5,a6){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_i(index){var sp=stackSave();try{return getWasmTableEntry(index)()}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iidi(index,a1,a2,a3){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiiii(index,a1,a2,a3,a4,a5,a6,a7){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_vdii(index,a1,a2,a3){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_idiiii(index,a1,a2,a3,a4,a5){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiiiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16,a17){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16,a17)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16,a17,a18,a19,a20,a21,a22,a23,a24,a25,a26,a27,a28,a29,a30,a31,a32,a33){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16,a17,a18,a19,a20,a21,a22,a23,a24,a25,a26,a27,a28,a29,a30,a31,a32,a33)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iid(index,a1,a2){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_di(index,a1){var sp=stackSave();try{return getWasmTableEntry(index)(a1)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viid(index,a1,a2,a3){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_dii(index,a1,a2){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiid(index,a1,a2,a3,a4,a5){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viifi(index,a1,a2,a3,a4){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiif(index,a1,a2,a3,a4){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viidi(index,a1,a2,a3,a4){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_diid(index,a1,a2,a3){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_id(index,a1){var sp=stackSave();try{return getWasmTableEntry(index)(a1)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiid(index,a1,a2,a3){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_fii(index,a1,a2){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viidd(index,a1,a2,a3,a4){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiid(index,a1,a2,a3,a4,a5){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3,a4,a5)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_fiii(index,a1,a2,a3){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_diii(index,a1,a2,a3){var sp=stackSave();try{return getWasmTableEntry(index)(a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15){var sp=stackSave();try{getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viji(index,a1,a2,a3,a4){var sp=stackSave();try{dynCall_viji(index,a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_vjii(index,a1,a2,a3,a4){var sp=stackSave();try{dynCall_vjii(index,a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_vijj(index,a1,a2,a3,a4,a5){var sp=stackSave();try{dynCall_vijj(index,a1,a2,a3,a4,a5)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_vijii(index,a1,a2,a3,a4,a5){var sp=stackSave();try{dynCall_vijii(index,a1,a2,a3,a4,a5)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiji(index,a1,a2,a3,a4,a5){var sp=stackSave();try{dynCall_viiji(index,a1,a2,a3,a4,a5)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_vij(index,a1,a2,a3){var sp=stackSave();try{dynCall_vij(index,a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_vijiii(index,a1,a2,a3,a4,a5,a6){var sp=stackSave();try{dynCall_vijiii(index,a1,a2,a3,a4,a5,a6)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijii(index,a1,a2,a3,a4,a5){var sp=stackSave();try{return dynCall_iijii(index,a1,a2,a3,a4,a5)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijiii(index,a1,a2,a3,a4,a5,a6){var sp=stackSave();try{return dynCall_iijiii(index,a1,a2,a3,a4,a5,a6)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11){var sp=stackSave();try{return dynCall_iijiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9){var sp=stackSave();try{return dynCall_iijiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8){var sp=stackSave();try{return dynCall_iijiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiji(index,a1,a2,a3,a4){var sp=stackSave();try{return dynCall_iiji(index,a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijiiii(index,a1,a2,a3,a4,a5,a6,a7){var sp=stackSave();try{return dynCall_iijiiii(index,a1,a2,a3,a4,a5,a6,a7)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12){var sp=stackSave();try{return dynCall_iijiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijiiiiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16,a17,a18){var sp=stackSave();try{return dynCall_iijiiiiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16,a17,a18)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15){var sp=stackSave();try{return dynCall_iijiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10){var sp=stackSave();try{return dynCall_iijiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiij(index,a1,a2,a3,a4){var sp=stackSave();try{return dynCall_iiij(index,a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiijii(index,a1,a2,a3,a4,a5,a6,a7){var sp=stackSave();try{dynCall_viiijii(index,a1,a2,a3,a4,a5,a6,a7)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijjiii(index,a1,a2,a3,a4,a5,a6,a7,a8){var sp=stackSave();try{return dynCall_iijjiii(index,a1,a2,a3,a4,a5,a6,a7,a8)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iijji(index,a1,a2,a3,a4,a5,a6){var sp=stackSave();try{return dynCall_iijji(index,a1,a2,a3,a4,a5,a6)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_vjjii(index,a1,a2,a3,a4,a5,a6){var sp=stackSave();try{dynCall_vjjii(index,a1,a2,a3,a4,a5,a6)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_ijjiiii(index,a1,a2,a3,a4,a5,a6,a7,a8){var sp=stackSave();try{return dynCall_ijjiiii(index,a1,a2,a3,a4,a5,a6,a7,a8)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiijjii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12){var sp=stackSave();try{dynCall_viiiiiijjii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iij(index,a1,a2,a3){var sp=stackSave();try{return dynCall_iij(index,a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiiji(index,a1,a2,a3,a4,a5,a6,a7,a8,a9){var sp=stackSave();try{dynCall_viiiiiiji(index,a1,a2,a3,a4,a5,a6,a7,a8,a9)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viijjii(index,a1,a2,a3,a4,a5,a6,a7,a8){var sp=stackSave();try{dynCall_viijjii(index,a1,a2,a3,a4,a5,a6,a7,a8)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_jii(index,a1,a2){var sp=stackSave();try{return dynCall_jii(index,a1,a2)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiji(index,a1,a2,a3,a4,a5,a6){var sp=stackSave();try{dynCall_viiiji(index,a1,a2,a3,a4,a5,a6)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiij(index,a1,a2,a3,a4,a5){var sp=stackSave();try{return dynCall_iiiij(index,a1,a2,a3,a4,a5)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_vijji(index,a1,a2,a3,a4,a5,a6){var sp=stackSave();try{dynCall_vijji(index,a1,a2,a3,a4,a5,a6)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_jiii(index,a1,a2,a3){var sp=stackSave();try{return dynCall_jiii(index,a1,a2,a3)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_j(index){var sp=stackSave();try{return dynCall_j(index)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viij(index,a1,a2,a3,a4){var sp=stackSave();try{dynCall_viij(index,a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiij(index,a1,a2,a3,a4,a5,a6){var sp=stackSave();try{dynCall_viiiij(index,a1,a2,a3,a4,a5,a6)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiji(index,a1,a2,a3,a4,a5,a6,a7){var sp=stackSave();try{dynCall_viiiiji(index,a1,a2,a3,a4,a5,a6,a7)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiiji(index,a1,a2,a3,a4,a5,a6,a7,a8){var sp=stackSave();try{dynCall_viiiiiji(index,a1,a2,a3,a4,a5,a6,a7,a8)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_jiij(index,a1,a2,a3,a4){var sp=stackSave();try{return dynCall_jiij(index,a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_ji(index,a1){var sp=stackSave();try{return dynCall_ji(index,a1)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiijiii(index,a1,a2,a3,a4,a5,a6,a7,a8){var sp=stackSave();try{return dynCall_iiiijiii(index,a1,a2,a3,a4,a5,a6,a7,a8)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiiiij(index,a1,a2,a3,a4,a5,a6,a7){var sp=stackSave();try{dynCall_viiiiij(index,a1,a2,a3,a4,a5,a6,a7)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiiiiji(index,a1,a2,a3,a4,a5,a6,a7,a8,a9){var sp=stackSave();try{return dynCall_iiiiiiiji(index,a1,a2,a3,a4,a5,a6,a7,a8,a9)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_viiij(index,a1,a2,a3,a4,a5){var sp=stackSave();try{dynCall_viiij(index,a1,a2,a3,a4,a5)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiijii(index,a1,a2,a3,a4,a5,a6){var sp=stackSave();try{return dynCall_iiijii(index,a1,a2,a3,a4,a5,a6)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_iiiiij(index,a1,a2,a3,a4,a5,a6){var sp=stackSave();try{return dynCall_iiiiij(index,a1,a2,a3,a4,a5,a6)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}function invoke_jiiii(index,a1,a2,a3,a4){var sp=stackSave();try{return dynCall_jiiii(index,a1,a2,a3,a4)}catch(e){stackRestore(sp);if(e!==e+0)throw e;_setThrew(1,0)}}Module["UTF8ToString"]=UTF8ToString;Module["stringToUTF8"]=stringToUTF8;Module["lengthBytesUTF8"]=lengthBytesUTF8;Module["cwrap"]=cwrap;Module["addFunction"]=addFunction;Module["removeFunction"]=removeFunction;Module["setValue"]=setValue;var calledRun;dependenciesFulfilled=function runCaller(){if(!calledRun)run();if(!calledRun)dependenciesFulfilled=runCaller};function run(args){args=args||arguments_;if(runDependencies>0){return}preRun();if(runDependencies>0){return}function doRun(){if(calledRun)return;calledRun=true;Module["calledRun"]=true;if(ABORT)return;initRuntime();if(Module["onRuntimeInitialized"])Module["onRuntimeInitialized"]();postRun()}if(Module["setStatus"]){Module["setStatus"]("Running...");setTimeout(function(){setTimeout(function(){Module["setStatus"]("")},1);doRun()},1)}else{doRun()}}if(Module["preInit"]){if(typeof Module["preInit"]=="function")Module["preInit"]=[Module["preInit"]];while(Module["preInit"].length>0){Module["preInit"].pop()()}}run();
Module["wasmBinary"] = undefined;
return Module;};
