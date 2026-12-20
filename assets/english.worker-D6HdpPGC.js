var An=Object.defineProperty,qn=(e,n)=>{let t={};for(var r in e)An(t,r,{get:e[r],enumerable:!0});return An(t,Symbol.toStringTag,{value:"Module"}),t},le=qn({Dialect:()=>Bn,Language:()=>D,Lint:()=>T,Linter:()=>fn,OrganizedGroup:()=>rn,Span:()=>sn,Suggestion:()=>J,SuggestionKind:()=>ce,default:()=>Kn,get_default_lint_config:()=>_e,get_default_lint_config_as_json:()=>ge,initSync:()=>ye,setup:()=>de,to_title_case:()=>ue}),Bn=Object.freeze({American:0,0:"American",British:1,1:"British",Australian:2,2:"Australian",Canadian:3,3:"Canadian",Indian:4,4:"Indian"}),D=Object.freeze({Plain:0,0:"Plain",Markdown:1,1:"Markdown",Typst:2,2:"Typst"}),T=class X{static __wrap(n){const t=Object.create(X.prototype);return t.__wbg_ptr=n,Ln.register(t,t.__wbg_ptr,t),t}static __unwrap(n){return n instanceof X?n.__destroy_into_raw():0}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Ln.unregister(this),n}free(){const n=this.__destroy_into_raw();s.__wbg_lint_free(n,0)}static from_json(n){const t=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),r=s.lint_from_json(t,u);if(r[2])throw $(r[1]);return X.__wrap(r[0])}get_problem_text(){let n,t;try{const r=s.lint_get_problem_text(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}lint_kind(){let n,t;try{const r=s.lint_lint_kind(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}lint_kind_pretty(){let n,t;try{const r=s.lint_lint_kind_pretty(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}message(){let n,t;try{const r=s.lint_message(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}message_html(){let n,t;try{const r=s.lint_message_html(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}span(){const n=s.lint_span(this.__wbg_ptr);return sn.__wrap(n)}suggestion_count(){return s.lint_suggestion_count(this.__wbg_ptr)>>>0}suggestions(){const n=s.lint_suggestions(this.__wbg_ptr);var t=q(n[0],n[1]);return s.__wbindgen_free(n[0],n[1]*4,4),t}to_json(){let n,t;try{const r=s.lint_to_json(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(T.prototype[Symbol.dispose]=T.prototype.free);var fn=class mn{static __wrap(n){const t=Object.create(mn.prototype);return t.__wbg_ptr=n,zn.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,zn.unregister(this),n}free(){const n=this.__destroy_into_raw();s.__wbg_linter_free(n,0)}apply_suggestion(n,t,r){let i,l;try{const _=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),y=u;cn(t,T),cn(r,J);const m=s.linter_apply_suggestion(this.__wbg_ptr,_,y,t.__wbg_ptr,r.__wbg_ptr);var o=m[0],c=m[1];if(m[3])throw o=0,c=0,$(m[2]);return i=o,l=c,g(o,c)}finally{s.__wbindgen_free(i,l,1)}}clear_ignored_lints(){s.linter_clear_ignored_lints(this.__wbg_ptr)}clear_words(){s.linter_clear_words(this.__wbg_ptr)}context_hash(n,t){const r=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),i=u;cn(t,T);const l=s.linter_context_hash(this.__wbg_ptr,r,i,t.__wbg_ptr);return BigInt.asUintN(64,l)}export_ignored_lints(){let n,t;try{const r=s.linter_export_ignored_lints(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}export_words(){const n=s.linter_export_words(this.__wbg_ptr);var t=q(n[0],n[1]);return s.__wbindgen_free(n[0],n[1]*4,4),t}generate_stats_file(){let n,t;try{const r=s.linter_generate_stats_file(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}get_dialect(){return s.linter_get_dialect(this.__wbg_ptr)}get_lint_config_as_json(){let n,t;try{const r=s.linter_get_lint_config_as_json(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}get_lint_config_as_object(){return s.linter_get_lint_config_as_object(this.__wbg_ptr)}get_lint_descriptions_as_json(){let n,t;try{const r=s.linter_get_lint_descriptions_as_json(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}get_lint_descriptions_as_object(){return s.linter_get_lint_descriptions_as_object(this.__wbg_ptr)}get_lint_descriptions_html_as_json(){let n,t;try{const r=s.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}get_lint_descriptions_html_as_object(){return s.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr)}get_structured_lint_config_as_json(){let n,t;try{const r=s.linter_get_structured_lint_config_as_json(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}get_structured_lint_config_as_object(){return s.linter_get_structured_lint_config_as_object(this.__wbg_ptr)}ignore_hashes(n){const t=fe(n,s.__wbindgen_malloc),r=u;s.linter_ignore_hashes(this.__wbg_ptr,t,r)}ignore_lints(n,t){const r=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),i=u,l=hn(t,s.__wbindgen_malloc),o=u;s.linter_ignore_lints(this.__wbg_ptr,r,i,l,o)}import_ignored_lints(n){const t=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),r=u,i=s.linter_import_ignored_lints(this.__wbg_ptr,t,r);if(i[1])throw $(i[0])}import_stats_file(n){const t=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),r=u,i=s.linter_import_stats_file(this.__wbg_ptr,t,r);if(i[1])throw $(i[0])}import_weirpack(n){const t=me(n,s.__wbindgen_malloc),r=u,i=s.linter_import_weirpack(this.__wbg_ptr,t,r);if(i[2])throw $(i[1]);return $(i[0])}import_words(n){const t=hn(n,s.__wbindgen_malloc),r=u;s.linter_import_words(this.__wbg_ptr,t,r)}is_likely_english(n){const t=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),r=u;return s.linter_is_likely_english(this.__wbg_ptr,t,r)!==0}isolate_english(n){let t,r;try{const i=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),l=u,o=s.linter_isolate_english(this.__wbg_ptr,i,l);return t=o[0],r=o[1],g(o[0],o[1])}finally{s.__wbindgen_free(t,r,1)}}lint(n,t,r,i,l,o){const c=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),_=u;var y=j(i)?0:w(i,s.__wbindgen_malloc,s.__wbindgen_realloc),m=u;const f=s.linter_lint(this.__wbg_ptr,c,_,t,r,y,m,l,o);var L=q(f[0],f[1]);return s.__wbindgen_free(f[0],f[1]*4,4),L}static new(n){const t=s.linter_new(n);return mn.__wrap(t)}organized_lints(n,t,r,i,l,o){const c=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),_=u;var y=j(i)?0:w(i,s.__wbindgen_malloc,s.__wbindgen_realloc),m=u;const f=s.linter_organized_lints(this.__wbg_ptr,c,_,t,r,y,m,l,o);var L=q(f[0],f[1]);return s.__wbindgen_free(f[0],f[1]*4,4),L}set_lint_config_from_json(n){const t=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),r=u,i=s.linter_set_lint_config_from_json(this.__wbg_ptr,t,r);if(i[1])throw $(i[0])}set_lint_config_from_object(n){const t=s.linter_set_lint_config_from_object(this.__wbg_ptr,n);if(t[1])throw $(t[0])}summarize_stats(n,t){return s.linter_summarize_stats(this.__wbg_ptr,!j(n),j(n)?BigInt(0):n,!j(t),j(t)?BigInt(0):t)}};Symbol.dispose&&(fn.prototype[Symbol.dispose]=fn.prototype.free);var rn=class Pn{static __wrap(n){const t=Object.create(Pn.prototype);return t.__wbg_ptr=n,Wn.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Wn.unregister(this),n}free(){const n=this.__destroy_into_raw();s.__wbg_organizedgroup_free(n,0)}get group(){let n,t;try{const r=s.__wbg_get_organizedgroup_group(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}get lints(){const n=s.__wbg_get_organizedgroup_lints(this.__wbg_ptr);var t=q(n[0],n[1]);return s.__wbindgen_free(n[0],n[1]*4,4),t}set group(n){const t=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),r=u;s.__wbg_set_organizedgroup_group(this.__wbg_ptr,t,r)}set lints(n){const t=hn(n,s.__wbindgen_malloc),r=u;s.__wbg_set_organizedgroup_lints(this.__wbg_ptr,t,r)}};Symbol.dispose&&(rn.prototype[Symbol.dispose]=rn.prototype.free);var sn=class Y{static __wrap(n){const t=Object.create(Y.prototype);return t.__wbg_ptr=n,Tn.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Tn.unregister(this),n}free(){const n=this.__destroy_into_raw();s.__wbg_span_free(n,0)}get end(){return s.__wbg_get_span_end(this.__wbg_ptr)>>>0}get start(){return s.__wbg_get_span_start(this.__wbg_ptr)>>>0}set end(n){s.__wbg_set_span_end(this.__wbg_ptr,n)}set start(n){s.__wbg_set_span_start(this.__wbg_ptr,n)}static from_json(n){const t=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),r=s.span_from_json(t,u);if(r[2])throw $(r[1]);return Y.__wrap(r[0])}is_empty(){return s.span_is_empty(this.__wbg_ptr)!==0}len(){return s.span_len(this.__wbg_ptr)>>>0}static new(n,t){const r=s.span_new(n,t);return Y.__wrap(r)}to_json(){let n,t;try{const r=s.span_to_json(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(sn.prototype[Symbol.dispose]=sn.prototype.free);var J=class bn{static __wrap(n){const t=Object.create(bn.prototype);return t.__wbg_ptr=n,En.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,En.unregister(this),n}free(){const n=this.__destroy_into_raw();s.__wbg_suggestion_free(n,0)}static from_json(n){const t=w(n,s.__wbindgen_malloc,s.__wbindgen_realloc),r=s.suggestion_from_json(t,u);if(r[2])throw $(r[1]);return bn.__wrap(r[0])}get_replacement_text(){let n,t;try{const r=s.suggestion_get_replacement_text(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}kind(){return s.suggestion_kind(this.__wbg_ptr)}to_json(){let n,t;try{const r=s.suggestion_to_json(this.__wbg_ptr);return n=r[0],t=r[1],g(r[0],r[1])}finally{s.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(J.prototype[Symbol.dispose]=J.prototype.free);var ce=Object.freeze({Replace:0,0:"Replace",Remove:1,1:"Remove",InsertAfter:2,2:"InsertAfter"});function _e(){return s.get_default_lint_config()}function ge(){let e,n;try{const t=s.get_default_lint_config_as_json();return e=t[0],n=t[1],g(t[0],t[1])}finally{s.__wbindgen_free(e,n,1)}}function de(){s.setup()}function ue(e){let n,t;try{const r=w(e,s.__wbindgen_malloc,s.__wbindgen_realloc),i=s.to_title_case(r,u);return n=i[0],t=i[1],g(i[0],i[1])}finally{s.__wbindgen_free(n,t,1)}}function Gn(){return{__proto__:null,"./harper_wasm_slim_bg.js":{__proto__:null,__wbg_Error_30c8987f7c2ed4e2:function(e,n){return Error(g(e,n))},__wbg_String_8564e559799eccda:function(e,n){const t=w(String(n),s.__wbindgen_malloc,s.__wbindgen_realloc),r=u;v().setInt32(e+4,r,!0),v().setInt32(e+0,t,!0)},__wbg___wbindgen_boolean_get_5b446f51afd21013:function(e){const n=e,t=typeof n=="boolean"?n:void 0;return j(t)?16777215:t?1:0},__wbg___wbindgen_debug_string_4687d8d8c2017d52:function(e,n){const t=w(wn(n),s.__wbindgen_malloc,s.__wbindgen_realloc),r=u;v().setInt32(e+4,r,!0),v().setInt32(e+0,t,!0)},__wbg___wbindgen_is_function_1f9d30630b8b1d3d:function(e){return typeof e=="function"},__wbg___wbindgen_is_object_3c45d4f2dde4e749:function(e){const n=e;return typeof n=="object"&&n!==null},__wbg___wbindgen_is_string_90b56bc79aad6f6c:function(e){return typeof e=="string"},__wbg___wbindgen_jsval_loose_eq_677f21e468d6b461:function(e,n){return e==n},__wbg___wbindgen_number_get_2e0e7dee9f701a71:function(e,n){const t=n,r=typeof t=="number"?t:void 0;v().setFloat64(e+8,j(r)?0:r,!0),v().setInt32(e+0,!j(r),!0)},__wbg___wbindgen_string_get_0380ccaa2f57f0d9:function(e,n){const t=n,r=typeof t=="string"?t:void 0;var i=j(r)?0:w(r,s.__wbindgen_malloc,s.__wbindgen_realloc),l=u;v().setInt32(e+4,l,!0),v().setInt32(e+0,i,!0)},__wbg___wbindgen_throw_41e9ee4f547fc59a:function(e,n){throw new Error(g(e,n))},__wbg_call_6137034ef55c9d0f:function(){return F(function(e,n){return e.call(n)},arguments)},__wbg_done_b41a1d26cdb37fb6:function(e){return e.done},__wbg_entries_fb6397112b1de25f:function(e){return Object.entries(e)},__wbg_error_757e9472f8410341:function(e,n){let t,r;try{t=e,r=n,console.error(g(e,n))}finally{s.__wbindgen_free(t,r,1)}},__wbg_getRandomValues_973dabfb0ad1769f:function(){return F(function(e,n){globalThis.crypto.getRandomValues(_n(e,n))},arguments)},__wbg_getRandomValues_a608c4436c19407a:function(){return F(function(e,n){globalThis.crypto.getRandomValues(_n(e,n))},arguments)},__wbg_getTime_f5a55efff2585d5d:function(e){return e.getTime()},__wbg_get_658f6698067d9515:function(){return F(function(e,n){return Reflect.get(e,n)},arguments)},__wbg_get_6c896e0571ddae51:function(e,n){return e[n>>>0]},__wbg_get_unchecked_288889d017702237:function(e,n){return e[n>>>0]},__wbg_instanceof_ArrayBuffer_a99f175873e5d9b8:function(e){let n;try{n=e instanceof ArrayBuffer}catch{n=!1}return n},__wbg_instanceof_Uint8Array_828cef2aaacafc31:function(e){let n;try{n=e instanceof Uint8Array}catch{n=!1}return n},__wbg_iterator_e3c31c892080e444:function(){return Symbol.iterator},__wbg_length_7f3c00c40364105e:function(e){return e.length},__wbg_length_d4bdea10311bd9cf:function(e){return e.length},__wbg_lint_new:function(e){return T.__wrap(e)},__wbg_lint_unwrap:function(e){return T.__unwrap(e)},__wbg_log_1f8cbb01c83d06c2:function(e,n,t,r,i,l,o,c){let _,y;try{_=e,y=n,console.log(g(e,n),g(t,r),g(i,l),g(o,c))}finally{s.__wbindgen_free(_,y,1)}},__wbg_log_a54ca6b45e09078a:function(e,n){let t,r;try{t=e,r=n,console.log(g(e,n))}finally{s.__wbindgen_free(t,r,1)}},__wbg_mark_6b7f03786f5e4d61:function(e,n){performance.mark(g(e,n))},__wbg_measure_0e21b33a1c6e3a29:function(){return F(function(e,n,t,r){let i,l,o,c;try{i=e,l=n,o=t,c=r,performance.measure(g(e,n),g(t,r))}finally{s.__wbindgen_free(i,l,1),s.__wbindgen_free(o,c,1)}},arguments)},__wbg_new_0_72d020f0c63443d4:function(){return new Date},__wbg_new_1dbf7428bba60a42:function(e){return new Uint8Array(e)},__wbg_new_227d7c05414eb861:function(){return new Error},__wbg_new_28744009d011f847:function(){return new Map},__wbg_new_617a8cdb8bb1130e:function(){return new Object},__wbg_new_ee2291f50781bf1d:function(){return new Array},__wbg_next_33784799010f1bbe:function(e){return e.next},__wbg_next_f4aac29c42af995c:function(){return F(function(e){return e.next()},arguments)},__wbg_organizedgroup_new:function(e){return rn.__wrap(e)},__wbg_prototypesetcall_bc27214492979395:function(e,n,t){Uint8Array.prototype.set.call(_n(e,n),t)},__wbg_set_6ae97e73113c4f0b:function(e,n,t){return e.set(n,t)},__wbg_set_6be42768c690e380:function(e,n,t){e[n]=t},__wbg_set_bea140a88be9b277:function(e,n,t){e[n>>>0]=t},__wbg_stack_3b0d974bbf31e44f:function(e,n){const t=n.stack,r=w(t,s.__wbindgen_malloc,s.__wbindgen_realloc),i=u;v().setInt32(e+4,i,!0),v().setInt32(e+0,r,!0)},__wbg_suggestion_new:function(e){return J.__wrap(e)},__wbg_value_f3c585ee8f5ba40c:function(e){return e.value},__wbindgen_generic_0000000000000001:function(e){return e},__wbindgen_generic_0000000000000002:function(e,n){return g(e,n)},__wbindgen_init_externref_table:function(){const e=s.__wbindgen_externrefs,n=e.grow(4);e.set(0,void 0),e.set(n+0,void 0),e.set(n+1,null),e.set(n+2,!0),e.set(n+3,!1)}}}}var Ln=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>s.__wbg_lint_free(e,1)),zn=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>s.__wbg_linter_free(e,1)),Wn=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>s.__wbg_organizedgroup_free(e,1)),Tn=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>s.__wbg_span_free(e,1)),En=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>s.__wbg_suggestion_free(e,1));function Jn(e){const n=s.__externref_table_alloc();return s.__wbindgen_externrefs.set(n,e),n}function cn(e,n){if(!(e instanceof n))throw new Error(`expected instance of ${n.name}`)}function wn(e){const n=typeof e;if(n=="number"||n=="boolean"||e==null)return`${e}`;if(n=="string")return`"${e}"`;if(n=="symbol"){const i=e.description;return i==null?"Symbol":`Symbol(${i})`}if(n=="function"){const i=e.name;return typeof i=="string"&&i.length>0?`Function(${i})`:"Function"}if(Array.isArray(e)){const i=e.length;let l="[";i>0&&(l+=wn(e[0]));for(let o=1;o<i;o++)l+=", "+wn(e[o]);return l+="]",l}const t=/\[object ([^\]]+)\]/.exec(toString.call(e));let r;if(t&&t.length>1)r=t[1];else return toString.call(e);if(r=="Object")try{return"Object("+JSON.stringify(e)+")"}catch{return"Object"}return e instanceof Error?`${e.name}: ${e.message}
${e.stack}`:r}function q(e,n){e=e>>>0;const t=v(),r=[];for(let i=e;i<e+4*n;i+=4)r.push(s.__wbindgen_externrefs.get(t.getUint32(i,!0)));return s.__externref_drop_slice(e,n),r}function _n(e,n){return e=e>>>0,R().subarray(e/1,e/1+n)}var V=null;function pe(){return(V===null||V.byteLength===0)&&(V=new BigUint64Array(s.memory.buffer)),V}var z=null;function v(){return(z===null||z.buffer.detached===!0||z.buffer.detached===void 0&&z.buffer!==s.memory.buffer)&&(z=new DataView(s.memory.buffer)),z}function g(e,n){return we(e>>>0,n)}var U=null;function R(){return(U===null||U.byteLength===0)&&(U=new Uint8Array(s.memory.buffer)),U}function F(e,n){try{return e.apply(this,n)}catch(t){const r=Jn(t);s.__wbindgen_exn_store(r)}}function j(e){return e==null}function fe(e,n){const t=n(e.length*8,8)>>>0;return pe().set(e,t/8),u=e.length,t}function me(e,n){const t=n(e.length*1,1)>>>0;return R().set(e,t/1),u=e.length,t}function hn(e,n){const t=n(e.length*4,4)>>>0;for(let r=0;r<e.length;r++){const i=Jn(e[r]);v().setUint32(t+4*r,i,!0)}return u=e.length,t}function w(e,n,t){if(t===void 0){const c=B.encode(e),_=n(c.length,1)>>>0;return R().subarray(_,_+c.length).set(c),u=c.length,_}let r=e.length,i=n(r,1)>>>0;const l=R();let o=0;for(;o<r;o++){const c=e.charCodeAt(o);if(c>127)break;l[i+o]=c}if(o!==r){o!==0&&(e=e.slice(o)),i=t(i,r,r=o+e.length*3,1)>>>0;const c=R().subarray(i+o,i+r),_=B.encodeInto(e,c);o+=_.written,i=t(i,r,o,1)>>>0}return u=o,i}function $(e){const n=s.__wbindgen_externrefs.get(e);return s.__externref_table_dealloc(e),n}var Z=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Z.decode();var be=2146435072,gn=0;function we(e,n){return gn+=n,gn>=be&&(Z=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Z.decode(),gn=n),Z.decode(R().subarray(e,e+n))}var B=new TextEncoder;"encodeInto"in B||(B.encodeInto=function(e,n){const t=B.encode(e);return n.set(t),{read:e.length,written:t.length}});var u=0,s;function Hn(e,n){return s=e.exports,V=null,z=null,U=null,s.__wbindgen_start(),s}async function he(e,n){if(typeof Response=="function"&&e instanceof Response){if(!e.ok)throw new Error(`failed to fetch Wasm: ${e.status} ${e.statusText} fetching '${e.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(e,n)}catch(i){if(t(e.type)&&e.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",i);else throw i}const r=await e.arrayBuffer();return await WebAssembly.instantiate(r,n)}else{const r=await WebAssembly.instantiate(e,n);return r instanceof WebAssembly.Instance?{instance:r,module:e}:r}function t(r){switch(r){case"basic":case"cors":case"default":return!0}return!1}}function ye(e){if(s!==void 0)return s;e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module:e}=e:console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const n=Gn();return e instanceof WebAssembly.Module||(e=new WebAssembly.Module(e)),Hn(new WebAssembly.Instance(e,n))}async function Kn(e){if(s!==void 0)return s;e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module_or_path:e}=e:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),e===void 0&&(e=new URL);const n=Gn();(typeof e=="string"||typeof Request=="function"&&e instanceof Request||typeof URL=="function"&&e instanceof URL)&&(e=fetch(e));const{instance:t,module:r}=await he(await e,n);return Hn(t)}var ve=qn({Dialect:()=>ke,Language:()=>$e,Lint:()=>E,Linter:()=>yn,OrganizedGroup:()=>an,Span:()=>on,Suggestion:()=>H,SuggestionKind:()=>xe,default:()=>Re,get_default_lint_config:()=>je,get_default_lint_config_as_json:()=>Se,initSync:()=>Oe,setup:()=>Ae,to_title_case:()=>Le}),ke=Object.freeze({American:0,0:"American",British:1,1:"British",Australian:2,2:"Australian",Canadian:3,3:"Canadian",Indian:4,4:"Indian"}),$e=Object.freeze({Plain:0,0:"Plain",Markdown:1,1:"Markdown",Typst:2,2:"Typst"}),E=class Q{static __wrap(n){const t=Object.create(Q.prototype);return t.__wbg_ptr=n,Fn.register(t,t.__wbg_ptr,t),t}static __unwrap(n){return n instanceof Q?n.__destroy_into_raw():0}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Fn.unregister(this),n}free(){const n=this.__destroy_into_raw();a.__wbg_lint_free(n,0)}static from_json(n){const t=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),r=a.lint_from_json(t,p);if(r[2])throw x(r[1]);return Q.__wrap(r[0])}get_problem_text(){let n,t;try{const r=a.lint_get_problem_text(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}lint_kind(){let n,t;try{const r=a.lint_lint_kind(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}lint_kind_pretty(){let n,t;try{const r=a.lint_lint_kind_pretty(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}message(){let n,t;try{const r=a.lint_message(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}message_html(){let n,t;try{const r=a.lint_message_html(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}span(){const n=a.lint_span(this.__wbg_ptr);return on.__wrap(n)}suggestion_count(){return a.lint_suggestion_count(this.__wbg_ptr)>>>0}suggestions(){const n=a.lint_suggestions(this.__wbg_ptr);var t=P(n[0],n[1]);return a.__wbindgen_free(n[0],n[1]*4,4),t}to_json(){let n,t;try{const r=a.lint_to_json(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(E.prototype[Symbol.dispose]=E.prototype.free);var yn=class vn{static __wrap(n){const t=Object.create(vn.prototype);return t.__wbg_ptr=n,Mn.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Mn.unregister(this),n}free(){const n=this.__destroy_into_raw();a.__wbg_linter_free(n,0)}apply_suggestion(n,t,r){let i,l;try{const _=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),y=p;dn(t,E),dn(r,H);const m=a.linter_apply_suggestion(this.__wbg_ptr,_,y,t.__wbg_ptr,r.__wbg_ptr);var o=m[0],c=m[1];if(m[3])throw o=0,c=0,x(m[2]);return i=o,l=c,d(o,c)}finally{a.__wbindgen_free(i,l,1)}}clear_ignored_lints(){a.linter_clear_ignored_lints(this.__wbg_ptr)}clear_words(){a.linter_clear_words(this.__wbg_ptr)}context_hash(n,t){const r=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),i=p;dn(t,E);const l=a.linter_context_hash(this.__wbg_ptr,r,i,t.__wbg_ptr);return BigInt.asUintN(64,l)}export_ignored_lints(){let n,t;try{const r=a.linter_export_ignored_lints(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}export_words(){const n=a.linter_export_words(this.__wbg_ptr);var t=P(n[0],n[1]);return a.__wbindgen_free(n[0],n[1]*4,4),t}generate_stats_file(){let n,t;try{const r=a.linter_generate_stats_file(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}get_dialect(){return a.linter_get_dialect(this.__wbg_ptr)}get_lint_config_as_json(){let n,t;try{const r=a.linter_get_lint_config_as_json(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}get_lint_config_as_object(){return a.linter_get_lint_config_as_object(this.__wbg_ptr)}get_lint_descriptions_as_json(){let n,t;try{const r=a.linter_get_lint_descriptions_as_json(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}get_lint_descriptions_as_object(){return a.linter_get_lint_descriptions_as_object(this.__wbg_ptr)}get_lint_descriptions_html_as_json(){let n,t;try{const r=a.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}get_lint_descriptions_html_as_object(){return a.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr)}get_structured_lint_config_as_json(){let n,t;try{const r=a.linter_get_structured_lint_config_as_json(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}get_structured_lint_config_as_object(){return a.linter_get_structured_lint_config_as_object(this.__wbg_ptr)}ignore_hashes(n){const t=We(n,a.__wbindgen_malloc),r=p;a.linter_ignore_hashes(this.__wbg_ptr,t,r)}ignore_lints(n,t){const r=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),i=p,l=xn(t,a.__wbindgen_malloc),o=p;a.linter_ignore_lints(this.__wbg_ptr,r,i,l,o)}import_ignored_lints(n){const t=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),r=p,i=a.linter_import_ignored_lints(this.__wbg_ptr,t,r);if(i[1])throw x(i[0])}import_stats_file(n){const t=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),r=p,i=a.linter_import_stats_file(this.__wbg_ptr,t,r);if(i[1])throw x(i[0])}import_weirpack(n){const t=Te(n,a.__wbindgen_malloc),r=p,i=a.linter_import_weirpack(this.__wbg_ptr,t,r);if(i[2])throw x(i[1]);return x(i[0])}import_words(n){const t=xn(n,a.__wbindgen_malloc),r=p;a.linter_import_words(this.__wbg_ptr,t,r)}is_likely_english(n){const t=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),r=p;return a.linter_is_likely_english(this.__wbg_ptr,t,r)!==0}isolate_english(n){let t,r;try{const i=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),l=p,o=a.linter_isolate_english(this.__wbg_ptr,i,l);return t=o[0],r=o[1],d(o[0],o[1])}finally{a.__wbindgen_free(t,r,1)}}lint(n,t,r,i,l,o){const c=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),_=p;var y=S(i)?0:h(i,a.__wbindgen_malloc,a.__wbindgen_realloc),m=p;const f=a.linter_lint(this.__wbg_ptr,c,_,t,r,y,m,l,o);var L=P(f[0],f[1]);return a.__wbindgen_free(f[0],f[1]*4,4),L}static new(n){const t=a.linter_new(n);return vn.__wrap(t)}organized_lints(n,t,r,i,l,o){const c=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),_=p;var y=S(i)?0:h(i,a.__wbindgen_malloc,a.__wbindgen_realloc),m=p;const f=a.linter_organized_lints(this.__wbg_ptr,c,_,t,r,y,m,l,o);var L=P(f[0],f[1]);return a.__wbindgen_free(f[0],f[1]*4,4),L}set_lint_config_from_json(n){const t=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),r=p,i=a.linter_set_lint_config_from_json(this.__wbg_ptr,t,r);if(i[1])throw x(i[0])}set_lint_config_from_object(n){const t=a.linter_set_lint_config_from_object(this.__wbg_ptr,n);if(t[1])throw x(t[0])}summarize_stats(n,t){return a.linter_summarize_stats(this.__wbg_ptr,!S(n),S(n)?BigInt(0):n,!S(t),S(t)?BigInt(0):t)}};Symbol.dispose&&(yn.prototype[Symbol.dispose]=yn.prototype.free);var an=class Xn{static __wrap(n){const t=Object.create(Xn.prototype);return t.__wbg_ptr=n,On.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,On.unregister(this),n}free(){const n=this.__destroy_into_raw();a.__wbg_organizedgroup_free(n,0)}get group(){let n,t;try{const r=a.__wbg_get_organizedgroup_group(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}get lints(){const n=a.__wbg_get_organizedgroup_lints(this.__wbg_ptr);var t=P(n[0],n[1]);return a.__wbindgen_free(n[0],n[1]*4,4),t}set group(n){const t=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),r=p;a.__wbg_set_organizedgroup_group(this.__wbg_ptr,t,r)}set lints(n){const t=xn(n,a.__wbindgen_malloc),r=p;a.__wbg_set_organizedgroup_lints(this.__wbg_ptr,t,r)}};Symbol.dispose&&(an.prototype[Symbol.dispose]=an.prototype.free);var on=class nn{static __wrap(n){const t=Object.create(nn.prototype);return t.__wbg_ptr=n,Rn.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Rn.unregister(this),n}free(){const n=this.__destroy_into_raw();a.__wbg_span_free(n,0)}get end(){return a.__wbg_get_span_end(this.__wbg_ptr)>>>0}get start(){return a.__wbg_get_span_start(this.__wbg_ptr)>>>0}set end(n){a.__wbg_set_span_end(this.__wbg_ptr,n)}set start(n){a.__wbg_set_span_start(this.__wbg_ptr,n)}static from_json(n){const t=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),r=a.span_from_json(t,p);if(r[2])throw x(r[1]);return nn.__wrap(r[0])}is_empty(){return a.span_is_empty(this.__wbg_ptr)!==0}len(){return a.span_len(this.__wbg_ptr)>>>0}static new(n,t){const r=a.span_new(n,t);return nn.__wrap(r)}to_json(){let n,t;try{const r=a.span_to_json(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(on.prototype[Symbol.dispose]=on.prototype.free);var H=class kn{static __wrap(n){const t=Object.create(kn.prototype);return t.__wbg_ptr=n,Nn.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Nn.unregister(this),n}free(){const n=this.__destroy_into_raw();a.__wbg_suggestion_free(n,0)}static from_json(n){const t=h(n,a.__wbindgen_malloc,a.__wbindgen_realloc),r=a.suggestion_from_json(t,p);if(r[2])throw x(r[1]);return kn.__wrap(r[0])}get_replacement_text(){let n,t;try{const r=a.suggestion_get_replacement_text(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}kind(){return a.suggestion_kind(this.__wbg_ptr)}to_json(){let n,t;try{const r=a.suggestion_to_json(this.__wbg_ptr);return n=r[0],t=r[1],d(r[0],r[1])}finally{a.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(H.prototype[Symbol.dispose]=H.prototype.free);var xe=Object.freeze({Replace:0,0:"Replace",Remove:1,1:"Remove",InsertAfter:2,2:"InsertAfter"});function je(){return a.get_default_lint_config()}function Se(){let e,n;try{const t=a.get_default_lint_config_as_json();return e=t[0],n=t[1],d(t[0],t[1])}finally{a.__wbindgen_free(e,n,1)}}function Ae(){a.setup()}function Le(e){let n,t;try{const r=h(e,a.__wbindgen_malloc,a.__wbindgen_realloc),i=a.to_title_case(r,p);return n=i[0],t=i[1],d(i[0],i[1])}finally{a.__wbindgen_free(n,t,1)}}function Yn(){return{__proto__:null,"./harper_wasm_bg.js":{__proto__:null,__wbg_Error_30c8987f7c2ed4e2:function(e,n){return Error(d(e,n))},__wbg_String_8564e559799eccda:function(e,n){const t=h(String(n),a.__wbindgen_malloc,a.__wbindgen_realloc),r=p;k().setInt32(e+4,r,!0),k().setInt32(e+0,t,!0)},__wbg___wbindgen_boolean_get_5b446f51afd21013:function(e){const n=e,t=typeof n=="boolean"?n:void 0;return S(t)?16777215:t?1:0},__wbg___wbindgen_debug_string_4687d8d8c2017d52:function(e,n){const t=h($n(n),a.__wbindgen_malloc,a.__wbindgen_realloc),r=p;k().setInt32(e+4,r,!0),k().setInt32(e+0,t,!0)},__wbg___wbindgen_is_function_1f9d30630b8b1d3d:function(e){return typeof e=="function"},__wbg___wbindgen_is_object_3c45d4f2dde4e749:function(e){const n=e;return typeof n=="object"&&n!==null},__wbg___wbindgen_is_string_90b56bc79aad6f6c:function(e){return typeof e=="string"},__wbg___wbindgen_jsval_loose_eq_677f21e468d6b461:function(e,n){return e==n},__wbg___wbindgen_number_get_2e0e7dee9f701a71:function(e,n){const t=n,r=typeof t=="number"?t:void 0;k().setFloat64(e+8,S(r)?0:r,!0),k().setInt32(e+0,!S(r),!0)},__wbg___wbindgen_string_get_0380ccaa2f57f0d9:function(e,n){const t=n,r=typeof t=="string"?t:void 0;var i=S(r)?0:h(r,a.__wbindgen_malloc,a.__wbindgen_realloc),l=p;k().setInt32(e+4,l,!0),k().setInt32(e+0,i,!0)},__wbg___wbindgen_throw_41e9ee4f547fc59a:function(e,n){throw new Error(d(e,n))},__wbg_call_6137034ef55c9d0f:function(){return M(function(e,n){return e.call(n)},arguments)},__wbg_done_b41a1d26cdb37fb6:function(e){return e.done},__wbg_entries_fb6397112b1de25f:function(e){return Object.entries(e)},__wbg_error_757e9472f8410341:function(e,n){let t,r;try{t=e,r=n,console.error(d(e,n))}finally{a.__wbindgen_free(t,r,1)}},__wbg_getRandomValues_973dabfb0ad1769f:function(){return M(function(e,n){globalThis.crypto.getRandomValues(un(e,n))},arguments)},__wbg_getRandomValues_a608c4436c19407a:function(){return M(function(e,n){globalThis.crypto.getRandomValues(un(e,n))},arguments)},__wbg_getTime_f5a55efff2585d5d:function(e){return e.getTime()},__wbg_get_658f6698067d9515:function(){return M(function(e,n){return Reflect.get(e,n)},arguments)},__wbg_get_6c896e0571ddae51:function(e,n){return e[n>>>0]},__wbg_get_unchecked_288889d017702237:function(e,n){return e[n>>>0]},__wbg_instanceof_ArrayBuffer_a99f175873e5d9b8:function(e){let n;try{n=e instanceof ArrayBuffer}catch{n=!1}return n},__wbg_instanceof_Uint8Array_828cef2aaacafc31:function(e){let n;try{n=e instanceof Uint8Array}catch{n=!1}return n},__wbg_iterator_e3c31c892080e444:function(){return Symbol.iterator},__wbg_length_7f3c00c40364105e:function(e){return e.length},__wbg_length_d4bdea10311bd9cf:function(e){return e.length},__wbg_lint_new:function(e){return E.__wrap(e)},__wbg_lint_unwrap:function(e){return E.__unwrap(e)},__wbg_log_1f8cbb01c83d06c2:function(e,n,t,r,i,l,o,c){let _,y;try{_=e,y=n,console.log(d(e,n),d(t,r),d(i,l),d(o,c))}finally{a.__wbindgen_free(_,y,1)}},__wbg_log_a54ca6b45e09078a:function(e,n){let t,r;try{t=e,r=n,console.log(d(e,n))}finally{a.__wbindgen_free(t,r,1)}},__wbg_mark_6b7f03786f5e4d61:function(e,n){performance.mark(d(e,n))},__wbg_measure_0e21b33a1c6e3a29:function(){return M(function(e,n,t,r){let i,l,o,c;try{i=e,l=n,o=t,c=r,performance.measure(d(e,n),d(t,r))}finally{a.__wbindgen_free(i,l,1),a.__wbindgen_free(o,c,1)}},arguments)},__wbg_new_0_72d020f0c63443d4:function(){return new Date},__wbg_new_1dbf7428bba60a42:function(e){return new Uint8Array(e)},__wbg_new_227d7c05414eb861:function(){return new Error},__wbg_new_28744009d011f847:function(){return new Map},__wbg_new_617a8cdb8bb1130e:function(){return new Object},__wbg_new_ee2291f50781bf1d:function(){return new Array},__wbg_next_33784799010f1bbe:function(e){return e.next},__wbg_next_f4aac29c42af995c:function(){return M(function(e){return e.next()},arguments)},__wbg_organizedgroup_new:function(e){return an.__wrap(e)},__wbg_prototypesetcall_bc27214492979395:function(e,n,t){Uint8Array.prototype.set.call(un(e,n),t)},__wbg_set_6ae97e73113c4f0b:function(e,n,t){return e.set(n,t)},__wbg_set_6be42768c690e380:function(e,n,t){e[n]=t},__wbg_set_bea140a88be9b277:function(e,n,t){e[n>>>0]=t},__wbg_stack_3b0d974bbf31e44f:function(e,n){const t=n.stack,r=h(t,a.__wbindgen_malloc,a.__wbindgen_realloc),i=p;k().setInt32(e+4,i,!0),k().setInt32(e+0,r,!0)},__wbg_suggestion_new:function(e){return H.__wrap(e)},__wbg_value_f3c585ee8f5ba40c:function(e){return e.value},__wbindgen_generic_0000000000000001:function(e){return e},__wbindgen_generic_0000000000000002:function(e,n){return d(e,n)},__wbindgen_init_externref_table:function(){const e=a.__wbindgen_externrefs,n=e.grow(4);e.set(0,void 0),e.set(n+0,void 0),e.set(n+1,null),e.set(n+2,!0),e.set(n+3,!1)}}}}var Fn=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>a.__wbg_lint_free(e,1)),Mn=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>a.__wbg_linter_free(e,1)),On=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>a.__wbg_organizedgroup_free(e,1)),Rn=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>a.__wbg_span_free(e,1)),Nn=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>a.__wbg_suggestion_free(e,1));function Zn(e){const n=a.__externref_table_alloc();return a.__wbindgen_externrefs.set(n,e),n}function dn(e,n){if(!(e instanceof n))throw new Error(`expected instance of ${n.name}`)}function $n(e){const n=typeof e;if(n=="number"||n=="boolean"||e==null)return`${e}`;if(n=="string")return`"${e}"`;if(n=="symbol"){const i=e.description;return i==null?"Symbol":`Symbol(${i})`}if(n=="function"){const i=e.name;return typeof i=="string"&&i.length>0?`Function(${i})`:"Function"}if(Array.isArray(e)){const i=e.length;let l="[";i>0&&(l+=$n(e[0]));for(let o=1;o<i;o++)l+=", "+$n(e[o]);return l+="]",l}const t=/\[object ([^\]]+)\]/.exec(toString.call(e));let r;if(t&&t.length>1)r=t[1];else return toString.call(e);if(r=="Object")try{return"Object("+JSON.stringify(e)+")"}catch{return"Object"}return e instanceof Error?`${e.name}: ${e.message}
${e.stack}`:r}function P(e,n){e=e>>>0;const t=k(),r=[];for(let i=e;i<e+4*n;i+=4)r.push(a.__wbindgen_externrefs.get(t.getUint32(i,!0)));return a.__externref_drop_slice(e,n),r}function un(e,n){return e=e>>>0,N().subarray(e/1,e/1+n)}var C=null;function ze(){return(C===null||C.byteLength===0)&&(C=new BigUint64Array(a.memory.buffer)),C}var W=null;function k(){return(W===null||W.buffer.detached===!0||W.buffer.detached===void 0&&W.buffer!==a.memory.buffer)&&(W=new DataView(a.memory.buffer)),W}function d(e,n){return Fe(e>>>0,n)}var I=null;function N(){return(I===null||I.byteLength===0)&&(I=new Uint8Array(a.memory.buffer)),I}function M(e,n){try{return e.apply(this,n)}catch(t){const r=Zn(t);a.__wbindgen_exn_store(r)}}function S(e){return e==null}function We(e,n){const t=n(e.length*8,8)>>>0;return ze().set(e,t/8),p=e.length,t}function Te(e,n){const t=n(e.length*1,1)>>>0;return N().set(e,t/1),p=e.length,t}function xn(e,n){const t=n(e.length*4,4)>>>0;for(let r=0;r<e.length;r++){const i=Zn(e[r]);k().setUint32(t+4*r,i,!0)}return p=e.length,t}function h(e,n,t){if(t===void 0){const c=G.encode(e),_=n(c.length,1)>>>0;return N().subarray(_,_+c.length).set(c),p=c.length,_}let r=e.length,i=n(r,1)>>>0;const l=N();let o=0;for(;o<r;o++){const c=e.charCodeAt(o);if(c>127)break;l[i+o]=c}if(o!==r){o!==0&&(e=e.slice(o)),i=t(i,r,r=o+e.length*3,1)>>>0;const c=N().subarray(i+o,i+r),_=G.encodeInto(e,c);o+=_.written,i=t(i,r,o,1)>>>0}return p=o,i}function x(e){const n=a.__wbindgen_externrefs.get(e);return a.__externref_table_dealloc(e),n}var en=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});en.decode();var Ee=2146435072,pn=0;function Fe(e,n){return pn+=n,pn>=Ee&&(en=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),en.decode(),pn=n),en.decode(N().subarray(e,e+n))}var G=new TextEncoder;"encodeInto"in G||(G.encodeInto=function(e,n){const t=G.encode(e);return n.set(t),{read:e.length,written:t.length}});var p=0,a;function Qn(e,n){return a=e.exports,C=null,W=null,I=null,a.__wbindgen_start(),a}async function Me(e,n){if(typeof Response=="function"&&e instanceof Response){if(!e.ok)throw new Error(`failed to fetch Wasm: ${e.status} ${e.statusText} fetching '${e.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(e,n)}catch(i){if(t(e.type)&&e.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",i);else throw i}const r=await e.arrayBuffer();return await WebAssembly.instantiate(r,n)}else{const r=await WebAssembly.instantiate(e,n);return r instanceof WebAssembly.Instance?{instance:r,module:e}:r}function t(r){switch(r){case"basic":case"cors":case"default":return!0}return!1}}function Oe(e){if(a!==void 0)return a;e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module:e}=e:console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const n=Yn();return e instanceof WebAssembly.Module||(e=new WebAssembly.Module(e)),Qn(new WebAssembly.Instance(e,n))}async function Re(e){if(a!==void 0)return a;e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module_or_path:e}=e:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),e===void 0&&(e=new URL);const n=Yn();(typeof e=="string"||typeof Request=="function"&&e instanceof Request||typeof URL=="function"&&e instanceof URL)&&(e=fetch(e));const{instance:t,module:r}=await Me(await e,n);return Qn(t)}var Sn=class tn extends Promise{#e;#n;constructor(n){super(t=>{t()}),this.#e=n}static from(n){return new tn(t=>{t(n())})}static resolve(n){return new tn(t=>{t(n)})}static reject(n){return new tn((t,r)=>{r(n)})}then(n,t){return this.#n??=new Promise(this.#e),this.#n.then(n,t)}catch(n){return this.#n??=new Promise(this.#e),this.#n.catch(n)}finally(n){return this.#n??=new Promise(this.#e),this.#n.finally(n)}},Ne=(e,n,t,r)=>{if(t==="length"||t==="prototype"||t==="arguments"||t==="caller")return;const i=Object.getOwnPropertyDescriptor(e,t),l=Object.getOwnPropertyDescriptor(n,t);!De(i,l)&&r||Object.defineProperty(e,t,l)},De=function(e,n){return e===void 0||e.configurable||e.writable===n.writable&&e.enumerable===n.enumerable&&e.configurable===n.configurable&&(e.writable||e.value===n.value)},Ve=(e,n)=>{const t=Object.getPrototypeOf(n);t!==Object.getPrototypeOf(e)&&Object.setPrototypeOf(e,t)},Ue=(e,n)=>`/* Wrapped ${e}*/
${n}`,Ce=Object.getOwnPropertyDescriptor(Function.prototype,"toString"),Ie=Object.getOwnPropertyDescriptor(Function.prototype.toString,"name"),qe=(e,n,t)=>{const r=t===""?"":`with ${t.trim()}() `,i=Ue.bind(null,r,n.toString());Object.defineProperty(i,"name",Ie),Object.defineProperty(e,"toString",{...Ce,value:i})};function Be(e,n,{ignoreNonConfigurable:t=!1}={}){const{name:r}=e;for(const i of Reflect.ownKeys(n))Ne(e,n,i,t);return Ve(e,n),qe(e,n,r),e}var Pe=new WeakMap;function Dn(e,{cacheKey:n=([r])=>r,cache:t=new Map}={}){const r=new Map,i=function(...l){const o=n(l);if(r.has(o))return r.get(o);const c=(async()=>{try{if(t&&await t.has(o))return await t.get(o);const _=await e.apply(this,l);try{return _}finally{t&&await t.set(o,_)}}finally{r.delete(o)}})();return r.set(o,c),c};return Be(i,e,{ignoreNonConfigurable:!0}),Pe.set(i,t),i}function Ge(e){return e.includes("harper_wasm_slim")?"slim":"full"}function Je(e){return e==="slim"?le:ve}function He(e,n){return n==="slim"?e:e.includes("harper_wasm_bg.wasm")?e.replace("harper_wasm_bg.wasm","harper_wasm_slim_bg.wasm"):null}function Vn(e){return typeof process<"u"&&e.startsWith("file://")?import("./__vite-browser-external-9wXp6ZBx.js").then(n=>new Promise((t,r)=>{n.readFile(new URL(e).pathname,(i,l)=>{i&&r(i),t(l)})})):e}async function Un(e,n){const t=Je(n),r=He(e,n);if(r!=null)try{await Kn({module_or_path:Vn(r)})}catch(i){if(n==="slim")throw i}return await t.default({module_or_path:Vn(e)}),t}var Ke={full:Dn(e=>Un(e,"full")),slim:Dn(e=>Un(e,"slim"))};function ne(e,n){return Ke[n](e)}var ee=class{url="";glueFlavor="full";inner=null;static create(e,n){const t=new Xe;return t.url=e,t.glueFlavor=n??Ge(typeof e=="string"?e:e.href),t.inner=Sn.from(()=>ne(typeof t.url=="string"?t.url:t.url.href,t.glueFlavor)),t}async getDefaultLintConfigAsJSON(){return(await this.inner).get_default_lint_config_as_json()}async getDefaultLintConfig(){return(await this.inner).get_default_lint_config()}async toTitleCase(e){return(await this.inner).to_title_case(e)}async setup(){(await this.inner).setup()}},Xe=class extends ee{async createLinter(e){return(await this.getBinaryModule()).Linter.new(e??Bn.American)}async getBinaryModule(){return await Sn.from(()=>ne(typeof this.url=="string"?this.url:this.url.href,this.glueFlavor))}};function Ye(e){switch(e){case"plaintext":return D.Plain;case"typst":return D.Typst;case"markdown":case void 0:return D.Markdown;default:return console.warn(`Unknown Harper language '${String(e)}'; using markdown.`),D.Markdown}}function Cn(e,n){return[e,Ye(n?.language),n?.forceAllHeadings??!1,n?.regex_mask,n?.dedup??!0,n?.isolateEnglish??!1]}var Ze=class{binary;inner;disposed=!1;constructor(e){this.binary=e.binary,this.binary.setup(),this.inner=this.createInner(e.dialect)}createInner(e){return Sn.from(async()=>(await this.binary.setup(),this.binary.createLinter(e)))}async setup(){await this.lint("",{language:"plaintext"});const e=await this.exportIgnoredLints();await this.importIgnoredLints(e)}async lint(e,n){return(await this.inner).lint(...Cn(e,n))}async organizedLints(e,n){const t=(await this.inner).organized_lints(...Cn(e,n)),r={};for(const i of t)r[i.group]=i.lints,i.free();return r}async applySuggestion(e,n,t){return(await this.inner).apply_suggestion(e,n,t)}async isLikelyEnglish(e){return(await this.inner).is_likely_english(e)}async isolateEnglish(e){return(await this.inner).isolate_english(e)}async getLintConfig(){return(await this.inner).get_lint_config_as_object()}async getDefaultLintConfigAsJSON(){return await this.binary.getDefaultLintConfigAsJSON()}async getDefaultLintConfig(){return await this.binary.getDefaultLintConfig()}async getStructuredLintConfig(){return(await this.inner).get_structured_lint_config_as_object()}async getStructuredLintConfigJSON(){return(await this.inner).get_structured_lint_config_as_json()}async setLintConfig(e){(await this.inner).set_lint_config_from_object(e)}async getLintConfigAsJSON(){return(await this.inner).get_lint_config_as_json()}async setLintConfigWithJSON(e){(await this.inner).set_lint_config_from_json(e)}async toTitleCase(e){return await this.binary.toTitleCase(e)}async getLintDescriptions(){return(await this.inner).get_lint_descriptions_as_object()}async getLintDescriptionsAsJSON(){return(await this.inner).get_lint_descriptions_as_json()}async getLintDescriptionsHTML(){return(await this.inner).get_lint_descriptions_html_as_object()}async getLintDescriptionsHTMLAsJSON(){return(await this.inner).get_lint_descriptions_html_as_json()}async ignoreLint(e,n){return await this.ignoreLints(e,[n])}async ignoreLints(e,n){(await this.inner).ignore_lints(e,n)}async ignoreLintHash(e){(await this.inner).ignore_hashes(new BigUint64Array([e]))}async exportIgnoredLints(){return(await this.inner).export_ignored_lints()}async importIgnoredLints(e){(await this.inner).import_ignored_lints(e)}async contextHash(e,n){return(await this.inner).context_hash(e,n)}async clearIgnoredLints(){(await this.inner).clear_ignored_lints()}async clearWords(){return(await this.inner).clear_words()}async importWords(e){return(await this.inner).import_words(e)}async exportWords(){return(await this.inner).export_words()}async getDialect(){return(await this.inner).get_dialect()}async setDialect(e){const n=await this.inner;return n.get_dialect()!==e&&(n.free(),this.inner=this.createInner(e)),Promise.resolve()}async summarizeStats(e,n){return(await this.inner).summarize_stats(e,n)}async generateStatsFile(){return(await this.inner).generate_stats_file()}async importStatsFile(e){return(await this.inner).import_stats_file(e)}async loadWeirpackFromBlob(e){const n=new Uint8Array(await e.arrayBuffer());return this.loadWeirpackFromBytes(n)}async loadWeirpackFromBytes(e){const n=await this.inner,t=e instanceof Uint8Array?e:Uint8Array.from(e);return n.import_weirpack(t)}async dispose(){this.disposed||(this.disposed=!0,(await this.inner).free())}},Qe=`// \\0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
// ../../harper-wasm/pkg/harper_wasm_slim.js
var harper_wasm_slim_exports = /* @__PURE__ */ __exportAll({
	Dialect: () => Dialect$1,
	Language: () => Language$1,
	Lint: () => Lint$1,
	Linter: () => Linter$1,
	OrganizedGroup: () => OrganizedGroup$1,
	Span: () => Span$1,
	Suggestion: () => Suggestion$1,
	SuggestionKind: () => SuggestionKind$1,
	default: () => __wbg_init$1,
	get_default_lint_config: () => get_default_lint_config$1,
	get_default_lint_config_as_json: () => get_default_lint_config_as_json$1,
	initSync: () => initSync$1,
	setup: () => setup$1,
	to_title_case: () => to_title_case$1
});
/**
* Specifies an English Dialect, often used for linting.
* @enum {0 | 1 | 2 | 3 | 4}
*/
const Dialect$1 = Object.freeze({
	American: 0,
	"0": "American",
	British: 1,
	"1": "British",
	Australian: 2,
	"2": "Australian",
	Canadian: 3,
	"3": "Canadian",
	Indian: 4,
	"4": "Indian"
});
/**
* @enum {0 | 1 | 2}
*/
const Language$1 = Object.freeze({
	Plain: 0,
	"0": "Plain",
	Markdown: 1,
	"1": "Markdown",
	Typst: 2,
	"2": "Typst"
});
/**
* An error found in provided text.
*
* May include zero or more suggestions that may fix the problematic text.
*/
var Lint$1 = class Lint$1 {
	static __wrap(ptr) {
		const obj = Object.create(Lint$1.prototype);
		obj.__wbg_ptr = ptr;
		LintFinalization$1.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	static __unwrap(jsValue) {
		if (!(jsValue instanceof Lint$1)) return 0;
		return jsValue.__destroy_into_raw();
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		LintFinalization$1.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm$1.__wbg_lint_free(ptr, 0);
	}
	/**
	* @param {string} json
	* @returns {Lint}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.lint_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0$1(ret[1]);
		return Lint$1.__wrap(ret[0]);
	}
	/**
	* Get the content of the source material pointed to by [\`Self::span\`]
	* @returns {string}
	*/
	get_problem_text() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_get_problem_text(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a string representing the general category of the lint.
	* @returns {string}
	*/
	lint_kind() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_lint_kind(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a string representing the general category of the lint.
	* @returns {string}
	*/
	lint_kind_pretty() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_lint_kind_pretty(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a description of the error.
	* @returns {string}
	*/
	message() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_message(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a description of the error as HTML.
	* @returns {string}
	*/
	message_html() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_message_html(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get the location of the problematic text.
	* @returns {Span}
	*/
	span() {
		const ret = wasm$1.lint_span(this.__wbg_ptr);
		return Span$1.__wrap(ret);
	}
	/**
	* Equivalent to calling \`.length\` on the result of \`suggestions()\`.
	* @returns {number}
	*/
	suggestion_count() {
		return wasm$1.lint_suggestion_count(this.__wbg_ptr) >>> 0;
	}
	/**
	* Get an array of any suggestions that may resolve the issue.
	* @returns {Suggestion[]}
	*/
	suggestions() {
		const ret = wasm$1.lint_suggestions(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
		wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Lint$1.prototype[Symbol.dispose] = Lint$1.prototype.free;
var Linter$1 = class Linter$1 {
	static __wrap(ptr) {
		const obj = Object.create(Linter$1.prototype);
		obj.__wbg_ptr = ptr;
		LinterFinalization$1.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		LinterFinalization$1.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm$1.__wbg_linter_free(ptr, 0);
	}
	/**
	* Apply a suggestion from a given lint.
	* This action will be logged to the Linter's statistics.
	* @param {string} source_text
	* @param {Lint} lint
	* @param {Suggestion} suggestion
	* @returns {string}
	*/
	apply_suggestion(source_text, lint, suggestion) {
		let deferred3_0;
		let deferred3_1;
		try {
			const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
			const len0 = WASM_VECTOR_LEN$1;
			_assertClass$1(lint, Lint$1);
			_assertClass$1(suggestion, Suggestion$1);
			const ret = wasm$1.linter_apply_suggestion(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr, suggestion.__wbg_ptr);
			var ptr2 = ret[0];
			var len2 = ret[1];
			if (ret[3]) {
				ptr2 = 0;
				len2 = 0;
				throw takeFromExternrefTable0$1(ret[2]);
			}
			deferred3_0 = ptr2;
			deferred3_1 = len2;
			return getStringFromWasm0$1(ptr2, len2);
		} finally {
			wasm$1.__wbindgen_free(deferred3_0, deferred3_1, 1);
		}
	}
	clear_ignored_lints() {
		wasm$1.linter_clear_ignored_lints(this.__wbg_ptr);
	}
	/**
	* Clear the user dictionary.
	*/
	clear_words() {
		wasm$1.linter_clear_words(this.__wbg_ptr);
	}
	/**
	* Compute the context hash of a given lint.
	* @param {string} source_text
	* @param {Lint} lint
	* @returns {bigint}
	*/
	context_hash(source_text, lint) {
		const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		_assertClass$1(lint, Lint$1);
		const ret = wasm$1.linter_context_hash(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr);
		return BigInt.asUintN(64, ret);
	}
	/**
	* Export the linter's ignored lints as a privacy-respecting JSON list of hashes.
	* @returns {string}
	*/
	export_ignored_lints() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_export_ignored_lints(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Export words from the dictionary.
	* Note: this will only return words previously added by [\`Self::import_words\`].
	* @returns {string[]}
	*/
	export_words() {
		const ret = wasm$1.linter_export_words(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
		wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @returns {string}
	*/
	generate_stats_file() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_generate_stats_file(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get the dialect this struct was constructed for.
	* @returns {Dialect}
	*/
	get_dialect() {
		return wasm$1.linter_get_dialect(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	get_lint_config_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_get_lint_config_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {any}
	*/
	get_lint_config_as_object() {
		return wasm$1.linter_get_lint_config_as_object(this.__wbg_ptr);
	}
	/**
	* Get a JSON map containing the descriptions of all the linting rules, formatted as Markdown.
	* @returns {string}
	*/
	get_lint_descriptions_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_get_lint_descriptions_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a Record containing the descriptions of all the linting rules, formatted as Markdown.
	* @returns {any}
	*/
	get_lint_descriptions_as_object() {
		return wasm$1.linter_get_lint_descriptions_as_object(this.__wbg_ptr);
	}
	/**
	* Get a JSON map containing the descriptions of all the linting rules, formatted as HTML.
	* @returns {string}
	*/
	get_lint_descriptions_html_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a Record containing the descriptions of all the linting rules, formatted as HTML.
	* @returns {any}
	*/
	get_lint_descriptions_html_as_object() {
		return wasm$1.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	get_structured_lint_config_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_get_structured_lint_config_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {any}
	*/
	get_structured_lint_config_as_object() {
		return wasm$1.linter_get_structured_lint_config_as_object(this.__wbg_ptr);
	}
	/**
	* Add a specific context hash to the ignored lints list.
	* @param {BigUint64Array} hashes
	*/
	ignore_hashes(hashes) {
		const ptr0 = passArray64ToWasm0$1(hashes, wasm$1.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN$1;
		wasm$1.linter_ignore_hashes(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* @param {string} source_text
	* @param {Lint[]} lints
	*/
	ignore_lints(source_text, lints) {
		const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ptr1 = passArrayJsValueToWasm0$1(lints, wasm$1.__wbindgen_malloc);
		const len1 = WASM_VECTOR_LEN$1;
		wasm$1.linter_ignore_lints(this.__wbg_ptr, ptr0, len0, ptr1, len1);
	}
	/**
	* Import into the linter's ignored lints from a privacy-respecting JSON list of hashes.
	* @param {string} json
	*/
	import_ignored_lints(json) {
		const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_import_ignored_lints(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0$1(ret[0]);
	}
	/**
	* @param {string} file
	*/
	import_stats_file(file) {
		const ptr0 = passStringToWasm0$1(file, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_import_stats_file(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0$1(ret[0]);
	}
	/**
	* Load a Weirpack from raw bytes, merging its rules into the current linter.
	* Returns test failures if any are found, and does not import in that case.
	* @param {Uint8Array} bytes
	* @returns {any}
	*/
	import_weirpack(bytes) {
		const ptr0 = passArray8ToWasm0$1(bytes, wasm$1.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_import_weirpack(this.__wbg_ptr, ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0$1(ret[1]);
		return takeFromExternrefTable0$1(ret[0]);
	}
	/**
	* Import words into the dictionary.
	* @param {string[]} additional_words
	*/
	import_words(additional_words) {
		const ptr0 = passArrayJsValueToWasm0$1(additional_words, wasm$1.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN$1;
		wasm$1.linter_import_words(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* Helper method to quickly check if a plain string is likely intended to be English
	* @param {string} text
	* @returns {boolean}
	*/
	is_likely_english(text) {
		const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		return wasm$1.linter_is_likely_english(this.__wbg_ptr, ptr0, len0) !== 0;
	}
	/**
	* Helper method to remove non-English text from a plain English document.
	* @param {string} text
	* @returns {string}
	*/
	isolate_english(text) {
		let deferred2_0;
		let deferred2_1;
		try {
			const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
			const len0 = WASM_VECTOR_LEN$1;
			const ret = wasm$1.linter_isolate_english(this.__wbg_ptr, ptr0, len0);
			deferred2_0 = ret[0];
			deferred2_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred2_0, deferred2_1, 1);
		}
	}
	/**
	* Perform the configured linting on the provided text.
	*
	* If the provided regex mask cannot be parsed, this method will return an empty array.
	* @param {string} text
	* @param {Language} language
	* @param {boolean} all_headings
	* @param {string | null | undefined} regex_mask
	* @param {boolean} dedup
	* @param {boolean} isolate_english
	* @returns {Lint[]}
	*/
	lint(text, language, all_headings, regex_mask, dedup, isolate_english) {
		const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		var ptr1 = isLikeNone$1(regex_mask) ? 0 : passStringToWasm0$1(regex_mask, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_lint(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
		var v3 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
		wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v3;
	}
	/**
	* Construct a new \`Linter\`.
	* Note that this can mean constructing the curated dictionary, which is the most expensive operation
	* in Harper.
	* @param {Dialect} dialect
	* @returns {Linter}
	*/
	static new(dialect) {
		const ret = wasm$1.linter_new(dialect);
		return Linter$1.__wrap(ret);
	}
	/**
	* @param {string} text
	* @param {Language} language
	* @param {boolean} all_headings
	* @param {string | null | undefined} regex_mask
	* @param {boolean} dedup
	* @param {boolean} isolate_english
	* @returns {OrganizedGroup[]}
	*/
	organized_lints(text, language, all_headings, regex_mask, dedup, isolate_english) {
		const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		var ptr1 = isLikeNone$1(regex_mask) ? 0 : passStringToWasm0$1(regex_mask, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_organized_lints(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
		var v3 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
		wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v3;
	}
	/**
	* @param {string} json
	*/
	set_lint_config_from_json(json) {
		const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_set_lint_config_from_json(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0$1(ret[0]);
	}
	/**
	* @param {any} object
	*/
	set_lint_config_from_object(object) {
		const ret = wasm$1.linter_set_lint_config_from_object(this.__wbg_ptr, object);
		if (ret[1]) throw takeFromExternrefTable0$1(ret[0]);
	}
	/**
	* @param {bigint | null} [start_time]
	* @param {bigint | null} [end_time]
	* @returns {any}
	*/
	summarize_stats(start_time, end_time) {
		return wasm$1.linter_summarize_stats(this.__wbg_ptr, !isLikeNone$1(start_time), isLikeNone$1(start_time) ? BigInt(0) : start_time, !isLikeNone$1(end_time), isLikeNone$1(end_time) ? BigInt(0) : end_time);
	}
};
if (Symbol.dispose) Linter$1.prototype[Symbol.dispose] = Linter$1.prototype.free;
/**
* Used exclusively for [\`Linter::organized_lints\`]
*/
var OrganizedGroup$1 = class OrganizedGroup$1 {
	static __wrap(ptr) {
		const obj = Object.create(OrganizedGroup$1.prototype);
		obj.__wbg_ptr = ptr;
		OrganizedGroupFinalization$1.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		OrganizedGroupFinalization$1.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm$1.__wbg_organizedgroup_free(ptr, 0);
	}
	/**
	* @returns {string}
	*/
	get group() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.__wbg_get_organizedgroup_group(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {Lint[]}
	*/
	get lints() {
		const ret = wasm$1.__wbg_get_organizedgroup_lints(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
		wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @param {string} arg0
	*/
	set group(arg0) {
		const ptr0 = passStringToWasm0$1(arg0, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		wasm$1.__wbg_set_organizedgroup_group(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* @param {Lint[]} arg0
	*/
	set lints(arg0) {
		const ptr0 = passArrayJsValueToWasm0$1(arg0, wasm$1.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN$1;
		wasm$1.__wbg_set_organizedgroup_lints(this.__wbg_ptr, ptr0, len0);
	}
};
if (Symbol.dispose) OrganizedGroup$1.prototype[Symbol.dispose] = OrganizedGroup$1.prototype.free;
/**
* A struct that represents two character indices in a string: a start and an end.
*/
var Span$1 = class Span$1 {
	static __wrap(ptr) {
		const obj = Object.create(Span$1.prototype);
		obj.__wbg_ptr = ptr;
		SpanFinalization$1.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		SpanFinalization$1.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm$1.__wbg_span_free(ptr, 0);
	}
	/**
	* @returns {number}
	*/
	get end() {
		return wasm$1.__wbg_get_span_end(this.__wbg_ptr) >>> 0;
	}
	/**
	* @returns {number}
	*/
	get start() {
		return wasm$1.__wbg_get_span_start(this.__wbg_ptr) >>> 0;
	}
	/**
	* @param {number} arg0
	*/
	set end(arg0) {
		wasm$1.__wbg_set_span_end(this.__wbg_ptr, arg0);
	}
	/**
	* @param {number} arg0
	*/
	set start(arg0) {
		wasm$1.__wbg_set_span_start(this.__wbg_ptr, arg0);
	}
	/**
	* @param {string} json
	* @returns {Span}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.span_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0$1(ret[1]);
		return Span$1.__wrap(ret[0]);
	}
	/**
	* @returns {boolean}
	*/
	is_empty() {
		return wasm$1.span_is_empty(this.__wbg_ptr) !== 0;
	}
	/**
	* @returns {number}
	*/
	len() {
		return wasm$1.span_len(this.__wbg_ptr) >>> 0;
	}
	/**
	* @param {number} start
	* @param {number} end
	* @returns {Span}
	*/
	static new(start, end) {
		const ret = wasm$1.span_new(start, end);
		return Span$1.__wrap(ret);
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.span_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Span$1.prototype[Symbol.dispose] = Span$1.prototype.free;
/**
* A suggestion to fix a Lint.
*/
var Suggestion$1 = class Suggestion$1 {
	static __wrap(ptr) {
		const obj = Object.create(Suggestion$1.prototype);
		obj.__wbg_ptr = ptr;
		SuggestionFinalization$1.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		SuggestionFinalization$1.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm$1.__wbg_suggestion_free(ptr, 0);
	}
	/**
	* @param {string} json
	* @returns {Suggestion}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.suggestion_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0$1(ret[1]);
		return Suggestion$1.__wrap(ret[0]);
	}
	/**
	* Get the text that is going to replace the problematic section.
	* If [\`Self::kind\`] is \`SuggestionKind::Remove\`, this will return an empty
	* string.
	* @returns {string}
	*/
	get_replacement_text() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.suggestion_get_replacement_text(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {SuggestionKind}
	*/
	kind() {
		return wasm$1.suggestion_kind(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.suggestion_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Suggestion$1.prototype[Symbol.dispose] = Suggestion$1.prototype.free;
/**
* Tags the variant of suggestion.
* @enum {0 | 1 | 2}
*/
const SuggestionKind$1 = Object.freeze({
	/**
	* Replace the problematic text.
	*/
	Replace: 0,
	"0": "Replace",
	/**
	* Remove the problematic text.
	*/
	Remove: 1,
	"1": "Remove",
	/**
	* Insert additional text after the error.
	*/
	InsertAfter: 2,
	"2": "InsertAfter"
});
/**
* @returns {any}
*/
function get_default_lint_config$1() {
	return wasm$1.get_default_lint_config();
}
/**
* @returns {string}
*/
function get_default_lint_config_as_json$1() {
	let deferred1_0;
	let deferred1_1;
	try {
		const ret = wasm$1.get_default_lint_config_as_json();
		deferred1_0 = ret[0];
		deferred1_1 = ret[1];
		return getStringFromWasm0$1(ret[0], ret[1]);
	} finally {
		wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
	}
}
/**
* Set up the WebAssembly module's logging.
*/
function setup$1() {
	wasm$1.setup();
}
/**
* @param {string} text
* @returns {string}
*/
function to_title_case$1(text) {
	let deferred2_0;
	let deferred2_1;
	try {
		const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.to_title_case(ptr0, len0);
		deferred2_0 = ret[0];
		deferred2_1 = ret[1];
		return getStringFromWasm0$1(ret[0], ret[1]);
	} finally {
		wasm$1.__wbindgen_free(deferred2_0, deferred2_1, 1);
	}
}
function __wbg_get_imports$1() {
	return {
		__proto__: null,
		"./harper_wasm_slim_bg.js": {
			__proto__: null,
			__wbg_Error_30c8987f7c2ed4e2: function(arg0, arg1) {
				return Error(getStringFromWasm0$1(arg0, arg1));
			},
			__wbg_String_8564e559799eccda: function(arg0, arg1) {
				const ptr1 = passStringToWasm0$1(String(arg1), wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN$1;
				getDataViewMemory0$1().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0$1().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_boolean_get_5b446f51afd21013: function(arg0) {
				const v = arg0;
				const ret = typeof v === "boolean" ? v : void 0;
				return isLikeNone$1(ret) ? 16777215 : ret ? 1 : 0;
			},
			__wbg___wbindgen_debug_string_4687d8d8c2017d52: function(arg0, arg1) {
				const ptr1 = passStringToWasm0$1(debugString$1(arg1), wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN$1;
				getDataViewMemory0$1().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0$1().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(arg0) {
				return typeof arg0 === "function";
			},
			__wbg___wbindgen_is_object_3c45d4f2dde4e749: function(arg0) {
				const val = arg0;
				return typeof val === "object" && val !== null;
			},
			__wbg___wbindgen_is_string_90b56bc79aad6f6c: function(arg0) {
				return typeof arg0 === "string";
			},
			__wbg___wbindgen_jsval_loose_eq_677f21e468d6b461: function(arg0, arg1) {
				return arg0 == arg1;
			},
			__wbg___wbindgen_number_get_2e0e7dee9f701a71: function(arg0, arg1) {
				const obj = arg1;
				const ret = typeof obj === "number" ? obj : void 0;
				getDataViewMemory0$1().setFloat64(arg0 + 8, isLikeNone$1(ret) ? 0 : ret, true);
				getDataViewMemory0$1().setInt32(arg0 + 0, !isLikeNone$1(ret), true);
			},
			__wbg___wbindgen_string_get_0380ccaa2f57f0d9: function(arg0, arg1) {
				const obj = arg1;
				const ret = typeof obj === "string" ? obj : void 0;
				var ptr1 = isLikeNone$1(ret) ? 0 : passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
				var len1 = WASM_VECTOR_LEN$1;
				getDataViewMemory0$1().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0$1().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {
				throw new Error(getStringFromWasm0$1(arg0, arg1));
			},
			__wbg_call_6137034ef55c9d0f: function() {
				return handleError$1(function(arg0, arg1) {
					return arg0.call(arg1);
				}, arguments);
			},
			__wbg_done_b41a1d26cdb37fb6: function(arg0) {
				return arg0.done;
			},
			__wbg_entries_fb6397112b1de25f: function(arg0) {
				return Object.entries(arg0);
			},
			__wbg_error_757e9472f8410341: function(arg0, arg1) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.error(getStringFromWasm0$1(arg0, arg1));
				} finally {
					wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_getRandomValues_973dabfb0ad1769f: function() {
				return handleError$1(function(arg0, arg1) {
					globalThis.crypto.getRandomValues(getArrayU8FromWasm0$1(arg0, arg1));
				}, arguments);
			},
			__wbg_getRandomValues_a608c4436c19407a: function() {
				return handleError$1(function(arg0, arg1) {
					globalThis.crypto.getRandomValues(getArrayU8FromWasm0$1(arg0, arg1));
				}, arguments);
			},
			__wbg_getTime_f5a55efff2585d5d: function(arg0) {
				return arg0.getTime();
			},
			__wbg_get_658f6698067d9515: function() {
				return handleError$1(function(arg0, arg1) {
					return Reflect.get(arg0, arg1);
				}, arguments);
			},
			__wbg_get_6c896e0571ddae51: function(arg0, arg1) {
				return arg0[arg1 >>> 0];
			},
			__wbg_get_unchecked_288889d017702237: function(arg0, arg1) {
				return arg0[arg1 >>> 0];
			},
			__wbg_instanceof_ArrayBuffer_a99f175873e5d9b8: function(arg0) {
				let result;
				try {
					result = arg0 instanceof ArrayBuffer;
				} catch (_) {
					result = false;
				}
				return result;
			},
			__wbg_instanceof_Uint8Array_828cef2aaacafc31: function(arg0) {
				let result;
				try {
					result = arg0 instanceof Uint8Array;
				} catch (_) {
					result = false;
				}
				return result;
			},
			__wbg_iterator_e3c31c892080e444: function() {
				return Symbol.iterator;
			},
			__wbg_length_7f3c00c40364105e: function(arg0) {
				return arg0.length;
			},
			__wbg_length_d4bdea10311bd9cf: function(arg0) {
				return arg0.length;
			},
			__wbg_lint_new: function(arg0) {
				return Lint$1.__wrap(arg0);
			},
			__wbg_lint_unwrap: function(arg0) {
				return Lint$1.__unwrap(arg0);
			},
			__wbg_log_1f8cbb01c83d06c2: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.log(getStringFromWasm0$1(arg0, arg1), getStringFromWasm0$1(arg2, arg3), getStringFromWasm0$1(arg4, arg5), getStringFromWasm0$1(arg6, arg7));
				} finally {
					wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_log_a54ca6b45e09078a: function(arg0, arg1) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.log(getStringFromWasm0$1(arg0, arg1));
				} finally {
					wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_mark_6b7f03786f5e4d61: function(arg0, arg1) {
				performance.mark(getStringFromWasm0$1(arg0, arg1));
			},
			__wbg_measure_0e21b33a1c6e3a29: function() {
				return handleError$1(function(arg0, arg1, arg2, arg3) {
					let deferred0_0;
					let deferred0_1;
					let deferred1_0;
					let deferred1_1;
					try {
						deferred0_0 = arg0;
						deferred0_1 = arg1;
						deferred1_0 = arg2;
						deferred1_1 = arg3;
						performance.measure(getStringFromWasm0$1(arg0, arg1), getStringFromWasm0$1(arg2, arg3));
					} finally {
						wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
						wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
					}
				}, arguments);
			},
			__wbg_new_0_72d020f0c63443d4: function() {
				return /* @__PURE__ */ new Date();
			},
			__wbg_new_1dbf7428bba60a42: function(arg0) {
				return new Uint8Array(arg0);
			},
			__wbg_new_227d7c05414eb861: function() {
				return /* @__PURE__ */ new Error();
			},
			__wbg_new_28744009d011f847: function() {
				return /* @__PURE__ */ new Map();
			},
			__wbg_new_617a8cdb8bb1130e: function() {
				return /* @__PURE__ */ new Object();
			},
			__wbg_new_ee2291f50781bf1d: function() {
				return new Array();
			},
			__wbg_next_33784799010f1bbe: function(arg0) {
				return arg0.next;
			},
			__wbg_next_f4aac29c42af995c: function() {
				return handleError$1(function(arg0) {
					return arg0.next();
				}, arguments);
			},
			__wbg_organizedgroup_new: function(arg0) {
				return OrganizedGroup$1.__wrap(arg0);
			},
			__wbg_prototypesetcall_bc27214492979395: function(arg0, arg1, arg2) {
				Uint8Array.prototype.set.call(getArrayU8FromWasm0$1(arg0, arg1), arg2);
			},
			__wbg_set_6ae97e73113c4f0b: function(arg0, arg1, arg2) {
				return arg0.set(arg1, arg2);
			},
			__wbg_set_6be42768c690e380: function(arg0, arg1, arg2) {
				arg0[arg1] = arg2;
			},
			__wbg_set_bea140a88be9b277: function(arg0, arg1, arg2) {
				arg0[arg1 >>> 0] = arg2;
			},
			__wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {
				const ret = arg1.stack;
				const ptr1 = passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN$1;
				getDataViewMemory0$1().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0$1().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg_suggestion_new: function(arg0) {
				return Suggestion$1.__wrap(arg0);
			},
			__wbg_value_f3c585ee8f5ba40c: function(arg0) {
				return arg0.value;
			},
			__wbindgen_generic_0000000000000001: function(arg0) {
				return arg0;
			},
			__wbindgen_generic_0000000000000002: function(arg0, arg1) {
				return getStringFromWasm0$1(arg0, arg1);
			},
			__wbindgen_init_externref_table: function() {
				const table = wasm$1.__wbindgen_externrefs;
				const offset = table.grow(4);
				table.set(0, void 0);
				table.set(offset + 0, void 0);
				table.set(offset + 1, null);
				table.set(offset + 2, true);
				table.set(offset + 3, false);
			}
		}
	};
}
const LintFinalization$1 = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm$1.__wbg_lint_free(ptr, 1));
const LinterFinalization$1 = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm$1.__wbg_linter_free(ptr, 1));
const OrganizedGroupFinalization$1 = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm$1.__wbg_organizedgroup_free(ptr, 1));
const SpanFinalization$1 = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm$1.__wbg_span_free(ptr, 1));
const SuggestionFinalization$1 = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm$1.__wbg_suggestion_free(ptr, 1));
function addToExternrefTable0$1(obj) {
	const idx = wasm$1.__externref_table_alloc();
	wasm$1.__wbindgen_externrefs.set(idx, obj);
	return idx;
}
function _assertClass$1(instance, klass) {
	if (!(instance instanceof klass)) throw new Error(\`expected instance of \${klass.name}\`);
}
function debugString$1(val) {
	const type = typeof val;
	if (type == "number" || type == "boolean" || val == null) return \`\${val}\`;
	if (type == "string") return \`"\${val}"\`;
	if (type == "symbol") {
		const description = val.description;
		if (description == null) return "Symbol";
		else return \`Symbol(\${description})\`;
	}
	if (type == "function") {
		const name = val.name;
		if (typeof name == "string" && name.length > 0) return \`Function(\${name})\`;
		else return "Function";
	}
	if (Array.isArray(val)) {
		const length = val.length;
		let debug = "[";
		if (length > 0) debug += debugString$1(val[0]);
		for (let i = 1; i < length; i++) debug += ", " + debugString$1(val[i]);
		debug += "]";
		return debug;
	}
	const builtInMatches = /\\[object ([^\\]]+)\\]/.exec(toString.call(val));
	let className;
	if (builtInMatches && builtInMatches.length > 1) className = builtInMatches[1];
	else return toString.call(val);
	if (className == "Object") try {
		return "Object(" + JSON.stringify(val) + ")";
	} catch (_) {
		return "Object";
	}
	if (val instanceof Error) return \`\${val.name}: \${val.message}\\n\${val.stack}\`;
	return className;
}
function getArrayJsValueFromWasm0$1(ptr, len) {
	ptr = ptr >>> 0;
	const mem = getDataViewMemory0$1();
	const result = [];
	for (let i = ptr; i < ptr + 4 * len; i += 4) result.push(wasm$1.__wbindgen_externrefs.get(mem.getUint32(i, true)));
	wasm$1.__externref_drop_slice(ptr, len);
	return result;
}
function getArrayU8FromWasm0$1(ptr, len) {
	ptr = ptr >>> 0;
	return getUint8ArrayMemory0$1().subarray(ptr / 1, ptr / 1 + len);
}
let cachedBigUint64ArrayMemory0$1 = null;
function getBigUint64ArrayMemory0$1() {
	if (cachedBigUint64ArrayMemory0$1 === null || cachedBigUint64ArrayMemory0$1.byteLength === 0) cachedBigUint64ArrayMemory0$1 = new BigUint64Array(wasm$1.memory.buffer);
	return cachedBigUint64ArrayMemory0$1;
}
let cachedDataViewMemory0$1 = null;
function getDataViewMemory0$1() {
	if (cachedDataViewMemory0$1 === null || cachedDataViewMemory0$1.buffer.detached === true || cachedDataViewMemory0$1.buffer.detached === void 0 && cachedDataViewMemory0$1.buffer !== wasm$1.memory.buffer) cachedDataViewMemory0$1 = new DataView(wasm$1.memory.buffer);
	return cachedDataViewMemory0$1;
}
function getStringFromWasm0$1(ptr, len) {
	return decodeText$1(ptr >>> 0, len);
}
let cachedUint8ArrayMemory0$1 = null;
function getUint8ArrayMemory0$1() {
	if (cachedUint8ArrayMemory0$1 === null || cachedUint8ArrayMemory0$1.byteLength === 0) cachedUint8ArrayMemory0$1 = new Uint8Array(wasm$1.memory.buffer);
	return cachedUint8ArrayMemory0$1;
}
function handleError$1(f, args) {
	try {
		return f.apply(this, args);
	} catch (e) {
		const idx = addToExternrefTable0$1(e);
		wasm$1.__wbindgen_exn_store(idx);
	}
}
function isLikeNone$1(x) {
	return x === void 0 || x === null;
}
function passArray64ToWasm0$1(arg, malloc) {
	const ptr = malloc(arg.length * 8, 8) >>> 0;
	getBigUint64ArrayMemory0$1().set(arg, ptr / 8);
	WASM_VECTOR_LEN$1 = arg.length;
	return ptr;
}
function passArray8ToWasm0$1(arg, malloc) {
	const ptr = malloc(arg.length * 1, 1) >>> 0;
	getUint8ArrayMemory0$1().set(arg, ptr / 1);
	WASM_VECTOR_LEN$1 = arg.length;
	return ptr;
}
function passArrayJsValueToWasm0$1(array, malloc) {
	const ptr = malloc(array.length * 4, 4) >>> 0;
	for (let i = 0; i < array.length; i++) {
		const add = addToExternrefTable0$1(array[i]);
		getDataViewMemory0$1().setUint32(ptr + 4 * i, add, true);
	}
	WASM_VECTOR_LEN$1 = array.length;
	return ptr;
}
function passStringToWasm0$1(arg, malloc, realloc) {
	if (realloc === void 0) {
		const buf = cachedTextEncoder$1.encode(arg);
		const ptr = malloc(buf.length, 1) >>> 0;
		getUint8ArrayMemory0$1().subarray(ptr, ptr + buf.length).set(buf);
		WASM_VECTOR_LEN$1 = buf.length;
		return ptr;
	}
	let len = arg.length;
	let ptr = malloc(len, 1) >>> 0;
	const mem = getUint8ArrayMemory0$1();
	let offset = 0;
	for (; offset < len; offset++) {
		const code = arg.charCodeAt(offset);
		if (code > 127) break;
		mem[ptr + offset] = code;
	}
	if (offset !== len) {
		if (offset !== 0) arg = arg.slice(offset);
		ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
		const view = getUint8ArrayMemory0$1().subarray(ptr + offset, ptr + len);
		const ret = cachedTextEncoder$1.encodeInto(arg, view);
		offset += ret.written;
		ptr = realloc(ptr, len, offset, 1) >>> 0;
	}
	WASM_VECTOR_LEN$1 = offset;
	return ptr;
}
function takeFromExternrefTable0$1(idx) {
	const value = wasm$1.__wbindgen_externrefs.get(idx);
	wasm$1.__externref_table_dealloc(idx);
	return value;
}
let cachedTextDecoder$1 = new TextDecoder("utf-8", {
	ignoreBOM: true,
	fatal: true
});
cachedTextDecoder$1.decode();
const MAX_SAFARI_DECODE_BYTES$1 = 2146435072;
let numBytesDecoded$1 = 0;
function decodeText$1(ptr, len) {
	numBytesDecoded$1 += len;
	if (numBytesDecoded$1 >= MAX_SAFARI_DECODE_BYTES$1) {
		cachedTextDecoder$1 = new TextDecoder("utf-8", {
			ignoreBOM: true,
			fatal: true
		});
		cachedTextDecoder$1.decode();
		numBytesDecoded$1 = len;
	}
	return cachedTextDecoder$1.decode(getUint8ArrayMemory0$1().subarray(ptr, ptr + len));
}
const cachedTextEncoder$1 = new TextEncoder();
if (!("encodeInto" in cachedTextEncoder$1)) cachedTextEncoder$1.encodeInto = function(arg, view) {
	const buf = cachedTextEncoder$1.encode(arg);
	view.set(buf);
	return {
		read: arg.length,
		written: buf.length
	};
};
let WASM_VECTOR_LEN$1 = 0;
let wasm$1;
function __wbg_finalize_init$1(instance, module) {
	wasm$1 = instance.exports;
	cachedBigUint64ArrayMemory0$1 = null;
	cachedDataViewMemory0$1 = null;
	cachedUint8ArrayMemory0$1 = null;
	wasm$1.__wbindgen_start();
	return wasm$1;
}
async function __wbg_load$1(module, imports) {
	if (typeof Response === "function" && module instanceof Response) {
		if (!module.ok) throw new Error(\`failed to fetch Wasm: \${module.status} \${module.statusText} fetching '\${module.url}'\`);
		if (typeof WebAssembly.instantiateStreaming === "function") try {
			return await WebAssembly.instantiateStreaming(module, imports);
		} catch (e) {
			if (expectedResponseType(module.type) && module.headers.get("Content-Type") !== "application/wasm") console.warn("\`WebAssembly.instantiateStreaming\` failed because your server does not serve Wasm with \`application/wasm\` MIME type. Falling back to \`WebAssembly.instantiate\` which is slower. Original error:\\n", e);
			else throw e;
		}
		const bytes = await module.arrayBuffer();
		return await WebAssembly.instantiate(bytes, imports);
	} else {
		const instance = await WebAssembly.instantiate(module, imports);
		if (instance instanceof WebAssembly.Instance) return {
			instance,
			module
		};
		else return instance;
	}
	function expectedResponseType(type) {
		switch (type) {
			case "basic":
			case "cors":
			case "default": return true;
		}
		return false;
	}
}
function initSync$1(module) {
	if (wasm$1 !== void 0) return wasm$1;
	if (module !== void 0) {
		if (Object.getPrototypeOf(module) === Object.prototype) ({module} = module);
		else console.warn("using deprecated parameters for \`initSync()\`; pass a single object instead");
	}
	const imports = __wbg_get_imports$1();
	if (!(module instanceof WebAssembly.Module)) module = new WebAssembly.Module(module);
	return __wbg_finalize_init$1(new WebAssembly.Instance(module, imports), module);
}
async function __wbg_init$1(module_or_path) {
	if (wasm$1 !== void 0) return wasm$1;
	if (module_or_path !== void 0) {
		if (Object.getPrototypeOf(module_or_path) === Object.prototype) ({module_or_path} = module_or_path);
		else console.warn("using deprecated parameters for the initialization function; pass a single object instead");
	}
	if (module_or_path === void 0) module_or_path = new URL();
	const imports = __wbg_get_imports$1();
	if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) module_or_path = fetch(module_or_path);
	const { instance, module } = await __wbg_load$1(await module_or_path, imports);
	return __wbg_finalize_init$1(instance, module);
}
// ../../harper-wasm/pkg/harper_wasm.js
var harper_wasm_exports = /* @__PURE__ */ __exportAll({
	Dialect: () => Dialect,
	Language: () => Language,
	Lint: () => Lint,
	Linter: () => Linter,
	OrganizedGroup: () => OrganizedGroup,
	Span: () => Span,
	Suggestion: () => Suggestion,
	SuggestionKind: () => SuggestionKind,
	default: () => __wbg_init,
	get_default_lint_config: () => get_default_lint_config,
	get_default_lint_config_as_json: () => get_default_lint_config_as_json,
	initSync: () => initSync,
	setup: () => setup,
	to_title_case: () => to_title_case
});
/**
* Specifies an English Dialect, often used for linting.
* @enum {0 | 1 | 2 | 3 | 4}
*/
const Dialect = Object.freeze({
	American: 0,
	"0": "American",
	British: 1,
	"1": "British",
	Australian: 2,
	"2": "Australian",
	Canadian: 3,
	"3": "Canadian",
	Indian: 4,
	"4": "Indian"
});
/**
* @enum {0 | 1 | 2}
*/
const Language = Object.freeze({
	Plain: 0,
	"0": "Plain",
	Markdown: 1,
	"1": "Markdown",
	Typst: 2,
	"2": "Typst"
});
/**
* An error found in provided text.
*
* May include zero or more suggestions that may fix the problematic text.
*/
var Lint = class Lint {
	static __wrap(ptr) {
		const obj = Object.create(Lint.prototype);
		obj.__wbg_ptr = ptr;
		LintFinalization.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	static __unwrap(jsValue) {
		if (!(jsValue instanceof Lint)) return 0;
		return jsValue.__destroy_into_raw();
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		LintFinalization.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm.__wbg_lint_free(ptr, 0);
	}
	/**
	* @param {string} json
	* @returns {Lint}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.lint_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return Lint.__wrap(ret[0]);
	}
	/**
	* Get the content of the source material pointed to by [\`Self::span\`]
	* @returns {string}
	*/
	get_problem_text() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_get_problem_text(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a string representing the general category of the lint.
	* @returns {string}
	*/
	lint_kind() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_lint_kind(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a string representing the general category of the lint.
	* @returns {string}
	*/
	lint_kind_pretty() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_lint_kind_pretty(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a description of the error.
	* @returns {string}
	*/
	message() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_message(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a description of the error as HTML.
	* @returns {string}
	*/
	message_html() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_message_html(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get the location of the problematic text.
	* @returns {Span}
	*/
	span() {
		const ret = wasm.lint_span(this.__wbg_ptr);
		return Span.__wrap(ret);
	}
	/**
	* Equivalent to calling \`.length\` on the result of \`suggestions()\`.
	* @returns {number}
	*/
	suggestion_count() {
		return wasm.lint_suggestion_count(this.__wbg_ptr) >>> 0;
	}
	/**
	* Get an array of any suggestions that may resolve the issue.
	* @returns {Suggestion[]}
	*/
	suggestions() {
		const ret = wasm.lint_suggestions(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
		wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Lint.prototype[Symbol.dispose] = Lint.prototype.free;
var Linter = class Linter {
	static __wrap(ptr) {
		const obj = Object.create(Linter.prototype);
		obj.__wbg_ptr = ptr;
		LinterFinalization.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		LinterFinalization.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm.__wbg_linter_free(ptr, 0);
	}
	/**
	* Apply a suggestion from a given lint.
	* This action will be logged to the Linter's statistics.
	* @param {string} source_text
	* @param {Lint} lint
	* @param {Suggestion} suggestion
	* @returns {string}
	*/
	apply_suggestion(source_text, lint, suggestion) {
		let deferred3_0;
		let deferred3_1;
		try {
			const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
			const len0 = WASM_VECTOR_LEN;
			_assertClass(lint, Lint);
			_assertClass(suggestion, Suggestion);
			const ret = wasm.linter_apply_suggestion(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr, suggestion.__wbg_ptr);
			var ptr2 = ret[0];
			var len2 = ret[1];
			if (ret[3]) {
				ptr2 = 0;
				len2 = 0;
				throw takeFromExternrefTable0(ret[2]);
			}
			deferred3_0 = ptr2;
			deferred3_1 = len2;
			return getStringFromWasm0(ptr2, len2);
		} finally {
			wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
		}
	}
	clear_ignored_lints() {
		wasm.linter_clear_ignored_lints(this.__wbg_ptr);
	}
	/**
	* Clear the user dictionary.
	*/
	clear_words() {
		wasm.linter_clear_words(this.__wbg_ptr);
	}
	/**
	* Compute the context hash of a given lint.
	* @param {string} source_text
	* @param {Lint} lint
	* @returns {bigint}
	*/
	context_hash(source_text, lint) {
		const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		_assertClass(lint, Lint);
		const ret = wasm.linter_context_hash(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr);
		return BigInt.asUintN(64, ret);
	}
	/**
	* Export the linter's ignored lints as a privacy-respecting JSON list of hashes.
	* @returns {string}
	*/
	export_ignored_lints() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_export_ignored_lints(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Export words from the dictionary.
	* Note: this will only return words previously added by [\`Self::import_words\`].
	* @returns {string[]}
	*/
	export_words() {
		const ret = wasm.linter_export_words(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
		wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @returns {string}
	*/
	generate_stats_file() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_generate_stats_file(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get the dialect this struct was constructed for.
	* @returns {Dialect}
	*/
	get_dialect() {
		return wasm.linter_get_dialect(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	get_lint_config_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_get_lint_config_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {any}
	*/
	get_lint_config_as_object() {
		return wasm.linter_get_lint_config_as_object(this.__wbg_ptr);
	}
	/**
	* Get a JSON map containing the descriptions of all the linting rules, formatted as Markdown.
	* @returns {string}
	*/
	get_lint_descriptions_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_get_lint_descriptions_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a Record containing the descriptions of all the linting rules, formatted as Markdown.
	* @returns {any}
	*/
	get_lint_descriptions_as_object() {
		return wasm.linter_get_lint_descriptions_as_object(this.__wbg_ptr);
	}
	/**
	* Get a JSON map containing the descriptions of all the linting rules, formatted as HTML.
	* @returns {string}
	*/
	get_lint_descriptions_html_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a Record containing the descriptions of all the linting rules, formatted as HTML.
	* @returns {any}
	*/
	get_lint_descriptions_html_as_object() {
		return wasm.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	get_structured_lint_config_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_get_structured_lint_config_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {any}
	*/
	get_structured_lint_config_as_object() {
		return wasm.linter_get_structured_lint_config_as_object(this.__wbg_ptr);
	}
	/**
	* Add a specific context hash to the ignored lints list.
	* @param {BigUint64Array} hashes
	*/
	ignore_hashes(hashes) {
		const ptr0 = passArray64ToWasm0(hashes, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		wasm.linter_ignore_hashes(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* @param {string} source_text
	* @param {Lint[]} lints
	*/
	ignore_lints(source_text, lints) {
		const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ptr1 = passArrayJsValueToWasm0(lints, wasm.__wbindgen_malloc);
		const len1 = WASM_VECTOR_LEN;
		wasm.linter_ignore_lints(this.__wbg_ptr, ptr0, len0, ptr1, len1);
	}
	/**
	* Import into the linter's ignored lints from a privacy-respecting JSON list of hashes.
	* @param {string} json
	*/
	import_ignored_lints(json) {
		const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.linter_import_ignored_lints(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {string} file
	*/
	import_stats_file(file) {
		const ptr0 = passStringToWasm0(file, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.linter_import_stats_file(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0(ret[0]);
	}
	/**
	* Load a Weirpack from raw bytes, merging its rules into the current linter.
	* Returns test failures if any are found, and does not import in that case.
	* @param {Uint8Array} bytes
	* @returns {any}
	*/
	import_weirpack(bytes) {
		const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.linter_import_weirpack(this.__wbg_ptr, ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* Import words into the dictionary.
	* @param {string[]} additional_words
	*/
	import_words(additional_words) {
		const ptr0 = passArrayJsValueToWasm0(additional_words, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		wasm.linter_import_words(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* Helper method to quickly check if a plain string is likely intended to be English
	* @param {string} text
	* @returns {boolean}
	*/
	is_likely_english(text) {
		const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		return wasm.linter_is_likely_english(this.__wbg_ptr, ptr0, len0) !== 0;
	}
	/**
	* Helper method to remove non-English text from a plain English document.
	* @param {string} text
	* @returns {string}
	*/
	isolate_english(text) {
		let deferred2_0;
		let deferred2_1;
		try {
			const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
			const len0 = WASM_VECTOR_LEN;
			const ret = wasm.linter_isolate_english(this.__wbg_ptr, ptr0, len0);
			deferred2_0 = ret[0];
			deferred2_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
		}
	}
	/**
	* Perform the configured linting on the provided text.
	*
	* If the provided regex mask cannot be parsed, this method will return an empty array.
	* @param {string} text
	* @param {Language} language
	* @param {boolean} all_headings
	* @param {string | null | undefined} regex_mask
	* @param {boolean} dedup
	* @param {boolean} isolate_english
	* @returns {Lint[]}
	*/
	lint(text, language, all_headings, regex_mask, dedup, isolate_english) {
		const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		var ptr1 = isLikeNone(regex_mask) ? 0 : passStringToWasm0(regex_mask, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN;
		const ret = wasm.linter_lint(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
		var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
		wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v3;
	}
	/**
	* Construct a new \`Linter\`.
	* Note that this can mean constructing the curated dictionary, which is the most expensive operation
	* in Harper.
	* @param {Dialect} dialect
	* @returns {Linter}
	*/
	static new(dialect) {
		const ret = wasm.linter_new(dialect);
		return Linter.__wrap(ret);
	}
	/**
	* @param {string} text
	* @param {Language} language
	* @param {boolean} all_headings
	* @param {string | null | undefined} regex_mask
	* @param {boolean} dedup
	* @param {boolean} isolate_english
	* @returns {OrganizedGroup[]}
	*/
	organized_lints(text, language, all_headings, regex_mask, dedup, isolate_english) {
		const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		var ptr1 = isLikeNone(regex_mask) ? 0 : passStringToWasm0(regex_mask, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN;
		const ret = wasm.linter_organized_lints(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
		var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
		wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v3;
	}
	/**
	* @param {string} json
	*/
	set_lint_config_from_json(json) {
		const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.linter_set_lint_config_from_json(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {any} object
	*/
	set_lint_config_from_object(object) {
		const ret = wasm.linter_set_lint_config_from_object(this.__wbg_ptr, object);
		if (ret[1]) throw takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {bigint | null} [start_time]
	* @param {bigint | null} [end_time]
	* @returns {any}
	*/
	summarize_stats(start_time, end_time) {
		return wasm.linter_summarize_stats(this.__wbg_ptr, !isLikeNone(start_time), isLikeNone(start_time) ? BigInt(0) : start_time, !isLikeNone(end_time), isLikeNone(end_time) ? BigInt(0) : end_time);
	}
};
if (Symbol.dispose) Linter.prototype[Symbol.dispose] = Linter.prototype.free;
/**
* Used exclusively for [\`Linter::organized_lints\`]
*/
var OrganizedGroup = class OrganizedGroup {
	static __wrap(ptr) {
		const obj = Object.create(OrganizedGroup.prototype);
		obj.__wbg_ptr = ptr;
		OrganizedGroupFinalization.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		OrganizedGroupFinalization.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm.__wbg_organizedgroup_free(ptr, 0);
	}
	/**
	* @returns {string}
	*/
	get group() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.__wbg_get_organizedgroup_group(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {Lint[]}
	*/
	get lints() {
		const ret = wasm.__wbg_get_organizedgroup_lints(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
		wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @param {string} arg0
	*/
	set group(arg0) {
		const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		wasm.__wbg_set_organizedgroup_group(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* @param {Lint[]} arg0
	*/
	set lints(arg0) {
		const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		wasm.__wbg_set_organizedgroup_lints(this.__wbg_ptr, ptr0, len0);
	}
};
if (Symbol.dispose) OrganizedGroup.prototype[Symbol.dispose] = OrganizedGroup.prototype.free;
/**
* A struct that represents two character indices in a string: a start and an end.
*/
var Span = class Span {
	static __wrap(ptr) {
		const obj = Object.create(Span.prototype);
		obj.__wbg_ptr = ptr;
		SpanFinalization.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		SpanFinalization.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm.__wbg_span_free(ptr, 0);
	}
	/**
	* @returns {number}
	*/
	get end() {
		return wasm.__wbg_get_span_end(this.__wbg_ptr) >>> 0;
	}
	/**
	* @returns {number}
	*/
	get start() {
		return wasm.__wbg_get_span_start(this.__wbg_ptr) >>> 0;
	}
	/**
	* @param {number} arg0
	*/
	set end(arg0) {
		wasm.__wbg_set_span_end(this.__wbg_ptr, arg0);
	}
	/**
	* @param {number} arg0
	*/
	set start(arg0) {
		wasm.__wbg_set_span_start(this.__wbg_ptr, arg0);
	}
	/**
	* @param {string} json
	* @returns {Span}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.span_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return Span.__wrap(ret[0]);
	}
	/**
	* @returns {boolean}
	*/
	is_empty() {
		return wasm.span_is_empty(this.__wbg_ptr) !== 0;
	}
	/**
	* @returns {number}
	*/
	len() {
		return wasm.span_len(this.__wbg_ptr) >>> 0;
	}
	/**
	* @param {number} start
	* @param {number} end
	* @returns {Span}
	*/
	static new(start, end) {
		const ret = wasm.span_new(start, end);
		return Span.__wrap(ret);
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.span_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Span.prototype[Symbol.dispose] = Span.prototype.free;
/**
* A suggestion to fix a Lint.
*/
var Suggestion = class Suggestion {
	static __wrap(ptr) {
		const obj = Object.create(Suggestion.prototype);
		obj.__wbg_ptr = ptr;
		SuggestionFinalization.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		SuggestionFinalization.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm.__wbg_suggestion_free(ptr, 0);
	}
	/**
	* @param {string} json
	* @returns {Suggestion}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.suggestion_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return Suggestion.__wrap(ret[0]);
	}
	/**
	* Get the text that is going to replace the problematic section.
	* If [\`Self::kind\`] is \`SuggestionKind::Remove\`, this will return an empty
	* string.
	* @returns {string}
	*/
	get_replacement_text() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.suggestion_get_replacement_text(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {SuggestionKind}
	*/
	kind() {
		return wasm.suggestion_kind(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.suggestion_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Suggestion.prototype[Symbol.dispose] = Suggestion.prototype.free;
/**
* Tags the variant of suggestion.
* @enum {0 | 1 | 2}
*/
const SuggestionKind = Object.freeze({
	/**
	* Replace the problematic text.
	*/
	Replace: 0,
	"0": "Replace",
	/**
	* Remove the problematic text.
	*/
	Remove: 1,
	"1": "Remove",
	/**
	* Insert additional text after the error.
	*/
	InsertAfter: 2,
	"2": "InsertAfter"
});
/**
* @returns {any}
*/
function get_default_lint_config() {
	return wasm.get_default_lint_config();
}
/**
* @returns {string}
*/
function get_default_lint_config_as_json() {
	let deferred1_0;
	let deferred1_1;
	try {
		const ret = wasm.get_default_lint_config_as_json();
		deferred1_0 = ret[0];
		deferred1_1 = ret[1];
		return getStringFromWasm0(ret[0], ret[1]);
	} finally {
		wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
	}
}
/**
* Set up the WebAssembly module's logging.
*/
function setup() {
	wasm.setup();
}
/**
* @param {string} text
* @returns {string}
*/
function to_title_case(text) {
	let deferred2_0;
	let deferred2_1;
	try {
		const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.to_title_case(ptr0, len0);
		deferred2_0 = ret[0];
		deferred2_1 = ret[1];
		return getStringFromWasm0(ret[0], ret[1]);
	} finally {
		wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
	}
}
function __wbg_get_imports() {
	return {
		__proto__: null,
		"./harper_wasm_bg.js": {
			__proto__: null,
			__wbg_Error_30c8987f7c2ed4e2: function(arg0, arg1) {
				return Error(getStringFromWasm0(arg0, arg1));
			},
			__wbg_String_8564e559799eccda: function(arg0, arg1) {
				const ptr1 = passStringToWasm0(String(arg1), wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN;
				getDataViewMemory0().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_boolean_get_5b446f51afd21013: function(arg0) {
				const v = arg0;
				const ret = typeof v === "boolean" ? v : void 0;
				return isLikeNone(ret) ? 16777215 : ret ? 1 : 0;
			},
			__wbg___wbindgen_debug_string_4687d8d8c2017d52: function(arg0, arg1) {
				const ptr1 = passStringToWasm0(debugString(arg1), wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN;
				getDataViewMemory0().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(arg0) {
				return typeof arg0 === "function";
			},
			__wbg___wbindgen_is_object_3c45d4f2dde4e749: function(arg0) {
				const val = arg0;
				return typeof val === "object" && val !== null;
			},
			__wbg___wbindgen_is_string_90b56bc79aad6f6c: function(arg0) {
				return typeof arg0 === "string";
			},
			__wbg___wbindgen_jsval_loose_eq_677f21e468d6b461: function(arg0, arg1) {
				return arg0 == arg1;
			},
			__wbg___wbindgen_number_get_2e0e7dee9f701a71: function(arg0, arg1) {
				const obj = arg1;
				const ret = typeof obj === "number" ? obj : void 0;
				getDataViewMemory0().setFloat64(arg0 + 8, isLikeNone(ret) ? 0 : ret, true);
				getDataViewMemory0().setInt32(arg0 + 0, !isLikeNone(ret), true);
			},
			__wbg___wbindgen_string_get_0380ccaa2f57f0d9: function(arg0, arg1) {
				const obj = arg1;
				const ret = typeof obj === "string" ? obj : void 0;
				var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
				var len1 = WASM_VECTOR_LEN;
				getDataViewMemory0().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {
				throw new Error(getStringFromWasm0(arg0, arg1));
			},
			__wbg_call_6137034ef55c9d0f: function() {
				return handleError(function(arg0, arg1) {
					return arg0.call(arg1);
				}, arguments);
			},
			__wbg_done_b41a1d26cdb37fb6: function(arg0) {
				return arg0.done;
			},
			__wbg_entries_fb6397112b1de25f: function(arg0) {
				return Object.entries(arg0);
			},
			__wbg_error_757e9472f8410341: function(arg0, arg1) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.error(getStringFromWasm0(arg0, arg1));
				} finally {
					wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_getRandomValues_973dabfb0ad1769f: function() {
				return handleError(function(arg0, arg1) {
					globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
				}, arguments);
			},
			__wbg_getRandomValues_a608c4436c19407a: function() {
				return handleError(function(arg0, arg1) {
					globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
				}, arguments);
			},
			__wbg_getTime_f5a55efff2585d5d: function(arg0) {
				return arg0.getTime();
			},
			__wbg_get_658f6698067d9515: function() {
				return handleError(function(arg0, arg1) {
					return Reflect.get(arg0, arg1);
				}, arguments);
			},
			__wbg_get_6c896e0571ddae51: function(arg0, arg1) {
				return arg0[arg1 >>> 0];
			},
			__wbg_get_unchecked_288889d017702237: function(arg0, arg1) {
				return arg0[arg1 >>> 0];
			},
			__wbg_instanceof_ArrayBuffer_a99f175873e5d9b8: function(arg0) {
				let result;
				try {
					result = arg0 instanceof ArrayBuffer;
				} catch (_) {
					result = false;
				}
				return result;
			},
			__wbg_instanceof_Uint8Array_828cef2aaacafc31: function(arg0) {
				let result;
				try {
					result = arg0 instanceof Uint8Array;
				} catch (_) {
					result = false;
				}
				return result;
			},
			__wbg_iterator_e3c31c892080e444: function() {
				return Symbol.iterator;
			},
			__wbg_length_7f3c00c40364105e: function(arg0) {
				return arg0.length;
			},
			__wbg_length_d4bdea10311bd9cf: function(arg0) {
				return arg0.length;
			},
			__wbg_lint_new: function(arg0) {
				return Lint.__wrap(arg0);
			},
			__wbg_lint_unwrap: function(arg0) {
				return Lint.__unwrap(arg0);
			},
			__wbg_log_1f8cbb01c83d06c2: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.log(getStringFromWasm0(arg0, arg1), getStringFromWasm0(arg2, arg3), getStringFromWasm0(arg4, arg5), getStringFromWasm0(arg6, arg7));
				} finally {
					wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_log_a54ca6b45e09078a: function(arg0, arg1) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.log(getStringFromWasm0(arg0, arg1));
				} finally {
					wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_mark_6b7f03786f5e4d61: function(arg0, arg1) {
				performance.mark(getStringFromWasm0(arg0, arg1));
			},
			__wbg_measure_0e21b33a1c6e3a29: function() {
				return handleError(function(arg0, arg1, arg2, arg3) {
					let deferred0_0;
					let deferred0_1;
					let deferred1_0;
					let deferred1_1;
					try {
						deferred0_0 = arg0;
						deferred0_1 = arg1;
						deferred1_0 = arg2;
						deferred1_1 = arg3;
						performance.measure(getStringFromWasm0(arg0, arg1), getStringFromWasm0(arg2, arg3));
					} finally {
						wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
						wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
					}
				}, arguments);
			},
			__wbg_new_0_72d020f0c63443d4: function() {
				return /* @__PURE__ */ new Date();
			},
			__wbg_new_1dbf7428bba60a42: function(arg0) {
				return new Uint8Array(arg0);
			},
			__wbg_new_227d7c05414eb861: function() {
				return /* @__PURE__ */ new Error();
			},
			__wbg_new_28744009d011f847: function() {
				return /* @__PURE__ */ new Map();
			},
			__wbg_new_617a8cdb8bb1130e: function() {
				return /* @__PURE__ */ new Object();
			},
			__wbg_new_ee2291f50781bf1d: function() {
				return new Array();
			},
			__wbg_next_33784799010f1bbe: function(arg0) {
				return arg0.next;
			},
			__wbg_next_f4aac29c42af995c: function() {
				return handleError(function(arg0) {
					return arg0.next();
				}, arguments);
			},
			__wbg_organizedgroup_new: function(arg0) {
				return OrganizedGroup.__wrap(arg0);
			},
			__wbg_prototypesetcall_bc27214492979395: function(arg0, arg1, arg2) {
				Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
			},
			__wbg_set_6ae97e73113c4f0b: function(arg0, arg1, arg2) {
				return arg0.set(arg1, arg2);
			},
			__wbg_set_6be42768c690e380: function(arg0, arg1, arg2) {
				arg0[arg1] = arg2;
			},
			__wbg_set_bea140a88be9b277: function(arg0, arg1, arg2) {
				arg0[arg1 >>> 0] = arg2;
			},
			__wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {
				const ret = arg1.stack;
				const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN;
				getDataViewMemory0().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg_suggestion_new: function(arg0) {
				return Suggestion.__wrap(arg0);
			},
			__wbg_value_f3c585ee8f5ba40c: function(arg0) {
				return arg0.value;
			},
			__wbindgen_generic_0000000000000001: function(arg0) {
				return arg0;
			},
			__wbindgen_generic_0000000000000002: function(arg0, arg1) {
				return getStringFromWasm0(arg0, arg1);
			},
			__wbindgen_init_externref_table: function() {
				const table = wasm.__wbindgen_externrefs;
				const offset = table.grow(4);
				table.set(0, void 0);
				table.set(offset + 0, void 0);
				table.set(offset + 1, null);
				table.set(offset + 2, true);
				table.set(offset + 3, false);
			}
		}
	};
}
const LintFinalization = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm.__wbg_lint_free(ptr, 1));
const LinterFinalization = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm.__wbg_linter_free(ptr, 1));
const OrganizedGroupFinalization = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm.__wbg_organizedgroup_free(ptr, 1));
const SpanFinalization = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm.__wbg_span_free(ptr, 1));
const SuggestionFinalization = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm.__wbg_suggestion_free(ptr, 1));
function addToExternrefTable0(obj) {
	const idx = wasm.__externref_table_alloc();
	wasm.__wbindgen_externrefs.set(idx, obj);
	return idx;
}
function _assertClass(instance, klass) {
	if (!(instance instanceof klass)) throw new Error(\`expected instance of \${klass.name}\`);
}
function debugString(val) {
	const type = typeof val;
	if (type == "number" || type == "boolean" || val == null) return \`\${val}\`;
	if (type == "string") return \`"\${val}"\`;
	if (type == "symbol") {
		const description = val.description;
		if (description == null) return "Symbol";
		else return \`Symbol(\${description})\`;
	}
	if (type == "function") {
		const name = val.name;
		if (typeof name == "string" && name.length > 0) return \`Function(\${name})\`;
		else return "Function";
	}
	if (Array.isArray(val)) {
		const length = val.length;
		let debug = "[";
		if (length > 0) debug += debugString(val[0]);
		for (let i = 1; i < length; i++) debug += ", " + debugString(val[i]);
		debug += "]";
		return debug;
	}
	const builtInMatches = /\\[object ([^\\]]+)\\]/.exec(toString.call(val));
	let className;
	if (builtInMatches && builtInMatches.length > 1) className = builtInMatches[1];
	else return toString.call(val);
	if (className == "Object") try {
		return "Object(" + JSON.stringify(val) + ")";
	} catch (_) {
		return "Object";
	}
	if (val instanceof Error) return \`\${val.name}: \${val.message}\\n\${val.stack}\`;
	return className;
}
function getArrayJsValueFromWasm0(ptr, len) {
	ptr = ptr >>> 0;
	const mem = getDataViewMemory0();
	const result = [];
	for (let i = ptr; i < ptr + 4 * len; i += 4) result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i, true)));
	wasm.__externref_drop_slice(ptr, len);
	return result;
}
function getArrayU8FromWasm0(ptr, len) {
	ptr = ptr >>> 0;
	return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
let cachedBigUint64ArrayMemory0 = null;
function getBigUint64ArrayMemory0() {
	if (cachedBigUint64ArrayMemory0 === null || cachedBigUint64ArrayMemory0.byteLength === 0) cachedBigUint64ArrayMemory0 = new BigUint64Array(wasm.memory.buffer);
	return cachedBigUint64ArrayMemory0;
}
let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
	if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
	return cachedDataViewMemory0;
}
function getStringFromWasm0(ptr, len) {
	return decodeText(ptr >>> 0, len);
}
let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
	if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
	return cachedUint8ArrayMemory0;
}
function handleError(f, args) {
	try {
		return f.apply(this, args);
	} catch (e) {
		const idx = addToExternrefTable0(e);
		wasm.__wbindgen_exn_store(idx);
	}
}
function isLikeNone(x) {
	return x === void 0 || x === null;
}
function passArray64ToWasm0(arg, malloc) {
	const ptr = malloc(arg.length * 8, 8) >>> 0;
	getBigUint64ArrayMemory0().set(arg, ptr / 8);
	WASM_VECTOR_LEN = arg.length;
	return ptr;
}
function passArray8ToWasm0(arg, malloc) {
	const ptr = malloc(arg.length * 1, 1) >>> 0;
	getUint8ArrayMemory0().set(arg, ptr / 1);
	WASM_VECTOR_LEN = arg.length;
	return ptr;
}
function passArrayJsValueToWasm0(array, malloc) {
	const ptr = malloc(array.length * 4, 4) >>> 0;
	for (let i = 0; i < array.length; i++) {
		const add = addToExternrefTable0(array[i]);
		getDataViewMemory0().setUint32(ptr + 4 * i, add, true);
	}
	WASM_VECTOR_LEN = array.length;
	return ptr;
}
function passStringToWasm0(arg, malloc, realloc) {
	if (realloc === void 0) {
		const buf = cachedTextEncoder.encode(arg);
		const ptr = malloc(buf.length, 1) >>> 0;
		getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
		WASM_VECTOR_LEN = buf.length;
		return ptr;
	}
	let len = arg.length;
	let ptr = malloc(len, 1) >>> 0;
	const mem = getUint8ArrayMemory0();
	let offset = 0;
	for (; offset < len; offset++) {
		const code = arg.charCodeAt(offset);
		if (code > 127) break;
		mem[ptr + offset] = code;
	}
	if (offset !== len) {
		if (offset !== 0) arg = arg.slice(offset);
		ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
		const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
		const ret = cachedTextEncoder.encodeInto(arg, view);
		offset += ret.written;
		ptr = realloc(ptr, len, offset, 1) >>> 0;
	}
	WASM_VECTOR_LEN = offset;
	return ptr;
}
function takeFromExternrefTable0(idx) {
	const value = wasm.__wbindgen_externrefs.get(idx);
	wasm.__externref_table_dealloc(idx);
	return value;
}
let cachedTextDecoder = new TextDecoder("utf-8", {
	ignoreBOM: true,
	fatal: true
});
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
	numBytesDecoded += len;
	if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
		cachedTextDecoder = new TextDecoder("utf-8", {
			ignoreBOM: true,
			fatal: true
		});
		cachedTextDecoder.decode();
		numBytesDecoded = len;
	}
	return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
const cachedTextEncoder = new TextEncoder();
if (!("encodeInto" in cachedTextEncoder)) cachedTextEncoder.encodeInto = function(arg, view) {
	const buf = cachedTextEncoder.encode(arg);
	view.set(buf);
	return {
		read: arg.length,
		written: buf.length
	};
};
let WASM_VECTOR_LEN = 0;
let wasm;
function __wbg_finalize_init(instance, module) {
	wasm = instance.exports;
	cachedBigUint64ArrayMemory0 = null;
	cachedDataViewMemory0 = null;
	cachedUint8ArrayMemory0 = null;
	wasm.__wbindgen_start();
	return wasm;
}
async function __wbg_load(module, imports) {
	if (typeof Response === "function" && module instanceof Response) {
		if (!module.ok) throw new Error(\`failed to fetch Wasm: \${module.status} \${module.statusText} fetching '\${module.url}'\`);
		if (typeof WebAssembly.instantiateStreaming === "function") try {
			return await WebAssembly.instantiateStreaming(module, imports);
		} catch (e) {
			if (expectedResponseType(module.type) && module.headers.get("Content-Type") !== "application/wasm") console.warn("\`WebAssembly.instantiateStreaming\` failed because your server does not serve Wasm with \`application/wasm\` MIME type. Falling back to \`WebAssembly.instantiate\` which is slower. Original error:\\n", e);
			else throw e;
		}
		const bytes = await module.arrayBuffer();
		return await WebAssembly.instantiate(bytes, imports);
	} else {
		const instance = await WebAssembly.instantiate(module, imports);
		if (instance instanceof WebAssembly.Instance) return {
			instance,
			module
		};
		else return instance;
	}
	function expectedResponseType(type) {
		switch (type) {
			case "basic":
			case "cors":
			case "default": return true;
		}
		return false;
	}
}
function initSync(module) {
	if (wasm !== void 0) return wasm;
	if (module !== void 0) {
		if (Object.getPrototypeOf(module) === Object.prototype) ({module} = module);
		else console.warn("using deprecated parameters for \`initSync()\`; pass a single object instead");
	}
	const imports = __wbg_get_imports();
	if (!(module instanceof WebAssembly.Module)) module = new WebAssembly.Module(module);
	return __wbg_finalize_init(new WebAssembly.Instance(module, imports), module);
}
async function __wbg_init(module_or_path) {
	if (wasm !== void 0) return wasm;
	if (module_or_path !== void 0) {
		if (Object.getPrototypeOf(module_or_path) === Object.prototype) ({module_or_path} = module_or_path);
		else console.warn("using deprecated parameters for the initialization function; pass a single object instead");
	}
	if (module_or_path === void 0) module_or_path = new URL();
	const imports = __wbg_get_imports();
	if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) module_or_path = fetch(module_or_path);
	const { instance, module } = await __wbg_load(await module_or_path, imports);
	return __wbg_finalize_init(instance, module);
}
// ../../node_modules/.pnpm/p-lazy@5.0.0/node_modules/p-lazy/index.js
var PLazy = class PLazy extends Promise {
	#executor;
	#promise;
	constructor(executor) {
		super((resolve) => {
			resolve();
		});
		this.#executor = executor;
	}
	static from(function_) {
		return new PLazy((resolve) => {
			resolve(function_());
		});
	}
	static resolve(value) {
		return new PLazy((resolve) => {
			resolve(value);
		});
	}
	static reject(error) {
		return new PLazy((resolve, reject) => {
			reject(error);
		});
	}
	then(onFulfilled, onRejected) {
		this.#promise ??= new Promise(this.#executor);
		return this.#promise.then(onFulfilled, onRejected);
	}
	catch(onRejected) {
		this.#promise ??= new Promise(this.#executor);
		return this.#promise.catch(onRejected);
	}
	finally(onFinally) {
		this.#promise ??= new Promise(this.#executor);
		return this.#promise.finally(onFinally);
	}
};
// ../../node_modules/.pnpm/mimic-fn@4.0.0/node_modules/mimic-fn/index.js
const copyProperty = (to, from, property, ignoreNonConfigurable) => {
	if (property === "length" || property === "prototype") return;
	if (property === "arguments" || property === "caller") return;
	const toDescriptor = Object.getOwnPropertyDescriptor(to, property);
	const fromDescriptor = Object.getOwnPropertyDescriptor(from, property);
	if (!canCopyProperty(toDescriptor, fromDescriptor) && ignoreNonConfigurable) return;
	Object.defineProperty(to, property, fromDescriptor);
};
const canCopyProperty = function(toDescriptor, fromDescriptor) {
	return toDescriptor === void 0 || toDescriptor.configurable || toDescriptor.writable === fromDescriptor.writable && toDescriptor.enumerable === fromDescriptor.enumerable && toDescriptor.configurable === fromDescriptor.configurable && (toDescriptor.writable || toDescriptor.value === fromDescriptor.value);
};
const changePrototype = (to, from) => {
	const fromPrototype = Object.getPrototypeOf(from);
	if (fromPrototype === Object.getPrototypeOf(to)) return;
	Object.setPrototypeOf(to, fromPrototype);
};
const wrappedToString = (withName, fromBody) => \`/* Wrapped \${withName}*/\\n\${fromBody}\`;
const toStringDescriptor = Object.getOwnPropertyDescriptor(Function.prototype, "toString");
const toStringName = Object.getOwnPropertyDescriptor(Function.prototype.toString, "name");
const changeToString = (to, from, name) => {
	const withName = name === "" ? "" : \`with \${name.trim()}() \`;
	const newToString = wrappedToString.bind(null, withName, from.toString());
	Object.defineProperty(newToString, "name", toStringName);
	Object.defineProperty(to, "toString", {
		...toStringDescriptor,
		value: newToString
	});
};
function mimicFunction(to, from, { ignoreNonConfigurable = false } = {}) {
	const { name } = to;
	for (const property of Reflect.ownKeys(from)) copyProperty(to, from, property, ignoreNonConfigurable);
	changePrototype(to, from);
	changeToString(to, from, name);
	return to;
}
// ../../node_modules/.pnpm/p-memoize@7.1.1/node_modules/p-memoize/dist/index.js
const cacheStore = /* @__PURE__ */ new WeakMap();
/**
[Memoize](https://en.wikipedia.org/wiki/Memoization) functions - An optimization used to speed up consecutive function calls by caching the result of calls with identical input.

@param fn - Function to be memoized.

@example
\`\`\`
import {setTimeout as delay} from 'node:timer/promises';
import pMemoize from 'p-memoize';
import got from 'got';

const memoizedGot = pMemoize(got);

await memoizedGot('https://sindresorhus.com');

// This call is cached
await memoizedGot('https://sindresorhus.com');

await delay(2000);

// This call is not cached as the cache has expired
await memoizedGot('https://sindresorhus.com');
\`\`\`
*/
function pMemoize(fn, { cacheKey = ([firstArgument]) => firstArgument, cache = /* @__PURE__ */ new Map() } = {}) {
	const promiseCache = /* @__PURE__ */ new Map();
	const memoized = function(...arguments_) {
		const key = cacheKey(arguments_);
		if (promiseCache.has(key)) return promiseCache.get(key);
		const promise = (async () => {
			try {
				if (cache && await cache.has(key)) return await cache.get(key);
				const result = await fn.apply(this, arguments_);
				try {
					return result;
				} finally {
					if (cache) await cache.set(key, result);
				}
			} finally {
				promiseCache.delete(key);
			}
		})();
		promiseCache.set(key, promise);
		return promise;
	};
	mimicFunction(memoized, fn, { ignoreNonConfigurable: true });
	cacheStore.set(memoized, cache);
	return memoized;
}
// src/BinaryModule.ts
function inferGlueFlavor(binary) {
	return binary.includes("harper_wasm_slim") ? "slim" : "full";
}
function loadGlue(glueFlavor) {
	if (glueFlavor === "slim") return harper_wasm_slim_exports;
	return harper_wasm_exports;
}
function getDefaultGlueBinary(binary, glueFlavor) {
	if (glueFlavor === "slim") return binary;
	if (binary.includes("harper_wasm_bg.wasm")) return binary.replace("harper_wasm_bg.wasm", "harper_wasm_slim_bg.wasm");
	return null;
}
function getInitInput(binary) {
	if (typeof process !== "undefined" && binary.startsWith("file://")) return import(
		/* webpackIgnore: true */
		/* @vite-ignore */
		"fs"
).then((fs) => new Promise((resolve, reject) => {
		fs.readFile(new URL(binary).pathname, (err, data) => {
			if (err) reject(err);
			resolve(data);
		});
	}));
	return binary;
}
async function loadBinaryUncached(binary, glueFlavor) {
	const exports = loadGlue(glueFlavor);
	const defaultGlueBinary = getDefaultGlueBinary(binary, glueFlavor);
	if (defaultGlueBinary != null) try {
		await __wbg_init$1({ module_or_path: getInitInput(defaultGlueBinary) });
	} catch (err) {
		if (glueFlavor === "slim") throw err;
	}
	await exports.default({ module_or_path: getInitInput(binary) });
	return exports;
}
const loadBinaryByFlavor = {
	full: pMemoize((binary) => loadBinaryUncached(binary, "full")),
	slim: pMemoize((binary) => loadBinaryUncached(binary, "slim"))
};
function loadBinary(binary, glueFlavor) {
	return loadBinaryByFlavor[glueFlavor](binary);
}
/** A wrapper around the underlying WebAssembly module that contains Harper's core code. Used to construct a \`Linter\`, as well as access some miscellaneous other functions. */
var BinaryModuleImpl = class {
	url = "";
	glueFlavor = "full";
	inner = null;
	/** Load a binary from a specified URL. This is the only recommended way to construct this type. */
	static create(url, glueFlavor) {
		const module = new SuperBinaryModule();
		module.url = url;
		module.glueFlavor = glueFlavor ?? inferGlueFlavor(typeof url === "string" ? url : url.href);
		module.inner = PLazy.from(() => loadBinary(typeof module.url === "string" ? module.url : module.url.href, module.glueFlavor));
		return module;
	}
	async getDefaultLintConfigAsJSON() {
		return (await this.inner).get_default_lint_config_as_json();
	}
	async getDefaultLintConfig() {
		return (await this.inner).get_default_lint_config();
	}
	async toTitleCase(text) {
		return (await this.inner).to_title_case(text);
	}
	async setup() {
		(await this.inner).setup();
	}
};
var SuperBinaryModule = class extends BinaryModuleImpl {
	async createLinter(dialect) {
		return (await this.getBinaryModule()).Linter.new(dialect ?? Dialect$1.American);
	}
	async getBinaryModule() {
		return await PLazy.from(() => loadBinary(typeof this.url === "string" ? this.url : this.url.href, this.glueFlavor));
	}
};
// src/LocalLinter.ts
function toWasmLanguage(language) {
	switch (language) {
		case "plaintext": return Language$1.Plain;
		case "typst": return Language$1.Typst;
		case "markdown":
		case void 0: return Language$1.Markdown;
		default:
			console.warn(\`Unknown Harper language '\${String(language)}'; using markdown.\`);
			return Language$1.Markdown;
	}
}
function toWasmLintArgs(text, options) {
	return [
		text,
		toWasmLanguage(options?.language),
		options?.forceAllHeadings ?? false,
		options?.regex_mask,
		options?.dedup ?? true,
		options?.isolateEnglish ?? false
	];
}
/** A Linter that runs in the current JavaScript context (meaning it is allowed to block the event loop).
* See the interface definition for more details. */
var LocalLinter = class {
	binary;
	inner;
	disposed = false;
	constructor(init) {
		this.binary = init.binary;
		this.binary.setup();
		this.inner = this.createInner(init.dialect);
	}
	createInner(dialect) {
		return PLazy.from(async () => {
			await this.binary.setup();
			return this.binary.createLinter(dialect);
		});
	}
	async setup() {
		await this.lint("", { language: "plaintext" });
		const exported = await this.exportIgnoredLints();
		await this.importIgnoredLints(exported);
	}
	async lint(text, options) {
		return (await this.inner).lint(...toWasmLintArgs(text, options));
	}
	async organizedLints(text, options) {
		const lintGroups = (await this.inner).organized_lints(...toWasmLintArgs(text, options));
		const output = {};
		for (const group of lintGroups) {
			output[group.group] = group.lints;
			group.free();
		}
		return output;
	}
	async applySuggestion(text, lint, suggestion) {
		return (await this.inner).apply_suggestion(text, lint, suggestion);
	}
	async isLikelyEnglish(text) {
		return (await this.inner).is_likely_english(text);
	}
	async isolateEnglish(text) {
		return (await this.inner).isolate_english(text);
	}
	async getLintConfig() {
		return (await this.inner).get_lint_config_as_object();
	}
	async getDefaultLintConfigAsJSON() {
		return await this.binary.getDefaultLintConfigAsJSON();
	}
	async getDefaultLintConfig() {
		return await this.binary.getDefaultLintConfig();
	}
	async getStructuredLintConfig() {
		return (await this.inner).get_structured_lint_config_as_object();
	}
	async getStructuredLintConfigJSON() {
		return (await this.inner).get_structured_lint_config_as_json();
	}
	async setLintConfig(config) {
		(await this.inner).set_lint_config_from_object(config);
	}
	async getLintConfigAsJSON() {
		return (await this.inner).get_lint_config_as_json();
	}
	async setLintConfigWithJSON(config) {
		(await this.inner).set_lint_config_from_json(config);
	}
	async toTitleCase(text) {
		return await this.binary.toTitleCase(text);
	}
	async getLintDescriptions() {
		return (await this.inner).get_lint_descriptions_as_object();
	}
	async getLintDescriptionsAsJSON() {
		return (await this.inner).get_lint_descriptions_as_json();
	}
	async getLintDescriptionsHTML() {
		return (await this.inner).get_lint_descriptions_html_as_object();
	}
	async getLintDescriptionsHTMLAsJSON() {
		return (await this.inner).get_lint_descriptions_html_as_json();
	}
	async ignoreLint(source, lint) {
		return await this.ignoreLints(source, [lint]);
	}
	async ignoreLints(source, lints) {
		(await this.inner).ignore_lints(source, lints);
	}
	async ignoreLintHash(hash) {
		(await this.inner).ignore_hashes(new BigUint64Array([hash]));
	}
	async exportIgnoredLints() {
		return (await this.inner).export_ignored_lints();
	}
	async importIgnoredLints(json) {
		(await this.inner).import_ignored_lints(json);
	}
	async contextHash(source, lint) {
		return (await this.inner).context_hash(source, lint);
	}
	async clearIgnoredLints() {
		(await this.inner).clear_ignored_lints();
	}
	async clearWords() {
		return (await this.inner).clear_words();
	}
	async importWords(words) {
		return (await this.inner).import_words(words);
	}
	async exportWords() {
		return (await this.inner).export_words();
	}
	async getDialect() {
		return (await this.inner).get_dialect();
	}
	async setDialect(dialect) {
		const inner = await this.inner;
		if (inner.get_dialect() !== dialect) {
			inner.free();
			this.inner = this.createInner(dialect);
		}
		return Promise.resolve();
	}
	async summarizeStats(start, end) {
		return (await this.inner).summarize_stats(start, end);
	}
	async generateStatsFile() {
		return (await this.inner).generate_stats_file();
	}
	async importStatsFile(statsFile) {
		return (await this.inner).import_stats_file(statsFile);
	}
	/**
	* Load a Weirpack from a Blob.
	*
	* Returns \`undefined\` if tests pass and rules are imported, otherwise returns
	* the Weirpack test failures.
	*/
	async loadWeirpackFromBlob(blob) {
		const bytes = new Uint8Array(await blob.arrayBuffer());
		return this.loadWeirpackFromBytes(bytes);
	}
	/**
	* Load a Weirpack from a byte array.
	*
	* Returns \`undefined\` if tests pass and rules are imported, otherwise returns
	* the Weirpack test failures.
	*/
	async loadWeirpackFromBytes(bytes) {
		const inner = await this.inner;
		const data = bytes instanceof Uint8Array ? bytes : Uint8Array.from(bytes);
		return inner.import_weirpack(data);
	}
	async dispose() {
		if (this.disposed) return;
		this.disposed = true;
		(await this.inner).free();
	}
};
// src/utils.ts
function assert(condition, message) {
	if (!condition) throw new Error(message ?? "Assertion failed");
}
// src/Serializer.ts
function isSerializedRequest(v) {
	return typeof v === "object" && v !== null && "procName" in v && "args" in v;
}
/** An internal class that helps the \`WorkerLinter\` shuffle data across a messaging channel. */
var Serializer = class {
	binary;
	constructor(binary) {
		this.binary = binary;
		this.binary.setup();
	}
	async serializeArg(arg) {
		const { Lint, Span, Suggestion } = await this.binary.getBinaryModule();
		if (Array.isArray(arg)) return {
			json: JSON.stringify(await Promise.all(arg.map((a) => this.serializeArg(a)))),
			type: "Array"
		};
		const argType = typeof arg;
		switch (argType) {
			case "string":
			case "number":
			case "boolean":
			case "undefined": return {
				json: JSON.stringify(arg),
				type: argType
			};
			case "bigint": return {
				json: arg.toString(),
				type: argType
			};
		}
		if (arg.to_json !== void 0) {
			const json = arg.to_json();
			let type;
			const constructorName = arg.constructor?.name;
			if (arg instanceof Lint || constructorName === "Lint") type = "Lint";
			else if (arg instanceof Suggestion || constructorName === "Suggestion") type = "Suggestion";
			else if (arg instanceof Span || constructorName === "Span") type = "Span";
			if (type === void 0) throw new Error("Unhandled case: type undefined");
			return {
				json,
				type
			};
		}
		if (argType == "object") return {
			json: JSON.stringify(await Promise.all(Object.entries(arg).map(([key, value]) => this.serializeArg([key, value])))),
			type: "object"
		};
		throw new Error(\`Unhandled case: \${arg}\`);
	}
	async serialize(req) {
		return {
			procName: req.procName,
			args: await Promise.all(req.args.map((arg) => this.serializeArg(arg)))
		};
	}
	async deserializeArg(requestArg) {
		const { Lint, Span, Suggestion } = await this.binary.getBinaryModule();
		switch (requestArg.type) {
			case "bigint": return BigInt(requestArg.json);
			case "undefined": return;
			case "boolean":
			case "number":
			case "string": return JSON.parse(requestArg.json);
			case "Suggestion": return Suggestion.from_json(requestArg.json);
			case "Lint": return Lint.from_json(requestArg.json);
			case "Span": return Span.from_json(requestArg.json);
			case "Array": {
				const parsed = JSON.parse(requestArg.json);
				assert(Array.isArray(parsed));
				return await Promise.all(parsed.map((arg) => this.deserializeArg(arg)));
			}
			case "object": {
				const parsed = JSON.parse(requestArg.json);
				return Object.fromEntries(await Promise.all(parsed.map((val) => this.deserializeArg(val))));
			}
			default: throw new Error(\`Unhandled case: \${requestArg.type}\`);
		}
	}
	async deserialize(request) {
		return {
			procName: request.procName,
			args: await Promise.all(request.args.map((arg) => this.deserializeArg(arg)))
		};
	}
};
// src/WorkerLinter/worker.ts
self.postMessage("ready");
self.onmessage = (e) => {
	const [binaryUrl, dialect, glueFlavor] = e.data;
	if (typeof binaryUrl !== "string") throw new TypeError(\`Expected binary to be a string of url but got \${typeof binaryUrl}.\`);
	if (glueFlavor !== void 0 && glueFlavor !== "full" && glueFlavor !== "slim") throw new TypeError(\`Expected glue flavor to be "full" or "slim" but got \${glueFlavor}.\`);
	const binary = SuperBinaryModule.create(binaryUrl, glueFlavor);
	const serializer = new Serializer(binary);
	const linter = new LocalLinter({
		binary,
		dialect
	});
	async function processRequest(v) {
		const { procName, args } = await serializer.deserialize(v);
		if (procName in linter) {
			const res = await linter[procName](...args);
			postMessage(await serializer.serializeArg(res));
		}
	}
	self.onmessage = (e) => {
		if (isSerializedRequest(e.data)) processRequest(e.data);
	};
};
`;typeof self<"u"&&self.Blob&&new Blob(["URL.revokeObjectURL(import.meta.url);",Qe],{type:"text/javascript;charset=utf-8"});var K=Uint8Array,te=Uint16Array,nt=Int32Array,et=new K([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),tt=new K([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),re=function(e,n){for(var t=new te(31),r=0;r<31;++r)t[r]=n+=1<<e[r-1];for(var i=new nt(t[30]),r=1;r<30;++r)for(var l=t[r];l<t[r+1];++l)i[l]=l-t[r]<<5|r;return{b:t,r:i}},ie=re(et,2),rt=ie.b,it=ie.r;rt[28]=258,it[258]=28;re(tt,0);var st=new te(32768);for(var b=0;b<32768;++b){var A=(b&43690)>>1|(b&21845)<<1;A=(A&52428)>>2|(A&13107)<<2,A=(A&61680)>>4|(A&3855)<<4,st[b]=((A&65280)>>8|(A&255)<<8)>>1}var ln=new K(288);for(var b=0;b<144;++b)ln[b]=8;for(var b=144;b<256;++b)ln[b]=9;for(var b=256;b<280;++b)ln[b]=7;for(var b=280;b<288;++b)ln[b]=8;var at=new K(32);for(var b=0;b<32;++b)at[b]=5;var ot=new K(0),lt=typeof TextDecoder<"u"&&new TextDecoder;try{lt.decode(ot,{stream:!0})}catch{}var ct=new URL(""+new URL("harper_wasm_bg-BnO2gAsz.wasm",import.meta.url).href,import.meta.url).href,_t=ee.create(ct,"full"),gt=`the
of
and
to
in
for
is
on
that
by
this
with
you
it
not
or
be
are
from
at
as
your
all
have
new
more
an
was
we
will
home
can
us
about
if
page
my
has
search
free
but
our
one
other
do
no
information
time
they
site
he
up
may
what
which
their
news
out
use
any
there
see
only
so
his
when
contact
here
business
who
web
also
now
help
get
pm
view
online
first
am
been
would
how
were
me
services
some
these
click
its
like
service
than
find
price
date
back
top
people
had
list
name
just
over
state
year
day
into
email
two
health
world
re
next
used
go
work
last
most
products
music
buy
data
make
them
should
product
system
post
her
city
add
policy
number
such
please
available
copyright
support
message
after
best
software
then
good
video
well
where
info
rights
public
books
high
school
through
each
links
she
review
years
order
very
privacy
book
items
company
read
group
need
many
user
said
de
does
set
under
general
research
university
mail
full
map
reviews
program
life
know
games
way
days
management
part
could
great
united
hotel
real
item
international
center
ebay
must
store
travel
comments
made
development
report
off
member
details
line
terms
before
hotels
did
send
right
type
because
local
those
using
results
office
education
national
car
design
take
posted
internet
address
community
within
states
area
want
phone
dvd
shipping
reserved
subject
between
forum
family
long
based
code
show
even
black
check
special
prices
website
index
being
women
much
sign
file
link
open
today
technology
south
case
project
same
pages
version
section
own
found
sports
house
related
security
both
county
photo
game
members
power
while
care
network
down
computer
systems
three
total
place
end
following
download
him
without
per
access
think
north
resources
current
posts
big
media
law
control
water
history
pictures
size
art
personal
since
including
guide
shop
directory
board
location
change
white
text
small
rating
rate
government
children
during
usa
return
students
shopping
account
times
sites
level
digital
profile
previous
form
events
love
old
john
main
call
hours
image
department
title
description
non
insurance
another
why
shall
property
still
money
quality
every
listing
content
country
private
little
visit
save
tools
low
reply
customer
compare
movies
include
college
value
article
man
card
jobs
provide
food
source
author
different
press
learn
sale
around
print
course
job
process
teen
room
stock
training
too
credit
point
join
science
men
categories
advanced
west
sales
look
left
team
estate
box
conditions
select
windows
photos
gay
thread
week
category
note
live
large
gallery
table
register
however
market
library
really
action
start
series
model
features
air
industry
plan
human
provided
yes
required
second
hot
accessories
cost
movie
forums
march
la
better
say
questions
yahoo
going
medical
test
friend
come
server
study
application
cart
staff
articles
feedback
again
play
looking
issues
never
users
complete
street
topic
comment
financial
things
working
against
standard
tax
person
below
mobile
less
got
blog
party
payment
equipment
login
student
let
programs
offers
legal
above
recent
park
stores
side
act
problem
red
give
memory
performance
social
august
quote
language
story
sell
options
experience
rates
create
key
body
young
important
field
few
east
paper
single
ii
age
activities
club
example
girls
additional
password
latest
something
road
gift
question
changes
night
ca
hard
pay
four
poker
status
browse
issue
range
building
seller
court
always
result
audio
light
write
war
offer
blue
groups
easy
given
files
event
release
request
fax
china
making
picture
needs
possible
might
professional
yet
month
major
star
areas
future
space
committee
hand
sun
cards
problems
meeting
rss
become
interest
id
child
keep
enter
share
similar
garden
schools
million
added
reference
companies
listed
baby
learning
energy
run
delivery
net
popular
term
film
stories
put
computers
journal
reports
co
try
welcome
central
images
president
notice
god
original
head
radio
until
cell
color
self
council
away
includes
track
discussion
archive
once
others
entertainment
agreement
format
least
society
months
log
safety
friends
sure
faq
trade
edition
cars
messages
marketing
tell
further
updated
association
able
having
provides
fun
already
green
studies
close
common
drive
specific
several
gold
living
collection
called
short
arts
lot
ask
display
limited
powered
solutions
means
director
daily
beach
past
natural
whether
due
electronics
five
upon
period
planning
database
says
official
weather
mar
land
average
done
technical
window
pro
region
island
record
direct
conference
environment
records
st
district
calendar
costs
style
url
front
statement
update
parts
ever
downloads
early
miles
sound
resource
present
applications
either
ago
word
works
material
bill
written
talk
federal
hosting
rules
final
adult
tickets
thing
centre
requirements
via
cheap
kids
finance
true
minutes
else
mark
third
rock
gifts
reading
topics
bad
individual
tips
plus
auto
cover
usually
edit
together
videos
percent
fast
function
fact
unit
getting
global
tech
meet
far
economic
en
player
projects
lyrics
often
subscribe
submit
amount
watch
included
feel
though
bank
risk
thanks
everything
deals
various
words
production
commercial
weight
town
heart
advertising
received
choose
treatment
newsletter
archives
points
knowledge
magazine
error
camera
jun
girl
currently
construction
toys
registered
clear
golf
receive
domain
methods
chapter
makes
protection
policies
loan
wide
beauty
manager
position
taken
sort
listings
models
known
half
cases
step
engineering
simple
quick
none
wireless
license
lake
whole
annual
published
later
basic
shows
corporate
google
church
method
purchase
customers
active
response
practice
hardware
figure
materials
fire
holiday
chat
enough
designed
along
among
death
writing
speed
html
countries
loss
face
brand
discount
higher
effects
created
remember
standards
oil
bit
yellow
political
increase
advertise
kingdom
base
near
environmental
thought
stuff
french
storage
oh
japan
doing
loans
shoes
entry
stay
nature
orders
availability
summary
turn
mean
growth
notes
agency
king
activity
copy
although
drug
pics
western
income
force
cash
employment
overall
bay
river
commission
ad
package
contents
seen
players
engine
port
album
regional
stop
supplies
started
administration
bar
institute
views
plans
double
dog
build
screen
exchange
types
soon
sponsored
lines
electronic
continue
across
benefits
needed
season
apply
someone
held
anything
printer
condition
effective
believe
organization
effect
asked
mind
selection
casino
pdf
lost
tour
menu
volume
cross
anyone
mortgage
hope
silver
corporation
wish
inside
solution
mature
role
rather
weeks
addition
came
supply
nothing
certain
executive
running
lower
necessary
union
jewelry
according
dc
clothing
com
particular
fine
names
homepage
hour
gas
six
bush
islands
advice
career
military
rental
decision
leave
teens
pre
huge
sat
woman
facilities
zip
bid
kind
sellers
middle
move
cable
opportunities
taking
values
division
coming
object
lesbian
appropriate
machine
logo
length
actually
nice
score
statistics
client
returns
capital
follow
sample
investment
sent
shown
culture
band
flash
ms
lead
choice
went
starting
registration
courses
consumer
hi
airport
foreign
artist
outside
furniture
levels
channel
letter
mode
phones
ideas
structure
fund
summer
allow
degree
contract
button
releases
wed
homes
super
male
matter
custom
almost
took
located
multiple
distribution
editor
inn
industrial
cause
potential
song
ltd
hp
focus
late
fall
featured
idea
rooms
female
responsible
inc
communications
win
associated
primary
cancer
numbers
reason
tool
browser
spring
foundation
answer
voice
friendly
schedule
communication
purpose
feature
bed
comes
police
everyone
independent
approach
cameras
brown
physical
operating
hill
maps
medicine
deal
hold
ratings
forms
happy
smith
wanted
developed
thank
safe
unique
survey
prior
telephone
sport
ready
feed
animal
sources
population
pa
regular
secure
navigation
operations
therefore
simply
evidence
station
christian
round
paypal
favorite
understand
option
master
valley
recently
probably
rentals
sea
built
publications
blood
cut
worldwide
improve
connection
publisher
hall
larger
anti
networks
earth
parents
impact
transfer
introduction
kitchen
strong
tel
wedding
properties
hospital
ground
overview
ship
accommodation
owners
disease
excellent
paid
perfect
hair
opportunity
kit
classic
basis
command
cities
express
award
distance
tree
peter
assessment
ensure
thus
wall
involved
extra
especially
interface
pussy
partners
budget
rated
guides
success
maximum
ma
operation
existing
quite
selected
boy
amazon
patients
restaurants
beautiful
warning
wine
locations
horse
vote
forward
flowers
stars
significant
lists
technologies
owner
retail
animals
useful
directly
manufacturer
ways
est
son
providing
rule
mac
housing
takes
iii
gmt
bring
catalog
searches
max
trying
mother
authority
considered
told
xml
traffic
programme
joined
input
strategy
feet
agent
valid
bin
modern
senior
teaching
door
grand
testing
trial
charge
units
instead
cool
normal
wrote
enterprise
ships
entire
educational
leading
metal
positive
fl
fitness
opinion
football
abstract
uses
output
funds
greater
likely
develop
employees
artists
alternative
processing
responsibility
resolution
java
guest
seems
publication
relations
trust
van
contains
session
multi
photography
republic
fees
components
vacation
century
academic
assistance
completed
skin
graphics
prev
ads
expected
ring
grade
dating
pacific
mountain
organizations
pop
filter
mailing
vehicle
longer
consider
int
northern
behind
panel
floor
buying
match
proposed
default
require
boys
outdoor
deep
morning
otherwise
allows
rest
protein
plant
reported
hit
transportation
mm
pool
mini
politics
partner
disclaimer
authors
boards
faculty
parties
fish
membership
mission
eye
string
sense
modified
pack
released
stage
internal
goods
recommended
born
unless
detailed
race
approved
background
target
except
character
usb
maintenance
ability
maybe
functions
ed
moving
brands
places
php
pretty
trademarks
southern
yourself
winter
battery
youth
pressure
submitted
debt
keywords
medium
television
interested
core
break
purposes
throughout
sets
dance
wood
itself
defined
papers
playing
awards
fee
studio
reader
virtual
device
established
answers
rent
remote
dark
programming
external
apple
regarding
instructions
min
offered
theory
enjoy
remove
aid
surface
minimum
visual
host
variety
teachers
isbn
martin
manual
block
subjects
agents
increased
repair
fair
civil
steel
understanding
songs
fixed
wrong
beginning
hands
associates
finally
updates
desktop
gets
sector
capacity
requires
jersey
fat
fully
father
electric
saw
instruments
quotes
officer
driver
businesses
dead
respect
unknown
specified
restaurant
mike
trip
pst
worth
mi
procedures
poor
teacher
eyes
relationship
workers
farm
peace
traditional
campus
tom
showing
creative
coast
benefit
progress
funding
devices
lord
grant
sub
agree
fiction
hear
sometimes
watches
careers
beyond
goes
families
led
museum
themselves
fan
transport
interesting
blogs
wife
evaluation
accepted
former
implementation
ten
hits
zone
complex
cat
galleries
references
die
presented
jack
flat
flow
agencies
literature
respective
parent
setting
scale
stand
economy
highest
helpful
monthly
critical
frame
musical
definition
secretary
networking
path
employee
chief
gives
bottom
magazines
packages
detail
laws
changed
pet
heard
begin
individuals
royal
clean
switch
largest
guy
titles
relevant
guidelines
justice
connect
bible
dev
cup
basket
applied
weekly
vol
installation
described
demand
pp
suite
square
attention
advance
skip
diet
army
auction
gear
lee
difference
allowed
correct
nation
selling
lots
piece
sheet
firm
seven
older
regulations
elements
species
jump
cells
module
resort
facility
random
pricing
dvds
certificate
minister
motion
looks
fashion
directions
visitors
monitor
trading
forest
calls
whose
coverage
couple
giving
chance
vision
ball
ending
clients
actions
listen
discuss
accept
automotive
goal
successful
sold
wind
communities
clinical
situation
sciences
markets
lowest
highly
publishing
appear
emergency
developing
lives
currency
leather
determine
temperature
palm
announcements
patient
actual
historical
stone
bob
commerce
ringtones
perhaps
persons
difficult
scientific
satellite
fit
tests
village
accounts
amateur
ex
met
pain
particularly
factors
coffee
www
settings
buyer
cultural
easily
oral
ford
poster
edge
functional
root
closed
holidays
ice
pink
balance
monitoring
graduate
replies
shot
architecture
initial
label
thinking
llc
sec
recommend
canon
hardcore
league
waste
minute
bus
provider
optional
dictionary
cold
accounting
manufacturing
sections
chair
fishing
effort
phase
fields
bag
fantasy
letters
motor
professor
context
install
shirt
apparel
generally
continued
foot
crime
count
breast
techniques
ibm
rd
quickly
dollars
websites
religion
claim
driving
permission
surgery
patch
heat
wild
measures
generation
miss
chemical
doctor
task
reduce
brought
himself
nor
component
enable
exercise
bug
mid
guarantee
leader
diamond
processes
soft
servers
alone
meetings
seconds
jones
keyword
interests
flight
congress
fuel
username
walk
produced
paperback
classifieds
wait
supported
pocket
saint
rose
freedom
argument
competition
creating
drugs
joint
premium
providers
fresh
characters
attorney
upgrade
factor
growing
thousands
km
stream
apartments
pick
hearing
eastern
auctions
therapy
entries
dates
generated
signed
upper
administrative
serious
prime
limit
began
steps
errors
shops
efforts
informed
ac
thoughts
creek
ft
worked
quantity
urban
practices
sorted
reporting
essential
myself
tours
platform
load
affiliate
labor
immediately
admin
nursing
defense
machines
designated
tags
heavy
covered
recovery
guys
integrated
configuration
merchant
comprehensive
expert
universal
protect
drop
solid
cds
presentation
languages
became
orange
compliance
vehicles
prevent
theme
rich
campaign
marine
improvement
vs
guitar
finding
examples
ipod
saying
spirit
claims
challenge
acceptance
strategies
mo
seem
affairs
touch
intended
towards
goals
hire
election
suggest
branch
charges
serve
affiliates
reasons
magic
mount
smart
talking
gave
ones
multimedia
avoid
certified
manage
corner
rank
computing
element
birth
virus
abuse
interactive
requests
separate
quarter
procedure
leadership
tables
define
racing
religious
facts
breakfast
column
plants
faith
chain
developer
identify
avenue
missing
died
approximately
domestic
sitemap
recommendations
moved
reach
comparison
mental
viewed
moment
extended
sequence
inch
attack
sorry
centers
opening
damage
lab
reserve
recipes
gamma
plastic
produce
snow
placed
truth
counter
failure
follows
weekend
dollar
camp
automatically
des
films
bridge
native
fill
movement
printing
baseball
owned
approval
draft
chart
played
contacts
cc
readers
clubs
lcd
equal
adventure
matching
offering
shirts
profit
leaders
posters
institutions
assistant
variable
ave
advertisement
expect
parking
headlines
yesterday
compared
determined
wholesale
workshop
gone
codes
kinds
extension
statements
golden
completely
teams
fort
cm
lighting
senate
forces
funny
brother
gene
turned
portable
tried
electrical
applicable
disc
returned
pattern
ct
boat
named
theatre
laser
earlier
manufacturers
sponsor
classical
icon
warranty
dedicated
direction
harry
basketball
objects
ends
delete
evening
assembly
nuclear
taxes
mouse
signal
criminal
issued
brain
powerful
dream
obtained
false
cast
flower
felt
personnel
passed
supplied
identified
falls
pic
soul
aids
opinions
promote
stated
stats
professionals
appears
carry
flag
decided
covers
em
advantage
hello
designs
maintain
tourism
priority
newsletters
adults
clips
savings
iv
graphic
atom
payments
estimated
binding
brief
ended
winning
eight
anonymous
iron
straight
script
served
wants
miscellaneous
prepared
void
dining
alert
integration
tag
interview
mix
framework
disk
installed
queen
vhs
credits
clearly
fix
handle
sweet
desk
criteria
pubmed
vice
associate
truck
behavior
enlarge
ray
frequently
revenue
measure
changing
votes
duty
looked
discussions
bear
gain
festival
laboratory
ocean
flights
experts
signs
lack
depth
whatever
logged
laptop
vintage
train
exactly
dry
explore
spa
concept
nearly
eligible
checkout
reality
forgot
handling
origin
knew
gaming
feeds
billion
destination
faster
intelligence
bought
con
ups
nations
route
followed
specifications
broken
tripadvisor
frank
zoom
blow
battle
residential
anime
speak
decisions
industries
protocol
query
clip
partnership
editorial
expression
es
equity
provisions
speech
wire
principles
suggestions
rural
shared
sounds
replacement
tape
strategic
judge
spam
economics
acid
bytes
cent
forced
compatible
fight
apartment
height
null
zero
speaker
filed
obtain
consulting
recreation
offices
designer
remain
managed
failed
marriage
roll
banks
fr
participants
secret
bath
leads
negative
favorites
theater
springs
var
perform
healthy
translation
estimates
font
assets
injury
mt
ministry
drivers
lawyer
figures
married
protected
proposal
sharing
portal
waiting
birthday
beta
fail
gratis
banking
officials
toward
won
slightly
assist
conduct
contained
lingerie
shemale
legislation
calling
parameters
jazz
serving
bags
profiles
comics
matters
houses
doc
postal
relationships
wear
controls
breaking
combined
ultimate
wales
representative
frequency
introduced
minor
finish
departments
residents
noted
displayed
mom
reduced
physics
rare
spent
performed
extreme
samples
bars
reviewed
row
oz
forecast
removed
helps
singles
administrator
cycle
amounts
contain
accuracy
dual
rise
usd
sleep
mg
bird
pharmacy
creation
static
scene
hunter
addresses
lady
crystal
famous
writer
chairman
violence
fans
speakers
drink
academy
dynamic
gender
eat
permanent
agriculture
dell
cleaning
constitutes
portfolio
practical
delivered
collectibles
infrastructure
exclusive
seat
concerns
colour
vendor
originally
intel
utilities
philosophy
regulation
officers
reduction
aim
bids
referred
supports
nutrition
recording
regions
junior
toll
cape
rings
meaning
tip
secondary
wonderful
mine
ladies
ticket
announced
guess
agreed
prevention
whom
ski
soccer
math
import
posting
presence
instant
mentioned
automatic
healthcare
viewing
maintained
increasing
majority
connected
dogs
directors
aspects
ahead
moon
participation
scheme
utility
preview
fly
manner
matrix
containing
combination
amendment
despite
strength
guaranteed
turkey
libraries
proper
distributed
degrees
enterprises
delta
fear
seeking
inches
phoenix
convention
shares
principal
daughter
standing
voyeur
comfort
colors
wars
ordering
kept
alpha
appeal
cruise
bonus
certification
previously
hey
bookmark
buildings
specials
beat
household
batteries
adobe
smoking
bbc
becomes
drives
arms
tea
improved
trees
avg
achieve
positions
dress
subscription
dealer
contemporary
sky
nearby
rom
carried
happen
exposure
hide
permalink
signature
gambling
refer
miller
provision
outdoors
clothes
caused
luxury
babes
frames
certainly
indeed
newspaper
toy
circuit
layer
printed
slow
removal
easier
liability
trademark
hip
printers
faqs
nine
adding
mostly
spot
prints
spend
factory
interior
revised
grow
optical
promotion
relative
amazing
clock
dot
hiv
identity
suites
conversion
feeling
hidden
reasonable
serial
relief
revision
broadband
influence
ratio
pda
importance
rain
onto
dsl
planet
webmaster
copies
recipe
permit
seeing
proof
dna
diff
tennis
prescription
bedroom
empty
instance
hole
pets
ride
licensed
specifically
bureau
sql
represent
conservation
pair
ideal
specs
recorded
don
pieces
finished
parks
dinner
lawyers
stress
cream
runs
trends
yeah
discover
patterns
boxes
hills
javascript
fourth
advisor
marketplace
evil
aware
shape
evolution
certificates
objectives
stations
suggested
gps
op
remains
acc
greatest
firms
concerned
euro
operator
structures
generic
encyclopedia
usage
cap
ink
charts
continuing
mixed
census
interracial
peak
tn
competitive
exist
wheel
transit
suppliers
salt
compact
poetry
lights
tracking
angel
bell
keeping
preparation
attempt
receiving
matches
accordance
width
noise
engines
forget
array
discussed
accurate
climate
reservations
pin
playstation
alcohol
instruction
managing
annotation
sister
raw
differences
walking
explain
smaller
newest
establish
gnu
happened
expressed
extent
sharp
lesbians
lane
paragraph
mathematics
aol
compensation
export
managers
aircraft
modules
conflict
conducted
versions
employer
occur
percentage
knows
describe
concern
backup
requested
citizens
heritage
personals
immediate
holding
trouble
spread
coach
agricultural
expand
supporting
audience
assigned
collections
ages
participate
plug
specialist
cook
affect
virgin
experienced
investigation
raised
hat
institution
directed
dealers
searching
sporting
helping
affected
lib
bike
totally
plate
expenses
indicate
blonde
ab
proceedings
favourite
transmission
utc
characteristics
lose
organic
seek
experiences
albums
cheats
extremely
contracts
guests
hosted
diseases
concerning
developers
equivalent
chemistry
tony
neighborhood
kits
variables
agenda
anyway
continues
tracks
advisory
cam
curriculum
logic
template
prince
circle
soil
grants
anywhere
psychology
responses
wet
investor
identification
ram
leaving
wildlife
appliances
elementary
cooking
speaking
sponsors
fox
unlimited
respond
sizes
plain
exit
entered
arm
keys
launch
wave
checking
costa
printable
holy
acts
guidance
mesh
trail
enforcement
symbol
crafts
highway
buddy
hardcover
observed
dean
setup
poll
booking
glossary
fiscal
celebrity
styles
filled
bond
channels
appendix
notify
blues
chocolate
pub
portion
scope
supplier
cables
cotton
controlled
requirement
authorities
biology
dental
border
ancient
debate
representatives
starts
pregnancy
causes
biography
leisure
attractions
learned
transactions
notebook
explorer
historic
attached
opened
husband
disabled
authorized
crazy
upcoming
concert
retirement
scores
financing
efficiency
comedy
adopted
efficient
weblog
linear
commitment
specialty
bears
jean
hop
carrier
edited
constant
visa
mouth
meter
linked
interviews
concepts
gun
reflect
pure
deliver
wonder
hell
lessons
fruit
begins
qualified
reform
lens
alerts
treated
discovery
draw
mysql
classified
relating
assume
confidence
alliance
confirm
warm
neither
offline
leaves
engineer
lifestyle
consistent
replace
clearance
connections
inventory
converter
suck
organisation
babe
checks
reached
becoming
safari
objective
indicated
sugar
crew
legs
stick
securities
pdt
relation
enabled
genre
slide
volunteer
tested
rear
democratic
enhance
exact
bound
parameter
adapter
processor
node
formal
dimensions
contribute
lock
hockey
storm
micro
colleges
laptops
mile
showed
challenges
editors
threads
bowl
supreme
brothers
recognition
presents
ref
tank
submission
dolls
estimate
encourage
navy
kid
regulatory
inspection
consumers
cancel
limits
territory
transaction
weapons
paint
delay
pilot
outlet
contributions
continuous
db
resulting
initiative
novel
pan
execution
disability
increases
ultra
winner
contractor
ph
episode
examination
potter
dish
plays
bulletin
pt
indicates
modify
oxford
truly
painting
committed
extensive
affordable
universe
candidate
databases
patent
slot
outstanding
ha
eating
perspective
planned
watching
lodge
messenger
mirror
tournament
consideration
discounts
sterling
sessions
kernel
stocks
buyers
journals
gray
catalogue
charged
broad
und
chosen
demo
lg
labour
hate
terminal
publishers
nights
behalf
liquid
rice
loop
salary
reservation
foods
gourmet
guard
properly
saving
nfl
remaining
empire
resume
twenty
newly
raise
prepare
avatar
depending
illegal
expansion
vary
hundreds
helped
premier
tomorrow
purchased
milk
decide
consent
drama
visiting
performing
downtown
keyboard
contest
collected
bands
boot
suitable
absolutely
millions
lunch
audit
push
chamber
guinea
findings
muscle
featuring
iso
implement
clicking
scheduled
polls
typical
tower
yours
sum
misc
calculator
significantly
chicken
temporary
attend
shower
sending
tonight
dear
sufficient
holdem
shell
province
catholic
oak
vat
awareness
governor
beer
seemed
contribution
measurement
swimming
spyware
formula
constitution
packaging
solar
catch
reliable
consultation
northwest
sir
doubt
earn
finder
unable
periods
classroom
tasks
democracy
attacks
wallpaper
merchandise
const
resistance
doors
symptoms
resorts
biggest
memorial
visitor
twin
forth
insert
gateway
alumni
drawing
candidates
ordered
biological
fighting
transition
happens
preferences
spy
romance
instrument
split
themes
powers
heaven
bits
pregnant
twice
classification
focused
physician
bargain
cellular
asking
blocks
normally
lo
spiritual
hunting
diabetes
suit
ml
shift
chip
res
sit
bodies
photographs
cutting
wow
writers
marks
flexible
loved
favourites
mapping
numerous
relatively
birds
satisfaction
represents
char
indexed
superior
preferred
saved
paying
cartoon
shots
intellectual
granted
choices
carbon
spending
comfortable
magnetic
interaction
listening
effectively
registry
crisis
outlook
massive
employed
bright
treat
header
cs
poverty
formed
piano
echo
grid
sheets
experimental
revolution
consolidation
displays
plasma
allowing
earnings
voip
mystery
landscape
dependent
mechanical
journey
bidding
consultants
risks
banner
applicant
charter
fig
cooperation
counties
acquisition
ports
implemented
sf
directories
recognized
dreams
blogger
notification
kg
licensing
stands
teach
occurred
textbooks
rapid
pull
hairy
diversity
reverse
deposit
seminar
investments
nasa
wheels
specify
accessibility
dutch
sensitive
templates
formats
tab
depends
boots
holds
router
concrete
editing
folder
css
completion
upload
pulse
universities
technique
contractors
voting
courts
notices
subscriptions
calculate
broadcast
converted
metro
anniversary
improvements
strip
specification
pearl
accident
nick
accessible
accessory
resident
plot
qty
possibly
airline
typically
representation
regard
pump
exists
arrangements
smooth
conferences
strike
consumption
flashing
narrow
afternoon
threat
surveys
sitting
putting
consultant
controller
ownership
committees
legislative
researchers
trailer
castle
gardens
missed
unsubscribe
antique
labels
willing
bio
molecular
upskirt
acting
heads
stored
exam
logos
residence
attorneys
antiques
density
hundred
operators
strange
sustainable
statistical
beds
breasts
mention
innovation
pcs
employers
grey
parallel
amended
operate
bills
bold
bathroom
stable
opera
definitions
doctors
lesson
cinema
asset
scan
elections
drinking
reaction
blank
enhanced
entitled
severe
generate
stainless
newspapers
hospitals
vi
deluxe
humor
aged
monitors
exception
lived
duration
bulk
successfully
pursuant
sci
fabric
edt
visits
primarily
tight
domains
capabilities
pmid
contrast
recommendation
flying
recruitment
sin
cute
organized
para
adoption
improving
expensive
meant
capture
pounds
buffalo
organisations
plane
pg
explained
seed
programmes
desire
expertise
mechanism
camping
jewellery
meets
welfare
peer
caught
eventually
marked
driven
measured
bottle
agreements
considering
innovative
massage
rubber
conclusion
closing
thousand
meat
legend
grace
ing
ks
python
monster
bang
villa
bone
columns
disorders
bugs
collaboration
detection
ftp
cookies
inner
formation
tutorial
med
engineers
entity
cruises
gate
holder
proposals
moderator
tutorials
settlement
roman
duties
valuable
tone
collectables
ethics
forever
dragon
busy
captain
fantastic
imagine
brings
heating
leg
neck
wing
governments
purchasing
scripts
abc
stereo
appointed
taste
dealing
commit
tiny
operational
rail
airlines
liberal
livecam
jay
trips
gap
sides
tube
turns
corresponding
descriptions
cache
belt
jacket
determination
animation
oracle
er
lease
productions
aviation
hobbies
proud
excess
disaster
console
commands
jr
telecommunications
instructor
giant
achieved
injuries
shipped
seats
approaches
biz
alarm
voltage
usual
loading
stamps
appeared
angle
rob
vinyl
highlights
mining
designers
ongoing
worst
imaging
betting
scientists
liberty
blackjack
era
convert
possibility
commissioner
dangerous
garage
exciting
reliability
thongs
gcc
unfortunately
respectively
volunteers
attachment
ringtone
derived
pleasure
honor
asp
oriented
eagle
desktops
pants
nurse
prayer
appointment
workshops
hurricane
quiet
luck
postage
producer
represented
mortgages
dial
responsibilities
cheese
comic
carefully
jet
productivity
investors
crown
par
underground
diagnosis
maker
crack
principle
picks
vacations
gang
semester
calculated
fetish
applies
casinos
appearance
smoke
filters
incorporated
craft
cake
notebooks
apart
fellow
blind
lounge
mad
algorithm
semi
coins
gross
strongly
cafe
valentine
ken
proteins
horror
exp
familiar
capable
till
involving
pen
investing
admission
shoe
elected
carrying
victory
sand
terrorism
joy
editions
cpu
mainly
ethnic
ran
parliament
actor
finds
seal
situations
fifth
allocated
citizen
vertical
corrections
structural
municipal
describes
prize
occurs
absolute
disabilities
consists
anytime
substance
prohibited
addressed
lies
pipe
soldiers
guardian
lecture
simulation
layout
initiatives
ill
concentration
classics
lbs
lay
interpretation
horses
dirty
deck
donate
taught
bankruptcy
mp
worker
optimization
alive
temple
substances
prove
discovered
wings
breaks
genetic
restrictions
participating
waters
promise
thin
exhibition
prefer
ridge
cabinet
modem
mph
bringing
sick
dose
evaluate
tropical
collect
bet
composition
streets
nationwide
vector
definitely
shaved
turning
buffer
purple
existence
commentary
limousines
developments
def
immigration
destinations
lets
mutual
pipeline
necessarily
syntax
attribute
prison
chairs
everyday
apparently
surrounding
mountains
moves
popularity
inquiry
checked
exhibit
throw
trend
sierra
visible
cats
desert
postposted
ya
oldest
nba
busty
coordinator
obviously
mercury
handbook
navigate
worse
summit
victims
epa
spaces
fundamental
burning
escape
coupons
somewhat
receiver
substantial
tr
progressive
boats
glance
championship
arcade
impossible
tells
obvious
fiber
depression
graph
covering
platinum
judgment
bedrooms
talks
filing
foster
modeling
passing
awarded
testimonials
trials
tissue
memorabilia
masters
bonds
cartridge
explanation
folk
org
commons
subsection
fraud
electricity
permitted
spectrum
arrival
okay
pottery
emphasis
roger
aspect
workplace
awesome
confirmed
counts
priced
wallpapers
hist
crash
lift
desired
inter
closer
assumes
heights
shadow
riding
infection
expense
grove
eligibility
venture
clinic
healing
princess
mall
entering
packet
spray
studios
involvement
dad
buttons
placement
observations
funded
winners
extend
roads
subsequent
pat
rolling
fell
motorcycle
yard
disclosure
establishment
memories
nelson
te
arrived
creates
faces
tourist
av
mayor
murder
adequate
senator
yield
presentations
grades
cartoons
pour
digest
reg
lodging
tion
dust
hence
wiki
entirely
replaced
radar
rescue
undergraduate
losses
combat
reducing
stopped
occupation
lakes
butt
donations
associations
citysearch
closely
radiation
diary
seriously
kings
shooting
adds
nsw
ear
flags
pci
baker
launched
elsewhere
pollution
conservative
guestbook
shock
effectiveness
walls
abroad
ebony
tie
ward
drawn
visited
roof
walker
demonstrate
atmosphere
suggests
kiss
beast
operated
experiment
targets
overseas
purchases
dodge
counsel
federation
pizza
invited
yards
assignment
chemicals
mod
farmers
queries
bmw
rush
absence
nearest
cluster
vendors
mpeg
whereas
yoga
serves
woods
surprise
lamp
partial
shoppers
everybody
couples
ranking
jokes
cst
http
ceo
sublime
counseling
palace
acceptable
satisfied
glad
wins
measurements
verify
globe
trusted
copper
rack
medication
warehouse
shareware
rep
receipt
supposed
ordinary
nobody
ghost
violation
configure
stability
mit
applying
southwest
boss
pride
institutional
expectations
independence
knowing
reporter
metabolism
champion
cloudy
personally
plenty
solo
sentence
throat
ignore
maria
uniform
excellence
wealth
tall
rm
somewhere
vacuum
dancing
attributes
recognize
writes
plaza
pdas
outcomes
survival
quest
publish
screening
toe
thumbnail
trans
whenever
nova
lifetime
api
pioneer
booty
forgotten
acrobat
plates
acres
venue
athletic
thermal
essays
behaviour
vital
telling
fairly
coastal
config
cf
charity
intelligent
excel
modes
obligation
wake
stupid
harbor
traveler
segment
realize
regardless
lan
enemy
puzzle
rising
aluminum
wells
opens
insight
sms
restricted
republican
secrets
lucky
latter
merchants
thick
trailers
repeat
syndrome
attendance
penalty
drum
enables
nec
builder
vista
chips
terry
flood
ease
arguments
orgy
arena
adventures
pupils
announcement
tabs
outcome
xx
appreciate
expanded
casual
grown
polish
lovely
extras
gm
centres
clause
smile
lands
troops
indoor
armed
broker
charger
regularly
believed
pine
cooling
tend
gulf
rt
rick
trucks
mechanisms
divorce
shopper
partly
customize
tradition
candy
pills
tiger
folks
sensor
exposed
telecom
hunt
angels
deputy
indicators
sealed
emissions
physicians
loaded
complaint
scenes
experiments
balls
dd
boost
spanking
scholarship
governance
mill
founded
supplements
chronic
icons
moral
den
catering
finger
keeps
pound
locate
camcorder
pl
trained
burn
implementing
roses
labs
ourselves
bread
tobacco
wooden
motors
tough
incident
gonna
dynamics
lie
crm
conversation
decrease
chest
pension
billy
revenues
emerging
worship
capability
herself
producing
churches
precision
damages
reserves
contributed
solve
shorts
reproduction
minority
diverse
amp
ingredients
ah
johnny
sole
franchise
recorder
complaints
facing
promotions
tones
passion
rehabilitation
maintaining
sight
laid
clay
defence
patches
weak
refund
towns
environments
divided
blvd
reception
amd
wise
emails
odds
correctly
insider
seminars
consequences
makers
hearts
geography
appearing
integrity
worry
discrimination
eve
carter
legacy
pleased
danger
vitamin
widely
processed
phrase
genuine
raising
implications
functionality
paradise
hybrid
reads
roles
intermediate
emotional
sons
leaf
pad
glory
platforms
bigger
billing
diesel
versus
combine
overnight
geographic
exceed
rod
fault
preliminary
districts
introduce
silk
promotional
babies
bi
compiled
romantic
revealed
specialists
generator
examine
jimmy
graham
suspension
sad
correction
wolf
slowly
authentication
communicate
rugby
supplement
showtimes
cal
portions
infant
promoting
sectors
fluid
grounds
fits
kick
regards
meal
ta
hurt
machinery
bandwidth
unlike
equation
baskets
probability
pot
dimension
wright
img
proven
schedules
admissions
cached
warren
slip
studied
reviewer
involves
quarterly
rpm
profits
devil
comply
florist
illustrated
cherry
continental
alternate
achievement
limitations
webcam
cuts
funeral
earrings
enjoyed
automated
chapters
pee
charlie
nipples
passenger
convenient
mars
tvs
sized
manga
noticed
socket
silent
literary
egg
mhz
signals
caps
orientation
pill
theft
childhood
swing
symbols
lat
meta
humans
facial
choosing
talent
dated
flexibility
seeker
wisdom
shoot
boundary
mint
offset
payday
elite
spin
holders
believes
poems
deadline
jurisdiction
robot
displaying
witness
equipped
stages
encouraged
winds
powder
acquired
assess
wash
cartridges
stones
entrance
gnome
roots
declaration
losing
attempts
gadgets
noble
automation
impacts
rev
gospel
advantages
shore
loves
induced
ll
knight
preparing
loose
aims
recipient
linking
extensions
appeals
cl
earned
illness
athletics
southeast
ieee
ho
alternatives
pending
determining
corp
personalized
gt
sh
conditioning
teenage
soap
triple
cooper
nyc
jam
secured
unusual
answered
partnerships
destruction
slots
increasingly
migration
disorder
routine
toolbar
basically
rocks
conventional
titans
applicants
wearing
axis
sought
genes
mounted
habitat
firewall
median
guns
scanner
herein
occupational
animated
judicial
adjustment
hero
integer
treatments
bachelor
attitude
camcorders
engaged
falling
basics
carpet
struct
lenses
binary
genetics
attended
difficulty
punk
collective
coalition
pi
dropped
enrollment
duke
pace
besides
wage
producers
collector
arc
hosts
interfaces
advertisers
moments
atlas
strings
dawn
representing
observation
feels
torture
deleted
coat
restoration
convenience
returning
opposition
container
yr
defendant
confirmation
app
embedded
inkjet
supervisor
wizard
corps
actors
liver
peripherals
liable
brochure
bestsellers
petition
recall
antenna
picked
assumed
departure
belief
bikini
shoulder
decor
lookup
texts
brokers
ion
diameter
doll
podcast
tit
seasons
interactions
refine
bidder
singer
herald
literacy
fails
aging
intervention
pissing
fed
plugin
attraction
diving
invite
modification
suppose
customized
reed
involve
moderate
terror
younger
thirty
mice
opposite
understood
rapidly
ban
temp
intro
assurance
clerk
happening
vast
mills
outline
amendments
receives
jeans
metropolitan
compilation
verification
fonts
odd
wrap
refers
mood
favor
veterans
quiz
sigma
gr
attractive
occasion
recordings
victim
demands
sleeping
careful
ext
beam
gardening
obligations
arrive
orchestra
sunset
tracked
moreover
minimal
polyphonic
lottery
tops
framed
aside
outsourcing
licence
adjustable
allocation
essay
discipline
ts
demonstrated
dialogue
identifying
alphabetical
camps
declared
dispatched
handheld
trace
disposal
shut
florists
packs
installing
switches
voluntary
ncaa
thou
consult
phd
greatly
blogging
mask
cycling
midnight
commonly
photographer
inform
coal
cry
messaging
quantum
intent
zoo
largely
pleasant
announce
constructed
additions
requiring
spoke
aka
arrow
engagement
sampling
rough
weird
tee
refinance
lion
inspired
holes
weddings
blade
suddenly
oxygen
cookie
meals
canyon
goto
meters
merely
calendars
arrangement
conclusions
bibliography
pointer
compatibility
stretch
furthermore
permits
cooperative
sleeve
cleaner
cricket
beef
feeding
stroke
township
rankings
measuring
cad
hats
robin
strap
headquarters
crowd
tcp
transfers
surf
transformation
remained
attachments
dir
entities
customs
administrators
personality
rainbow
hook
roulette
decline
gloves
medicare
cord
skiing
cloud
facilitate
subscriber
valve
val
explains
proceed
feelings
knife
priorities
shelf
bookstore
timing
liked
parenting
adopt
denied
incredible
freeware
donation
outer
crop
deaths
rivers
commonwealth
pharmaceutical
tales
workforce
nodes
thumbs
seeds
cited
lite
ghz
hub
targeted
organizational
realized
twelve
founder
decade
gamecube
dispute
tired
adverse
everywhere
excerpt
steam
discharge
drinks
ace
voices
acute
halloween
climbing
stood
sing
tons
perfume
carol
honest
hazardous
restore
stack
methodology
somebody
sue
housewares
reputation
resistant
democrats
recycling
hang
curve
creator
amber
qualifications
museums
coding
slideshow
tracker
variation
passage
transferred
trunk
hiking
lb
damn
headset
photograph
waves
camel
distributor
lamps
underlying
hood
wrestling
archived
photoshop
chi
gathering
projection
juice
chase
mathematical
logical
sauce
fame
extract
specialized
diagnostic
panama
payable
corporations
courtesy
criticism
automobile
confidential
rfc
statutory
accommodations
northeast
downloaded
judges
seo
retired
isp
remarks
detected
decades
paintings
walked
arising
bracelet
ins
eggs
juvenile
injection
populations
protective
afraid
acoustic
railway
cassette
initially
indicator
pointed
causing
mistake
locked
eliminate
fusion
mineral
ruby
steering
beads
fortune
preference
canvas
threshold
parish
claimed
screens
cemetery
planner
flows
stadium
exploration
fewer
sequences
coupon
nurses
ssl
stem
proxy
gangbang
astronomy
opt
drew
contests
flu
translate
announces
costume
tagged
voted
bikes
gates
adjusted
rap
tune
bishop
pulled
corn
shaped
compression
seasonal
establishing
farmer
counters
puts
constitutional
grew
perfectly
tin
slave
instantly
cultures
coaching
examined
trek
encoding
litigation
submissions
oem
heroes
painted
broadcasting
horizontal
artwork
cosmetic
resulted
portrait
terrorist
informational
ethical
carriers
mobility
floral
builders
ties
struggle
schemes
suffering
neutral
fisher
rat
spears
prospective
bedding
ultimately
joining
heading
equally
artificial
bearing
spectacular
coordination
connector
brad
combo
seniors
worlds
guilty
affiliated
activation
naturally
haven
tablet
jury
dos
tail
subscribers
charm
lawn
violent
underwear
basin
soup
potentially
ranch
constraints
crossing
inclusive
dimensional
cottage
drunk
considerable
crimes
resolved
byte
toner
nose
latex
branches
anymore
holdings
alien
locator
selecting
processors
pantyhose
plc
broke
difficulties
complexity
msg
constantly
browsing
resolve
presidential
cod
territories
thesis
thru
nylon
discs
rocky
bargains
frequent
trim
ceiling
pixels
ensuring
legislature
hospitality
gen
anybody
procurement
diamonds
espn
fleet
untitled
bunch
totals
singing
theoretical
afford
exercises
starring
referral
nhl
surveillance
optimal
quit
distinct
protocols
lung
highlight
substitute
inclusion
hopefully
brilliant
turner
sucking
cents
ti
gel
spoken
omega
evaluated
stayed
civic
assignments
manuals
sees
termination
watched
saver
thereof
grill
households
gs
redeem
rogers
grain
aaa
authentic
regime
wanna
wishes
bull
architectural
depend
differ
movements
ranging
repairs
breath
amenities
virtually
mart
candle
hanging
colored
authorization
tale
verified
formerly
projector
situated
comparative
std
seeks
herbal
loving
strictly
routing
docs
psychological
surprised
retailer
vitamins
elegant
gains
renewal
vid
genealogy
opposed
deemed
scoring
expenditure
panties
sisters
critics
connectivity
spots
algorithms
hacker
similarly
margin
coin
solely
fake
salon
collaborative
fda
excluding
turbo
headed
voters
cure
commander
arch
thinks
suggestion
hdtv
soldier
asin
aimed
bomb
harm
interval
mirrors
spotlight
tricks
reset
brush
investigate
thy
panels
repeated
assault
connecting
spare
logistics
deer
tongue
bowling
danish
pal
monkey
proportion
filename
skirt
invest
honey
um
drawings
significance
scenario
ye
lovers
atomic
approx
symposium
gauge
essentials
junction
protecting
faced
mat
solving
transmitted
weekends
screenshots
produces
oven
ted
intensive
chains
sixth
engage
deviant
noon
switching
quoted
adapters
correspondence
farms
imports
supervision
cheat
bronze
expenditures
sandy
separation
testimony
suspect
celebrities
macro
sender
mandatory
boundaries
crucial
syndication
gym
celebration
kde
adjacent
filtering
tuition
spouse
exotic
viewer
signup
threats
puzzles
reaching
vb
damaged
cams
receptor
piss
laugh
surgical
destroy
citation
pitch
autos
yo
premises
proved
offensive
imperial
dozen
deployment
teeth
cloth
studying
colleagues
stamp
lotus
salmon
separated
cargo
tan
directive
mate
starter
upgrades
likes
butter
pepper
weapon
luggage
burden
chef
tapes
zones
races
isle
stylish
slim
maple
grocery
offshore
governing
retailers
depot
comp
alt
pie
blend
ls
occasionally
cbs
attending
emission
spec
finest
realty
bow
recruiting
apparent
instructional
autumn
traveling
probe
midi
permissions
biotechnology
toilet
ranked
jackets
routes
packed
excited
outreach
mounting
recover
tied
balanced
prescribed
timely
talked
upskirts
debug
delayed
chuck
reproduced
hon
dale
explicit
calculation
villas
consolidated
exclude
peeing
occasions
brooks
equations
newton
oils
exceptional
anxiety
bingo
whilst
spatial
respondents
unto
ceramic
prompt
precious
minds
annually
considerations
scanners
atm
pays
cox
fingers
sunny
delivers
necklace
musicians
composite
unavailable
cedar
arranged
theaters
advocacy
stud
fold
essentially
designing
threaded
qualify
fingering
hopes
assessments
cms
mason
diagram
burns
pumps
ejaculation
footwear
peoples
victor
pos
attach
licenses
utils
removing
advised
spider
phys
ranges
pairs
sensitivity
trails
preservation
isolated
interim
assisted
divine
streaming
approve
chose
compound
intensity
technological
syndicate
abortion
dialog
venues
blast
wellness
calcium
antivirus
addressing
pole
discounted
shield
harvest
membrane
previews
constitute
locally
concluded
pickup
desperate
mothers
nascar
demonstration
governmental
manufactured
candles
graduation
mega
bend
sailing
variations
moms
sacred
addiction
morocco
chrome
refused
brake
exterior
greeting
ecology
glen
delays
synthesis
olive
undefined
unemployment
cyber
scored
enhancement
clone
velocity
lambda
relay
composed
tears
performances
oasis
baseline
cab
angry
fa
societies
silicon
identical
petroleum
compete
lover
belong
lips
escort
retention
exchanges
pond
rolls
soundtrack
wondering
daddy
ferry
rabbit
profession
seating
dam
cnn
separately
physiology
collecting
exports
tire
participant
scholarships
recreational
chad
electron
loads
friendship
heather
passport
motel
unions
treasury
warrant
frozen
occupied
josh
royalty
scales
rally
observer
sunshine
strain
drag
ceremony
somehow
arrested
expanding
provincial
investigations
icq
ripe
rely
medications
gained
dying
laundry
stuck
placing
stops
homework
adjust
assessed
advertiser
enabling
encryption
filling
downloadable
sophisticated
imposed
silence
scsi
focuses
soviet
possession
cu
laboratories
treaty
vocal
trainer
organ
stronger
volumes
advances
vegetables
lemon
toxic
dns
thumbnails
darkness
nuts
nail
implied
span
stockings
joke
respondent
packing
statute
rejected
satisfy
destroyed
shelter
chapel
gamespot
manufacture
layers
wordpress
guided
vulnerability
accountability
celebrate
accredited
appliance
compressed
mixture
bench
univ
tub
rider
scheduling
radius
perspectives
mortality
logging
borders
pads
butts
inns
bobby
impressive
sheep
accordingly
architect
railroad
lectures
challenging
wines
nursery
harder
cups
ash
microwave
cheapest
accidents
relocation
contributors
salad
tender
violations
foam
temperatures
paste
clouds
competitions
discretion
preserve
poem
vibrator
unsigned
staying
cosmetics
theories
repository
praise
concentrations
vibrators
veteran
streams
landing
signing
executed
negotiations
realistic
cgi
showcase
integral
asks
relax
generating
congressional
synopsis
hardly
prairie
reunion
composer
bean
sword
absent
photographic
sells
hoping
accessed
spirits
modifications
coral
pixel
float
bias
imported
paths
bubble
acquire
contrary
millennium
tribune
vessel
acids
focusing
viruses
cheaper
admitted
dairy
admit
fancy
equality
achieving
tap
stickers
fisheries
exceptions
reactions
leasing
beliefs
macromedia
companion
squad
scroll
relate
divisions
swim
wages
additionally
suffer
forests
fellowship
invalid
concerts
martial
males
retain
colours
execute
tunnel
genres
patents
copyrights
chaos
mastercard
wheat
chronicles
obtaining
beaver
updating
distribute
readings
decorative
confused
compiler
enlargement
eagles
bases
vii
accused
bee
campaigns
unity
loud
conjunction
bride
rats
defines
airports
instances
indigenous
begun
brunette
packets
anchor
socks
validation
parade
corruption
stat
trigger
incentives
cholesterol
gathered
notified
differential
beaches
folders
dramatic
surfaces
terrible
routers
pendant
dresses
baptist
scientist
starsmerchant
hiring
clocks
arthritis
bios
females
nevertheless
reflects
taxation
fever
cuisine
surely
practitioners
transcript
myspace
theorem
inflation
thee
pray
stylus
compounds
pope
drums
contracting
topless
structured
reasonably
jeep
chicks
bare
hung
cattle
mba
radical
graduates
rover
recommends
controlling
treasure
reload
distributors
flame
tanks
assuming
monetary
elderly
pit
mono
particles
floating
extraordinary
tile
indicating
spell
hottest
coordinate
exclusively
alleged
limitation
widescreen
compile
squirting
struck
illustration
warnings
construct
apps
inquiries
bridal
annex
mag
gsm
inspiration
tribal
curious
affecting
freight
rebate
meetup
eclipse
downloading
rec
shuttle
aggregate
stunning
cycles
affects
forecasts
detect
actively
ciao
ampland
knee
prep
complicated
chem
fastest
butler
injured
decorating
payroll
cookbook
expressions
ton
courier
uploaded
hints
collapse
connectors
twinks
unlikely
gif
pros
conflicts
techno
beverage
tribute
wired
immune
travelers
forestry
barriers
cant
rarely
gpl
infected
offerings
genesis
barrier
argue
incorrect
trains
metals
bicycle
furnishings
letting
arise
thereby
irc
particle
perception
minerals
advise
humidity
bottles
boxing
renaissance
pathology
bra
ordinance
photographers
infections
chess
operates
configured
survive
festivals
menus
possibilities
duck
reveal
amino
phi
contributing
herbs
clinics
cow
missions
lying
costumes
strict
dive
circulation
drill
offense
threesome
protest
handjob
assumption
hobby
tries
invention
nickname
technician
inline
executives
enquiries
washing
staffing
cognitive
exploring
trick
enquiry
closure
raid
timber
volt
intense
div
playlist
registrar
showers
supporters
ruling
steady
dirt
statutes
withdrawal
drops
predicted
wider
cancellation
plugins
enrolled
sensors
screw
ministers
publicly
hourly
blame
freebsd
veterinary
prostores
reseller
dist
handed
suffered
intake
informal
relevance
incentive
butterfly
mechanics
heavily
swingers
fifty
headers
mistakes
numerical
geek
uncle
defining
counting
reflection
sink
accompanied
assure
invitation
devoted
sodium
randy
spirituality
hormone
meanwhile
proprietary
timothy
brick
grip
naval
medieval
porcelain
avi
bridges
pichunter
captured
watt
decent
casting
translated
shortly
columnists
pins
warrior
diploma
cabin
innocent
scanning
ide
consensus
polo
copying
rpg
delivering
cordless
horn
fired
journalism
pd
trivia
frog
grammar
intention
disagree
tires
logs
undertaken
hazard
retro
statewide
semiconductor
episodes
boolean
circular
anger
diy
mainland
illustrations
suits
chances
interact
snap
happiness
arg
substantially
bizarre
fruits
identifier
ribbon
calculations
doe
jpeg
conducting
startup
ati
kissing
wal
handy
swap
exempt
crops
reduces
accomplished
calculators
geometry
impression
abs
flip
guild
correlation
gorgeous
capitol
sim
dishes
rna
nervous
refuse
extends
fragrance
mcdonald
replica
plumbing
tribe
neighbors
trades
superb
buzz
transparent
nuke
rid
trinity
handled
legends
boom
calm
champions
floors
selections
projectors
inappropriate
exhaust
comparing
shanghai
speaks
vocational
copied
farming
pharmacies
fork
troy
roller
introducing
batch
organize
appreciated
alter
edges
mixing
handles
fitted
harmony
distinguished
asthma
projected
assumptions
shareholders
twins
developmental
rip
regulated
triangle
amend
anticipated
oriental
reward
completing
hydrogen
webshots
sprint
comparable
chick
advocate
sims
confusion
copyrighted
tray
inputs
warranties
genome
escorts
thong
medal
paperbacks
coaches
vessels
harbour
walks
sucks
sol
keyboards
sage
knives
vulnerable
arrange
artistic
bat
honors
booth
indie
reflected
unified
bones
breed
detector
ignored
polar
fallen
precise
respiratory
notifications
mainstream
invoice
evaluating
lip
subcommittee
sap
gather
suse
maternity
backed
colonial
motels
forming
embassy
cave
journalists
slight
proceeds
indirect
amongst
wool
foundations
arrest
volleyball
horizon
nu
deeply
toolbox
marina
liabilities
prizes
browsers
decreased
patio
tolerance
surfing
creativity
describing
optics
pursue
lightning
overcome
eyed
quotations
grab
inspector
attract
beans
bookmarks
disable
snake
succeed
lending
oops
reminder
nipple
xi
searched
behavioral
riverside
bathrooms
plains
ht
insights
abilities
initiated
karaoke
trap
lonely
fool
nonprofit
suspended
hereby
observe
containers
attitudes
berry
collar
simultaneously
racial
integrate
sociology
mobiles
screenshot
exhibitions
confident
retrieved
exhibits
officially
consortium
dies
terrace
bacteria
replied
seafood
novels
recipients
playboy
ought
delicious
traditions
jail
safely
finite
kidney
periodically
fixes
sends
durable
allied
throws
moisture
roster
referring
nasdaq
transform
timer
tablets
tuning
gotten
educators
futures
vegetable
verse
highs
humanities
independently
wanting
custody
scratch
launches
alignment
bk
comm
competitors
nhs
rocket
aye
bullet
towers
racks
lace
nasty
visibility
latitude
consciousness
tumor
ugly
deposits
mistress
encounter
trustees
watts
reprints
hart
resolutions
accessing
forty
tubes
attempted
col
midlands
priest
queue
trance
locale
biol
bundle
hammer
invasion
witnesses
runner
rows
administered
notion
sq
skins
mailed
spelling
arctic
exams
rewards
beneath
strengthen
defend
medicaid
infrared
seventh
gods
une
welsh
belly
aggressive
advertisements
quarters
stolen
cia
sublimedirectory
soonest
disturbed
determines
sculpture
poly
ears
dod
fist
naturals
motivation
lenders
pharmacology
fitting
fixtures
bloggers
mere
agrees
passengers
quantities
petersburg
consistently
powerpoint
cons
surplus
elder
sonic
obituaries
cheers
dig
taxi
punishment
appreciation
subsequently
om
zoning
gravity
providence
thumb
restriction
incorporate
backgrounds
treasurer
guitars
essence
flooring
lightweight
mighty
athletes
humanity
transcription
complications
scholars
dpi
scripting
gis
remembered
galaxy
snapshot
caring
loc
worn
synthetic
segments
testament
expo
dominant
twist
specifics
itunes
stomach
partially
buried
newbie
minimize
ranks
wilderness
debut
generations
tournaments
deny
anatomy
sponsorship
headphones
fraction
trio
proceeding
cube
defects
uncertainty
breakdown
marker
reconstruction
subsidiary
strengths
clarity
rugs
encouraging
furnished
settled
folding
emirates
terrorists
airfare
comparisons
beneficial
distributions
vaccine
crap
fate
viewpicture
promised
penny
robust
bookings
threatened
republicans
discusses
gui
porter
gras
jungle
responded
rim
abstracts
zen
ivory
alpine
dis
prediction
pharmaceuticals
andale
fabulous
remix
alias
thesaurus
individually
battlefield
literally
newer
ecological
spice
oval
implies
cg
soma
cooler
appraisal
consisting
maritime
periodic
submitting
overhead
ascii
prospect
shipment
breeding
citations
geographical
donor
tension
trash
shapes
tier
fwd
earl
manor
envelope
homeland
disclaimers
championships
excluded
breeds
rapids
disco
bailey
aus
endif
finishing
emotions
wellington
incoming
prospects
lexmark
cleaners
hwy
eternal
cashiers
cite
aboriginal
remarkable
rotation
preventing
productive
boulevard
ix
gdp
pig
metric
compliant
minus
penalties
imagination
hotmail
refurbished
varied
closest
activated
actress
mess
conferencing
assign
politicians
lit
accommodate
tigers
aurora
una
slides
premiere
lender
villages
shade
chorus
rhythm
digit
argued
dietary
symphony
sudden
accepting
precipitation
lions
findlaw
pools
tb
lyric
isolation
speeds
sustained
matched
approximate
rope
rational
programmer
fighters
chambers
dump
greetings
inherited
warming
incomplete
vocals
chronicle
fountain
chubby
grave
legitimate
biographies
burner
yrs
foo
investigator
plaintiff
gentle
prisoners
deeper
hose
nightlife
footage
howto
worthy
reveals
architects
saints
entrepreneur
carries
freelance
duo
excessive
screensaver
saves
regarded
valuation
unexpected
cigarette
fog
characteristic
lobby
outlined
consequently
headline
treating
punch
appointments
gotta
cowboy
narrative
enormous
karma
consist
queens
academics
pubs
quantitative
shemales
screensavers
subdivision
tribes
vip
defeat
clicks
distinction
naughty
hazards
insured
livestock
exemption
tenant
sustainability
cabinets
tattoo
shake
algebra
shadows
holly
formatting
silly
nutritional
mercy
freely
sunrise
wrapping
mild
fur
weblogs
timeline
tar
belongs
readily
affiliation
soc
fence
nudist
infinite
ensures
relatives
clan
legally
shame
satisfactory
revolutionary
bracelets
sync
civilian
telephony
mesa
fatal
remedy
realtors
breathing
briefly
thickness
adjustments
graphical
genius
discussing
aerospace
fighter
meaningful
flesh
retreat
adapted
barely
wherever
estates
rug
democrat
borough
maintains
failing
shortcuts
retained
marble
extending
specifies
hull
surrey
briefing
accreditation
blackberry
highland
meditation
modular
microphone
combining
instrumental
giants
organizing
shed
balloon
moderators
memo
ham
solved
tide
standings
partition
invisible
consoles
funk
fbi
magnet
translations
jaguar
reel
sheer
commodity
posing
kilometers
bind
thanksgiving
rand
urgent
guarantees
infants
cylinder
witch
buck
indication
eh
congratulations
tba
puppy
acre
graphs
surround
cigarettes
revenge
expires
enemies
lows
controllers
aqua
consultancy
finances
accepts
enjoying
conventions
patrol
smell
pest
coordinates
rca
carnival
roughly
sticker
promises
responding
reef
physically
divide
stakeholders
gst
consecutive
satin
deserve
attempting
mailto
promo
representations
worried
tunes
garbage
competing
combines
mas
phrases
peninsula
boring
dom
accurately
speeches
reaches
schema
considers
sofa
catalogs
ministries
vacancies
quizzes
parliamentary
obj
prefix
barrel
typing
nerve
planets
deficit
boulder
pointing
renew
coupled
viii
metadata
circuits
floppy
texture
handbags
jar
somerset
incurred
acknowledge
thoroughly
thunder
tent
caution
identifies
questionnaire
qualification
locks
modelling
namely
miniature
dept
hack
dare
euros
interstate
pirates
aerial
hawk
consequence
rebel
systematic
perceived
origins
hired
makeup
textile
lamb
presenting
cos
troubleshooting
indexes
pac
centuries
magnitude
fragrances
vocabulary
licking
earthquake
vpn
fundraising
fcc
markers
weights
geological
assessing
lasting
wicked
eds
introduces
roommate
webcams
pushed
webmasters
computational
participated
junk
handhelds
wax
answering
impressed
slope
reggae
failures
poet
conspiracy
surname
theology
nails
evident
whats
rides
rehab
epic
organizer
nut
allergy
sake
twisted
combinations
preceding
merit
enzyme
planes
tackle
disks
condo
amplifier
arbitrary
prominent
retrieve
sans
worldcat
titanium
irs
fairy
builds
contacted
shaft
lean
bye
cdt
recorders
occasional
postings
innovations
kitty
postcards
dude
drain
fires
blessed
reviewing
favors
potato
panic
explicitly
sticks
citizenship
excuse
reforms
basement
onion
strand
pf
sandwich
lawsuit
alto
informative
girlfriend
cheque
hierarchy
influenced
banners
reject
abandoned
circles
italic
beats
merry
mil
scuba
gore
complement
cult
dash
passive
valued
cage
checklist
bangbus
requesting
courage
scenarios
gazette
extraction
batman
elevation
hearings
lap
utilization
beverages
calibration
eval
efficiently
ping
textbook
dried
entertaining
prerequisite
frontier
settle
stopping
refugees
knights
hypothesis
medicines
flux
derby
peaceful
altered
regression
doctrine
scenic
trainers
enhancements
renewable
intersection
passwords
sewing
consistency
collectors
conclude
recognised
celebs
propose
lighter
rage
uh
astrology
advisors
pavilion
tactics
trusts
occurring
supplemental
travelling
talented
pillow
induction
precisely
shorter
spreading
provinces
relying
finals
steal
parcel
refined
fifteen
widespread
incidence
fears
predict
boutique
acrylic
rolled
tuner
incidents
rays
toddler
enhancing
flavor
alike
homeless
horrible
hungry
metallic
acne
blocked
interference
warriors
listprice
libs
undo
atmospheric
pk
sagem
knowledgestorm
halo
ppm
parental
referenced
strikes
lesser
publicity
marathon
ant
proposition
gays
pressing
gasoline
apt
dressed
scout
exec
dealt
inf
warcraft
charms
catalyst
trader
bucks
allowance
vcr
denial
uri
designation
thrown
prepaid
raises
gem
duplicate
criterion
badge
wrist
civilization
heath
tremendous
ballot
varying
remedies
validity
trustee
handjobs
weighted
squirt
performs
plastics
realm
corrected
jenny
helmet
salaries
postcard
elephant
encountered
tsunami
scholar
nickel
internationally
surrounded
psi
buses
geology
pct
creatures
coating
commented
wallet
cleared
vids
accomplish
boating
drainage
corners
broader
vegetarian
rouge
yeast
qld
pas
clearing
investigated
ambassador
coated
intend
contacting
vegetation
doom
findarticles
specially
routines
hitting
beings
bite
issn
aquatic
reliance
habits
striking
myth
infectious
podcasts
gig
continuity
brook
outputs
phenomenon
ensemble
insulin
assured
biblical
weed
conscious
accent
eleven
wives
ambient
utilize
mileage
oecd
prostate
adaptor
auburn
unlock
pledge
vampire
relates
nitrogen
xerox
dice
merger
softball
referrals
quad
dock
differently
firewire
mods
framing
organised
musician
blocking
sorts
integrating
limiting
dispatch
revisions
restored
hint
armor
riders
chargers
remark
dozens
varies
reasoning
rendered
picking
charitable
guards
annotated
convinced
openings
buys
replacing
researcher
watershed
councils
occupations
acknowledged
nudity
pockets
granny
pork
equilibrium
viral
inquire
pipes
characterized
laden
cottages
realtor
merge
privilege
develops
qualifying
chassis
estimation
barn
pushing
fleece
pediatric
fare
asus
pierce
dressing
techrepublic
sperm
bald
craps
frost
institutes
mold
dame
sally
yacht
prefers
drilling
brochures
herb
alot
ate
breach
whale
traveller
appropriations
suspected
tomatoes
benchmark
beginners
instructors
highlighted
stationery
idle
mustang
unauthorized
clusters
antibody
competent
momentum
fin
wiring
pastor
mud
uni
shark
contributor
demonstrates
phases
grateful
emerald
gradually
laughing
grows
cliff
desirable
tract
ballet
journalist
bumper
afterwards
religions
garlic
hostels
shine
explosion
banned
briefs
signatures
diffs
cove
ozone
disciplines
mu
daughters
conversations
radios
tariff
opponent
pasta
simplified
muscles
serum
wrapped
swift
motherboard
runtime
inbox
focal
bibliographic
distant
incl
champagne
decimal
deviation
superintendent
dip
nbc
samba
hostel
housewives
employ
penguin
magical
influences
inspections
irrigation
miracle
manually
reprint
wt
hydraulic
centered
flex
yearly
penetration
wound
belle
`,dt=`centre programme theatre colour favourite organisation catalogue labour favourites grey organisations jewellery collectables behaviour centres defence licence colours enquiries enquiry harbour modelling cheque recognised travelling adaptor organised traveller afterwards
center color jewelry favorite labor defense behavior favorites theater mom colors neighborhood gray humor honor fiber counseling harbor traveler aluminum enrollment aging favor colored traveling theaters moms offense neighbors honors behavioral kilometers favors flavor pediatric centered
center color jewelry favorite defense behavior favorites theater mom colors neighborhood gray humor honor fiber counseling harbor traveler aluminum enrollment aging favor colored traveling theaters moms offense neighbors honors behavioral kilometers favors flavor pediatric centered
center color jewelry favorite programme labor defense behavior favorites theater colors neighborhood organisation gray humor organisations collectables honor fiber counseling harbor traveler enrollment favor colored traveling theaters offense enquiries enquiry neighbors honors behavioral kilometers favors recognised flavor adaptor organised pediatric centered
center color jewelry favorite labor defense behavior favorites theater mom colors neighborhood gray humor honor fiber counseling harbor traveler aluminum enrollment aging favor colored traveling theaters moms offense neighbors honors behavioral kilometers favors flavor pediatric centered
`;function ut(e,n,t,r){if(t.has(n.kind)||!n.text.trim())return null;const i=Array.from(e).slice(0,n.start).join("").length;if(e.slice(i,i+n.text.length)!==n.text)return null;const l=n.kind==="Spelling"||n.kind==="Typo";if(l&&new RegExp("^\\p{Lu}","u").test(n.text)&&/[^.!?\n]\s*["'\u201c\u2018(]?$/u.test(e.slice(0,i))&&!/[.!?]\s*["'\u201c\u2018(]?$/u.test(e.slice(0,i)))return null;const o=[...new Set(n.fixes.map(c=>c.kind===1?"":c.kind===2?n.text+c.text:c.text).map(c=>/\s$/.test(n.text)?c:c.trimEnd()))].filter(c=>c!==n.text).slice(0,3);return o.length?{wrong:n.text,right:o[0],more:o.slice(1),at:i,kind:l?"spelling":r.has(n.kind)?"word":"grammar",why:l?"This word isn't in the dictionary.":n.message.replace(/`([^`]*)`/g,"“$1”").split(/\n/)[0].slice(0,200)}:null}function se(e){const n=new Map(e.map((t,r)=>[t,r]));return(t,r)=>{const i=/(?:^|[\s("'\u201c\u2018\u2014-])([A-Za-z]{3,})$/.exec(t)?.[1];if(!i||/[A-Z]/.test(i.slice(1)))return"";const l=i.toLowerCase();let o="",c=1/0;const _=new Map;for(const m of r.matchAll(/[A-Za-z]{5,}/g)){const f=m[0].toLowerCase();f.startsWith(l)&&_.set(f,(_.get(f)??0)+1)}for(const[m,f]of n)f<c&&m.length>=l.length+2&&m.startsWith(l)&&(o=m,c=f);for(const[m,f]of _)f>=2&&m.length>=l.length+2&&400/f<c&&(o=m,c=400/f);const y=n.get(l);return o&&!(y!==void 0&&y<Math.max(c*3,3e3))?o.slice(l.length):""}}const pt=new Set(["WordChoice","Eggcorn","Malapropism","Enhancement","Redundancy","Usage","Nonstandard"]),ft=new Set(["Style","Readability","Regionalism","Formatting"]),ae=gt.trim().split(`
`);let O,jn=-1,oe=se(ae);async function mt(e){if(O&&e===jn)return O;jn=e,O=new Ze({binary:_t,dialect:e}),await O.setup();const n=new Set((dt.split(`
`)[e]??"").split(" "));return oe=se(ae.filter(t=>!n.has(t))),O}let In=Promise.resolve();self.onmessage=({data:e})=>{In=In.then(async()=>{try{const n=await mt(e.dialect);if(!e.text)return self.postMessage({n:e.n,issues:[],next:""});const r=(await n.lint(e.text,{language:"plaintext"})).map(i=>{const l=i.span(),o=ut(e.text,{kind:i.lint_kind(),text:i.get_problem_text(),start:l.start,message:i.message(),fixes:i.suggestions().map(c=>({kind:c.kind(),text:c.get_replacement_text()}))},ft,pt);return i.free(),o}).filter(Boolean);self.postMessage({n:e.n,issues:r,next:e.next?oe(e.before,e.mine):""})}catch(n){O=void 0,jn=-1,self.postMessage({n:e.n,failed:String(n)})}})};
