/*! LICENSE: 9870.93012b1382.js.LICENSE.txt */
(globalThis.rspackChunkfrontend_core=globalThis.rspackChunkfrontend_core||[]).push([[9870],{322678(e,t,n){"use strict";var i=n(124994);Object.defineProperty(t,"__esModule",{value:!0}),t.defaultCodeshellOpts=void 0,t.fetchUserPreference=function(e){return l()[e]},t.getCodeBody=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1?arguments[1]:void 0,n=arguments.length>2?arguments[2]:void 0,i=e;if(t.trim()&&0===i.indexOf(t)&&(i=i.substr(t.length)),n.trim()){var r=i.lastIndexOf(n);r>0&&(i=i.substr(0,r))}return i.endsWith("\n")||(i="".concat(i,"\n")),i},t.getCodeshellUserOpts=l,t.getLocalStorageValue=function(e){return a.get(e)},t.setLocalStorageValue=function(e,t){a.set(e,t)},t.setUserPreference=function(e,t){var n,i,o=l();o[e]=t,"tabSize"===e?o.indentUnit=t:"mode"===e?o.keyMap=({vim:"vim",emacs:"emacs",normal:"sublime"})[t]:"intellisense"===e?(n=t,r.default.set("enableIntellisenseUserPref",n)):"theme"===e&&(i=t,r.default.set("hacker_editor_theme",{light:"light",dark:"dark",contrast:"dark"}[i]||i)),a.set("codeshellUserOpts",JSON.stringify(o))};var r=i(n(302733)),o=i(n(655239)),a="function"==typeof $&&$.jStorage||o.default,s=t.defaultCodeshellOpts={theme:"light",tabSize:4,intellisense:!0,mode:"normal",keyMap:"sublime",indentUnit:4};function l(){var e=a.get("codeshellUserOpts"),t=!1;if(e)try{e=JSON.parse(e)}catch(n){e=s,t=!0}else e=s,t=!0;return t&&a.set("codeshellUserOpts",JSON.stringify(s)),e}},655239(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.lStore=t.default=void 0;var i=n(973335),r=t.lStore="u"<typeof localStorage?new i.BaseStoreObject:localStorage,o=new i.Storage(r,"jStorage");"u">typeof window&&(window.jStorage=o,window.$=window.$||{},window.$.jStorage=o),t.default=o},973335(e,t,n){"use strict";var i=n(124994);Object.defineProperty(t,"__esModule",{value:!0}),t.Storage=t.BaseStoreObject=void 0;var r=i(n(443693)),o=i(n(517383)),a=i(n(334579)),s=i(n(829511)),l=i(n(728452)),d=i(n(863072)),c=i(n(361837)),u=n(642861);function p(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,i)}return n}t.BaseStoreObject=function(e){(0,s.default)(i,e);var t,n=(t=function(){if("u"<typeof Reflect||!Reflect.construct||Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch(e){return!1}}(),function(){var e,n=(0,d.default)(i);return e=t?Reflect.construct(n,arguments,(0,d.default)(this).constructor):n.apply(this,arguments),(0,l.default)(this,e)});function i(){return(0,o.default)(this,i),n.apply(this,arguments)}return(0,a.default)(i,[{key:"setItem",value:function(e,t){this[e]=t}},{key:"getItem",value:function(e){return this[e]}},{key:"removeItem",value:function(e){delete this[e]}}]),i}((0,c.default)(Object)),t.Storage=function(){function e(t,n){var i=this,a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};(0,o.default)(this,e),(0,r.default)(this,"dbName",void 0),(0,r.default)(this,"namespace",void 0),(0,r.default)(this,"intermediateStore",{}),(0,r.default)(this,"persistentStore",void 0),(0,r.default)(this,"onWindowUnload",void 0),(0,r.default)(this,"flushIntervalID",void 0);var s=a.namespace,l=void 0===s?"":s,d=a.persistOnUnload,c=a.flushInterval;this.dbName=n,this.namespace=l,this.persistentStore=t,!l&&n&&this.initBaseStore(void 0===d||d,n),this.flushIntervalID=setInterval(function(){return i.flush()},void 0===c?3e3:c)}return(0,a.default)(e,[{key:"initBaseStore",value:function(e,t){var n=this;try{var i=this.persistentStore.getItem(t);if(i){var r=JSON.parse(i);this.intermediateStore=r}}catch(e){this.intermediateStore={}}e&&!(0,u.isServer)()&&window.addEventListener("beforeunload",function(){return n.flush()})}},{key:"flush",value:function(){try{this.persistentStore.setItem(this.dbName,JSON.stringify(this.intermediateStore))}catch(e){console.error(e)}}},{key:"getKey",value:function(e){return this.namespace?"".concat(this.namespace,"-").concat(e):e}},{key:"setItem",value:function(e,t){this.intermediateStore[this.getKey(e)]=t}},{key:"getItem",value:function(e){return this.intermediateStore[this.getKey(e)]}},{key:"set",value:function(e,t){return this.setItem(e,t)}},{key:"get",value:function(e){return this.getItem(e)}},{key:"removeItem",value:function(e){delete this.intermediateStore[this.getKey(e)]}},{key:"deleteKey",value:function(e){return this.removeItem(e)}},{key:"storageObj",value:function(){return function(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?p(Object(n),!0).forEach(function(t){(0,r.default)(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):p(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}({},this.intermediateStore)}},{key:"index",value:function(){return Object.keys(this.intermediateStore)}},{key:"removePrefix",value:function(e){var t=this;Object.keys(this.intermediateStore).forEach(function(n){n.startsWith(e)&&delete t.intermediateStore[n]})}},{key:"createNamespace",value:function(e){if(!e)throw Error("Cannot create storage without namespace");var t=Object.create(this);return t.namespace=this.getKey(e),t}},{key:"remove",value:function(){this.namespace&&this.removePrefix(this.namespace)}}]),e}()},505619(e,t){"use strict";t.default=t.LSP_LANGUAGES=void 0;var n={c:{mime:"text/x-csrc",label:"C",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"#include <stdio.h>\n#include <string.h>\n#include <math.h>\n#include <stdlib.h>\n\nint main() {\n\n    /* Enter your code here. Read input from STDIN. Print output to STDOUT */    \n    return 0;\n}\n",suffix:"clang",langId:1,lsp:"c",extension:"c"},cpp:{mime:"text/x-c++src",label:"C++11",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"#include <cmath>\n#include <cstdio>\n#include <vector>\n#include <iostream>\n#include <algorithm>\nusing namespace std;\n\n\nint main() {\n    /* Enter your code here. Read input from STDIN. Print output to STDOUT */   \n    return 0;\n}\n",suffix:"clang",langId:2,lsp:"cpp",extension:"cpp"},java:{mime:"text/x-java",label:"Java 7",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.math.*;\nimport java.util.regex.*;\n\npublic class Solution {\n\n    public static void main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution. */\n    }\n}",suffix:"java",langId:3,lsp:"java",extension:"java"},csharp:{mime:"text/x-csharp",label:"C#",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"using System;\nusing System.Collections.Generic;\nusing System.IO;\nclass Solution {\n    static void Main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution */\n    }\n}",suffix:"csharp",langId:9,lsp:"csharp",extension:"cs"},hack:{mime:"text/x-hhvm",label:"Hack",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",defaultText:'use namespace HH\\Lib\\IO;\n\n<<__EntryPoint>>\nasync function main(): Awaitable<void> {\n await IO\request_output()->writeAllAsync("Hello World!\n");\n',fold:"brace",langId:82,extension:"hack"},haskell:{mime:"text/x-haskell",label:"Haskell",headEnd:"-- Head ends here",tailStart:"-- Tail starts here",fold:"indent",defaultText:"-- Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:12,extension:"hs"},php:{mime:"text/x-php",label:"PHP",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:'<?php\n$_fp = fopen("php://stdin", "r");\n/* Enter your code here. Read input from STDIN. Print output to STDOUT */\n\n?>',suffix:"php",langId:7,lsp:"php",extension:"php"},python:{mime:"text/x-python",label:"Python 2",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"python",langId:5,lsp:"python",extension:"py"},perl:{mime:"text/x-perl",label:"Perl",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"brace",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:6,extension:"pl"},ruby:{mime:"text/x-ruby",label:"Ruby",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"ruby",langId:8,extension:"rb",lsp:"ruby"},bash:{mime:"text/x-sh",label:"BASH",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"brace",defaultText:"",suffix:"",langId:14,extension:"sh",syntax:"shell",lsp:"bash"},oracle:{mime:"text/x-plsql",label:"Oracle (PL/SQL enabled)",fold:"indent",defaultText:"",suffix:"",langId:11,extension:"sql",syntax:"sql",lsp:"sql",headEnd:"",tailStart:""},mysql:{mime:"text/x-plsql",label:"MySQL",fold:"indent",defaultText:"",suffix:"",langId:10,extension:"sql",lsp:"mysql",headEnd:"",tailStart:""},sql:{mime:"text/x-plsql",label:"SQL",fold:"indent",defaultText:"",suffix:"",syntax:"mysql",extension:"sql",lsp:"sql",headEnd:"",tailStart:""},postgresql:{mime:"text/x-plsql",label:"PostgreSQL",fold:"indent",defaultText:"",suffix:"",langId:78,extension:"sql",lsp:"sql",headEnd:"",tailStart:""},clojure:{mime:"text/x-scheme",label:"Clojure",headEnd:"; Head ends here",tailStart:"; Tail starts here",fold:"indent",defaultText:"; Enter your code here. Read input from STDIN. Print output to STDOUT\n;",suffix:"",langId:13,extension:"clj"},scala:{mime:"text/x-scala",label:"Scala",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"object Solution {\n\n    def main(args: Array[String]) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution\n*/\n    }\n}",suffix:"",langId:15,lsp:"scala",extension:"scala"},code:{mime:"text/plain",label:"Generic",fold:"brace",suffix:"",extension:"txt",defaultText:"",headEnd:"",tailStart:""},text:{mime:"text/plain",label:"Plain Text",fold:"indent",defaultText:"",suffix:"",langId:28,extension:"txt",headEnd:"",tailStart:""},markdown:{mime:"text/markdown",label:"Markdown",fold:"indent",defaultText:"",suffix:"",langId:80,extension:"md",headEnd:"",tailStart:""},brainfuck:{mime:"text/plain",label:"Brainf**k",fold:"indent",suffix:"",langId:19,extension:"bf",defaultText:"",headEnd:"",tailStart:""},javascript:{mime:"text/javascript",label:"JavaScript (Node.js)",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:'function processData(input) {\n    //Enter your code here\n} \n\nprocess.stdin.resume();\nprocess.stdin.setEncoding("ascii");\n_input = "";\nprocess.stdin.on("data", function (input) {\n    _input += input;\n});\n\nprocess.stdin.on("end", function () {\n   processData(_input);\n});\n',suffix:"tern",langId:20,lsp:"javascript",extension:"js"},typescript:{mime:"text/typescript",label:"TypeScript",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"'use strict';\n\nprocess.stdin.resume();\nprocess.stdin.setEncoding('utf-8');\nlet inputString: string = '';\nlet inputLines: string[] = [];\nlet currentLine: number = 0;\nprocess.stdin.on('data', function(inputStdin: string): void {\n    inputString += inputStdin;\n});\n\nprocess.stdin.on('end', function(): void {\n    inputLines = inputString.split('\\n');\n    inputString = '';\n    main();\n});\n\nfunction readLine(): string {\n    return inputLines[currentLine++];\n}\n\nfunction main() {\n    // Enter your code here\n}",suffix:"",langId:66,lsp:"typescript",extension:"ts"},d:{mime:"text/x-d",label:"D",fold:"brace",defaultText:"/* Enter your code here. Read input from STDIN. Print output to STDOUT */",suffix:"",langId:22,extension:"d",headEnd:"",tailStart:""},go:{mime:"text/x-go",label:"Go",fold:"brace",defaultText:'package main\nimport "fmt"\n\nfunc main() {\n //Enter your code here. Read input from STDIN. Print output to STDOUT\n}',suffix:"go",langId:21,lsp:"go",extension:"go",headEnd:"",tailStart:""},lua:{mime:"text/x-lua",label:"Lua",headEnd:"-- Head ends here",tailStart:"-- Tail starts here",fold:"indent",defaultText:"-- Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:18,extension:"lua"},erlang:{mime:"text/x-erlang",label:"Erlang",fold:"indent",defaultText:"% Enter your code here. Read input from STDIN. Print output to STDOUT\n% Your class should be named solution\n\n-module(solution).\n-export([main/0]).\n\nmain() ->\n	.\n",suffix:"",langId:16,extension:"erl",headEnd:"",tailStart:""},sbcl:{mime:"text/x-common-lisp",label:"Common Lisp (SBCL)",headEnd:"; Head ends here",tailStart:"; Tail starts here",fold:"indent",defaultText:";; Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:26,extension:"sbcl"},ocaml:{mime:"text/x-ocaml",label:"OCaml",fold:"indent",defaultText:"(* Enter your code here. Read input from STDIN. Print output to STDOUT *)",suffix:"",langId:23,extension:"ml",headEnd:"",tailStart:""},pascal:{mime:"text/x-pascal",label:"Pascal",headEnd:"{ Head ends here }",tailStart:"{ Tail starts here }",fold:"indent",defaultText:"(* Enter your code here. Read input from STDIN. Print output to STDOUT *)",suffix:"",langId:25,extension:"pas"},python3:{mime:"text/x-python",label:"Python 3",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"python3",langId:30,lsp:"python3",extension:"py",syntax:"python"},groovy:{mime:"text/x-groovy",label:"Groovy",headEnd:"// Head ends here",tailStart:"// Tail starts here",fold:"brace",defaultText:"//Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:31,extension:"groovy"},text_pseudo:{mime:"text/plain",label:"Plain Text",fold:"indent",suffix:"",langId:7,extension:"txt",defaultText:"",headEnd:"",tailStart:""},objectivec:{mime:"text/x-csrc",label:"Objective-C",headEnd:"// Head ends here",tailStart:"// Tail starts here",fold:"brace",defaultText:"//Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"clang",langId:32,extension:"m",syntax:"objective-c"},fsharp:{mime:"text/x-fsharp",label:"F#",headEnd:"// Head ends here",tailStart:"// Tail starts here",fold:"indent",defaultText:"//Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:33,extension:"fs"},visualbasic:{mime:"text/x-vb",label:"VB.NET",headEnd:"' Head ends here",tailStart:"' Tail starts here",fold:"indent",defaultText:"'Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:37,extension:"vb",syntax:"vb"},cobol:{mime:"text/x-cobol",label:"COBOL",headEnd:"* Head ends here",tailStart:"* Tail starts here",fold:"indent",defaultText:"*Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:36,extension:"cobol"},tsql:{mime:"text/x-plsql",label:"MS SQL Server",suffix:"",langId:42,extension:"tsql",syntax:"sql",defaultText:"",lsp:"sql",headEnd:"",tailStart:""},lolcode:{label:"LOLCODE",headEnd:"BTW Head ends here",tailStart:"BTW Tail starts here",fold:"indent",defaultText:"BTW Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:38,extension:"lolcode"},smalltalk:{mime:"text/x-stsrc",label:"Smalltalk",headEnd:'" Head ends here"',tailStart:'" Tail starts here"',fold:"indent",defaultText:'"Enter your code here. Read input from STDIN. Print output to STDOUT"',suffix:"",langId:39,extension:"st",syntax:"st"},tcl:{mime:"text/x-tcl",label:"Tcl",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"brace",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:40,extension:"tcl"},html:{mime:"text/html",label:"HTML",headEnd:"\x3c!-- Head ends here --\x3e",tailStart:"\x3c!-- Tail starts here --\x3e",fold:"tag",defaultText:"\x3c!-- Enter your code here --\x3e",suffix:"",extension:"html"},css:{mime:"text/css",label:"CSS",headEnd:"/* Head ends here */",tailStart:"/* Tails starts here */",fold:"brace",defaultText:"/* Enter your code here*/",suffix:"",extension:"css"},java8:{mime:"text/x-java",label:"Java 8",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*;\nimport java.util.*;\n\npublic class Solution {\n\n    public static void main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution. */\n    }\n}",suffix:"java",langId:43,lsp:"java",extension:"java",syntax:"java"},db2:{mime:"text/x-plsql",label:"DB2",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"indent",suffix:"",langId:44,extension:"db2",syntax:"sql",lsp:"sql",defaultText:""},octave:{mime:"text/x-octave",label:"Octave",headEnd:"# Head ends here",tailStart:"# Tail starts here ",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:46,extension:"octave"},r:{mime:"text/x-rsrc",label:"R",headEnd:"# Head ends here",tailStart:"# Tail starts here ",fold:"brace",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:24,extension:"r"},xquery:{mime:"application/xquery",label:"XQuery",headEnd:"(: Head ends here :)",tailStart:"(: Tail starts here :)",fold:"indent",defaultText:"(: Enter your code here. Read input from STDIN. Print output to STDOUT :)",suffix:"",langId:48,extension:"xquery"},racket:{mime:"text/x-scheme",label:"Racket",headEnd:"; Head ends here",tailStart:"; Tail starts here",fold:"brace",defaultText:"#lang racket\n; Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:49,extension:"rkt"},xml:{mime:"text/xml",label:"XML",headEnd:"\x3c!-- Head ends here --\x3e",tailStart:"\x3c!-- Tail starts here --\x3e",fold:"tag",defaultText:"\x3c!-- Enter your code here --\x3e",suffix:"",extension:"xml"},rust:{mime:"text/x-rustsrc",label:"Rust",headEnd:"// Head ends here",tailStart:"// Tail starts here",fold:"brace",defaultText:"// Enter your code here ",suffix:"",langId:50,extension:"rs"},swift:{mime:"text/x-swift",label:"Swift",tailStart:"// Tail starts here",fold:"brace",defaultText:"import Foundation\n\n// Enter your code here ",suffix:"swift",langId:51,extension:"swift",lsp:"swift",headEnd:""},fortran:{mime:"text/x-fortran",label:"Fortran",headEnd:"! Head ends here",tailStart:"! Tail starts here",fold:"indent",defaultText:"! Enter your code here ",suffix:"",langId:54,extension:"fortran"},elixir:{mime:"text/elixir",label:"Elixir",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"defmodule Solution do\n#Enter your code here. Read input from STDIN. Print output to STDOUT\nend",suffix:"",langId:52,extension:"ex"},ada:{mime:"text/x-adasrc",label:"Ada",headEnd:"-- Head ends here",tailStart:"-- Tail starts here",fold:"indent",defaultText:"with Ada.Text_IO, Ada.Integer_Text_IO;\nuse Ada;\n\nprocedure Solution is\n-- Enter your code here. Read input from STDIN. Print output to STDOUT\n\n\nend Solution",suffix:"",langId:53,extension:"ada"},nim:{mime:"text/nim",label:"Nim",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here ",suffix:"",extension:"nim"},julia:{mime:"text/x-julia",label:"Julia",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here ",suffix:"",langId:57,extension:"julia"},pypy:{mime:"text/x-python",label:"Pypy 2",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:61,extension:"py",syntax:"python"},pypy3:{mime:"text/x-python",label:"Pypy 3",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:62,extension:"py",syntax:"python"},cpp14:{mime:"text/x-c++src",label:"C++14",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"#include <cmath>\n#include <cstdio>\n#include <vector>\n#include <iostream>\n#include <algorithm>\nusing namespace std;\n\n\nint main() {\n    /* Enter your code here. Read input from STDIN. Print output to STDOUT */   \n    return 0;\n}\n",suffix:"clang",langId:58,lsp:"cpp",extension:"cpp",syntax:"cpp"},coffeescript:{mime:"text/x-coffeescript",label:"CoffeeScript",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here",suffix:"",langId:59,extension:"coffeescript"},kotlin:{mime:"text/x-kotlin",label:"Kotlin",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*\nimport java.util.*\n\nfun main(args: Array<String>) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. */\n}",suffix:"",lsp:"kotlin",langId:71,extension:"kt"},dart:{mime:"text/x-dart",label:"Dart",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"// Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",lsp:"dart",langId:27,extension:"dart"},whitespace:{label:"Whitespace",headEnd:"Head ends here",tailStart:"Tail starts here",fold:"indent",defaultText:"Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",extension:"ws"},java15:{mime:"text/x-java",label:"Java 15",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*;\nimport java.util.*;\n\npublic class Solution {\n\n    public static void main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution. */\n    }\n}",suffix:"java",langId:75,lsp:"java15",extension:"java",syntax:"java"},java17:{mime:"text/x-java",label:"Java 17",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*;\nimport java.util.*;\n\npublic class Solution {\n\n    public static void main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution. */\n    }\n}",suffix:"java",langId:79,lsp:"java17",extension:"java",syntax:"java"},java21:{mime:"text/x-java",label:"Java 21",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*;\nimport java.util.*;\n\npublic class Solution {\n\n    public static void main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution. */\n    }\n}",suffix:"java",langId:81,lsp:"java21",extension:"java",syntax:"java"},cpp20:{mime:"text/x-c++src",label:"C++20",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"#include <cmath>\n#include <cstdio>\n#include <vector>\n#include <iostream>\n#include <algorithm>\nusing namespace std;\n\n\nint main() {\n    /* Enter your code here. Read input from STDIN. Print output to STDOUT */   \n    return 0;\n}\n",suffix:"clang",langId:76,lsp:"cpp",extension:"cpp",syntax:"cpp"},cpp23:{mime:"text/x-c++src",label:"C++23",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"#include <cmath>\n#include <cstdio>\n#include <vector>\n#include <iostream>\n#include <algorithm>\nusing namespace std;\n\n\nint main() {\n    /* Enter your code here. Read input from STDIN. Print output to STDOUT */   \n    return 0;\n}\n",suffix:"clang",langId:80,lsp:"cpp23",extension:"cpp",syntax:"cpp"},verilog:{mime:"text/x-verilog",label:"Verilog",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"indent",defaultText:"module main;\n  initial\n    begin\n      /* Enter your code here. Read input from STDIN. Print output to STDOUT */\n      \n      $finish;\n    end\nendmodule",suffix:"",langId:77,extension:"v"}};t.LSP_LANGUAGES=Object.keys(n).filter(function(e){return void 0!==n[e].lsp}),t.default=n},674359(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.DocCommentHighlightRules=void 0;var i=n(655470),r=n(938706).TextHighlightRules,o=function e(){this.$rules={start:[{token:"comment.doc.tag",regex:"@[\\w\\d_]+"},e.getTagRule(),{defaultToken:"comment.doc",caseInsensitive:!0}]}};t.DocCommentHighlightRules=o,i.inherits(o,r),o.getTagRule=function(e){return{token:"comment.doc.tag.storage.type",regex:"\\b(?:TODO|FIXME|XXX|HACK)\\b"}},o.getStartRule=function(e){return{token:"comment.doc",regex:"\\/\\*(?=\\*)",next:e}},o.getEndRule=function(e){return{token:"comment.doc",regex:"\\*\\/",next:e}}},655470(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.inherits=void 0,t.inherits=function(e,t){e.super_=t,e.prototype=Object.create(t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}})}},938706(e,t){"use strict";function n(e){return(n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}Object.defineProperty(t,"__esModule",{value:!0}),t.TextHighlightRules=void 0;var i=function(){this.$rules={start:[{token:"empty_line",regex:"^$"},{defaultToken:"text"}]}};t.TextHighlightRules=i,(function(){this.addRules=function(e,t){if(!t){for(var n in e)this.$rules[n]=e[n];return}for(var n in e){for(var i=e[n],r=0;r<i.length;r++){var o=i[r];(o.next||o.onMatch)&&("string"==typeof o.next&&0!==o.next.indexOf(t)&&(o.next=t+o.next),o.nextState&&0!==o.nextState.indexOf(t)&&(o.nextState=t+o.nextState))}this.$rules[t+n]=i}},this.getRules=function(){return this.$rules},this.embedRules=function(e,t,i,r,o){var a="function"==typeof e?new e().getRules():e;if(r)for(var s=0;s<r.length;s++)r[s]=t+r[s];else for(var l in r=[],a)r.push(t+l);if(this.addRules(a,t),i)for(var d=Array.prototype[o?"push":"unshift"],s=0;s<r.length;s++)d.apply(this.$rules[r[s]],function e(t){if("object"!==n(t)||!t)return t;if(Array.isArray(t)){i=[];for(var i,r=0;r<t.length;r++)i[r]=e(t[r]);return i}if("[object Object]"!==Object.prototype.toString.call(t))return t;for(var r in i={},t)i[r]=e(t[r]);return i}(i));this.$embeds||(this.$embeds=[]),this.$embeds.push(t)},this.getEmbeds=function(){return this.$embeds};var e=function(e,t){return("start"!=e||t.length)&&t.unshift(this.nextState,e),this.nextState},t=function(e,t){return t.shift(),t.shift()||"start"};this.normalizeRules=function(){var n=0,i=this.$rules;Object.keys(i).forEach(function r(o){var a=i[o];a.processed=!0;for(var s=0;s<a.length;s++){var l=a[s],d=null;Array.isArray(l)&&(d=l,l={}),!l.regex&&l.start&&(l.regex=l.start,l.next||(l.next=[]),l.next.push({defaultToken:l.token},{token:l.token+".end",regex:l.end||l.start,next:"pop"}),l.token=l.token+".start",l.push=!0);var c=l.next||l.push;if(c&&Array.isArray(c)){var u=l.stateName;!u&&("string"!=typeof(u=l.token)&&(u=u[0]||""),i[u]&&(u+=n++)),i[u]=c,l.next=u,r(u)}else"pop"==c&&(l.next=t);if(l.push&&(l.nextState=l.next||l.push,l.next=e,delete l.push),l.rules)for(var p in l.rules)i[p]?i[p].push&&i[p].push.apply(i[p],l.rules[p]):i[p]=l.rules[p];var f="string"==typeof l?l:l.include;if(f&&(d=Array.isArray(f)?f.map(function(e){return i[e]}):i[f]),d){var m=[s,1].concat(d);l.noEscape&&(m=m.filter(function(e){return!e.next})),a.splice.apply(a,m),s--}l.keywordMap&&(l.token=this.createKeywordMapper(l.keywordMap,l.defaultToken||"text",l.caseInsensitive),delete l.defaultToken)}},this)},this.createKeywordMapper=function(e,t,n,i){var r=Object.create(null);return Object.keys(e).forEach(function(t){var o=e[t];n&&(o=o.toLowerCase());for(var a=o.split(i||"|"),s=a.length;s--;)r[a[s]]=t}),Object.getPrototypeOf(r)&&(r.__proto__=null),this.$keywordList=Object.keys(r),e=null,n?function(e){return r[e.toLowerCase()]||t}:function(e){return r[e]||t}},this.getKeywords=function(){return this.$keywords}}).call(i.prototype)},346312(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=2e3,i=function(e){for(var t in this.states=e,this.regExps={},this.matchMappings={},this.states){for(var n=this.states[t],i=[],r=0,o=this.matchMappings[t]={defaultToken:"text"},a="g",s=[],l=0;l<n.length;l++){var d=n[l];if(d.defaultToken&&(o.defaultToken=d.defaultToken),d.caseInsensitive&&(a="gi"),null!=d.regex){d.regex instanceof RegExp&&(d.regex=d.regex.toString().slice(1,-1));var c=d.regex,u=RegExp("(?:("+c+")|(.))").exec("a").length-2;Array.isArray(d.token)?1==d.token.length||1==u?d.token=d.token[0]:u-1!=d.token.length?(this.reportError("number of classes and regexp groups doesn't match",{rule:d,groupCount:u-1}),d.token=d.token[0]):(d.tokenArray=d.token,d.token=null,d.onMatch=this.$arrayTokens):"function"!=typeof d.token||d.onMatch||(u>1?d.onMatch=this.$applyToken:d.onMatch=d.token),u>1&&(/\\\d/.test(d.regex)?c=d.regex.replace(/\\([0-9]+)/g,function(e,t){return"\\"+(parseInt(t,10)+r+1)}):(u=1,c=this.removeCapturingGroups(d.regex)),d.splitRegex||"string"==typeof d.token||s.push(d)),o[r]=l,r+=u,i.push(c),d.onMatch||(d.onMatch=null)}}i.length||(o[0]=0,i.push("$")),s.forEach(function(e){e.splitRegex=this.createSplitterRegexp(e.regex,a)},this),this.regExps[t]=RegExp("("+i.join(")|(")+")|($)",a)}};(function(){this.$setMaxTokenCount=function(e){n=0|e},this.$applyToken=function(e){var t=this.splitRegex.exec(e).slice(1),n=this.token.apply(this,t);if("string"==typeof n)return[{type:n,value:e}];for(var i=[],r=0,o=n.length;r<o;r++)t[r]&&(i[i.length]={type:n[r],value:t[r]});return i},this.$arrayTokens=function(e){if(!e)return[];var t=this.splitRegex.exec(e);if(!t)return"text";for(var n=[],i=this.tokenArray,r=0,o=i.length;r<o;r++)t[r+1]&&(n[n.length]={type:i[r],value:t[r+1]});return n},this.removeCapturingGroups=function(e){return e.replace(/\\.|\[(?:\\.|[^\\\]])*|\(\?[:=!]|(\()/g,function(e,t){return t?"(?:":e})},this.createSplitterRegexp=function(e,t){if(-1!=e.indexOf("(?=")){var n=0,i=!1,r={};e.replace(/(\\.)|(\((?:\?[=!])?)|(\))|([\[\]])/g,function(e,t,o,a,s,l){return i?i="]"!=s:s?i=!0:a?(n==r.stack&&(r.end=l+1,r.stack=-1),n--):o&&(n++,1!=o.length&&(r.stack=n,r.start=l)),e}),null!=r.end&&/^\)*$/.test(e.substr(r.end))&&(e=e.substring(0,r.start)+e.substr(r.end))}return"^"!=e.charAt(0)&&(e="^"+e),"$"!=e.charAt(e.length-1)&&(e+="$"),new RegExp(e,(t||"").replace("g",""))},this.getLineTokens=function(e,t){if(t&&"string"!=typeof t){var i=t.slice(0);"#tmp"===(t=i[0])&&(i.shift(),t=i.shift())}else var i=[];var r=t||"start",o=this.states[r];o||(r="start",o=this.states[r]);var a=this.matchMappings[r],s=this.regExps[r];s.lastIndex=0;for(var l,d=[],c=0,u=0,p={type:null,value:""};l=s.exec(e);){var f=a.defaultToken,m=null,h=l[0],g=s.lastIndex;if(g-h.length>c){var b=e.substring(c,g-h.length);p.type==f?p.value+=b:(p.type&&d.push(p),p={type:f,value:b})}for(var v=0;v<l.length-2;v++)if(void 0!==l[v+1]){f=(m=o[a[v]]).onMatch?m.onMatch(h,r,i,e):m.token,m.next&&(r="string"==typeof m.next?m.next:m.next(r,i),(o=this.states[r])||(this.reportError("state doesn't exist",r),r="start",o=this.states[r]),a=this.matchMappings[r],c=g,(s=this.regExps[r]).lastIndex=g),m.consumeLineEnd&&(c=g);break}if(h){if("string"==typeof f)m&&!1===m.merge||p.type!==f?(p.type&&d.push(p),p={type:f,value:h}):p.value+=h;else if(f){p.type&&d.push(p),p={type:null,value:""};for(var v=0;v<f.length;v++)d.push(f[v])}}if(c==e.length)break;if(c=g,u++>n){for(u>2*e.length&&this.reportError("infinite loop with in ace tokenizer",{startState:t,line:e});c<e.length;)p.type&&d.push(p),p={value:e.substring(c,c+=2e3),type:"overflow"};r="start",i=[];break}}return p.type&&d.push(p),i.length>1&&i[0]!==r&&i.unshift("#tmp",r),{tokens:d,state:i.length?i:r}},this.reportError=function(){console.log(arguments)}}).call(i.prototype),t.default=i},208780(e,t,n){"use strict";function i(e){return(i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"Tokenizer",{enumerable:!0,get:function(){return o.default}}),Object.defineProperty(t,"TextHighlightRules",{enumerable:!0,get:function(){return a.TextHighlightRules}}),Object.defineProperty(t,"DocCommentHighlightRules",{enumerable:!0,get:function(){return s.DocCommentHighlightRules}}),Object.defineProperty(t,"AVAILABLE_LANGUAGES",{enumerable:!0,get:function(){return l.AVAILABLE_LANGUAGES}}),Object.defineProperty(t,"registerRulesForLanguage",{enumerable:!0,get:function(){return l.registerRulesForLanguage}}),t.oop=void 0;var r,o=(r=n(346312))&&r.__esModule?r:{default:r},a=n(938706),s=n(674359),l=n(421395);function d(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return d=function(){return e},e}t.oop=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!==i(e)&&"function"!=typeof e)return{default:e};var t=d();if(t&&t.has(e))return t.get(e);var n={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o)){var a=r?Object.getOwnPropertyDescriptor(e,o):null;a&&(a.get||a.set)?Object.defineProperty(n,o,a):n[o]=e[o]}return n.default=e,t&&t.set(e,n),n}(n(655470))},421395(e,t,n){"use strict";function i(e){return(i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}Object.defineProperty(t,"__esModule",{value:!0}),t.registerRulesForLanguage=function(e,t){var n=new a.default(t.getRules());return o.languages.setTokensProvider(e,{getInitialState:function(){return new l("")},tokenize:function(e,t){var i=n.getLineTokens(e,t.state),r=i.tokens,o=i.state,a=0,s=r.map(function(e){var t={startIndex:a,scopes:e.type};return a+=e.value.length,t});return{endState:new l(o),tokens:s}}})},t.AVAILABLE_LANGUAGES=t.State=void 0;var r,o=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!==i(e)&&"function"!=typeof e)return{default:e};var t=s();if(t&&t.has(e))return t.get(e);var n={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o)){var a=r?Object.getOwnPropertyDescriptor(e,o):null;a&&(a.get||a.set)?Object.defineProperty(n,o,a):n[o]=e[o]}return n.default=e,t&&t.set(e,n),n}(n(926240)),a=(r=n(346312))&&r.__esModule?r:{default:r};function s(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return s=function(){return e},e}var l=function(){var e;function t(e){if(!(this instanceof t))throw TypeError("Cannot call a class as a function");this.state=e}return e=[{key:"equals",value:function(e){return e===this||e.state===this.state}},{key:"clone",value:function(){return new t(this.state)}}],function(e,t){for(var n=0;n<t.length;n++){var i=t[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(e,i.key,i)}}(t.prototype,e),t}();t.State=l,t.AVAILABLE_LANGUAGES=["ada","cobol","d","dart","elixir","erlang","fortran","groovy","haskell","julia","ocaml","octave","racket","sbcl","scala"]},109006(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=function(){var e=this.createKeywordMapper({"support.function":"count|min|max|avg|sum|rank|now|coalesce|main",keyword:"abort|else|new|return|abs|elsif|not|reverse|abstract|end|null|accept|entry|select|access|exception|of|separate|aliased|exit|or|some|all|others|subtype|and|for|out|synchronized|array|function|overriding|at|tagged|generic|package|task|begin|goto|pragma|terminate|body|private|then|if|procedure|type|case|in|protected|constant|interface|until||is|raise|use|declare|range|delay|limited|record|when|delta|loop|rem|while|digits|renames|with|do|mod|requeue|xor","constant.language":"true|false|null"},"identifier",!0);this.$rules={start:[{token:"comment",regex:"--.*$"},{token:"string",regex:'".*?"'},{token:"string",regex:"'.'"},{token:"constant.numeric",regex:"[+-]?\\d+(?:(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)?\\b"},{token:e,regex:"[a-zA-Z_$][a-zA-Z0-9_$]*\\b"},{token:"keyword.operator",regex:"\\+|\\-|\\/|\\/\\/|%|<@>|@>|<@|&|\\^|~|<|>|<=|=>|==|!=|<>|="},{token:"paren.lparen",regex:"[\\(]"},{token:"paren.rparen",regex:"[\\)]"},{token:"text",regex:"\\s+"}]}};r.inherits(a,o),t.default=a},457201(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=function(){var e=this.createKeywordMapper({"support.function":"count|min|max|avg|sum|rank|now|coalesce|main",keyword:"ACCEPT|MERGE|SUM|ADD||MESSAGE|TABLE|ADVANCING|MODE|TAPE|AFTER|MULTIPLY|TEST|ALL|NEGATIVE|TEXT|ALPHABET|NEXT|THAN|ALSO|NO|THEN|ALTERNATE|NOT|THROUGH|AND|NUMBER|THRU|ANY|OCCURS|TIME|ARE|OF|TO|AREA|OFF|TOP||ASCENDING|OMITTED|TRUE|ASSIGN|ON|TYPE|AT|OPEN|UNIT|AUTHOR|OR|UNTIL|BEFORE|OTHER|UP|BLANK|OUTPUT|USE|BLOCK|PAGE|USING|BOTTOM|PERFORM|VALUE|BY|PIC|VALUES|CALL|PICTURE|WHEN|CANCEL|PLUS|WITH|CD|POINTER|WRITE|CHARACTER|POSITION||ZERO|CLOSE|POSITIVE|ZEROS|COLUMN|PROCEDURE|ZEROES|COMMA|PROGRAM|COMMON|PROGRAM-ID|COMMUNICATION|QUOTE|COMP|RANDOM|COMPUTE|READ|CONTAINS|RECEIVE|CONFIGURATION|RECORD|CONTINUE|REDEFINES|CONTROL|REFERENCE|COPY|REMAINDER|COUNT|REPLACE|DATA|REPORT|DATE|RESERVE|DAY|RESET|DELETE|RETURN|DESTINATION|REWIND|DISABLE|REWRITE|DISPLAY|RIGHT|DIVIDE|RUN|DOWN|SAME|ELSE|SEARCH|ENABLE|SECTION|END|SELECT|ENVIRONMENT|SENTENCE|EQUAL|SET|ERROR|SIGN|EXIT|SEQUENTIAL|EXTERNAL|SIZE|FLASE|SORT|FILE|SOURCE|LENGTH|SPACE|LESS|STANDARD|LIMIT|START|LINE|STOP|LOCK|STRING|LOW-VALUE|SUBTRACT","constant.language":"true|false|null"},"identifier",!0);this.$rules={start:[{token:"comment",regex:"\\*.*$"},{token:"string",regex:'".*?"'},{token:"string",regex:"'.*?'"},{token:"constant.numeric",regex:"[+-]?\\d+(?:(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)?\\b"},{token:e,regex:"[a-zA-Z_$][a-zA-Z0-9_$]*\\b"},{token:"keyword.operator",regex:"\\+|\\-|\\/|\\/\\/|%|<@>|@>|<@|&|\\^|~|<|>|<=|=>|==|!=|<>|="},{token:"paren.lparen",regex:"[\\(]"},{token:"paren.rparen",regex:"[\\)]"},{token:"text",regex:"\\s+"}]}};r.inherits(a,o),t.default=a},756878(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=i.DocCommentHighlightRules,s=function(){var e="class|struct|union|template|interface|enum|macro",t={token:"constant.language.escape",regex:"\\\\(?:(?:x[0-9A-F]{2})|(?:[0-7]{1,3})|(?:['\"\\?0abfnrtv\\\\])|(?:u[0-9a-fA-F]{4})|(?:U[0-9a-fA-F]{8}))"},n="/|/\\=|&|&\\=|&&|\\|\\|\\=|\\|\\||\\-|\\-\\=|\\-\\-|\\+|\\+\\=|\\+\\+|\\<|\\<\\=|\\<\\<|\\<\\<\\=|\\<\\>|\\<\\>\\=|\\>|\\>\\=|\\>\\>\\=|\\>\\>\\>\\=|\\>\\>|\\>\\>\\>|\\!|\\!\\=|\\!\\<\\>|\\!\\<\\>\\=|\\!\\<|\\!\\<\\=|\\!\\>|\\!\\>\\=|\\?|\\$|\\=|\\=\\=|\\*|\\*\\=|%|%\\=|\\^|\\^\\=|\\^\\^|\\^\\^\\=|~|~\\=|\\=\\>|#",i=this.$keywords=this.createKeywordMapper({"keyword.modifier":"abstract|align|debug|deprecated|export|extern|const|final|in|inout|out|ref|immutable|lazy|nothrow|override|package|pragma|private|protected|public|pure|scope|shared|__gshared|synchronized|static|volatile","keyword.control":"break|case|continue|default|do|else|for|foreach|foreach_reverse|goto|if|return|switch|while|catch|try|throw|finally|version|assert|unittest|with","keyword.type":"auto|bool|char|dchar|wchar|byte|ubyte|float|double|real|cfloat|creal|cdouble|cent|ifloat|ireal|idouble|int|long|short|void|uint|ulong|ushort|ucent|function|delegate|string|wstring|dstring|size_t|ptrdiff_t|hash_t|Object",keyword:"this|super|import|module|body|mixin|__traits|invariant|alias|asm|delete|typeof|typeid|sizeof|cast|new|in|is|typedef|__vector|__parameters","keyword.storage":e,punctation:"\\.|\\,|;|\\.\\.|\\.\\.\\.","keyword.operator":n,"constant.language":"null|true|false|__DATE__|__EOF__|__TIME__|__TIMESTAMP__|__VENDOR__|__VERSION__|__FILE__|__MODULE__|__LINE__|__FUNCTION__|__PRETTY_FUNCTION__"},"identifier"),r="[a-zA-Z_¡-￿][a-zA-Z\\d_¡-￿]*\\b";this.$rules={start:[{token:"comment",regex:"\\/\\/.*$"},a.getStartRule("doc-start"),{token:"comment",regex:"\\/\\*",next:"star-comment"},{token:"comment.shebang",regex:"^\\s*#!.*"},{token:"comment",regex:"\\/\\+",next:"plus-comment"},{onMatch:function(e,t,n){return n.unshift(this.next,e.substr(2)),"string"},regex:'q"(?:[\\[\\(\\{\\<]+)',next:"operator-heredoc-string"},{onMatch:function(e,t,n){return n.unshift(this.next,e.substr(2)),"string"},regex:'q"(?:[a-zA-Z_]+)$',next:"identifier-heredoc-string"},{token:"string",regex:'[xr]?"',next:"quote-string"},{token:"string",regex:"[xr]?`",next:"backtick-string"},{token:"string",regex:"[xr]?['](?:(?:\\\\.)|(?:[^'\\\\]))*?['][cdw]?"},{token:["keyword","text","paren.lparen"],regex:/(asm)(\s*)({)/,next:"d-asm"},{token:["keyword","text","paren.lparen","constant.language"],regex:"(__traits)(\\s*)(\\()("+r+")"},{token:["keyword","text","variable.module"],regex:"(import|module)(\\s+)((?:"+r+"\\.?)*)"},{token:["keyword.storage","text","entity.name.type"],regex:"("+e+")(\\s*)("+r+")"},{token:["keyword","text","variable.storage","text"],regex:"(alias|typedef)(\\s*)("+r+")(\\s*)"},{token:"constant.numeric",regex:"0[xX][0-9a-fA-F_]+(l|ul|u|f|F|L|U|UL)?\\b"},{token:"constant.numeric",regex:"[+-]?\\d[\\d_]*(?:(?:\\.[\\d_]*)?(?:[eE][+-]?[\\d_]+)?)?(l|ul|u|f|F|L|U|UL)?\\b"},{token:"entity.other.attribute-name",regex:"@"+r},{token:i,regex:"[a-zA-Z_][a-zA-Z0-9_]*\\b"},{token:"keyword.operator",regex:n},{token:"punctuation.operator",regex:"\\?|\\:|\\,|\\;|\\.|\\:"},{token:"paren.lparen",regex:"[[({]"},{token:"paren.rparen",regex:"[\\])}]"},{token:"text",regex:"\\s+"}],"star-comment":[{token:"comment",regex:"\\*\\/",next:"start"},{defaultToken:"comment"}],"plus-comment":[{token:"comment",regex:"\\+\\/",next:"start"},{defaultToken:"comment"}],"quote-string":[t,{token:"string",regex:'"[cdw]?',next:"start"},{defaultToken:"string"}],"backtick-string":[t,{token:"string",regex:"`[cdw]?",next:"start"},{defaultToken:"string"}],"operator-heredoc-string":[{onMatch:function(e,t,n){e=e.substring(e.length-2,e.length-1);var i={">":"<","]":"[",")":"(","}":"{"};return -1!=Object.keys(i).indexOf(e)&&(e=i[e]),e!=n[1]||(n.shift(),n.shift()),"string"},regex:'(?:[\\]\\)}>]+)"',next:"start"},{token:"string",regex:"[^\\]\\)}>]+"}],"identifier-heredoc-string":[{onMatch:function(e,t,n){return(e=e.substring(0,e.length-1))!=n[1]||(n.shift(),n.shift()),"string"},regex:'^(?:[A-Za-z_][a-zA-Z0-9]+)"',next:"start"},{token:"string",regex:"[^\\]\\)}>]+"}],"d-asm":[{token:"paren.rparen",regex:"\\}",next:"start"},{token:"keyword.instruction",regex:"[a-zA-Z]+",next:"d-asm-instruction"},{token:"text",regex:"\\s+"}],"d-asm-instruction":[{token:"constant.language",regex:/AL|AH|AX|EAX|BL|BH|BX|EBX|CL|CH|CX|ECX|DL|DH|DX|EDX|BP|EBP|SP|ESP|DI|EDI|SI|ESI/i},{token:"identifier",regex:"[a-zA-Z]+"},{token:"string",regex:'".*"'},{token:"comment",regex:"//.*$"},{token:"constant.numeric",regex:"[0-9.xA-F]+"},{token:"punctuation.operator",regex:"\\,"},{token:"punctuation.operator",regex:";",next:"d-asm"},{token:"text",regex:"\\s+"}]},this.embedRules(a,"doc-",[a.getEndRule("start")])};s.metaData={comment:"D language",fileTypes:["d","di"],firstLineMatch:"^#!.*\\b[glr]?dmd\\b.",foldingStartMarker:"(?x)/\\*\\*(?!\\*)|^(?![^{]*?//|[^{]*?/\\*(?!.*?\\*/.*?\\{)).*?\\{\\s*($|//|/\\*(?!.*?\\*/.*\\S))",foldingStopMarker:"(?<!\\*)\\*\\*/|^\\s*\\}",keyEquivalent:"^~D",name:"D",scopeName:"source.d"},r.inherits(s,o),t.default=s},884949(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=i.DocCommentHighlightRules,s=function(){var e=this.createKeywordMapper({"constant.language.dart":"true|false|null","variable.language.dart":"this|super","keyword.control.dart":"try|catch|finally|throw|rethrow|assert|break|case|continue|default|do|else|for|if|in|return|switch|while|new|deferred|async|await","keyword.declaration.dart":"abstract|class|extends|external|factory|implements|get|native|operator|set|typedef|with|enum","storage.modifier.dart":"static|final|const","storage.type.primitive.dart":"void|bool|num|int|double|dynamic|var|String"},"identifier"),t=[{token:"constant.language.escape",regex:/\\./},{token:"text",regex:/\$(?:\w+|{[^"'}]+})?/},{defaultToken:"string"}];this.$rules={start:[{token:"comment",regex:/\/\/.*$/},a.getStartRule("doc-start"),{token:"comment",regex:/\/\*/,next:"comment"},{token:["meta.preprocessor.script.dart"],regex:"^(#!.*)$"},{token:"keyword.other.import.dart",regex:"(?:\\b)(?:library|import|export|part|of|show|hide)(?:\\b)"},{token:["keyword.other.import.dart","text"],regex:"(?:\\b)(prefix)(\\s*:)"},{regex:"\\bas\\b",token:"keyword.cast.dart"},{regex:"\\?|:",token:"keyword.control.ternary.dart"},{regex:"(?:\\b)(is\\!?)(?:\\b)",token:["keyword.operator.dart"]},{regex:"(<<|>>>?|~|\\^|\\||&)",token:["keyword.operator.bitwise.dart"]},{regex:"((?:&|\\^|\\||<<|>>>?)=)",token:["keyword.operator.assignment.bitwise.dart"]},{regex:"(===?|!==?|<=?|>=?)",token:["keyword.operator.comparison.dart"]},{regex:"((?:[+*/%-]|\\~)=)",token:["keyword.operator.assignment.arithmetic.dart"]},{regex:"=",token:"keyword.operator.assignment.dart"},{token:"string",regex:"'''",next:"qdoc"},{token:"string",regex:'"""',next:"qqdoc"},{token:"string",regex:"'",next:"qstring"},{token:"string",regex:'"',next:"qqstring"},{regex:"(\\-\\-|\\+\\+)",token:["keyword.operator.increment-decrement.dart"]},{regex:"(\\-|\\+|\\*|\\/|\\~\\/|%)",token:["keyword.operator.arithmetic.dart"]},{regex:"(!|&&|\\|\\|)",token:["keyword.operator.logical.dart"]},{token:"constant.numeric",regex:"0[xX][0-9a-fA-F]+\\b"},{token:"constant.numeric",regex:"[+-]?\\d+(?:(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)?\\b"},{token:e,regex:"[a-zA-Z_$][a-zA-Z0-9_$]*\\b"}],comment:[{token:"comment",regex:"\\*\\/",next:"start"},{defaultToken:"comment"}],qdoc:[{token:"string",regex:"'''",next:"start"}].concat(t),qqdoc:[{token:"string",regex:'"""',next:"start"}].concat(t),qstring:[{token:"string",regex:"'|$",next:"start"}].concat(t),qqstring:[{token:"string",regex:'"|$',next:"start"}].concat(t)},this.embedRules(a,"doc-",[a.getEndRule("start")])};r.inherits(s,o),t.default=s},828867(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=function(){this.$rules={start:[{token:["meta.module.elixir","keyword.control.module.elixir","meta.module.elixir","entity.name.type.module.elixir"],regex:"^(\\s*)(defmodule)(\\s+)((?:[A-Z]\\w*\\s*\\.\\s*)*[A-Z]\\w*)"},{token:"comment.documentation.heredoc",regex:'@(?:module|type)?doc (?:~[a-z])?"""',push:[{token:"comment.documentation.heredoc",regex:'\\s*"""',next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"comment.documentation.heredoc"}],comment:"@doc with heredocs is treated as documentation"},{token:"comment.documentation.heredoc",regex:'@(?:module|type)?doc ~[A-Z]"""',push:[{token:"comment.documentation.heredoc",regex:'\\s*"""',next:"pop"},{defaultToken:"comment.documentation.heredoc"}],comment:"@doc with heredocs is treated as documentation"},{token:"comment.documentation.heredoc",regex:"@(?:module|type)?doc (?:~[a-z])?'''",push:[{token:"comment.documentation.heredoc",regex:"\\s*'''",next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"comment.documentation.heredoc"}],comment:"@doc with heredocs is treated as documentation"},{token:"comment.documentation.heredoc",regex:"@(?:module|type)?doc ~[A-Z]'''",push:[{token:"comment.documentation.heredoc",regex:"\\s*'''",next:"pop"},{defaultToken:"comment.documentation.heredoc"}],comment:"@doc with heredocs is treated as documentation"},{token:"comment.documentation.false",regex:"@(?:module|type)?doc false",comment:"@doc false is treated as documentation"},{token:"comment.documentation.string",regex:'@(?:module|type)?doc "',push:[{token:"comment.documentation.string",regex:'"',next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"comment.documentation.string"}],comment:"@doc with string is treated as documentation"},{token:"keyword.control.elixir",regex:"\\b(?:do|end|case|bc|lc|for|if|cond|unless|try|receive|fn|defmodule|defp?|defprotocol|defimpl|defrecord|defstruct|defmacrop?|defdelegate|defcallback|defmacrocallback|defexception|defoverridable|exit|after|rescue|catch|else|raise|throw|import|require|alias|use|quote|unquote|super)\\b(?![?!])",TODO:"FIXME: regexp doesn't have js equivalent",originalRegex:"(?<!\\.)\\b(do|end|case|bc|lc|for|if|cond|unless|try|receive|fn|defmodule|defp?|defprotocol|defimpl|defrecord|defstruct|defmacrop?|defdelegate|defcallback|defmacrocallback|defexception|defoverridable|exit|after|rescue|catch|else|raise|throw|import|require|alias|use|quote|unquote|super)\\b(?![?!])"},{token:"keyword.operator.elixir",regex:"\\b(?:and|not|or|when|xor|in|inlist|inbits)\\b",TODO:"FIXME: regexp doesn't have js equivalent",originalRegex:"(?<!\\.)\\b(and|not|or|when|xor|in|inlist|inbits)\\b",comment:" as above, just doesn't need a 'end' and does a logic operation"},{token:"constant.language.elixir",regex:"\\b(?:nil|true|false)\\b(?![?!])"},{token:"variable.language.elixir",regex:"\\b__(?:CALLER|ENV|MODULE|DIR)__\\b(?![?!])"},{token:["punctuation.definition.variable.elixir","variable.other.readwrite.module.elixir"],regex:"(@)([a-zA-Z_]\\w*)"},{token:["punctuation.definition.variable.elixir","variable.other.anonymous.elixir"],regex:"(&)(\\d*)"},{token:"variable.other.constant.elixir",regex:"\\b[A-Z]\\w*\\b"},{token:"constant.numeric.elixir",regex:"\\b(?:0x[\\da-fA-F](?:_?[\\da-fA-F])*|\\d(?:_?\\d)*(?:\\.(?![^[:space:][:digit:]])(?:_?\\d)*)?(?:[eE][-+]?\\d(?:_?\\d)*)?|0b[01]+|0o[0-7]+)\\b",TODO:"FIXME: regexp doesn't have js equivalent",originalRegex:"\\b(0x\\h(?>_?\\h)*|\\d(?>_?\\d)*(\\.(?![^[:space:][:digit:]])(?>_?\\d)*)?([eE][-+]?\\d(?>_?\\d)*)?|0b[01]+|0o[0-7]+)\\b"},{token:"punctuation.definition.constant.elixir",regex:":'",push:[{token:"punctuation.definition.constant.elixir",regex:"'",next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"constant.other.symbol.single-quoted.elixir"}]},{token:"punctuation.definition.constant.elixir",regex:':"',push:[{token:"punctuation.definition.constant.elixir",regex:'"',next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"constant.other.symbol.double-quoted.elixir"}]},{token:"punctuation.definition.string.begin.elixir",regex:"(?:''')",TODO:"FIXME: regexp doesn't have js equivalent",originalRegex:"(?>''')",push:[{token:"punctuation.definition.string.end.elixir",regex:"^\\s*'''",next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"support.function.variable.quoted.single.heredoc.elixir"}],comment:"Single-quoted heredocs"},{token:"punctuation.definition.string.begin.elixir",regex:"'",push:[{token:"punctuation.definition.string.end.elixir",regex:"'",next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"support.function.variable.quoted.single.elixir"}],comment:"single quoted string (allows for interpolation)"},{token:"punctuation.definition.string.begin.elixir",regex:'(?:""")',TODO:"FIXME: regexp doesn't have js equivalent",originalRegex:'(?>""")',push:[{token:"punctuation.definition.string.end.elixir",regex:'^\\s*"""',next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"string.quoted.double.heredoc.elixir"}],comment:"Double-quoted heredocs"},{token:"punctuation.definition.string.begin.elixir",regex:'"',push:[{token:"punctuation.definition.string.end.elixir",regex:'"',next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"string.quoted.double.elixir"}],comment:"double quoted string (allows for interpolation)"},{token:"punctuation.definition.string.begin.elixir",regex:'~[a-z](?:""")',TODO:"FIXME: regexp doesn't have js equivalent",originalRegex:'~[a-z](?>""")',push:[{token:"punctuation.definition.string.end.elixir",regex:'^\\s*"""',next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"string.quoted.double.heredoc.elixir"}],comment:"Double-quoted heredocs sigils"},{token:"punctuation.definition.string.begin.elixir",regex:"~[a-z]\\{",push:[{token:"punctuation.definition.string.end.elixir",regex:"\\}[a-z]*",next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"string.interpolated.elixir"}],comment:"sigil (allow for interpolation)"},{token:"punctuation.definition.string.begin.elixir",regex:"~[a-z]\\[",push:[{token:"punctuation.definition.string.end.elixir",regex:"\\][a-z]*",next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"string.interpolated.elixir"}],comment:"sigil (allow for interpolation)"},{token:"punctuation.definition.string.begin.elixir",regex:"~[a-z]\\<",push:[{token:"punctuation.definition.string.end.elixir",regex:"\\>[a-z]*",next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"string.interpolated.elixir"}],comment:"sigil (allow for interpolation)"},{token:"punctuation.definition.string.begin.elixir",regex:"~[a-z]\\(",push:[{token:"punctuation.definition.string.end.elixir",regex:"\\)[a-z]*",next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{defaultToken:"string.interpolated.elixir"}],comment:"sigil (allow for interpolation)"},{token:"punctuation.definition.string.begin.elixir",regex:"~[a-z][^\\w]",push:[{token:"punctuation.definition.string.end.elixir",regex:"[^\\w][a-z]*",next:"pop"},{include:"#interpolated_elixir"},{include:"#escaped_char"},{include:"#escaped_char"},{defaultToken:"string.interpolated.elixir"}],comment:"sigil (allow for interpolation)"},{token:"punctuation.definition.string.begin.elixir",regex:'~[A-Z](?:""")',TODO:"FIXME: regexp doesn't have js equivalent",originalRegex:'~[A-Z](?>""")',push:[{token:"punctuation.definition.string.end.elixir",regex:'^\\s*"""',next:"pop"},{defaultToken:"string.quoted.other.literal.upper.elixir"}],comment:"Double-quoted heredocs sigils"},{token:"punctuation.definition.string.begin.elixir",regex:"~[A-Z]\\{",push:[{token:"punctuation.definition.string.end.elixir",regex:"\\}[a-z]*",next:"pop"},{defaultToken:"string.quoted.other.literal.upper.elixir"}],comment:"sigil (without interpolation)"},{token:"punctuation.definition.string.begin.elixir",regex:"~[A-Z]\\[",push:[{token:"punctuation.definition.string.end.elixir",regex:"\\][a-z]*",next:"pop"},{defaultToken:"string.quoted.other.literal.upper.elixir"}],comment:"sigil (without interpolation)"},{token:"punctuation.definition.string.begin.elixir",regex:"~[A-Z]\\<",push:[{token:"punctuation.definition.string.end.elixir",regex:"\\>[a-z]*",next:"pop"},{defaultToken:"string.quoted.other.literal.upper.elixir"}],comment:"sigil (without interpolation)"},{token:"punctuation.definition.string.begin.elixir",regex:"~[A-Z]\\(",push:[{token:"punctuation.definition.string.end.elixir",regex:"\\)[a-z]*",next:"pop"},{defaultToken:"string.quoted.other.literal.upper.elixir"}],comment:"sigil (without interpolation)"},{token:"punctuation.definition.string.begin.elixir",regex:"~[A-Z][^\\w]",push:[{token:"punctuation.definition.string.end.elixir",regex:"[^\\w][a-z]*",next:"pop"},{defaultToken:"string.quoted.other.literal.upper.elixir"}],comment:"sigil (without interpolation)"},{token:["punctuation.definition.constant.elixir","constant.other.symbol.elixir"],regex:"(:)([a-zA-Z_][\\w@]*(?:[?!]|=(?![>=]))?|\\<\\>|===?|!==?|<<>>|<<<|>>>|~~~|::|<\\-|\\|>|=>|~|~=|=|/|\\\\\\\\|\\*\\*?|\\.\\.?\\.?|>=?|<=?|&&?&?|\\+\\+?|\\-\\-?|\\|\\|?\\|?|\\!|@|\\%?\\{\\}|%|\\[\\]|\\^(?:\\^\\^)?)",TODO:"FIXME: regexp doesn't have js equivalent",originalRegex:"(?<!:)(:)(?>[a-zA-Z_][\\w@]*(?>[?!]|=(?![>=]))?|\\<\\>|===?|!==?|<<>>|<<<|>>>|~~~|::|<\\-|\\|>|=>|~|~=|=|/|\\\\\\\\|\\*\\*?|\\.\\.?\\.?|>=?|<=?|&&?&?|\\+\\+?|\\-\\-?|\\|\\|?\\|?|\\!|@|\\%?\\{\\}|%|\\[\\]|\\^(\\^\\^)?)",comment:"symbols"},{token:"punctuation.definition.constant.elixir",regex:"(?:[a-zA-Z_][\\w@]*(?:[?!])?):(?!:)",TODO:"FIXME: regexp doesn't have js equivalent",originalRegex:"(?>[a-zA-Z_][\\w@]*(?>[?!])?)(:)(?!:)",comment:"symbols"},{token:["punctuation.definition.comment.elixir","comment.line.number-sign.elixir"],regex:"(#)(.*)"},{token:"constant.numeric.elixir",regex:"\\?(?:\\\\(?:x[\\da-fA-F]{1,2}(?![\\da-fA-F])\\b|[^xMC])|[^\\s\\\\])",TODO:"FIXME: regexp doesn't have js equivalent",originalRegex:"(?<!\\w)\\?(\\\\(x\\h{1,2}(?!\\h)\\b|[^xMC])|[^\\s\\\\])",comment:'\n			matches questionmark-letters.\n\n			examples (1st alternation = hex):\n			?\\x1     ?\\x61\n\n			examples (2rd alternation = escaped):\n			?\\n      ?\\b\n\n			examples (3rd alternation = normal):\n			?a       ?A       ?0 \n			?*       ?"       ?( \n			?.       ?#\n			\n			the negative lookbehind prevents against matching\n			p(42.tainted?)\n			'},{token:"keyword.operator.assignment.augmented.elixir",regex:"\\+=|\\-=|\\|\\|=|~=|&&="},{token:"keyword.operator.comparison.elixir",regex:"===?|!==?|<=?|>=?"},{token:"keyword.operator.bitwise.elixir",regex:"\\|{3}|&{3}|\\^{3}|<{3}|>{3}|~{3}"},{token:"keyword.operator.logical.elixir",regex:"!+|\\bnot\\b|&&|\\band\\b|\\|\\||\\bor\\b|\\bxor\\b",originalRegex:"(?<=[ \\t])!+|\\bnot\\b|&&|\\band\\b|\\|\\||\\bor\\b|\\bxor\\b"},{token:"keyword.operator.arithmetic.elixir",regex:"\\*|\\+|\\-|/"},{token:"keyword.operator.other.elixir",regex:"\\||\\+\\+|\\-\\-|\\*\\*|\\\\\\\\|\\<\\-|\\<\\>|\\<\\<|\\>\\>|\\:\\:|\\.\\.|\\|>|~|=>"},{token:"keyword.operator.assignment.elixir",regex:"="},{token:"punctuation.separator.other.elixir",regex:":"},{token:"punctuation.separator.statement.elixir",regex:"\\;"},{token:"punctuation.separator.object.elixir",regex:","},{token:"punctuation.separator.method.elixir",regex:"\\."},{token:"punctuation.section.scope.elixir",regex:"\\{|\\}"},{token:"punctuation.section.array.elixir",regex:"\\[|\\]"},{token:"punctuation.section.function.elixir",regex:"\\(|\\)"}],"#escaped_char":[{token:"constant.character.escape.elixir",regex:"\\\\(?:x[\\da-fA-F]{1,2}|.)"}],"#interpolated_elixir":[{token:["source.elixir.embedded.source","source.elixir.embedded.source.empty"],regex:"(#\\{)(\\})"},{todo:{token:"punctuation.section.embedded.elixir",regex:"#\\{",push:[{token:"punctuation.section.embedded.elixir",regex:"\\}",next:"pop"},{include:"#nest_curly_and_self"},{include:"$self"},{defaultToken:"source.elixir.embedded.source"}]}}],"#nest_curly_and_self":[{token:"punctuation.section.scope.elixir",regex:"\\{",push:[{token:"punctuation.section.scope.elixir",regex:"\\}",next:"pop"},{include:"#nest_curly_and_self"}]},{include:"$self"}],"#regex_sub":[{include:"#interpolated_elixir"},{include:"#escaped_char"},{token:["punctuation.definition.arbitrary-repitition.elixir","string.regexp.arbitrary-repitition.elixir","string.regexp.arbitrary-repitition.elixir","punctuation.definition.arbitrary-repitition.elixir"],regex:"(\\{)(\\d+)((?:,\\d+)?)(\\})"},{token:"punctuation.definition.character-class.elixir",regex:"\\[(?:\\^?\\])?",push:[{token:"punctuation.definition.character-class.elixir",regex:"\\]",next:"pop"},{include:"#escaped_char"},{defaultToken:"string.regexp.character-class.elixir"}]},{token:"punctuation.definition.group.elixir",regex:"\\(",push:[{token:"punctuation.definition.group.elixir",regex:"\\)",next:"pop"},{include:"#regex_sub"},{defaultToken:"string.regexp.group.elixir"}]},{token:["punctuation.definition.comment.elixir","comment.line.number-sign.elixir"],regex:"(?:^|\\s)(#)(\\s[[a-zA-Z0-9,. \\t?!-][^\\x00-\\x7F]]*$)",originalRegex:"(?<=^|\\s)(#)\\s[[a-zA-Z0-9,. \\t?!-][^\\x{00}-\\x{7F}]]*$",comment:"We are restrictive in what we allow to go after the comment character to avoid false positives, since the availability of comments depend on regexp flags."}]},this.normalizeRules()};a.metaData={comment:"Textmate bundle for Elixir Programming Language.",fileTypes:["ex","exs"],firstLineMatch:"^#!/.*\\belixir",foldingStartMarker:"(after|else|catch|rescue|\\-\\>|\\{|\\[|do)\\s*$",foldingStopMarker:"^\\s*((\\}|\\]|after|else|catch|rescue)\\s*$|end\\b)",keyEquivalent:"^~E",name:"Elixir",scopeName:"source.elixir"},r.inherits(a,o),t.default=a},283643(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=function(){this.$rules={start:[{include:"#module-directive"},{include:"#import-export-directive"},{include:"#behaviour-directive"},{include:"#record-directive"},{include:"#define-directive"},{include:"#macro-directive"},{include:"#directive"},{include:"#function"},{include:"#everything-else"}],"#atom":[{token:"punctuation.definition.symbol.begin.erlang",regex:"'",push:[{token:"punctuation.definition.symbol.end.erlang",regex:"'",next:"pop"},{token:["punctuation.definition.escape.erlang","constant.other.symbol.escape.erlang","punctuation.definition.escape.erlang","constant.other.symbol.escape.erlang","constant.other.symbol.escape.erlang"],regex:"(\\\\)(?:([bdefnrstv\\\\'\"])|(\\^)([@-_])|([0-7]{1,3}))"},{token:"invalid.illegal.atom.erlang",regex:"\\\\\\^?.?"},{defaultToken:"constant.other.symbol.quoted.single.erlang"}]},{token:"constant.other.symbol.unquoted.erlang",regex:"[a-z][a-zA-Z\\d@_]*"}],"#behaviour-directive":[{token:["meta.directive.behaviour.erlang","punctuation.section.directive.begin.erlang","meta.directive.behaviour.erlang","keyword.control.directive.behaviour.erlang","meta.directive.behaviour.erlang","punctuation.definition.parameters.begin.erlang","meta.directive.behaviour.erlang","entity.name.type.class.behaviour.definition.erlang","meta.directive.behaviour.erlang","punctuation.definition.parameters.end.erlang","meta.directive.behaviour.erlang","punctuation.section.directive.end.erlang"],regex:"^(\\s*)(-)(\\s*)(behaviour)(\\s*)(\\()(\\s*)([a-z][a-zA-Z\\d@_]*)(\\s*)(\\))(\\s*)(\\.)"}],"#binary":[{token:"punctuation.definition.binary.begin.erlang",regex:"<<",push:[{token:"punctuation.definition.binary.end.erlang",regex:">>",next:"pop"},{token:["punctuation.separator.binary.erlang","punctuation.separator.value-size.erlang"],regex:"(,)|(:)"},{include:"#internal-type-specifiers"},{include:"#everything-else"},{defaultToken:"meta.structure.binary.erlang"}]}],"#character":[{token:["punctuation.definition.character.erlang","punctuation.definition.escape.erlang","constant.character.escape.erlang","punctuation.definition.escape.erlang","constant.character.escape.erlang","constant.character.escape.erlang"],regex:"(\\$)(\\\\)(?:([bdefnrstv\\\\'\"])|(\\^)([@-_])|([0-7]{1,3}))"},{token:"invalid.illegal.character.erlang",regex:"\\$\\\\\\^?.?"},{token:["punctuation.definition.character.erlang","constant.character.erlang"],regex:"(\\$)(\\S)"},{token:"invalid.illegal.character.erlang",regex:"\\$.?"}],"#comment":[{token:"punctuation.definition.comment.erlang",regex:"%.*$",push_:[{token:"comment.line.percentage.erlang",regex:"$",next:"pop"},{defaultToken:"comment.line.percentage.erlang"}]}],"#define-directive":[{token:["meta.directive.define.erlang","punctuation.section.directive.begin.erlang","meta.directive.define.erlang","keyword.control.directive.define.erlang","meta.directive.define.erlang","punctuation.definition.parameters.begin.erlang","meta.directive.define.erlang","entity.name.function.macro.definition.erlang","meta.directive.define.erlang","punctuation.separator.parameters.erlang"],regex:"^(\\s*)(-)(\\s*)(define)(\\s*)(\\()(\\s*)([a-zA-Z\\d@_]+)(\\s*)(,)",push:[{token:["punctuation.definition.parameters.end.erlang","meta.directive.define.erlang","punctuation.section.directive.end.erlang"],regex:"(\\))(\\s*)(\\.)",next:"pop"},{include:"#everything-else"},{defaultToken:"meta.directive.define.erlang"}]},{token:"meta.directive.define.erlang",regex:"(?=^\\s*-\\s*define\\s*\\(\\s*[a-zA-Z\\d@_]+\\s*\\()",push:[{token:["punctuation.definition.parameters.end.erlang","meta.directive.define.erlang","punctuation.section.directive.end.erlang"],regex:"(\\))(\\s*)(\\.)",next:"pop"},{token:["text","punctuation.section.directive.begin.erlang","text","keyword.control.directive.define.erlang","text","punctuation.definition.parameters.begin.erlang","text","entity.name.function.macro.definition.erlang","text","punctuation.definition.parameters.begin.erlang"],regex:"^(\\s*)(-)(\\s*)(define)(\\s*)(\\()(\\s*)([a-zA-Z\\d@_]+)(\\s*)(\\()",push:[{token:["punctuation.definition.parameters.end.erlang","text","punctuation.separator.parameters.erlang"],regex:"(\\))(\\s*)(,)",next:"pop"},{token:"punctuation.separator.parameters.erlang",regex:","},{include:"#everything-else"}]},{token:"punctuation.separator.define.erlang",regex:"\\|\\||\\||:|;|,|\\.|->"},{include:"#everything-else"},{defaultToken:"meta.directive.define.erlang"}]}],"#directive":[{token:["meta.directive.erlang","punctuation.section.directive.begin.erlang","meta.directive.erlang","keyword.control.directive.erlang","meta.directive.erlang","punctuation.definition.parameters.begin.erlang"],regex:"^(\\s*)(-)(\\s*)([a-z][a-zA-Z\\d@_]*)(\\s*)(\\(?)",push:[{token:["punctuation.definition.parameters.end.erlang","meta.directive.erlang","punctuation.section.directive.end.erlang"],regex:"(\\)?)(\\s*)(\\.)",next:"pop"},{include:"#everything-else"},{defaultToken:"meta.directive.erlang"}]},{token:["meta.directive.erlang","punctuation.section.directive.begin.erlang","meta.directive.erlang","keyword.control.directive.erlang","meta.directive.erlang","punctuation.section.directive.end.erlang"],regex:"^(\\s*)(-)(\\s*)([a-z][a-zA-Z\\d@_]*)(\\s*)(\\.)"}],"#everything-else":[{include:"#comment"},{include:"#record-usage"},{include:"#macro-usage"},{include:"#expression"},{include:"#keyword"},{include:"#textual-operator"},{include:"#function-call"},{include:"#tuple"},{include:"#list"},{include:"#binary"},{include:"#parenthesized-expression"},{include:"#character"},{include:"#number"},{include:"#atom"},{include:"#string"},{include:"#symbolic-operator"},{include:"#variable"}],"#expression":[{token:"keyword.control.if.erlang",regex:"\\bif\\b",push:[{token:"keyword.control.end.erlang",regex:"\\bend\\b",next:"pop"},{include:"#internal-expression-punctuation"},{include:"#everything-else"},{defaultToken:"meta.expression.if.erlang"}]},{token:"keyword.control.case.erlang",regex:"\\bcase\\b",push:[{token:"keyword.control.end.erlang",regex:"\\bend\\b",next:"pop"},{include:"#internal-expression-punctuation"},{include:"#everything-else"},{defaultToken:"meta.expression.case.erlang"}]},{token:"keyword.control.receive.erlang",regex:"\\breceive\\b",push:[{token:"keyword.control.end.erlang",regex:"\\bend\\b",next:"pop"},{include:"#internal-expression-punctuation"},{include:"#everything-else"},{defaultToken:"meta.expression.receive.erlang"}]},{token:["keyword.control.fun.erlang","text","entity.name.type.class.module.erlang","text","punctuation.separator.module-function.erlang","text","entity.name.function.erlang","text","punctuation.separator.function-arity.erlang"],regex:"\\b(fun)(\\s*)(?:([a-z][a-zA-Z\\d@_]*)(\\s*)(:)(\\s*))?([a-z][a-zA-Z\\d@_]*)(\\s*)(/)"},{token:"keyword.control.fun.erlang",regex:"\\bfun\\b",push:[{token:"keyword.control.end.erlang",regex:"\\bend\\b",next:"pop"},{token:"text",regex:"(?=\\()",push:[{token:"punctuation.separator.clauses.erlang",regex:";|(?=\\bend\\b)",next:"pop"},{include:"#internal-function-parts"}]},{include:"#everything-else"},{defaultToken:"meta.expression.fun.erlang"}]},{token:"keyword.control.try.erlang",regex:"\\btry\\b",push:[{token:"keyword.control.end.erlang",regex:"\\bend\\b",next:"pop"},{include:"#internal-expression-punctuation"},{include:"#everything-else"},{defaultToken:"meta.expression.try.erlang"}]},{token:"keyword.control.begin.erlang",regex:"\\bbegin\\b",push:[{token:"keyword.control.end.erlang",regex:"\\bend\\b",next:"pop"},{include:"#internal-expression-punctuation"},{include:"#everything-else"},{defaultToken:"meta.expression.begin.erlang"}]},{token:"keyword.control.query.erlang",regex:"\\bquery\\b",push:[{token:"keyword.control.end.erlang",regex:"\\bend\\b",next:"pop"},{include:"#everything-else"},{defaultToken:"meta.expression.query.erlang"}]}],"#function":[{token:["meta.function.erlang","entity.name.function.definition.erlang","meta.function.erlang"],regex:"^(\\s*)([a-z][a-zA-Z\\d@_]*|'[^']*')(\\s*)(?=\\()",push:[{token:"punctuation.terminator.function.erlang",regex:"\\.",next:"pop"},{token:["text","entity.name.function.erlang","text"],regex:"^(\\s*)([a-z][a-zA-Z\\d@_]*|'[^']*')(\\s*)(?=\\()"},{token:"text",regex:"(?=\\()",push:[{token:"punctuation.separator.clauses.erlang",regex:";|(?=\\.)",next:"pop"},{include:"#parenthesized-expression"},{include:"#internal-function-parts"}]},{include:"#everything-else"},{defaultToken:"meta.function.erlang"}]}],"#function-call":[{token:"meta.function-call.erlang",regex:"(?=(?:[a-z][a-zA-Z\\d@_]*|'[^']*')\\s*(?:\\(|:\\s*(?:[a-z][a-zA-Z\\d@_]*|'[^']*')\\s*\\())",push:[{token:"punctuation.definition.parameters.end.erlang",regex:"\\)",next:"pop"},{token:["entity.name.type.class.module.erlang","text","punctuation.separator.module-function.erlang","text","entity.name.function.guard.erlang","text","punctuation.definition.parameters.begin.erlang"],regex:"(?:(erlang)(\\s*)(:)(\\s*))?(is_atom|is_binary|is_constant|is_float|is_function|is_integer|is_list|is_number|is_pid|is_port|is_reference|is_tuple|is_record|abs|element|hd|length|node|round|self|size|tl|trunc)(\\s*)(\\()",push:[{token:"text",regex:"(?=\\))",next:"pop"},{token:"punctuation.separator.parameters.erlang",regex:","},{include:"#everything-else"}]},{token:["entity.name.type.class.module.erlang","text","punctuation.separator.module-function.erlang","text","entity.name.function.erlang","text","punctuation.definition.parameters.begin.erlang"],regex:"(?:([a-z][a-zA-Z\\d@_]*|'[^']*')(\\s*)(:)(\\s*))?([a-z][a-zA-Z\\d@_]*|'[^']*')(\\s*)(\\()",push:[{token:"text",regex:"(?=\\))",next:"pop"},{token:"punctuation.separator.parameters.erlang",regex:","},{include:"#everything-else"}]},{defaultToken:"meta.function-call.erlang"}]}],"#import-export-directive":[{token:["meta.directive.import.erlang","punctuation.section.directive.begin.erlang","meta.directive.import.erlang","keyword.control.directive.import.erlang","meta.directive.import.erlang","punctuation.definition.parameters.begin.erlang","meta.directive.import.erlang","entity.name.type.class.module.erlang","meta.directive.import.erlang","punctuation.separator.parameters.erlang"],regex:"^(\\s*)(-)(\\s*)(import)(\\s*)(\\()(\\s*)([a-z][a-zA-Z\\d@_]*|'[^']*')(\\s*)(,)",push:[{token:["punctuation.definition.parameters.end.erlang","meta.directive.import.erlang","punctuation.section.directive.end.erlang"],regex:"(\\))(\\s*)(\\.)",next:"pop"},{include:"#internal-function-list"},{defaultToken:"meta.directive.import.erlang"}]},{token:["meta.directive.export.erlang","punctuation.section.directive.begin.erlang","meta.directive.export.erlang","keyword.control.directive.export.erlang","meta.directive.export.erlang","punctuation.definition.parameters.begin.erlang"],regex:"^(\\s*)(-)(\\s*)(export)(\\s*)(\\()",push:[{token:["punctuation.definition.parameters.end.erlang","meta.directive.export.erlang","punctuation.section.directive.end.erlang"],regex:"(\\))(\\s*)(\\.)",next:"pop"},{include:"#internal-function-list"},{defaultToken:"meta.directive.export.erlang"}]}],"#internal-expression-punctuation":[{token:["punctuation.separator.clause-head-body.erlang","punctuation.separator.clauses.erlang","punctuation.separator.expressions.erlang"],regex:"(->)|(;)|(,)"}],"#internal-function-list":[{token:"punctuation.definition.list.begin.erlang",regex:"\\[",push:[{token:"punctuation.definition.list.end.erlang",regex:"\\]",next:"pop"},{token:["entity.name.function.erlang","text","punctuation.separator.function-arity.erlang"],regex:"([a-z][a-zA-Z\\d@_]*|'[^']*')(\\s*)(/)",push:[{token:"punctuation.separator.list.erlang",regex:",|(?=\\])",next:"pop"},{include:"#everything-else"}]},{include:"#everything-else"},{defaultToken:"meta.structure.list.function.erlang"}]}],"#internal-function-parts":[{token:"text",regex:"(?=\\()",push:[{token:"punctuation.separator.clause-head-body.erlang",regex:"->",next:"pop"},{token:"punctuation.definition.parameters.begin.erlang",regex:"\\(",push:[{token:"punctuation.definition.parameters.end.erlang",regex:"\\)",next:"pop"},{token:"punctuation.separator.parameters.erlang",regex:","},{include:"#everything-else"}]},{token:"punctuation.separator.guards.erlang",regex:",|;"},{include:"#everything-else"}]},{token:"punctuation.separator.expressions.erlang",regex:","},{include:"#everything-else"}],"#internal-record-body":[{token:"punctuation.definition.class.record.begin.erlang",regex:"\\{",push:[{token:"meta.structure.record.erlang",regex:"(?=\\})",next:"pop"},{token:["variable.other.field.erlang","variable.language.omitted.field.erlang","text","keyword.operator.assignment.erlang"],regex:"(?:([a-z][a-zA-Z\\d@_]*|'[^']*')|(_))(\\s*)(=|::)",push:[{token:"punctuation.separator.class.record.erlang",regex:",|(?=\\})",next:"pop"},{include:"#everything-else"}]},{token:["variable.other.field.erlang","text","punctuation.separator.class.record.erlang"],regex:"([a-z][a-zA-Z\\d@_]*|'[^']*')(\\s*)((?:,)?)"},{include:"#everything-else"},{defaultToken:"meta.structure.record.erlang"}]}],"#internal-type-specifiers":[{token:"punctuation.separator.value-type.erlang",regex:"/",push:[{token:"text",regex:"(?=,|:|>>)",next:"pop"},{token:["storage.type.erlang","storage.modifier.signedness.erlang","storage.modifier.endianness.erlang","storage.modifier.unit.erlang","punctuation.separator.type-specifiers.erlang"],regex:"(integer|float|binary|bytes|bitstring|bits)|(signed|unsigned)|(big|little|native)|(unit)|(-)"}]}],"#keyword":[{token:"keyword.control.erlang",regex:"\\b(?:after|begin|case|catch|cond|end|fun|if|let|of|query|try|receive|when)\\b"}],"#list":[{token:"punctuation.definition.list.begin.erlang",regex:"\\[",push:[{token:"punctuation.definition.list.end.erlang",regex:"\\]",next:"pop"},{token:"punctuation.separator.list.erlang",regex:"\\||\\|\\||,"},{include:"#everything-else"},{defaultToken:"meta.structure.list.erlang"}]}],"#macro-directive":[{token:["meta.directive.ifdef.erlang","punctuation.section.directive.begin.erlang","meta.directive.ifdef.erlang","keyword.control.directive.ifdef.erlang","meta.directive.ifdef.erlang","punctuation.definition.parameters.begin.erlang","meta.directive.ifdef.erlang","entity.name.function.macro.erlang","meta.directive.ifdef.erlang","punctuation.definition.parameters.end.erlang","meta.directive.ifdef.erlang","punctuation.section.directive.end.erlang"],regex:"^(\\s*)(-)(\\s*)(ifdef)(\\s*)(\\()(\\s*)([a-zA-Z\\d@_]+)(\\s*)(\\))(\\s*)(\\.)"},{token:["meta.directive.ifndef.erlang","punctuation.section.directive.begin.erlang","meta.directive.ifndef.erlang","keyword.control.directive.ifndef.erlang","meta.directive.ifndef.erlang","punctuation.definition.parameters.begin.erlang","meta.directive.ifndef.erlang","entity.name.function.macro.erlang","meta.directive.ifndef.erlang","punctuation.definition.parameters.end.erlang","meta.directive.ifndef.erlang","punctuation.section.directive.end.erlang"],regex:"^(\\s*)(-)(\\s*)(ifndef)(\\s*)(\\()(\\s*)([a-zA-Z\\d@_]+)(\\s*)(\\))(\\s*)(\\.)"},{token:["meta.directive.undef.erlang","punctuation.section.directive.begin.erlang","meta.directive.undef.erlang","keyword.control.directive.undef.erlang","meta.directive.undef.erlang","punctuation.definition.parameters.begin.erlang","meta.directive.undef.erlang","entity.name.function.macro.erlang","meta.directive.undef.erlang","punctuation.definition.parameters.end.erlang","meta.directive.undef.erlang","punctuation.section.directive.end.erlang"],regex:"^(\\s*)(-)(\\s*)(undef)(\\s*)(\\()(\\s*)([a-zA-Z\\d@_]+)(\\s*)(\\))(\\s*)(\\.)"}],"#macro-usage":[{token:["keyword.operator.macro.erlang","meta.macro-usage.erlang","entity.name.function.macro.erlang"],regex:"(\\?\\??)(\\s*)([a-zA-Z\\d@_]+)"}],"#module-directive":[{token:["meta.directive.module.erlang","punctuation.section.directive.begin.erlang","meta.directive.module.erlang","keyword.control.directive.module.erlang","meta.directive.module.erlang","punctuation.definition.parameters.begin.erlang","meta.directive.module.erlang","entity.name.type.class.module.definition.erlang","meta.directive.module.erlang","punctuation.definition.parameters.end.erlang","meta.directive.module.erlang","punctuation.section.directive.end.erlang"],regex:"^(\\s*)(-)(\\s*)(module)(\\s*)(\\()(\\s*)([a-z][a-zA-Z\\d@_]*)(\\s*)(\\))(\\s*)(\\.)"}],"#number":[{token:"text",regex:"(?=\\d)",push:[{token:"text",regex:"(?!\\d)",next:"pop"},{token:["constant.numeric.float.erlang","punctuation.separator.integer-float.erlang","constant.numeric.float.erlang","punctuation.separator.float-exponent.erlang"],regex:"(\\d+)(\\.)(\\d+)((?:[eE][\\+\\-]?\\d+)?)"},{token:["constant.numeric.integer.binary.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.binary.erlang"],regex:"(2)(#)([0-1]+)"},{token:["constant.numeric.integer.base-3.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-3.erlang"],regex:"(3)(#)([0-2]+)"},{token:["constant.numeric.integer.base-4.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-4.erlang"],regex:"(4)(#)([0-3]+)"},{token:["constant.numeric.integer.base-5.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-5.erlang"],regex:"(5)(#)([0-4]+)"},{token:["constant.numeric.integer.base-6.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-6.erlang"],regex:"(6)(#)([0-5]+)"},{token:["constant.numeric.integer.base-7.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-7.erlang"],regex:"(7)(#)([0-6]+)"},{token:["constant.numeric.integer.octal.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.octal.erlang"],regex:"(8)(#)([0-7]+)"},{token:["constant.numeric.integer.base-9.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-9.erlang"],regex:"(9)(#)([0-8]+)"},{token:["constant.numeric.integer.decimal.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.decimal.erlang"],regex:"(10)(#)(\\d+)"},{token:["constant.numeric.integer.base-11.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-11.erlang"],regex:"(11)(#)([\\daA]+)"},{token:["constant.numeric.integer.base-12.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-12.erlang"],regex:"(12)(#)([\\da-bA-B]+)"},{token:["constant.numeric.integer.base-13.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-13.erlang"],regex:"(13)(#)([\\da-cA-C]+)"},{token:["constant.numeric.integer.base-14.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-14.erlang"],regex:"(14)(#)([\\da-dA-D]+)"},{token:["constant.numeric.integer.base-15.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-15.erlang"],regex:"(15)(#)([\\da-eA-E]+)"},{token:["constant.numeric.integer.hexadecimal.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.hexadecimal.erlang"],regex:"(16)(#)([\\da-fA-F]+)"},{token:["constant.numeric.integer.base-17.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-17.erlang"],regex:"(17)(#)([\\da-gA-G]+)"},{token:["constant.numeric.integer.base-18.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-18.erlang"],regex:"(18)(#)([\\da-hA-H]+)"},{token:["constant.numeric.integer.base-19.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-19.erlang"],regex:"(19)(#)([\\da-iA-I]+)"},{token:["constant.numeric.integer.base-20.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-20.erlang"],regex:"(20)(#)([\\da-jA-J]+)"},{token:["constant.numeric.integer.base-21.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-21.erlang"],regex:"(21)(#)([\\da-kA-K]+)"},{token:["constant.numeric.integer.base-22.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-22.erlang"],regex:"(22)(#)([\\da-lA-L]+)"},{token:["constant.numeric.integer.base-23.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-23.erlang"],regex:"(23)(#)([\\da-mA-M]+)"},{token:["constant.numeric.integer.base-24.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-24.erlang"],regex:"(24)(#)([\\da-nA-N]+)"},{token:["constant.numeric.integer.base-25.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-25.erlang"],regex:"(25)(#)([\\da-oA-O]+)"},{token:["constant.numeric.integer.base-26.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-26.erlang"],regex:"(26)(#)([\\da-pA-P]+)"},{token:["constant.numeric.integer.base-27.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-27.erlang"],regex:"(27)(#)([\\da-qA-Q]+)"},{token:["constant.numeric.integer.base-28.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-28.erlang"],regex:"(28)(#)([\\da-rA-R]+)"},{token:["constant.numeric.integer.base-29.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-29.erlang"],regex:"(29)(#)([\\da-sA-S]+)"},{token:["constant.numeric.integer.base-30.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-30.erlang"],regex:"(30)(#)([\\da-tA-T]+)"},{token:["constant.numeric.integer.base-31.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-31.erlang"],regex:"(31)(#)([\\da-uA-U]+)"},{token:["constant.numeric.integer.base-32.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-32.erlang"],regex:"(32)(#)([\\da-vA-V]+)"},{token:["constant.numeric.integer.base-33.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-33.erlang"],regex:"(33)(#)([\\da-wA-W]+)"},{token:["constant.numeric.integer.base-34.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-34.erlang"],regex:"(34)(#)([\\da-xA-X]+)"},{token:["constant.numeric.integer.base-35.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-35.erlang"],regex:"(35)(#)([\\da-yA-Y]+)"},{token:["constant.numeric.integer.base-36.erlang","punctuation.separator.base-integer.erlang","constant.numeric.integer.base-36.erlang"],regex:"(36)(#)([\\da-zA-Z]+)"},{token:"invalid.illegal.integer.erlang",regex:"\\d+#[\\da-zA-Z]+"},{token:"constant.numeric.integer.decimal.erlang",regex:"\\d+"}]}],"#parenthesized-expression":[{token:"punctuation.section.expression.begin.erlang",regex:"\\(",push:[{token:"punctuation.section.expression.end.erlang",regex:"\\)",next:"pop"},{include:"#everything-else"},{defaultToken:"meta.expression.parenthesized"}]}],"#record-directive":[{token:["meta.directive.record.erlang","punctuation.section.directive.begin.erlang","meta.directive.record.erlang","keyword.control.directive.import.erlang","meta.directive.record.erlang","punctuation.definition.parameters.begin.erlang","meta.directive.record.erlang","entity.name.type.class.record.definition.erlang","meta.directive.record.erlang","punctuation.separator.parameters.erlang"],regex:"^(\\s*)(-)(\\s*)(record)(\\s*)(\\()(\\s*)([a-z][a-zA-Z\\d@_]*|'[^']*')(\\s*)(,)",push:[{token:["punctuation.definition.class.record.end.erlang","meta.directive.record.erlang","punctuation.definition.parameters.end.erlang","meta.directive.record.erlang","punctuation.section.directive.end.erlang"],regex:"(\\})(\\s*)(\\))(\\s*)(\\.)",next:"pop"},{include:"#internal-record-body"},{defaultToken:"meta.directive.record.erlang"}]}],"#record-usage":[{token:["keyword.operator.record.erlang","meta.record-usage.erlang","entity.name.type.class.record.erlang","meta.record-usage.erlang","punctuation.separator.record-field.erlang","meta.record-usage.erlang","variable.other.field.erlang"],regex:"(#)(\\s*)([a-z][a-zA-Z\\d@_]*|'[^']*')(\\s*)(\\.)(\\s*)([a-z][a-zA-Z\\d@_]*|'[^']*')"},{token:["keyword.operator.record.erlang","meta.record-usage.erlang","entity.name.type.class.record.erlang"],regex:"(#)(\\s*)([a-z][a-zA-Z\\d@_]*|'[^']*')",push:[{token:"punctuation.definition.class.record.end.erlang",regex:"\\}",next:"pop"},{include:"#internal-record-body"},{defaultToken:"meta.record-usage.erlang"}]}],"#string":[{token:"punctuation.definition.string.begin.erlang",regex:'"',push:[{token:"punctuation.definition.string.end.erlang",regex:'"',next:"pop"},{token:["punctuation.definition.escape.erlang","constant.character.escape.erlang","punctuation.definition.escape.erlang","constant.character.escape.erlang","constant.character.escape.erlang"],regex:"(\\\\)(?:([bdefnrstv\\\\'\"])|(\\^)([@-_])|([0-7]{1,3}))"},{token:"invalid.illegal.string.erlang",regex:"\\\\\\^?.?"},{token:["punctuation.definition.placeholder.erlang","punctuation.separator.placeholder-parts.erlang","constant.other.placeholder.erlang","punctuation.separator.placeholder-parts.erlang","punctuation.separator.placeholder-parts.erlang","constant.other.placeholder.erlang","punctuation.separator.placeholder-parts.erlang","punctuation.separator.placeholder-parts.erlang","punctuation.separator.placeholder-parts.erlang","constant.other.placeholder.erlang","constant.other.placeholder.erlang"],regex:"(~)(?:((?:\\-)?)(\\d+)|(\\*))?(?:(\\.)(?:(\\d+)|(\\*)))?(?:(\\.)(?:(\\*)|(.)))?([~cfegswpWPBX#bx\\+ni])"},{token:["punctuation.definition.placeholder.erlang","punctuation.separator.placeholder-parts.erlang","constant.other.placeholder.erlang","constant.other.placeholder.erlang"],regex:"(~)((?:\\*)?)((?:\\d+)?)([~du\\-#fsacl])"},{token:"invalid.illegal.string.erlang",regex:"~.?"},{defaultToken:"string.quoted.double.erlang"}]}],"#symbolic-operator":[{token:"keyword.operator.symbolic.erlang",regex:"\\+\\+|\\+|--|-|\\*|/=|/|=/=|=:=|==|=<|=|<-|<|>=|>|!|::"}],"#textual-operator":[{token:"keyword.operator.textual.erlang",regex:"\\b(?:andalso|band|and|bxor|xor|bor|orelse|or|bnot|not|bsl|bsr|div|rem)\\b"}],"#tuple":[{token:"punctuation.definition.tuple.begin.erlang",regex:"\\{",push:[{token:"punctuation.definition.tuple.end.erlang",regex:"\\}",next:"pop"},{token:"punctuation.separator.tuple.erlang",regex:","},{include:"#everything-else"},{defaultToken:"meta.structure.tuple.erlang"}]}],"#variable":[{token:["variable.other.erlang","variable.language.omitted.erlang"],regex:"(_[a-zA-Z\\d@_]+|[A-Z][a-zA-Z\\d@_]*)|(_)"}]},this.normalizeRules()};a.metaData={comment:"The recognition of function definitions and compiler directives (such as module, record and macro definitions) requires that each of the aforementioned constructs must be the first string inside a line (except for whitespace).  Also, the function/module/record/macro names must be given unquoted.  -- desp",fileTypes:["erl","hrl"],keyEquivalent:"^~E",name:"Erlang",scopeName:"source.erlang"},r.inherits(a,o),t.default=a},639232(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=function(){var e=this.createKeywordMapper({"invalid.deprecated":"debugger","support.function":"abs|achar|acos|acosh|adjustl|adjustr|aimag|aint|all|allocate|anint|any|asin|asinh|associated|atan|atan2|atanh|bessel_j0|bessel_j1|bessel_jn|bessel_y0|bessel_y1|bessel_yn|bge|bgt|bit_size|ble|blt|btest|ceiling|char|cmplx|conjg|cos|cosh|count|cpu_time|cshift|date_and_time|dble|deallocate|digits|dim|dot_product|dprod|dshiftl|dshiftr|dsqrt|eoshift|epsilon|erf|erfc|erfc_scaled|exp|float|floor|format|fraction|gamma|input|len|lge|lgt|lle|llt|log|log10|maskl|maskr|matmul|max|maxloc|maxval|merge|min|minloc|minval|mod|modulo|nint|not|norm2|null|nullify|pack|parity|popcnt|poppar|precision|present|product|radix|random_number|random_seed|range|repeat|reshape|round|rrspacing|same_type_as|scale|scan|selected_char_kind|selected_int_kind|selected_real_kind|set_exponent|shape|shifta|shiftl|shiftr|sign|sin|sinh|size|sngl|spacing|spread|sqrt|sum|system_clock|tan|tanh|tiny|trailz|transfer|transpose|trim|ubound|unpack|verify|ABS|ACHAR|ACOS|ACOSH|ADJUSTL|ADJUSTR|AIMAG|AINT|ALL|ALLOCATE|ANINT|ANY|ASIN|ASINH|ASSOCIATED|ATAN|ATAN2|ATANH|BESSEL_J0|BESSEL_J1|BESSEL_JN|BESSEL_Y0|BESSEL_Y1|BESSEL_YN|BGE|BGT|BIT_SIZE|BLE|BLT|BTEST|CEILING|CHAR|CMPLX|CONJG|COS|COSH|COUNT|CPU_TIME|CSHIFT|DATE_AND_TIME|DBLE|DEALLOCATE|DIGITS|DIM|DOT_PRODUCT|DPROD|DSHIFTL|DSHIFTR|DSQRT|EOSHIFT|EPSILON|ERF|ERFC|ERFC_SCALED|EXP|FLOAT|FLOOR|FORMAT|FRACTION|GAMMA|INPUT|LEN|LGE|LGT|LLE|LLT|LOG|LOG10|MASKL|MASKR|MATMUL|MAX|MAXLOC|MAXVAL|MERGE|MIN|MINLOC|MINVAL|MOD|MODULO|NINT|NOT|NORM2|NULL|NULLIFY|PACK|PARITY|POPCNT|POPPAR|PRECISION|PRESENT|PRODUCT|RADIX|RANDOM_NUMBER|RANDOM_SEED|RANGE|REPEAT|RESHAPE|ROUND|RRSPACING|SAME_TYPE_AS|SCALE|SCAN|SELECTED_CHAR_KIND|SELECTED_INT_KIND|SELECTED_REAL_KIND|SET_EXPONENT|SHAPE|SHIFTA|SHIFTL|SHIFTR|SIGN|SIN|SINH|SIZE|SNGL|SPACING|SPREAD|SQRT|SUM|SYSTEM_CLOCK|TAN|TANH|TINY|TRAILZ|TRANSFER|TRANSPOSE|TRIM|UBOUND|UNPACK|VERIFY","constant.language":"true|false|TRUE|FALSE",keyword:"call|case|contains|continue|cycle|do|else|elseif|end|enddo|endif|function|if|implicit|in|include|inout|intent|module|none|only|out|print|program|return|select|status|stop|subroutine|return|then|use|while|write|CALL|CASE|CONTAINS|CONTINUE|CYCLE|DO|ELSE|ELSEIF|END|ENDDO|ENDIF|FUNCTION|IF|IMPLICIT|IN|INCLUDE|INOUT|INTENT|MODULE|NONE|ONLY|OUT|PRINT|PROGRAM|RETURN|SELECT|STATUS|STOP|SUBROUTINE|RETURN|THEN|USE|WHILE|WRITE","keyword.operator":"and|or|not|eq|ne|gt|ge|lt|le|AND|OR|NOT|EQ|NE|GT|GE|LT|LE","storage.type":"logical|character|integer|real|type|LOGICAL|CHARACTER|INTEGER|REAL|TYPE","storage.modifier":"allocatable|dimension|intent|parameter|pointer|target|private|public|ALLOCATABLE|DIMENSION|INTENT|PARAMETER|POINTER|TARGET|PRIVATE|PUBLIC"},"identifier"),t="(?:r|u|ur|R|U|UR|Ur|uR)?",n="(?:(?:(?:[1-9]\\d*)|(?:0))|(?:0[oO]?[0-7]+)|(?:0[xX][\\dA-Fa-f]+)|(?:0[bB][01]+))",i="(?:\\d+)",r="(?:(?:"+i+"?(?:\\.\\d+))|(?:"+i+"\\.))",o="(?:"+("(?:(?:"+r+"|"+i)+")(?:[eE][+-]?\\d+))|"+r+")",a="\\\\(x[0-9A-Fa-f]{2}|[0-7]{3}|[\\\\abfnrtv'\"]|U[0-9A-Fa-f]{8}|u[0-9A-Fa-f]{4})";this.$rules={start:[{token:"comment",regex:"!.*$"},{token:"string",regex:t+'"{3}',next:"qqstring3"},{token:"string",regex:t+'"(?=.)',next:"qqstring"},{token:"string",regex:t+"'{3}",next:"qstring3"},{token:"string",regex:t+"'(?=.)",next:"qstring"},{token:"constant.numeric",regex:"(?:"+o+"|\\d+)[jJ]\\b"},{token:"constant.numeric",regex:o},{token:"constant.numeric",regex:n+"[lL]\\b"},{token:"constant.numeric",regex:n+"\\b"},{token:"keyword",regex:"#\\s*(?:include|import|define|undef|INCLUDE|IMPORT|DEFINE|UNDEF)\\b"},{token:"keyword",regex:"#\\s*(?:endif|ifdef|else|elseif|ifndef|ENDIF|IFDEF|ELSE|ELSEIF|IFNDEF)\\b"},{token:e,regex:"[a-zA-Z_$][a-zA-Z0-9_$]*\\b"},{token:"keyword.operator",regex:"\\+|\\-|\\*|\\*\\*|\\/|\\/\\/|%|<<|>>|&|\\||\\^|~|<|>|<=|=>|==|!=|<>|="},{token:"paren.lparen",regex:"[\\[\\(\\{]"},{token:"paren.rparen",regex:"[\\]\\)\\}]"},{token:"text",regex:"\\s+"}],qqstring3:[{token:"constant.language.escape",regex:a},{token:"string",regex:'"{3}',next:"start"},{defaultToken:"string"}],qstring3:[{token:"constant.language.escape",regex:a},{token:"string",regex:'"{3}',next:"start"},{defaultToken:"string"}],qqstring:[{token:"constant.language.escape",regex:a},{token:"string",regex:"\\\\$",next:"qqstring"},{token:"string",regex:'"|$',next:"start"},{defaultToken:"string"}],qstring:[{token:"constant.language.escape",regex:a},{token:"string",regex:"\\\\$",next:"qstring"},{token:"string",regex:"'|$",next:"start"},{defaultToken:"string"}]}};r.inherits(a,o),t.default=a},742485(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=i.DocCommentHighlightRules,s=function(){var e=this.createKeywordMapper({"variable.language":"this",keyword:"assert|with|abstract|continue|for|new|switch|assert|default|goto|package|synchronized|boolean|do|if|private|this|break|double|implements|protected|throw|byte|else|import|public|throws|case|enum|instanceof|return|transient|catch|extends|int|short|try|char|final|interface|static|void|class|finally|long|strictfp|volatile|def|float|native|super|while","support.function":"AbstractMethodError|AssertionError|ClassCircularityError|ClassFormatError|Deprecated|EnumConstantNotPresentException|ExceptionInInitializerError|IllegalAccessError|IllegalThreadStateException|InstantiationError|InternalError|NegativeArraySizeException|NoSuchFieldError|Override|Process|ProcessBuilder|SecurityManager|StringIndexOutOfBoundsException|SuppressWarnings|TypeNotPresentException|UnknownError|UnsatisfiedLinkError|UnsupportedClassVersionError|VerifyError|InstantiationException|IndexOutOfBoundsException|ArrayIndexOutOfBoundsException|CloneNotSupportedException|NoSuchFieldException|IllegalArgumentException|NumberFormatException|SecurityException|Void|InheritableThreadLocal|IllegalStateException|InterruptedException|NoSuchMethodException|IllegalAccessException|UnsupportedOperationException|Enum|StrictMath|Package|Compiler|Readable|Runtime|StringBuilder|Math|IncompatibleClassChangeError|NoSuchMethodError|ThreadLocal|RuntimePermission|ArithmeticException|NullPointerException|Long|Integer|Short|Byte|Double|Number|Float|Character|Boolean|StackTraceElement|Appendable|StringBuffer|Iterable|ThreadGroup|Runnable|Thread|IllegalMonitorStateException|StackOverflowError|OutOfMemoryError|VirtualMachineError|ArrayStoreException|ClassCastException|LinkageError|NoClassDefFoundError|ClassNotFoundException|RuntimeException|Exception|ThreadDeath|Error|Throwable|System|ClassLoader|Cloneable|Class|CharSequence|Comparable|String|Object","constant.language":"null|Infinity|NaN|undefined"},"identifier");this.$rules={start:[{token:"comment",regex:"\\/\\/.*$"},a.getStartRule("doc-start"),{token:"comment",regex:"\\/\\*",next:"comment"},{token:"string.regexp",regex:"[/](?:(?:\\[(?:\\\\]|[^\\]])+\\])|(?:\\\\/|[^\\]/]))*[/]\\w*\\s*(?=[).,;]|$)"},{token:"string",regex:'"""',next:"qqstring"},{token:"string",regex:"'''",next:"qstring"},{token:"string",regex:'["](?:(?:\\\\.)|(?:[^"\\\\]))*?["]'},{token:"string",regex:"['](?:(?:\\\\.)|(?:[^'\\\\]))*?[']"},{token:"constant.numeric",regex:"0[xX][0-9a-fA-F]+\\b"},{token:"constant.numeric",regex:"[+-]?\\d+(?:(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)?\\b"},{token:"constant.language.boolean",regex:"(?:true|false)\\b"},{token:e,regex:"[a-zA-Z_$][a-zA-Z0-9_$]*\\b"},{token:"keyword.operator",regex:"\\?:|\\?\\.|\\*\\.|<=>|=~|==~|\\.@|\\*\\.@|\\.&|as|in|is|!|\\$|%|&|\\*|\\-\\-|\\-|\\+\\+|\\+|~|===|==|=|!=|!==|<=|>=|<<=|>>=|>>>=|<>|<|>|!|&&|\\|\\||\\?\\:|\\*=|%=|\\+=|\\-=|&=|\\^=|\\b(?:in|instanceof|new|delete|typeof|void)"},{token:"lparen",regex:"[[({]"},{token:"rparen",regex:"[\\])}]"},{token:"text",regex:"\\s+"}],comment:[{token:"comment",regex:"\\*\\/",next:"start"},{defaultToken:"comment"}],qqstring:[{token:"constant.language.escape",regex:/\\(?:u[0-9A-Fa-f]{4}|.|$)/},{token:"constant.language.escape",regex:/\$[\w\d]+/},{token:"constant.language.escape",regex:/\$\{[^"\}]+\}?/},{token:"string",regex:'"{3,5}',next:"start"},{token:"string",regex:".+?"}],qstring:[{token:"constant.language.escape",regex:/\\(?:u[0-9A-Fa-f]{4}|.|$)/},{token:"string",regex:"'{3,5}",next:"start"},{token:"string",regex:".+?"}]},this.embedRules(a,"doc-",[a.getEndRule("start")])};r.inherits(s,o),t.default=s},329786(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=function(){this.$rules={start:[{token:["punctuation.definition.entity.haskell","keyword.operator.function.infix.haskell","punctuation.definition.entity.haskell"],regex:/(`)([a-zA-Z_']*?)(`)/,comment:"In case this regex seems unusual for an infix operator, note that Haskell allows any ordinary function application (elem 4 [1..10]) to be rewritten as an infix expression (4 `elem` [1..10])."},{token:"constant.language.unit.haskell",regex:/\(\)/},{token:"constant.language.empty-list.haskell",regex:/\[\]/},{token:"keyword.other.haskell",regex:/module/,push:[{token:"keyword.other.haskell",regex:/where/,next:"pop"},{include:"#module_name"},{include:"#module_exports"},{token:"invalid",regex:/[a-z]+/},{defaultToken:"meta.declaration.module.haskell"}]},{token:"keyword.other.haskell",regex:/\bclass\b/,push:[{token:"keyword.other.haskell",regex:/\bwhere\b/,next:"pop"},{token:"support.class.prelude.haskell",regex:/\b(?:Monad|Functor|Eq|Ord|Read|Show|Num|(?:Frac|Ra)tional|Enum|Bounded|Real(?:Frac|Float)?|Integral|Floating)\b/},{token:"entity.other.inherited-class.haskell",regex:/[A-Z][A-Za-z_']*/},{token:"variable.other.generic-type.haskell",regex:/\b[a-z][a-zA-Z0-9_']*\b/},{defaultToken:"meta.declaration.class.haskell"}]},{token:"keyword.other.haskell",regex:/\binstance\b/,push:[{token:"keyword.other.haskell",regex:/\bwhere\b|$/,next:"pop"},{include:"#type_signature"},{defaultToken:"meta.declaration.instance.haskell"}]},{token:"keyword.other.haskell",regex:/import/,push:[{token:"meta.import.haskell",regex:/$|;/,next:"pop"},{token:"keyword.other.haskell",regex:/qualified|as|hiding/},{include:"#module_name"},{include:"#module_exports"},{defaultToken:"meta.import.haskell"}]},{token:["keyword.other.haskell","meta.deriving.haskell"],regex:/(deriving)(\s*\()/,push:[{token:"meta.deriving.haskell",regex:/\)/,next:"pop"},{token:"entity.other.inherited-class.haskell",regex:/\b[A-Z][a-zA-Z_']*/},{defaultToken:"meta.deriving.haskell"}]},{token:"keyword.other.haskell",regex:/\b(?:deriving|where|data|type|case|of|let|in|newtype|default)\b/},{token:"keyword.operator.haskell",regex:/\binfix[lr]?\b/},{token:"keyword.control.haskell",regex:/\b(?:do|if|then|else)\b/},{token:"constant.numeric.float.haskell",regex:/\b(?:[0-9]+\.[0-9]+(?:[eE][+-]?[0-9]+)?|[0-9]+[eE][+-]?[0-9]+)\b/,comment:"Floats are always decimal"},{token:"constant.numeric.haskell",regex:/\b(?:[0-9]+|0(?:[xX][0-9a-fA-F]+|[oO][0-7]+))\b/},{token:["meta.preprocessor.c","punctuation.definition.preprocessor.c","meta.preprocessor.c"],regex:/^(\s*)(#)(\s*\w+)/,comment:'In addition to Haskell\'s "native" syntax, GHC permits the C preprocessor to be run on a source file.'},{include:"#pragma"},{token:"punctuation.definition.string.begin.haskell",regex:/"/,push:[{token:"punctuation.definition.string.end.haskell",regex:/"/,next:"pop"},{token:"constant.character.escape.haskell",regex:/\\(?:NUL|SOH|STX|ETX|EOT|ENQ|ACK|BEL|BS|HT|LF|VT|FF|CR|SO|SI|DLE|DC1|DC2|DC3|DC4|NAK|SYN|ETB|CAN|EM|SUB|ESC|FS|GS|RS|US|SP|DEL|[abfnrtv\\\"'\&])/},{token:"constant.character.escape.octal.haskell",regex:/\\o[0-7]+|\\x[0-9A-Fa-f]+|\\[0-9]+/},{token:"constant.character.escape.control.haskell",regex:/\^[A-Z@\[\]\\\^_]/},{defaultToken:"string.quoted.double.haskell"}]},{token:["punctuation.definition.string.begin.haskell","string.quoted.single.haskell","constant.character.escape.haskell","constant.character.escape.octal.haskell","constant.character.escape.hexadecimal.haskell","constant.character.escape.control.haskell","punctuation.definition.string.end.haskell"],regex:/(')(?:([\ -\[\]-~])|(\\(?:NUL|SOH|STX|ETX|EOT|ENQ|ACK|BEL|BS|HT|LF|VT|FF|CR|SO|SI|DLE|DC1|DC2|DC3|DC4|NAK|SYN|ETB|CAN|EM|SUB|ESC|FS|GS|RS|US|SP|DEL|[abfnrtv\\\"'\&]))|(\\o[0-7]+)|(\\x[0-9A-Fa-f]+)|(\^[A-Z@\[\]\\\^_]))(')/},{token:["meta.function.type-declaration.haskell","entity.name.function.haskell","meta.function.type-declaration.haskell","keyword.other.double-colon.haskell"],regex:/^(\s*)([a-z_][a-zA-Z0-9_']*|\([|!%$+\-.,=<\/>]+\))(\s*)(::)/,push:[{token:"meta.function.type-declaration.haskell",regex:/$/,next:"pop"},{include:"#type_signature"},{defaultToken:"meta.function.type-declaration.haskell"}]},{token:"support.constant.haskell",regex:/\b(?:Just|Nothing|Left|Right|True|False|LT|EQ|GT|\(\)|\[\])\b/},{token:"constant.other.haskell",regex:/\b[A-Z]\w*\b/},{include:"#comments"},{token:"support.function.prelude.haskell",regex:/\b(?:abs|acos|acosh|all|and|any|appendFile|applyM|asTypeOf|asin|asinh|atan|atan2|atanh|break|catch|ceiling|compare|concat|concatMap|const|cos|cosh|curry|cycle|decodeFloat|div|divMod|drop|dropWhile|elem|encodeFloat|enumFrom|enumFromThen|enumFromThenTo|enumFromTo|error|even|exp|exponent|fail|filter|flip|floatDigits|floatRadix|floatRange|floor|fmap|foldl|foldl1|foldr|foldr1|fromEnum|fromInteger|fromIntegral|fromRational|fst|gcd|getChar|getContents|getLine|head|id|init|interact|ioError|isDenormalized|isIEEE|isInfinite|isNaN|isNegativeZero|iterate|last|lcm|length|lex|lines|log|logBase|lookup|map|mapM|mapM_|max|maxBound|maximum|maybe|min|minBound|minimum|mod|negate|not|notElem|null|odd|or|otherwise|pi|pred|print|product|properFraction|putChar|putStr|putStrLn|quot|quotRem|read|readFile|readIO|readList|readLn|readParen|reads|readsPrec|realToFrac|recip|rem|repeat|replicate|return|reverse|round|scaleFloat|scanl|scanl1|scanr|scanr1|seq|sequence|sequence_|show|showChar|showList|showParen|showString|shows|showsPrec|significand|signum|sin|sinh|snd|span|splitAt|sqrt|subtract|succ|sum|tail|take|takeWhile|tan|tanh|toEnum|toInteger|toRational|truncate|uncurry|undefined|unlines|until|unwords|unzip|unzip3|userError|words|writeFile|zip|zip3|zipWith|zipWith3)\b/},{include:"#infix_op"},{token:"keyword.operator.haskell",regex:/[|!%$?~+:\-.=<\/>\\]+/,comment:"In case this regex seems overly general, note that Haskell permits the definition of new operators which can be nearly any string of punctuation characters, such as $%^&*."},{token:"punctuation.separator.comma.haskell",regex:/,/}],"#block_comment":[{token:"punctuation.definition.comment.haskell",regex:/\{-(?!#)/,push:[{include:"#block_comment"},{token:"punctuation.definition.comment.haskell",regex:/-\}/,next:"pop"},{defaultToken:"comment.block.haskell"}]}],"#comments":[{token:["punctuation.definition.comment.haskell","comment.line.double-dash.haskell"],regex:/(--)(.*$)/},{include:"#block_comment"}],"#infix_op":[{token:"entity.name.function.infix.haskell",regex:/\([|!%$+:\-.=<\/>]+\)|\(,+\)/}],"#module_exports":[{token:"meta.declaration.exports.haskell",regex:/\(/,push:[{token:"meta.declaration.exports.haskell",regex:/\)/,next:"pop"},{token:"entity.name.function.haskell",regex:/\b[a-z][a-zA-Z_'0-9]*/},{token:"storage.type.haskell",regex:/\b[A-Z][A-Za-z_'0-9]*/},{token:"punctuation.separator.comma.haskell",regex:/,/},{include:"#infix_op"},{token:"meta.other.unknown.haskell",regex:/\(.*?\)/,comment:"So named because I don't know what to call this."},{defaultToken:"meta.declaration.exports.haskell"}]}],"#module_name":[{token:"support.other.module.haskell",regex:/[A-Z][A-Za-z._']*/}],"#pragma":[{token:"meta.preprocessor.haskell",regex:/\{-#/,push:[{token:"meta.preprocessor.haskell",regex:/#-\}/,next:"pop"},{token:"keyword.other.preprocessor.haskell",regex:/\b(?:LANGUAGE|UNPACK|INLINE)\b/},{defaultToken:"meta.preprocessor.haskell"}]}],"#type_signature":[{token:["meta.class-constraint.haskell","entity.other.inherited-class.haskell","meta.class-constraint.haskell","variable.other.generic-type.haskell","meta.class-constraint.haskell","keyword.other.big-arrow.haskell"],regex:/(\(\s*)([A-Z][A-Za-z]*)(\s+)([a-z][A-Za-z_']*)(\)\s*)(=>)/},{include:"#pragma"},{token:"keyword.other.arrow.haskell",regex:/->/},{token:"keyword.other.big-arrow.haskell",regex:/=>/},{token:"support.type.prelude.haskell",regex:/\b(?:Int(?:eger)?|Maybe|Either|Bool|Float|Double|Char|String|Ordering|ShowS|ReadS|FilePath|IO(?:Error)?)\b/},{token:"variable.other.generic-type.haskell",regex:/\b[a-z][a-zA-Z0-9_']*\b/},{token:"storage.type.haskell",regex:/\b[A-Z][a-zA-Z0-9_']*\b/},{token:"support.constant.unit.haskell",regex:/\(\)/},{include:"#comments"}]},this.normalizeRules()};a.metaData={fileTypes:["hs"],keyEquivalent:"^~H",name:"Haskell",scopeName:"source.haskell"},r.inherits(a,o),t.default=a},949695(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=function(){this.$rules={start:[{include:"#function_decl"},{include:"#function_call"},{include:"#type_decl"},{include:"#keyword"},{include:"#operator"},{include:"#number"},{include:"#string"},{include:"#comment"}],"#bracket":[{token:"keyword.bracket.julia",regex:"\\(|\\)|\\[|\\]|\\{|\\}|,"}],"#comment":[{token:["punctuation.definition.comment.julia","comment.line.number-sign.julia"],regex:"(#)(?!\\{)(.*$)"}],"#function_call":[{token:["support.function.julia","text"],regex:"([a-zA-Z0-9_]+!?)([\\w\\xff-\\u218e\\u2455-\\uffff]*\\()"}],"#function_decl":[{token:["keyword.other.julia","meta.function.julia","entity.name.function.julia","meta.function.julia","text"],regex:"(function|macro)(\\s*)([a-zA-Z0-9_\\{]+!?)([\\w\\xff-\\u218e\\u2455-\\uffff]*)([(\\\\{])"}],"#keyword":[{token:"keyword.other.julia",regex:"\\b(?:function|type|immutable|macro|quote|abstract|bitstype|typealias|module|baremodule|new)\\b"},{token:"keyword.control.julia",regex:"\\b(?:if|else|elseif|while|for|in|begin|let|end|do|try|catch|finally|return|break|continue)\\b"},{token:"storage.modifier.variable.julia",regex:"\\b(?:global|local|const|export|import|importall|using)\\b"},{token:"variable.macro.julia",regex:"@[\\w\\xff-\\u218e\\u2455-\\uffff]+\\b"}],"#number":[{token:"constant.numeric.julia",regex:"\\b0(?:x|X)[0-9a-fA-F]*|(?:\\b[0-9]+\\.?[0-9]*|\\.[0-9]+)(?:(?:e|E)(?:\\+|-)?[0-9]*)?(?:im)?|\\bInf(?:32)?\\b|\\bNaN(?:32)?\\b|\\btrue\\b|\\bfalse\\b"}],"#operator":[{token:"keyword.operator.update.julia",regex:"=|:=|\\+=|-=|\\*=|/=|//=|\\.//=|\\.\\*=|\\\\=|\\.\\\\=|^=|\\.^=|%=|\\|=|&=|\\$=|<<=|>>="},{token:"keyword.operator.ternary.julia",regex:"\\?|:"},{token:"keyword.operator.boolean.julia",regex:"\\|\\||&&|!"},{token:"keyword.operator.arrow.julia",regex:"->|<-|--\x3e"},{token:"keyword.operator.relation.julia",regex:">|<|>=|<=|==|!=|\\.>|\\.<|\\.>=|\\.>=|\\.==|\\.!=|\\.=|\\.!|<:|:>"},{token:"keyword.operator.range.julia",regex:":"},{token:"keyword.operator.shift.julia",regex:"<<|>>"},{token:"keyword.operator.bitwise.julia",regex:"\\||\\&|~"},{token:"keyword.operator.arithmetic.julia",regex:"\\+|-|\\*|\\.\\*|/|\\./|//|\\.//|%|\\.%|\\\\|\\.\\\\|\\^|\\.\\^"},{token:"keyword.operator.isa.julia",regex:"::"},{token:"keyword.operator.dots.julia",regex:"\\.(?=[a-zA-Z])|\\.\\.+"},{token:"keyword.operator.interpolation.julia",regex:"\\$#?(?=.)"},{token:["variable","keyword.operator.transposed-variable.julia"],regex:"([\\w\\xff-\\u218e\\u2455-\\uffff]+)((?:'|\\.')*\\.?')"},{token:"text",regex:"\\[|\\("},{token:["text","keyword.operator.transposed-matrix.julia"],regex:"([\\]\\)])((?:'|\\.')*\\.?')"}],"#string":[{token:"punctuation.definition.string.begin.julia",regex:"'",push:[{token:"punctuation.definition.string.end.julia",regex:"'",next:"pop"},{include:"#string_escaped_char"},{defaultToken:"string.quoted.single.julia"}]},{token:"punctuation.definition.string.begin.julia",regex:'"',push:[{token:"punctuation.definition.string.end.julia",regex:'"',next:"pop"},{include:"#string_escaped_char"},{defaultToken:"string.quoted.double.julia"}]},{token:"punctuation.definition.string.begin.julia",regex:'\\b[\\w\\xff-\\u218e\\u2455-\\uffff]+"',push:[{token:"punctuation.definition.string.end.julia",regex:'"[\\w\\xff-\\u218e\\u2455-\\uffff]*',next:"pop"},{include:"#string_custom_escaped_char"},{defaultToken:"string.quoted.custom-double.julia"}]},{token:"punctuation.definition.string.begin.julia",regex:"`",push:[{token:"punctuation.definition.string.end.julia",regex:"`",next:"pop"},{include:"#string_escaped_char"},{defaultToken:"string.quoted.backtick.julia"}]}],"#string_custom_escaped_char":[{token:"constant.character.escape.julia",regex:'\\\\"'}],"#string_escaped_char":[{token:"constant.character.escape.julia",regex:"\\\\(?:\\\\|[0-3]\\d{,2}|[4-7]\\d?|x[a-fA-F0-9]{,2}|u[a-fA-F0-9]{,4}|U[a-fA-F0-9]{,8}|.)"}],"#type_decl":[{token:["keyword.control.type.julia","meta.type.julia","entity.name.type.julia","entity.other.inherited-class.julia","punctuation.separator.inheritance.julia","entity.other.inherited-class.julia"],regex:"(type|immutable)(\\s+)([a-zA-Z0-9_]+)(?:(\\s*)(<:)(\\s*[.a-zA-Z0-9_:]+))?"},{token:["other.typed-variable.julia","support.type.julia"],regex:"([a-zA-Z0-9_]+)(::[a-zA-Z0-9_{}]+)"}]},this.normalizeRules()};a.metaData={fileTypes:["jl"],firstLineMatch:"^#!.*\\bjulia\\s*$",foldingStartMarker:"^\\s*(?:if|while|for|begin|function|macro|module|baremodule|type|immutable|let)\\b(?!.*\\bend\\b).*$",foldingStopMarker:"^\\s*(?:end)\\b.*$",name:"Julia",scopeName:"source.julia"},r.inherits(a,o),t.default=a},218230(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=function(){var e=this.createKeywordMapper({"variable.language":"this",keyword:"and|as|assert|begin|class|constraint|do|done|downto|else|end|exception|external|for|fun|function|functor|if|in|include|inherit|initializer|lazy|let|match|method|module|mutable|new|object|of|open|or|private|rec|sig|struct|then|to|try|type|val|virtual|when|while|with","constant.language":"true|false","support.function":"abs|abs_big_int|abs_float|abs_num|abstract_tag|accept|access|acos|add|add_available_units|add_big_int|add_buffer|add_channel|add_char|add_initializer|add_int_big_int|add_interfaces|add_num|add_string|add_substitute|add_substring|alarm|allocated_bytes|allow_only|allow_unsafe_modules|always|append|appname_get|appname_set|approx_num_exp|approx_num_fix|arg|argv|arith_status|array|array1_of_genarray|array2_of_genarray|array3_of_genarray|asin|asr|assoc|assq|at_exit|atan|atan2|auto_synchronize|background|basename|beginning_of_input|big_int_of_int|big_int_of_num|big_int_of_string|bind|bind_class|bind_tag|bits|bits_of_float|black|blit|blit_image|blue|bool|bool_of_string|bounded_full_split|bounded_split|bounded_split_delim|bprintf|break|broadcast|bscanf|button_down|c_layout|capitalize|cardinal|cardinal|catch|catch_break|ceil|ceiling_num|channel|char|char_of_int|chdir|check|check_suffix|chmod|choose|chop_extension|chop_suffix|chown|chown|chr|chroot|classify_float|clear|clear_available_units|clear_close_on_exec|clear_graph|clear_nonblock|clear_parser|close|close|closeTk|close_box|close_graph|close_in|close_in_noerr|close_out|close_out_noerr|close_process|close_process|close_process_full|close_process_in|close_process_out|close_subwindow|close_tag|close_tbox|closedir|closedir|closure_tag|code|combine|combine|combine|command|compact|compare|compare_big_int|compare_num|complex32|complex64|concat|conj|connect|contains|contains_from|contents|copy|cos|cosh|count|count|counters|create|create_alarm|create_image|create_matrix|create_matrix|create_matrix|create_object|create_object_and_run_initializers|create_object_opt|create_process|create_process|create_process_env|create_process_env|create_table|current|current_dir_name|current_point|current_x|current_y|curveto|custom_tag|cyan|data_size|decr|decr_num|default_available_units|delay|delete_alarm|descr_of_in_channel|descr_of_out_channel|destroy|diff|dim|dim1|dim2|dim3|dims|dirname|display_mode|div|div_big_int|div_num|double_array_tag|double_tag|draw_arc|draw_char|draw_circle|draw_ellipse|draw_image|draw_poly|draw_poly_line|draw_rect|draw_segments|draw_string|dummy_pos|dummy_table|dump_image|dup|dup2|elements|empty|end_of_input|environment|eprintf|epsilon_float|eq_big_int|eq_num|equal|err_formatter|error_message|escaped|establish_server|executable_name|execv|execve|execvp|execvpe|exists|exists2|exit|exp|failwith|fast_sort|fchmod|fchown|field|file|file_exists|fill|fill_arc|fill_circle|fill_ellipse|fill_poly|fill_rect|filter|final_tag|finalise|find|find_all|first_chars|firstkey|flatten|float|float32|float64|float_of_big_int|float_of_bits|float_of_int|float_of_num|float_of_string|floor|floor_num|flush|flush_all|flush_input|flush_str_formatter|fold|fold_left|fold_left2|fold_right|fold_right2|for_all|for_all2|force|force_newline|force_val|foreground|fork|format_of_string|formatter_of_buffer|formatter_of_out_channel|fortran_layout|forward_tag|fprintf|frexp|from|from_channel|from_file|from_file_bin|from_function|from_string|fscanf|fst|fstat|ftruncate|full_init|full_major|full_split|gcd_big_int|ge_big_int|ge_num|genarray_of_array1|genarray_of_array2|genarray_of_array3|get|get_all_formatter_output_functions|get_approx_printing|get_copy|get_ellipsis_text|get_error_when_null_denominator|get_floating_precision|get_formatter_output_functions|get_formatter_tag_functions|get_image|get_margin|get_mark_tags|get_max_boxes|get_max_indent|get_method|get_method_label|get_normalize_ratio|get_normalize_ratio_when_printing|get_print_tags|get_state|get_variable|getcwd|getegid|getegid|getenv|getenv|getenv|geteuid|geteuid|getgid|getgid|getgrgid|getgrgid|getgrnam|getgrnam|getgroups|gethostbyaddr|gethostbyname|gethostname|getitimer|getlogin|getpeername|getpid|getppid|getprotobyname|getprotobynumber|getpwnam|getpwuid|getservbyname|getservbyport|getsockname|getsockopt|getsockopt_float|getsockopt_int|getsockopt_optint|gettimeofday|getuid|global_replace|global_substitute|gmtime|green|grid|group_beginning|group_end|gt_big_int|gt_num|guard|handle_unix_error|hash|hash_param|hd|header_size|i|id|ignore|in_channel_length|in_channel_of_descr|incr|incr_num|index|index_from|inet_addr_any|inet_addr_of_string|infinity|infix_tag|init|init_class|input|input_binary_int|input_byte|input_char|input_line|input_value|int|int16_signed|int16_unsigned|int32|int64|int8_signed|int8_unsigned|int_of_big_int|int_of_char|int_of_float|int_of_num|int_of_string|integer_num|inter|interactive|inv|invalid_arg|is_block|is_empty|is_implicit|is_int|is_int_big_int|is_integer_num|is_relative|iter|iter2|iteri|join|junk|key_pressed|kill|kind|kprintf|kscanf|land|last_chars|layout|lazy_from_fun|lazy_from_val|lazy_is_val|lazy_tag|ldexp|le_big_int|le_num|length|lexeme|lexeme_char|lexeme_end|lexeme_end_p|lexeme_start|lexeme_start_p|lineto|link|list|listen|lnot|loadfile|loadfile_private|localtime|lock|lockf|log|log10|logand|lognot|logor|logxor|lor|lower_window|lowercase|lseek|lsl|lsr|lstat|lt_big_int|lt_num|lxor|magenta|magic|mainLoop|major|major_slice|make|make_formatter|make_image|make_lexer|make_matrix|make_self_init|map|map2|map_file|mapi|marshal|match_beginning|match_end|matched_group|matched_string|max|max_array_length|max_big_int|max_elt|max_float|max_int|max_num|max_string_length|mem|mem_assoc|mem_assq|memq|merge|min|min_big_int|min_elt|min_float|min_int|min_num|minor|minus_big_int|minus_num|minus_one|mkdir|mkfifo|mktime|mod|mod_big_int|mod_float|mod_num|modf|mouse_pos|moveto|mul|mult_big_int|mult_int_big_int|mult_num|nan|narrow|nat_of_num|nativeint|neg|neg_infinity|new_block|new_channel|new_method|new_variable|next|nextkey|nice|nice|no_scan_tag|norm|norm2|not|npeek|nth|nth_dim|num_digits_big_int|num_dims|num_of_big_int|num_of_int|num_of_nat|num_of_ratio|num_of_string|O|obj|object_tag|ocaml_version|of_array|of_channel|of_float|of_int|of_int32|of_list|of_nativeint|of_string|one|openTk|open_box|open_connection|open_graph|open_hbox|open_hovbox|open_hvbox|open_in|open_in_bin|open_in_gen|open_out|open_out_bin|open_out_gen|open_process|open_process_full|open_process_in|open_process_out|open_subwindow|open_tag|open_tbox|open_temp_file|open_vbox|opendbm|opendir|openfile|or|os_type|out_channel_length|out_channel_of_descr|output|output_binary_int|output_buffer|output_byte|output_char|output_string|output_value|over_max_boxes|pack|params|parent_dir_name|parse|parse_argv|partition|pause|peek|pipe|pixels|place|plot|plots|point_color|polar|poll|pop|pos_in|pos_out|pow|power_big_int_positive_big_int|power_big_int_positive_int|power_int_positive_big_int|power_int_positive_int|power_num|pp_close_box|pp_close_tag|pp_close_tbox|pp_force_newline|pp_get_all_formatter_output_functions|pp_get_ellipsis_text|pp_get_formatter_output_functions|pp_get_formatter_tag_functions|pp_get_margin|pp_get_mark_tags|pp_get_max_boxes|pp_get_max_indent|pp_get_print_tags|pp_open_box|pp_open_hbox|pp_open_hovbox|pp_open_hvbox|pp_open_tag|pp_open_tbox|pp_open_vbox|pp_over_max_boxes|pp_print_as|pp_print_bool|pp_print_break|pp_print_char|pp_print_cut|pp_print_float|pp_print_flush|pp_print_if_newline|pp_print_int|pp_print_newline|pp_print_space|pp_print_string|pp_print_tab|pp_print_tbreak|pp_set_all_formatter_output_functions|pp_set_ellipsis_text|pp_set_formatter_out_channel|pp_set_formatter_output_functions|pp_set_formatter_tag_functions|pp_set_margin|pp_set_mark_tags|pp_set_max_boxes|pp_set_max_indent|pp_set_print_tags|pp_set_tab|pp_set_tags|pred|pred_big_int|pred_num|prerr_char|prerr_endline|prerr_float|prerr_int|prerr_newline|prerr_string|print|print_as|print_bool|print_break|print_char|print_cut|print_endline|print_float|print_flush|print_if_newline|print_int|print_newline|print_space|print_stat|print_string|print_tab|print_tbreak|printf|prohibit|public_method_label|push|putenv|quo_num|quomod_big_int|quote|raise|raise_window|ratio_of_num|rcontains_from|read|read_float|read_int|read_key|read_line|readdir|readdir|readlink|really_input|receive|recv|recvfrom|red|ref|regexp|regexp_case_fold|regexp_string|regexp_string_case_fold|register|register_exception|rem|remember_mode|remove|remove_assoc|remove_assq|rename|replace|replace_first|replace_matched|repr|reset|reshape|reshape_1|reshape_2|reshape_3|rev|rev_append|rev_map|rev_map2|rewinddir|rgb|rhs_end|rhs_end_pos|rhs_start|rhs_start_pos|rindex|rindex_from|rlineto|rmdir|rmoveto|round_num|run_initializers|run_initializers_opt|scanf|search_backward|search_forward|seek_in|seek_out|select|self|self_init|send|sendto|set|set_all_formatter_output_functions|set_approx_printing|set_binary_mode_in|set_binary_mode_out|set_close_on_exec|set_close_on_exec|set_color|set_ellipsis_text|set_error_when_null_denominator|set_field|set_floating_precision|set_font|set_formatter_out_channel|set_formatter_output_functions|set_formatter_tag_functions|set_line_width|set_margin|set_mark_tags|set_max_boxes|set_max_indent|set_method|set_nonblock|set_nonblock|set_normalize_ratio|set_normalize_ratio_when_printing|set_print_tags|set_signal|set_state|set_tab|set_tag|set_tags|set_text_size|set_window_title|setgid|setgid|setitimer|setitimer|setsid|setsid|setsockopt|setsockopt|setsockopt_float|setsockopt_float|setsockopt_int|setsockopt_int|setsockopt_optint|setsockopt_optint|setuid|setuid|shift_left|shift_left|shift_left|shift_right|shift_right|shift_right|shift_right_logical|shift_right_logical|shift_right_logical|show_buckets|shutdown|shutdown|shutdown_connection|shutdown_connection|sigabrt|sigalrm|sigchld|sigcont|sigfpe|sighup|sigill|sigint|sigkill|sign_big_int|sign_num|signal|signal|sigpending|sigpending|sigpipe|sigprocmask|sigprocmask|sigprof|sigquit|sigsegv|sigstop|sigsuspend|sigsuspend|sigterm|sigtstp|sigttin|sigttou|sigusr1|sigusr2|sigvtalrm|sin|singleton|sinh|size|size|size_x|size_y|sleep|sleep|sleep|slice_left|slice_left|slice_left_1|slice_left_2|slice_right|slice_right|slice_right_1|slice_right_2|snd|socket|socket|socket|socketpair|socketpair|sort|sound|split|split_delim|sprintf|sprintf|sqrt|sqrt|sqrt_big_int|square_big_int|square_num|sscanf|stable_sort|stable_sort|stable_sort|stable_sort|stable_sort|stable_sort|stat|stat|stat|stat|stat|stats|stats|std_formatter|stdbuf|stderr|stderr|stderr|stdib|stdin|stdin|stdin|stdout|stdout|stdout|str_formatter|string|string_after|string_before|string_match|string_of_big_int|string_of_bool|string_of_float|string_of_format|string_of_inet_addr|string_of_inet_addr|string_of_int|string_of_num|string_partial_match|string_tag|sub|sub|sub_big_int|sub_left|sub_num|sub_right|subset|subset|substitute_first|substring|succ|succ|succ|succ|succ_big_int|succ_num|symbol_end|symbol_end_pos|symbol_start|symbol_start_pos|symlink|symlink|sync|synchronize|system|system|system|tag|take|tan|tanh|tcdrain|tcdrain|tcflow|tcflow|tcflush|tcflush|tcgetattr|tcgetattr|tcsendbreak|tcsendbreak|tcsetattr|tcsetattr|temp_file|text_size|time|time|time|timed_read|timed_write|times|times|tl|tl|tl|to_buffer|to_channel|to_float|to_hex|to_int|to_int32|to_list|to_list|to_list|to_nativeint|to_string|to_string|to_string|to_string|to_string|top|top|total_size|transfer|transp|truncate|truncate|truncate|truncate|truncate|truncate|try_lock|umask|umask|uncapitalize|uncapitalize|uncapitalize|union|union|unit_big_int|unlink|unlink|unlock|unmarshal|unsafe_blit|unsafe_fill|unsafe_get|unsafe_get|unsafe_set|unsafe_set|update|uppercase|uppercase|uppercase|uppercase|usage|utimes|utimes|wait|wait|wait|wait|wait_next_event|wait_pid|wait_read|wait_signal|wait_timed_read|wait_timed_write|wait_write|waitpid|white|widen|window_id|word_size|wrap|wrap_abort|write|yellow|yield|zero|zero_big_int|Arg|Arith_status|Array|Array1|Array2|Array3|ArrayLabels|Big_int|Bigarray|Buffer|Callback|CamlinternalOO|Char|Complex|Condition|Dbm|Digest|Dynlink|Event|Filename|Format|Gc|Genarray|Genlex|Graphics|GraphicsX11|Hashtbl|Int32|Int64|LargeFile|Lazy|Lexing|List|ListLabels|Make|Map|Marshal|MoreLabels|Mutex|Nativeint|Num|Obj|Oo|Parsing|Pervasives|Printexc|Printf|Queue|Random|Scanf|Scanning|Set|Sort|Stack|State|StdLabels|Str|Stream|String|StringLabels|Sys|Thread|ThreadUnix|Tk|Unix|UnixLabels|Weak"},"identifier"),t="(?:\\d+)",n="(?:(?:"+t+"?(?:\\.\\d+))|(?:"+t+"\\.))",i="(?:"+("(?:(?:"+n+"|"+t)+")(?:[eE][+-]?\\d+))|"+n+")";this.$rules={start:[{token:"comment",regex:"\\(\\*.*?\\*\\)\\s*?$"},{token:"comment",regex:"\\(\\*.*",next:"comment"},{token:"string",regex:'["](?:(?:\\\\.)|(?:[^"\\\\]))*?["]'},{token:"string",regex:"'.'"},{token:"string",regex:'"',next:"qstring"},{token:"constant.numeric",regex:"(?:"+i+"|\\d+)[jJ]\\b"},{token:"constant.numeric",regex:i},{token:"constant.numeric",regex:"(?:(?:(?:[1-9]\\d*)|(?:0))|(?:0[oO]?[0-7]+)|(?:0[xX][\\dA-Fa-f]+)|(?:0[bB][01]+))\\b"},{token:e,regex:"[a-zA-Z_$][a-zA-Z0-9_$]*\\b"},{token:"keyword.operator",regex:"\\+\\.|\\-\\.|\\*\\.|\\/\\.|#|;;|\\+|\\-|\\*|\\*\\*\\/|\\/\\/|%|<<|>>|&|\\||\\^|~|<|>|<=|=>|==|!=|<>|<-|="},{token:"paren.lparen",regex:"[[({]"},{token:"paren.rparen",regex:"[\\])}]"},{token:"text",regex:"\\s+"}],comment:[{token:"comment",regex:"\\*\\)",next:"start"},{defaultToken:"comment"}],qstring:[{token:"string",regex:'"',next:"start"},{token:"string",regex:".+"}]}};r.inherits(a,o),t.default=a},9396(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=function(){var e=this.createKeywordMapper({"storage.type":"cell|struct|char|double|single|logical|u?int(?:8|16|32|64)|sparse","support.function":"abs|accumarray|acos(?:d|h)?|acot(?:d|h)?|acsc(?:d|h)?|actxcontrol(?:list|select)?|actxGetRunningServer|actxserver|addlistener|addpath|addpref|addtodate|airy|align|alim|all|allchild|alpha|alphamap|amd|ancestor|and|angle|annotation|any|area|arrayfun|asec(?:d|h)?|asin(?:d|h)?|assert|assignin|atan(?:2|d|h)?|audiodevinfo|audioplayer|audiorecorder|aufinfo|auread|autumn|auwrite|avifile|aviinfo|aviread|axes|axis|balance|bar(?:3|3h|h)?|base2dec|beep|BeginInvoke|bench|bessel(?:h|i|j|k|y)|beta|betainc|betaincinv|betaln|bicg|bicgstab|bicgstabl|bin2dec|bitand|bitcmp|bitget|bitmax|bitnot|bitor|bitset|bitshift|bitxor|blanks|blkdiag|bone|box|brighten|brush|bsxfun|builddocsearchdb|builtin|bvp4c|bvp5c|bvpget|bvpinit|bvpset|bvpxtend|calendar|calllib|callSoapService|camdolly|cameratoolbar|camlight|camlookat|camorbit|campan|campos|camproj|camroll|camtarget|camup|camva|camzoom|cart2pol|cart2sph|cast|cat|caxis|cd|cdf2rdf|cdfepoch|cdfinfo|cdflib(?:.(?:close|closeVar|computeEpoch|computeEpoch16|create|createAttr|createVar|delete|deleteAttr|deleteAttrEntry|deleteAttrgEntry|deleteVar|deleteVarRecords|epoch16Breakdown|epochBreakdown|getAttrEntry|getAttrgEntry|getAttrMaxEntry|getAttrMaxgEntry|getAttrName|getAttrNum|getAttrScope|getCacheSize|getChecksum|getCompression|getCompressionCacheSize|getConstantNames|getConstantValue|getCopyright|getFileBackward|getFormat|getLibraryCopyright|getLibraryVersion|getMajority|getName|getNumAttrEntries|getNumAttrgEntries|getNumAttributes|getNumgAttributes|getReadOnlyMode|getStageCacheSize|getValidate|getVarAllocRecords|getVarBlockingFactor|getVarCacheSize|getVarCompression|getVarData|getVarMaxAllocRecNum|getVarMaxWrittenRecNum|getVarName|getVarNum|getVarNumRecsWritten|getVarPadValue|getVarRecordData|getVarReservePercent|getVarsMaxWrittenRecNum|getVarSparseRecords|getVersion|hyperGetVarData|hyperPutVarData|inquire|inquireAttr|inquireAttrEntry|inquireAttrgEntry|inquireVar|open|putAttrEntry|putAttrgEntry|putVarData|putVarRecordData|renameAttr|renameVar|setCacheSize|setChecksum|setCompression|setCompressionCacheSize|setFileBackward|setFormat|setMajority|setReadOnlyMode|setStageCacheSize|setValidate|setVarAllocBlockRecords|setVarBlockingFactor|setVarCacheSize|setVarCompression|setVarInitialRecs|setVarPadValue|SetVarReservePercent|setVarsCacheSize|setVarSparseRecords))?|cdfread|cdfwrite|ceil|cell2mat|cell2struct|celldisp|cellfun|cellplot|cellstr|cgs|checkcode|checkin|checkout|chol|cholinc|cholupdate|circshift|cla|clabel|class|clc|clear|clearvars|clf|clipboard|clock|close|closereq|cmopts|cmpermute|cmunique|colamd|colon|colorbar|colordef|colormap|colormapeditor|colperm|Combine|comet|comet3|commandhistory|commandwindow|compan|compass|complex|computer|cond|condeig|condest|coneplot|conj|containers.Map|contour(?:3|c|f|slice)?|contrast|conv|conv2|convhull|convhulln|convn|cool|copper|copyfile|copyobj|corrcoef|cos(?:d|h)?|cot(?:d|h)?|cov|cplxpair|cputime|createClassFromWsdl|createSoapMessage|cross|csc(?:d|h)?|csvread|csvwrite|ctranspose|cumprod|cumsum|cumtrapz|curl|customverctrl|cylinder|daqread|daspect|datacursormode|datatipinfo|date|datenum|datestr|datetick|datevec|dbclear|dbcont|dbdown|dblquad|dbmex|dbquit|dbstack|dbstatus|dbstep|dbstop|dbtype|dbup|dde23|ddeget|ddesd|ddeset|deal|deblank|dec2base|dec2bin|dec2hex|decic|deconv|del2|delaunay|delaunay3|delaunayn|DelaunayTri|delete|demo|depdir|depfun|det|detrend|deval|diag|dialog|diary|diff|diffuse|dir|disp|display|dither|divergence|dlmread|dlmwrite|dmperm|doc|docsearch|dos|dot|dragrect|drawnow|dsearch|dsearchn|dynamicprops|echo|echodemo|edit|eig|eigs|ellipj|ellipke|ellipsoid|empty|enableNETfromNetworkDrive|enableservice|EndInvoke|enumeration|eomday|eq|erf|erfc|erfcinv|erfcx|erfinv|error|errorbar|errordlg|etime|etree|etreeplot|eval|evalc|evalin|event.(?:EventData|listener|PropertyEvent|proplistener)|exifread|exist|exit|exp|expint|expm|expm1|export2wsdlg|eye|ezcontour|ezcontourf|ezmesh|ezmeshc|ezplot|ezplot3|ezpolar|ezsurf|ezsurfc|factor|factorial|fclose|feather|feature|feof|ferror|feval|fft|fft2|fftn|fftshift|fftw|fgetl|fgets|fieldnames|figure|figurepalette|fileattrib|filebrowser|filemarker|fileparts|fileread|filesep|fill|fill3|filter|filter2|find|findall|findfigs|findobj|findstr|finish|fitsdisp|fitsinfo|fitsread|fitswrite|fix|flag|flipdim|fliplr|flipud|floor|flow|fminbnd|fminsearch|fopen|format|fplot|fprintf|frame2im|fread|freqspace|frewind|fscanf|fseek|ftell|FTP|full|fullfile|func2str|functions|funm|fwrite|fzero|gallery|gamma|gammainc|gammaincinv|gammaln|gca|gcbf|gcbo|gcd|gcf|gco|ge|genpath|genvarname|get|getappdata|getenv|getfield|getframe|getpixelposition|getpref|ginput|gmres|gplot|grabcode|gradient|gray|graymon|grid|griddata(?:3|n)?|griddedInterpolant|gsvd|gt|gtext|guidata|guide|guihandles|gunzip|gzip|h5create|h5disp|h5info|h5read|h5readatt|h5write|h5writeatt|hadamard|handle|hankel|hdf|hdf5|hdf5info|hdf5read|hdf5write|hdfinfo|hdfread|hdftool|help|helpbrowser|helpdesk|helpdlg|helpwin|hess|hex2dec|hex2num|hgexport|hggroup|hgload|hgsave|hgsetget|hgtransform|hidden|hilb|hist|histc|hold|home|horzcat|hostid|hot|hsv|hsv2rgb|hypot|ichol|idivide|ifft|ifft2|ifftn|ifftshift|ilu|im2frame|im2java|imag|image|imagesc|imapprox|imfinfo|imformats|import|importdata|imread|imwrite|ind2rgb|ind2sub|inferiorto|info|inline|inmem|inpolygon|input|inputdlg|inputname|inputParser|inspect|instrcallback|instrfind|instrfindall|int2str|integral(?:2|3)?|interp(?:1|1q|2|3|ft|n)|interpstreamspeed|intersect|intmax|intmin|inv|invhilb|ipermute|isa|isappdata|iscell|iscellstr|ischar|iscolumn|isdir|isempty|isequal|isequaln|isequalwithequalnans|isfield|isfinite|isfloat|isglobal|ishandle|ishghandle|ishold|isinf|isinteger|isjava|iskeyword|isletter|islogical|ismac|ismatrix|ismember|ismethod|isnan|isnumeric|isobject|isocaps|isocolors|isonormals|isosurface|ispc|ispref|isprime|isprop|isreal|isrow|isscalar|issorted|isspace|issparse|isstr|isstrprop|isstruct|isstudent|isunix|isvarname|isvector|javaaddpath|javaArray|javachk|javaclasspath|javacomponent|javaMethod|javaMethodEDT|javaObject|javaObjectEDT|javarmpath|jet|keyboard|kron|lasterr|lasterror|lastwarn|lcm|ldivide|ldl|le|legend|legendre|length|libfunctions|libfunctionsview|libisloaded|libpointer|libstruct|license|light|lightangle|lighting|lin2mu|line|lines|linkaxes|linkdata|linkprop|linsolve|linspace|listdlg|listfonts|load|loadlibrary|loadobj|log|log10|log1p|log2|loglog|logm|logspace|lookfor|lower|ls|lscov|lsqnonneg|lsqr|lt|lu|luinc|magic|makehgtform|mat2cell|mat2str|material|matfile|matlab.io.MatFile|matlab.mixin.(?:Copyable|Heterogeneous(?:.getDefaultScalarElement)?)|matlabrc|matlabroot|max|maxNumCompThreads|mean|median|membrane|memmapfile|memory|menu|mesh|meshc|meshgrid|meshz|meta.(?:class(?:.fromName)?|DynamicProperty|EnumeratedValue|event|MetaData|method|package(?:.(?:fromName|getAllPackages))?|property)|metaclass|methods|methodsview|mex(?:.getCompilerConfigurations)?|MException|mexext|mfilename|min|minres|minus|mislocked|mkdir|mkpp|mldivide|mlint|mlintrpt|mlock|mmfileinfo|mmreader|mod|mode|more|move|movefile|movegui|movie|movie2avi|mpower|mrdivide|msgbox|mtimes|mu2lin|multibandread|multibandwrite|munlock|namelengthmax|nargchk|narginchk|nargoutchk|native2unicode|nccreate|ncdisp|nchoosek|ncinfo|ncread|ncreadatt|ncwrite|ncwriteatt|ncwriteschema|ndgrid|ndims|ne|NET(?:.(?:addAssembly|Assembly|convertArray|createArray|createGeneric|disableAutoRelease|enableAutoRelease|GenericClass|invokeGenericMethod|NetException|setStaticProperty))?|netcdf.(?:abort|close|copyAtt|create|defDim|defGrp|defVar|defVarChunking|defVarDeflate|defVarFill|defVarFletcher32|delAtt|endDef|getAtt|getChunkCache|getConstant|getConstantNames|getVar|inq|inqAtt|inqAttID|inqAttName|inqDim|inqDimID|inqDimIDs|inqFormat|inqGrpName|inqGrpNameFull|inqGrpParent|inqGrps|inqLibVers|inqNcid|inqUnlimDims|inqVar|inqVarChunking|inqVarDeflate|inqVarFill|inqVarFletcher32|inqVarID|inqVarIDs|open|putAtt|putVar|reDef|renameAtt|renameDim|renameVar|setChunkCache|setDefaultFormat|setFill|sync)|newplot|nextpow2|nnz|noanimate|nonzeros|norm|normest|not|notebook|now|nthroot|null|num2cell|num2hex|num2str|numel|nzmax|ode(?:113|15i|15s|23|23s|23t|23tb|45)|odeget|odeset|odextend|onCleanup|ones|open|openfig|opengl|openvar|optimget|optimset|or|ordeig|orderfields|ordqz|ordschur|orient|orth|pack|padecoef|pagesetupdlg|pan|pareto|parseSoapResponse|pascal|patch|path|path2rc|pathsep|pathtool|pause|pbaspect|pcg|pchip|pcode|pcolor|pdepe|pdeval|peaks|perl|perms|permute|pie|pink|pinv|planerot|playshow|plot|plot3|plotbrowser|plotedit|plotmatrix|plottools|plotyy|plus|pol2cart|polar|poly|polyarea|polyder|polyeig|polyfit|polyint|polyval|polyvalm|pow2|power|ppval|prefdir|preferences|primes|print|printdlg|printopt|printpreview|prod|profile|profsave|propedit|propertyeditor|psi|publish|PutCharArray|PutFullMatrix|PutWorkspaceData|pwd|qhull|qmr|qr|qrdelete|qrinsert|qrupdate|quad|quad2d|quadgk|quadl|quadv|questdlg|quit|quiver|quiver3|qz|rand|randi|randn|randperm|RandStream(?:.(?:create|getDefaultStream|getGlobalStream|list|setDefaultStream|setGlobalStream))?|rank|rat|rats|rbbox|rcond|rdivide|readasync|real|reallog|realmax|realmin|realpow|realsqrt|record|rectangle|rectint|recycle|reducepatch|reducevolume|refresh|refreshdata|regexp|regexpi|regexprep|regexptranslate|rehash|rem|Remove|RemoveAll|repmat|reset|reshape|residue|restoredefaultpath|rethrow|rgb2hsv|rgb2ind|rgbplot|ribbon|rmappdata|rmdir|rmfield|rmpath|rmpref|rng|roots|rose|rosser|rot90|rotate|rotate3d|round|rref|rsf2csf|run|save|saveas|saveobj|savepath|scatter|scatter3|schur|sec|secd|sech|selectmoveresize|semilogx|semilogy|sendmail|serial|set|setappdata|setdiff|setenv|setfield|setpixelposition|setpref|setstr|setxor|shading|shg|shiftdim|showplottool|shrinkfaces|sign|sin(?:d|h)?|size|slice|smooth3|snapnow|sort|sortrows|sound|soundsc|spalloc|spaugment|spconvert|spdiags|specular|speye|spfun|sph2cart|sphere|spinmap|spline|spones|spparms|sprand|sprandn|sprandsym|sprank|spring|sprintf|spy|sqrt|sqrtm|squeeze|ss2tf|sscanf|stairs|startup|std|stem|stem3|stopasync|str2double|str2func|str2mat|str2num|strcat|strcmp|strcmpi|stream2|stream3|streamline|streamparticles|streamribbon|streamslice|streamtube|strfind|strjust|strmatch|strncmp|strncmpi|strread|strrep|strtok|strtrim|struct2cell|structfun|strvcat|sub2ind|subplot|subsasgn|subsindex|subspace|subsref|substruct|subvolume|sum|summer|superclasses|superiorto|support|surf|surf2patch|surface|surfc|surfl|surfnorm|svd|svds|swapbytes|symamd|symbfact|symmlq|symrcm|symvar|system|tan(?:d|h)?|tar|tempdir|tempname|tetramesh|texlabel|text|textread|textscan|textwrap|tfqmr|throw|tic|Tiff(?:.(?:getTagNames|getVersion))?|timer|timerfind|timerfindall|times|timeseries|title|toc|todatenum|toeplitz|toolboxdir|trace|transpose|trapz|treelayout|treeplot|tril|trimesh|triplequad|triplot|TriRep|TriScatteredInterp|trisurf|triu|tscollection|tsearch|tsearchn|tstool|type|typecast|uibuttongroup|uicontextmenu|uicontrol|uigetdir|uigetfile|uigetpref|uiimport|uimenu|uiopen|uipanel|uipushtool|uiputfile|uiresume|uisave|uisetcolor|uisetfont|uisetpref|uistack|uitable|uitoggletool|uitoolbar|uiwait|uminus|undocheckout|unicode2native|union|unique|unix|unloadlibrary|unmesh|unmkpp|untar|unwrap|unzip|uplus|upper|urlread|urlwrite|usejava|userpath|validateattributes|validatestring|vander|var|vectorize|ver|verctrl|verLessThan|version|vertcat|VideoReader(?:.isPlatformSupported)?|VideoWriter(?:.getProfiles)?|view|viewmtx|visdiff|volumebounds|voronoi|voronoin|wait|waitbar|waitfor|waitforbuttonpress|warndlg|warning|waterfall|wavfinfo|wavplay|wavread|wavrecord|wavwrite|web|weekday|what|whatsnew|which|whitebg|who|whos|wilkinson|winopen|winqueryreg|winter|wk1finfo|wk1read|wk1write|workspace|xlabel|xlim|xlsfinfo|xlsread|xlswrite|xmlread|xmlwrite|xor|xslt|ylabel|ylim|zeros|zip|zlabel|zlim|zoom|addedvarplot|andrewsplot|anova(?:1|2|n)|ansaribradley|aoctool|barttest|bbdesign|beta(?:cdf|fit|inv|like|pdf|rnd|stat)|bino(?:cdf|fit|inv|pdf|rnd|stat)|biplot|bootci|bootstrp|boxplot|candexch|candgen|canoncorr|capability|capaplot|caseread|casewrite|categorical|ccdesign|cdfplot|chi2(?:cdf|gof|inv|pdf|rnd|stat)|cholcov|Classification(?:BaggedEnsemble|Discriminant(?:.(?:fit|make|template))?|Ensemble|KNN(?:.(?:fit|template))?|PartitionedEnsemble|PartitionedModel|Tree(?:.(?:fit|template))?)|classify|classregtree|cluster|clusterdata|cmdscale|combnk|Compact(?:Classification(?:Discriminant|Ensemble|Tree)|Regression(?:Ensemble|Tree)|TreeBagger)|confusionmat|controlchart|controlrules|cophenet|copula(?:cdf|fit|param|pdf|rnd|stat)|cordexch|corr|corrcov|coxphfit|createns|crosstab|crossval|cvpartition|datasample|dataset|daugment|dcovary|dendrogram|dfittool|disttool|dummyvar|dwtest|ecdf|ecdfhist|ev(?:cdf|fit|inv|like|pdf|rnd|stat)|ExhaustiveSearcher|exp(?:cdf|fit|inv|like|pdf|rnd|stat)|factoran|fcdf|ff2n|finv|fitdist|fitensemble|fpdf|fracfact|fracfactgen|friedman|frnd|fstat|fsurfht|fullfact|gagerr|gam(?:cdf|fit|inv|like|pdf|rnd|stat)|GeneralizedLinearModel(?:.fit)?|geo(?:cdf|inv|mean|pdf|rnd|stat)|gev(?:cdf|fit|inv|like|pdf|rnd|stat)|gline|glmfit|glmval|glyphplot|gmdistribution(?:.fit)?|gname|gp(?:cdf|fit|inv|like|pdf|rnd|stat)|gplotmatrix|grp2idx|grpstats|gscatter|haltonset|harmmean|hist3|histfit|hmm(?:decode|estimate|generate|train|viterbi)|hougen|hyge(?:cdf|inv|pdf|rnd|stat)|icdf|inconsistent|interactionplot|invpred|iqr|iwishrnd|jackknife|jbtest|johnsrnd|KDTreeSearcher|kmeans|knnsearch|kruskalwallis|ksdensity|kstest|kstest2|kurtosis|lasso|lassoglm|lassoPlot|leverage|lhsdesign|lhsnorm|lillietest|LinearModel(?:.fit)?|linhyptest|linkage|logn(?:cdf|fit|inv|like|pdf|rnd|stat)|lsline|mad|mahal|maineffectsplot|manova1|manovacluster|mdscale|mhsample|mle|mlecov|mnpdf|mnrfit|mnrnd|mnrval|moment|multcompare|multivarichart|mvn(?:cdf|pdf|rnd)|mvregress|mvregresslike|mvt(?:cdf|pdf|rnd)|NaiveBayes(?:.fit)?|nan(?:cov|max|mean|median|min|std|sum|var)|nbin(?:cdf|fit|inv|pdf|rnd|stat)|ncf(?:cdf|inv|pdf|rnd|stat)|nct(?:cdf|inv|pdf|rnd|stat)|ncx2(?:cdf|inv|pdf|rnd|stat)|NeighborSearcher|nlinfit|nlintool|nlmefit|nlmefitsa|nlparci|nlpredci|nnmf|nominal|NonLinearModel(?:.fit)?|norm(?:cdf|fit|inv|like|pdf|rnd|stat)|normplot|normspec|ordinal|outlierMeasure|parallelcoords|paretotails|partialcorr|pcacov|pcares|pdf|pdist|pdist2|pearsrnd|perfcurve|perms|piecewisedistribution|plsregress|poiss(?:cdf|fit|inv|pdf|rnd|tat)|polyconf|polytool|prctile|princomp|ProbDist(?:Kernel|Parametric|UnivKernel|UnivParam)?|probplot|procrustes|qqplot|qrandset|qrandstream|quantile|randg|random|randsample|randtool|range|rangesearch|ranksum|rayl(?:cdf|fit|inv|pdf|rnd|stat)|rcoplot|refcurve|refline|regress|Regression(?:BaggedEnsemble|Ensemble|PartitionedEnsemble|PartitionedModel|Tree(?:.(?:fit|template))?)|regstats|relieff|ridge|robustdemo|robustfit|rotatefactors|rowexch|rsmdemo|rstool|runstest|sampsizepwr|scatterhist|sequentialfs|signrank|signtest|silhouette|skewness|slicesample|sobolset|squareform|statget|statset|stepwise|stepwisefit|surfht|tabulate|tblread|tblwrite|tcdf|tdfread|tiedrank|tinv|tpdf|TreeBagger|treedisp|treefit|treeprune|treetest|treeval|trimmean|trnd|tstat|ttest|ttest2|unid(?:cdf|inv|pdf|rnd|stat)|unif(?:cdf|inv|it|pdf|rnd|stat)|vartest(?:2|n)?|wbl(?:cdf|fit|inv|like|pdf|rnd|stat)|wblplot|wishrnd|x2fx|xptread|zscore|ztestadapthisteq|analyze75info|analyze75read|applycform|applylut|axes2pix|bestblk|blockproc|bwarea|bwareaopen|bwboundaries|bwconncomp|bwconvhull|bwdist|bwdistgeodesic|bweuler|bwhitmiss|bwlabel|bwlabeln|bwmorph|bwpack|bwperim|bwselect|bwtraceboundary|bwulterode|bwunpack|checkerboard|col2im|colfilt|conndef|convmtx2|corner|cornermetric|corr2|cp2tform|cpcorr|cpselect|cpstruct2pairs|dct2|dctmtx|deconvblind|deconvlucy|deconvreg|deconvwnr|decorrstretch|demosaic|dicom(?:anon|dict|info|lookup|read|uid|write)|edge|edgetaper|entropy|entropyfilt|fan2para|fanbeam|findbounds|fliptform|freqz2|fsamp2|fspecial|ftrans2|fwind1|fwind2|getheight|getimage|getimagemodel|getline|getneighbors|getnhood|getpts|getrangefromclass|getrect|getsequence|gray2ind|graycomatrix|graycoprops|graydist|grayslice|graythresh|hdrread|hdrwrite|histeq|hough|houghlines|houghpeaks|iccfind|iccread|iccroot|iccwrite|idct2|ifanbeam|im2bw|im2col|im2double|im2int16|im2java2d|im2single|im2uint16|im2uint8|imabsdiff|imadd|imadjust|ImageAdapter|imageinfo|imagemodel|imapplymatrix|imattributes|imbothat|imclearborder|imclose|imcolormaptool|imcomplement|imcontour|imcontrast|imcrop|imdilate|imdisplayrange|imdistline|imdivide|imellipse|imerode|imextendedmax|imextendedmin|imfill|imfilter|imfindcircles|imfreehand|imfuse|imgca|imgcf|imgetfile|imhandles|imhist|imhmax|imhmin|imimposemin|imlincomb|imline|immagbox|immovie|immultiply|imnoise|imopen|imoverview|imoverviewpanel|impixel|impixelinfo|impixelinfoval|impixelregion|impixelregionpanel|implay|impoint|impoly|impositionrect|improfile|imputfile|impyramid|imreconstruct|imrect|imregconfig|imregionalmax|imregionalmin|imregister|imresize|imroi|imrotate|imsave|imscrollpanel|imshow|imshowpair|imsubtract|imtool|imtophat|imtransform|imview|ind2gray|ind2rgb|interfileinfo|interfileread|intlut|ippl|iptaddcallback|iptcheckconn|iptcheckhandle|iptcheckinput|iptcheckmap|iptchecknargin|iptcheckstrs|iptdemos|iptgetapi|iptGetPointerBehavior|iptgetpref|ipticondir|iptnum2ordinal|iptPointerManager|iptprefs|iptremovecallback|iptSetPointerBehavior|iptsetpref|iptwindowalign|iradon|isbw|isflat|isgray|isicc|isind|isnitf|isrgb|isrset|lab2double|lab2uint16|lab2uint8|label2rgb|labelmatrix|makecform|makeConstrainToRectFcn|makehdr|makelut|makeresampler|maketform|mat2gray|mean2|medfilt2|montage|nitfinfo|nitfread|nlfilter|normxcorr2|ntsc2rgb|openrset|ordfilt2|otf2psf|padarray|para2fan|phantom|poly2mask|psf2otf|qtdecomp|qtgetblk|qtsetblk|radon|rangefilt|reflect|regionprops|registration.metric.(?:MattesMutualInformation|MeanSquares)|registration.optimizer.(?:OnePlusOneEvolutionary|RegularStepGradientDescent)|rgb2gray|rgb2ntsc|rgb2ycbcr|roicolor|roifill|roifilt2|roipoly|rsetwrite|std2|stdfilt|strel|stretchlim|subimage|tformarray|tformfwd|tforminv|tonemap|translate|truesize|uintlut|viscircles|warp|watershed|whitepoint|wiener2|xyz2double|xyz2uint16|ycbcr2rgb|bintprog|color|fgoalattain|fminbnd|fmincon|fminimax|fminsearch|fminunc|fseminf|fsolve|fzero|fzmult|gangstr|ktrlink|linprog|lsqcurvefit|lsqlin|lsqnonlin|lsqnonneg|optimget|optimset|optimtool|quadprog",keyword:"break|case|catch|classdef|continue|else|elseif|end|for|function|global|if|otherwise|parfor|persistent|return|spmd|switch|try|while","constant.language":"true|false|inf|Inf|nan|NaN|eps|pi|ans|nargin|nargout|varargin|varargout"},"identifier",!0);this.$rules={start:[{token:"comment",regex:"#.*$"},{token:"string",regex:'".*?"'},{token:"string",regex:"'.'"},{token:"constant.numeric",regex:"[+-]?\\d+(?:(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)?\\b"},{token:e,regex:"[a-zA-Z_$][a-zA-Z0-9_$]*\\b"},{token:"keyword.operator",regex:"\\+|\\-|\\/|\\/\\/|%|<@>|@>|<@|&|\\^|~|<|>|<=|=>|==|!=|<>|="},{token:"paren.lparen",regex:"[\\(]"},{token:"paren.rparen",regex:"[\\)]"},{token:"text",regex:"\\s+"}]}};r.inherits(a,o),t.default=a},653382(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=function(){this.$rules={start:[{token:["text","string.quoted.double.source.racket"],regex:/([^\\])(\"[^\"]*\")/},{token:["meta.variable.source.racket","keyword.source.racket","meta.variable.source.racket","entity.name.variable.source.racket","meta.variable.source.racket"],regex:/(\()(define)(\s+)([a-zA-Z0-9_\-?\+^]+)(\s*)/},{token:["meta.function.source.racket","keyword.source.racket","meta.function.source.racket","entity.name.function","meta.function.source.racket"],regex:/(\()(define)(\s+\()([a-zA-Z0-9_\-?\+^]+)(\s*)/},{token:["meta.struct.source.racket","keyword.source.racket","meta.struct.source.racket","entity.name.type","meta.struct.source.racket"],regex:/(\()(struct)(\s+)([a-zA-Z0-9_\-?\+^]+)(\s+)/},{token:["meta.keywords.source.racket","keyword.source.racket","meta.keywords.source.racket"],regex:/([\s\(])(if|lambda|cond|define|type-case|let|letrec|let!|\#lang|require|test|else|first|rest|define-type|define-type-alias|define-struct|not|local|error|lang)([\s\)])/},{token:["text","constant.language.source.racket","text"],regex:/([\s\(])(true|false|empty|null)([\s\)])/},{token:["text","constant.language.source.racket","text"],regex:/([\s\(])(#t|#f)([\s\)])/},{token:"constant.language.source.racket",regex:/#\\[a-zA-Z0-9_\-?\+\.\!\"]+/},{token:"constant.numeric.integer.source.racket",regex:/\b(?:0|[1-9][0-9_]*)\b/},{token:"comment.line.documentation.source.racket",regex:/;/,push:[{token:"comment.line.documentation.source.racket",regex:/$/,next:"pop"},{defaultToken:"comment.line.documentation.source.racket"}]},{token:"comment.block.source.racket",regex:/#\|/,push:[{token:"comment.block.source.racket",regex:/\|#/,next:"pop"},{defaultToken:"comment.block.source.racket"}]}]},this.normalizeRules()};a.metaData={fileTypes:["rkt"],name:"Racket",scopeName:"source.racket"},r.inherits(a,o),t.default=a},26226(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=function(){var e=this.createKeywordMapper({"keyword.control":"case|do|let|loop|if|else|when","keyword.operator":"eq|neq|and|or","constant.language":"null|nil","support.function":"cons|car|cdr|cond|lambda|format|setq|setf|quote|eval|append|list|listp|memberp|t|load|progn"},"identifier",!0);this.$rules={start:[{token:"comment",regex:";.*$"},{token:["storage.type.function-type.lisp","text","entity.name.function.lisp"],regex:"(?:\\b(?:(defun|defmethod|defmacro))\\b)(\\s+)((?:\\w|\\-|\\!|\\?)*)"},{token:["punctuation.definition.constant.character.lisp","constant.character.lisp"],regex:"(#)((?:\\w|[\\\\+-=<>'\"&#])+)"},{token:["punctuation.definition.variable.lisp","variable.other.global.lisp","punctuation.definition.variable.lisp"],regex:"(\\*)(\\S*)(\\*)"},{token:"constant.numeric",regex:"0[xX][0-9a-fA-F]+(?:L|l|UL|ul|u|U|F|f|ll|LL|ull|ULL)?\\b"},{token:"constant.numeric",regex:"[+-]?\\d+(?:(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)?(?:L|l|UL|ul|u|U|F|f|ll|LL|ull|ULL)?\\b"},{token:e,regex:"[a-zA-Z_$][a-zA-Z0-9_$]*\\b"},{token:"string",regex:'"(?=.)',next:"qqstring"}],qqstring:[{token:"constant.character.escape.lisp",regex:"\\\\."},{token:"string",regex:'[^"\\\\]+'},{token:"string",regex:"\\\\$",next:"qqstring"},{token:"string",regex:'"|$',next:"start"}]}};r.inherits(a,o),t.default=a},955948(e,t,n){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=n(208780),r=i.oop,o=i.TextHighlightRules,a=i.DocCommentHighlightRules,s=function(){var e=this.createKeywordMapper({"variable.language":"this",keyword:"case|default|do|else|for|if|match|while|throw|return|try|trye|catch|finally|yield|abstract|class|def|extends|final|forSome|implicit|implicits|import|lazy|new|object|null|override|package|private|protected|sealed|super|this|trait|type|val|var|with|assert|assume|require|print|println|printf|readLine|readBoolean|readByte|readShort|readChar|readInt|readLong|readFloat|readDouble","support.function":"AbstractMethodError|AssertionError|ClassCircularityError|ClassFormatError|Deprecated|EnumConstantNotPresentException|ExceptionInInitializerError|IllegalAccessError|IllegalThreadStateException|InstantiationError|InternalError|NegativeArraySizeException|NoSuchFieldError|Override|Process|ProcessBuilder|SecurityManager|StringIndexOutOfBoundsException|SuppressWarnings|TypeNotPresentException|UnknownError|UnsatisfiedLinkError|UnsupportedClassVersionError|VerifyError|InstantiationException|IndexOutOfBoundsException|ArrayIndexOutOfBoundsException|CloneNotSupportedException|NoSuchFieldException|IllegalArgumentException|NumberFormatException|SecurityException|Void|InheritableThreadLocal|IllegalStateException|InterruptedException|NoSuchMethodException|IllegalAccessException|UnsupportedOperationException|Enum|StrictMath|Package|Compiler|Readable|Runtime|StringBuilder|Math|IncompatibleClassChangeError|NoSuchMethodError|ThreadLocal|RuntimePermission|ArithmeticException|NullPointerException|Long|Integer|Short|Byte|Double|Number|Float|Character|Boolean|StackTraceElement|Appendable|StringBuffer|Iterable|ThreadGroup|Runnable|Thread|IllegalMonitorStateException|StackOverflowError|OutOfMemoryError|VirtualMachineError|ArrayStoreException|ClassCastException|LinkageError|NoClassDefFoundError|ClassNotFoundException|RuntimeException|Exception|ThreadDeath|Error|Throwable|System|ClassLoader|Cloneable|Class|CharSequence|Comparable|String|Object|Unit|Any|AnyVal|AnyRef|Null|ScalaObject|Singleton|Seq|Iterable|List|Option|Array|Char|Byte|Int|Long|Nothing|App|Application|BufferedIterator|BigDecimal|BigInt|Console|Either|Enumeration|Equiv|Fractional|Function|IndexedSeq|Integral|Iterator|Map|Numeric|Nil|NotNull|Ordered|Ordering|PartialFunction|PartialOrdering|Product|Proxy|Range|Responder|Seq|Serializable|Set|Specializable|Stream|StringContext|Symbol|Traversable|TraversableOnce|Tuple|Vector|Pair|Triple","constant.language":"true|false"},"identifier");this.$rules={start:[{token:"comment",regex:"\\/\\/.*$"},a.getStartRule("doc-start"),{token:"comment",regex:"\\/\\*",next:"comment"},{token:"string.regexp",regex:"[/](?:(?:\\[(?:\\\\]|[^\\]])+\\])|(?:\\\\/|[^\\]/]))*[/]\\w*\\s*(?=[).,;]|$)"},{token:"string",regex:'"""',next:"tstring"},{token:"string",regex:'"(?=.)',next:"string"},{token:"symbol.constant",regex:"'[\\w\\d_]+"},{token:"constant.numeric",regex:"0[xX][0-9a-fA-F]+\\b"},{token:"constant.numeric",regex:"[+-]?\\d+(?:(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)?\\b"},{token:"constant.language.boolean",regex:"(?:true|false)\\b"},{token:e,regex:"[a-zA-Z_$][a-zA-Z0-9_$]*\\b"},{token:"keyword.operator",regex:"!|\\$|%|&|\\*|\\-\\-|\\-|\\+\\+|\\+|~|===|==|=|!=|!==|<=|>=|<<=|>>=|>>>=|<>|<|>|!|&&|\\|\\||\\?\\:|\\*=|%=|\\+=|\\-=|&=|\\^=|\\b(?:in|instanceof|new|delete|typeof|void)"},{token:"paren.lparen",regex:"[[({]"},{token:"paren.rparen",regex:"[\\])}]"},{token:"text",regex:"\\s+"}],comment:[{token:"comment",regex:"\\*\\/",next:"start"},{defaultToken:"comment"}],string:[{token:"escape",regex:'\\\\"'},{token:"string",regex:'"',next:"start"},{token:"string.invalid",regex:'[^"\\\\]*$',next:"start"},{token:"string",regex:'[^"\\\\]+'}],tstring:[{token:"string",regex:'"{3,5}',next:"start"},{defaultToken:"string"}]},this.embedRules(a,"doc-",[a.getEndRule("start")])};r.inherits(s,o),t.default=s},7487(e,t){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=2e3,i=function(e){for(var t in this.states=e,this.regExps={},this.matchMappings={},this.states){for(var n=this.states[t],i=[],r=0,o=this.matchMappings[t]={defaultToken:"text"},a="g",s=[],l=0;l<n.length;l++){var d=n[l];if(d.defaultToken&&(o.defaultToken=d.defaultToken),d.caseInsensitive&&(a="gi"),null!=d.regex){d.regex instanceof RegExp&&(d.regex=d.regex.toString().slice(1,-1));var c=d.regex,u=RegExp("(?:("+c+")|(.))").exec("a").length-2;Array.isArray(d.token)?1==d.token.length||1==u?d.token=d.token[0]:u-1!=d.token.length?(this.reportError("number of classes and regexp groups doesn't match",{rule:d,groupCount:u-1}),d.token=d.token[0]):(d.tokenArray=d.token,d.token=null,d.onMatch=this.$arrayTokens):"function"!=typeof d.token||d.onMatch||(u>1?d.onMatch=this.$applyToken:d.onMatch=d.token),u>1&&(/\\\d/.test(d.regex)?c=d.regex.replace(/\\([0-9]+)/g,function(e,t){return"\\"+(parseInt(t,10)+r+1)}):(u=1,c=this.removeCapturingGroups(d.regex)),d.splitRegex||"string"==typeof d.token||s.push(d)),o[r]=l,r+=u,i.push(c),d.onMatch||(d.onMatch=null)}}i.length||(o[0]=0,i.push("$")),s.forEach(function(e){e.splitRegex=this.createSplitterRegexp(e.regex,a)},this),this.regExps[t]=RegExp("("+i.join(")|(")+")|($)",a)}};(function(){this.$setMaxTokenCount=function(e){n=0|e},this.$applyToken=function(e){var t=this.splitRegex.exec(e).slice(1),n=this.token.apply(this,t);if("string"==typeof n)return[{type:n,value:e}];for(var i=[],r=0,o=n.length;r<o;r++)t[r]&&(i[i.length]={type:n[r],value:t[r]});return i},this.$arrayTokens=function(e){if(!e)return[];var t=this.splitRegex.exec(e);if(!t)return"text";for(var n=[],i=this.tokenArray,r=0,o=i.length;r<o;r++)t[r+1]&&(n[n.length]={type:i[r],value:t[r+1]});return n},this.removeCapturingGroups=function(e){return e.replace(/\\.|\[(?:\\.|[^\\\]])*|\(\?[:=!]|(\()/g,function(e,t){return t?"(?:":e})},this.createSplitterRegexp=function(e,t){if(-1!=e.indexOf("(?=")){var n=0,i=!1,r={};e.replace(/(\\.)|(\((?:\?[=!])?)|(\))|([\[\]])/g,function(e,t,o,a,s,l){return i?i="]"!=s:s?i=!0:a?(n==r.stack&&(r.end=l+1,r.stack=-1),n--):o&&(n++,1!=o.length&&(r.stack=n,r.start=l)),e}),null!=r.end&&/^\)*$/.test(e.substr(r.end))&&(e=e.substring(0,r.start)+e.substr(r.end))}return"^"!=e.charAt(0)&&(e="^"+e),"$"!=e.charAt(e.length-1)&&(e+="$"),new RegExp(e,(t||"").replace("g",""))},this.getLineTokens=function(e,t){if(t&&"string"!=typeof t){var i=t.slice(0);"#tmp"===(t=i[0])&&(i.shift(),t=i.shift())}else var i=[];var r=t||"start",o=this.states[r];o||(r="start",o=this.states[r]);var a=this.matchMappings[r],s=this.regExps[r];s.lastIndex=0;for(var l,d=[],c=0,u=0,p={type:null,value:""};l=s.exec(e);){var f=a.defaultToken,m=null,h=l[0],g=s.lastIndex;if(g-h.length>c){var b=e.substring(c,g-h.length);p.type==f?p.value+=b:(p.type&&d.push(p),p={type:f,value:b})}for(var v=0;v<l.length-2;v++)if(void 0!==l[v+1]){f=(m=o[a[v]]).onMatch?m.onMatch(h,r,i,e):m.token,m.next&&(r="string"==typeof m.next?m.next:m.next(r,i),(o=this.states[r])||(this.reportError("state doesn't exist",r),r="start",o=this.states[r]),a=this.matchMappings[r],c=g,(s=this.regExps[r]).lastIndex=g),m.consumeLineEnd&&(c=g);break}if(h){if("string"==typeof f)m&&!1===m.merge||p.type!==f?(p.type&&d.push(p),p={type:f,value:h}):p.value+=h;else if(f){p.type&&d.push(p),p={type:null,value:""};for(var v=0;v<f.length;v++)d.push(f[v])}}if(c==e.length)break;if(c=g,u++>n){for(u>2*e.length&&this.reportError("infinite loop with in ace tokenizer",{startState:t,line:e});c<e.length;)p.type&&d.push(p),p={value:e.substring(c,c+=2e3),type:"overflow"};r="start",i=[];break}}return p.type&&d.push(p),i.length>1&&i[0]!==r&&i.unshift("#tmp",r),{tokens:d,state:i.length?i:r}},this.reportError=function(){console.log(arguments)}}).call(i.prototype),t.default=i},362408(e,t,n){"use strict";function i(e){return(i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}Object.defineProperty(t,"__esModule",{value:!0}),t.registerRulesForLanguage=function(e,t){var n=new a.default(t.getRules());return o.languages.setTokensProvider(e,{getInitialState:function(){return new l("")},tokenize:function(e,t){var i=n.getLineTokens(e,t.state),r=i.tokens,o=i.state,a=0,s=r.map(function(e){var t={startIndex:a,scopes:e.type};return a+=e.value.length,t});return{endState:new l(o),tokens:s}}})},t.AVAILABLE_LANGUAGES=t.State=void 0;var r,o=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!==i(e)&&"function"!=typeof e)return{default:e};var t=s();if(t&&t.has(e))return t.get(e);var n={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o)){var a=r?Object.getOwnPropertyDescriptor(e,o):null;a&&(a.get||a.set)?Object.defineProperty(n,o,a):n[o]=e[o]}return n.default=e,t&&t.set(e,n),n}(n(926240)),a=(r=n(7487))&&r.__esModule?r:{default:r};function s(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return s=function(){return e},e}var l=function(){var e;function t(e){if(!(this instanceof t))throw TypeError("Cannot call a class as a function");this.state=e}return e=[{key:"equals",value:function(e){return e===this||e.state===this.state}},{key:"clone",value:function(){return new t(this.state)}}],function(e,t){for(var n=0;n<t.length;n++){var i=t[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(e,i.key,i)}}(t.prototype,e),t}();t.State=l,t.AVAILABLE_LANGUAGES=["ada","cobol","d","dart","elixir","erlang","fortran","groovy","haskell","julia","ocaml","octave","racket","sbcl","scala"]},599533(e,t,n){"use strict";t.x6=function(){r.AVAILABLE_LANGUAGES.forEach(function(e){return function(e){i.languages.register({id:e}),i.languages.onLanguage(e,function(){var t;l[t=e]?l[t]:Promise.resolve().then(function(){return s(n(753688)("./".concat(t)))}).then(function(e){var n=new e.default;return(0,r.registerRulesForLanguage)(t,n)})})}(e)})};var i=s(n(926240)),r=n(362408);function o(e){return(o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function a(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return a=function(){return e},e}function s(e){if(e&&e.__esModule)return e;if(null===e||"object"!==o(e)&&"function"!=typeof e)return{default:e};var t=a();if(t&&t.has(e))return t.get(e);var n={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var r in e)if(Object.prototype.hasOwnProperty.call(e,r)){var s=i?Object.getOwnPropertyDescriptor(e,r):null;s&&(s.get||s.set)?Object.defineProperty(n,r,s):n[r]=e[r]}return n.default=e,t&&t.set(e,n),n}var l={}},640882(e){e.exports=function(e,t,n,i){var r=-1,o=null==e?0:e.length;for(i&&o&&(n=e[++r]);++r<o;)n=t(n,e[r],r,e);return n}},161074(e){e.exports=function(e){return e.split("")}},401733(e){var t=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;e.exports=function(e){return e.match(t)||[]}},554552(e){e.exports=function(e){return function(t){return null==e?void 0:e[t]}}},225160(e){e.exports=function(e,t,n){var i=-1,r=e.length;t<0&&(t=-t>r?0:r+t),(n=n>r?r:n)<0&&(n+=r),r=t>n?0:n-t>>>0,t>>>=0;for(var o=Array(r);++i<r;)o[i]=e[i+t];return o}},528754(e,t,n){var i=n(225160);e.exports=function(e,t,n){var r=e.length;return n=void 0===n?r:n,!t&&n>=r?e:i(e,t,n)}},312507(e,t,n){var i=n(528754),r=n(349698),o=n(763912),a=n(213222);e.exports=function(e){return function(t){var n=r(t=a(t))?o(t):void 0,s=n?n[0]:t.charAt(0),l=n?i(n,1).join(""):t.slice(1);return s[e]()+l}}},745539(e,t,n){var i=n(640882),r=n(350828),o=n(466645),a=RegExp("['’]","g");e.exports=function(e){return function(t){return i(o(r(t).replace(a,"")),e,"")}}},124647(e,t,n){e.exports=n(554552)({À:"A",Á:"A",Â:"A",Ã:"A",Ä:"A",Å:"A",à:"a",á:"a",â:"a",ã:"a",ä:"a",å:"a",Ç:"C",ç:"c",Ð:"D",ð:"d",È:"E",É:"E",Ê:"E",Ë:"E",è:"e",é:"e",ê:"e",ë:"e",Ì:"I",Í:"I",Î:"I",Ï:"I",ì:"i",í:"i",î:"i",ï:"i",Ñ:"N",ñ:"n",Ò:"O",Ó:"O",Ô:"O",Õ:"O",Ö:"O",Ø:"O",ò:"o",ó:"o",ô:"o",õ:"o",ö:"o",ø:"o",Ù:"U",Ú:"U",Û:"U",Ü:"U",ù:"u",ú:"u",û:"u",ü:"u",Ý:"Y",ý:"y",ÿ:"y",Æ:"Ae",æ:"ae",Þ:"Th",þ:"th",ß:"ss",Ā:"A",Ă:"A",Ą:"A",ā:"a",ă:"a",ą:"a",Ć:"C",Ĉ:"C",Ċ:"C",Č:"C",ć:"c",ĉ:"c",ċ:"c",č:"c",Ď:"D",Đ:"D",ď:"d",đ:"d",Ē:"E",Ĕ:"E",Ė:"E",Ę:"E",Ě:"E",ē:"e",ĕ:"e",ė:"e",ę:"e",ě:"e",Ĝ:"G",Ğ:"G",Ġ:"G",Ģ:"G",ĝ:"g",ğ:"g",ġ:"g",ģ:"g",Ĥ:"H",Ħ:"H",ĥ:"h",ħ:"h",Ĩ:"I",Ī:"I",Ĭ:"I",Į:"I",İ:"I",ĩ:"i",ī:"i",ĭ:"i",į:"i",ı:"i",Ĵ:"J",ĵ:"j",Ķ:"K",ķ:"k",ĸ:"k",Ĺ:"L",Ļ:"L",Ľ:"L",Ŀ:"L",Ł:"L",ĺ:"l",ļ:"l",ľ:"l",ŀ:"l",ł:"l",Ń:"N",Ņ:"N",Ň:"N",Ŋ:"N",ń:"n",ņ:"n",ň:"n",ŋ:"n",Ō:"O",Ŏ:"O",Ő:"O",ō:"o",ŏ:"o",ő:"o",Ŕ:"R",Ŗ:"R",Ř:"R",ŕ:"r",ŗ:"r",ř:"r",Ś:"S",Ŝ:"S",Ş:"S",Š:"S",ś:"s",ŝ:"s",ş:"s",š:"s",Ţ:"T",Ť:"T",Ŧ:"T",ţ:"t",ť:"t",ŧ:"t",Ũ:"U",Ū:"U",Ŭ:"U",Ů:"U",Ű:"U",Ų:"U",ũ:"u",ū:"u",ŭ:"u",ů:"u",ű:"u",ų:"u",Ŵ:"W",ŵ:"w",Ŷ:"Y",ŷ:"y",Ÿ:"Y",Ź:"Z",Ż:"Z",Ž:"Z",ź:"z",ż:"z",ž:"z",Ĳ:"IJ",ĳ:"ij",Œ:"Oe",œ:"oe",ŉ:"'n",ſ:"s"})},349698(e){var t=RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");e.exports=function(e){return t.test(e)}},645434(e){var t=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;e.exports=function(e){return t.test(e)}},763912(e,t,n){var i=n(161074),r=n(349698),o=n(242054);e.exports=function(e){return r(e)?o(e):i(e)}},242054(e){var t="\\ud800-\\udfff",n="[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",i="\\ud83c[\\udffb-\\udfff]",r="[^"+t+"]",o="(?:\\ud83c[\\udde6-\\uddff]){2}",a="[\\ud800-\\udbff][\\udc00-\\udfff]",s="(?:"+n+"|"+i+")?",l="[\\ufe0e\\ufe0f]?",d="(?:\\u200d(?:"+[r,o,a].join("|")+")"+l+s+")*",c=RegExp(i+"(?="+i+")|"+("(?:"+[r+n+"?",n,o,a,"["+t+"]"].join("|"))+")"+(l+s+d),"g");e.exports=function(e){return e.match(c)||[]}},922225(e){var t="\\ud800-\\udfff",n="\\u2700-\\u27bf",i="a-z\\xdf-\\xf6\\xf8-\\xff",r="A-Z\\xc0-\\xd6\\xd8-\\xde",o="\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",a="['’]",s="["+o+"]",l="["+i+"]",d="[^"+t+o+"\\d+"+n+i+r+"]",c="(?:\\ud83c[\\udde6-\\uddff]){2}",u="[\\ud800-\\udbff][\\udc00-\\udfff]",p="["+r+"]",f="(?:"+l+"|"+d+")",m="(?:"+p+"|"+d+")",h="(?:"+a+"(?:d|ll|m|re|s|t|ve))?",g="(?:"+a+"(?:D|LL|M|RE|S|T|VE))?",b="(?:[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]|\\ud83c[\\udffb-\\udfff])?",v="[\\ufe0e\\ufe0f]?",y="(?:\\u200d(?:"+["[^"+t+"]",c,u].join("|")+")"+v+b+")*",x="(?:"+["["+n+"]",c,u].join("|")+")"+(v+b+y),_=RegExp([p+"?"+l+"+"+h+"(?="+[s,p,"$"].join("|")+")",m+"+"+g+"(?="+[s,p+f,"$"].join("|")+")",p+"?"+f+"+"+h,p+"+"+g,"\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])|\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])|\\d+",x].join("|"),"g");e.exports=function(e){return e.match(_)||[]}},350828(e,t,n){var i=n(124647),r=n(213222),o=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,a=RegExp("[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]","g");e.exports=function(e){return(e=r(e))&&e.replace(o,i).replace(a,"")}},190128(e,t,n){var i=n(745539),r=n(555808);e.exports=i(function(e,t,n){return e+(n?" ":"")+r(t)})},555808(e,t,n){e.exports=n(312507)("toUpperCase")},466645(e,t,n){var i=n(401733),r=n(645434),o=n(213222),a=n(922225);e.exports=function(e,t,n){return(e=o(e),void 0===(t=n?void 0:t))?r(e)?a(e):i(e):e.match(t)||[]}},4465(e,t,n){"use strict";var i=n(364467),r=n(493209),o=n(947321);function a(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,i)}return n}function s(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?a(Object(n),!0).forEach(function(t){(0,i.A)(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):a(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function l(e,t,n){return!t&&!n||(!t||!!e.startsWith(`${t}
`))&&(!n||!!e.endsWith(`
${n}`))}function d(e,t,n){let i={head:!1,tail:!1};return(t||n)&&(t&&!e.startsWith(`${t}
`)&&(i.head=!0),n&&!e.endsWith(`
${n}`)&&(i.tail=!0)),i}function c(e,t,n){let i={head:!1,tail:!1};return"string"==typeof t&&t.trim()&&!e.startsWith(t)&&(i.head=!0),"string"==typeof n&&n.trim()&&!e.endsWith(n)&&(i.tail=!0),i}function u(e,t,n){let i=t;return i.trim()&&i.startsWith("\n")||""===e||(i=`

${i}`),i.endsWith("\n")||""===n||(i=`${i}

`),`${e}${i}${n}`}function p(e=null,t=r.Ay){if(!e)return t;let n={};return e.languages.forEach(i=>{let r="string"==typeof e.lang_template[i]?e.lang_template[i]:"",o="string"==typeof e.lang_head_template[i]?e.lang_head_template[i]:"",a="string"==typeof e.lang_tail_template[i]?e.lang_tail_template[i]:"";o.trim()||(o=""),a.trim()||(a="");let s=!(o||a||r);n[i]=Object.assign({},t[i],{headEnd:o,tailStart:a},(!s||e.isReadonlyEditable)&&{defaultText:r})}),n}function f(e){return e.displayName||e.name||"Component"}function m(e){return o.Ny[e]||""}function h({value:e}={},t,n){return r.oN.filter(e=>!n.includes(e)).includes(e)?t?o.AS.LOADING:o.AS.DISABLED:o.AS.NOT_SUPPORTED}function g(e,t){let n,{event:i}=t;switch(i){case o.g5.READY:n=o.AS.READY;break;case o.g5.ERROR:case o.tO.ERROR:n=o.AS.ERROR;break;case o.g5.CLOSE:n=o.AS.LOADING}return n}function b({client:e,method:t,handler:n}){let i=e[t];e[t]=n(e,i)}function v(e,t){["info","warn","error","logTrace"].forEach(n=>{e[n]=e=>{t&&t(n,e)}})}function y(e){return e?o.yy.map(t=>{let n=e(`editor.${t.label}`,t.label),i=t.items.map(n=>s(s({},n),{},{label:e(`editor.${t.id}.${n.label}`,n.label)}));return s(s({},t),{},{items:i,label:n})}):o.yy}let x={autocompleteAvailableText:"Autocomplete available for",execution_env:"Execution Environment",environment:"Environment",language:"Language",version:"Version",time_limit_standard:"Time Limit (Standard)",memory_limit_standard:"Memory Limit (Standard)",libraries_standard:"Libraries (Standard)",time_limit_ml:"Time Limit (ML)",memory_limit_ml:"Memory Limit (ML)",libraries_ml:"Libraries (ML)",comments:"Comments",tooltip_env_not_available:"Execution Environment Not Available for this language",tooltip_env_available:"Click to view execution environment"};function _(e,t){return x[e]?t?t(`editor.${e}`,x[e]):x[e]:""}function k(e,t=[]){return{timeTaken:performance.now()-e,totalItems:t.length,startTime:e}}function S(e){let t=!1,n=new Promise((n,i)=>{e.then(e=>{t?n({isCancelled:!0}):n(e)})});return n.cancel=()=>{t=!0},n}function E(e,t){let n=t?e.indexOf(t):e.length;return e.substring(0,n)}n.d(t,{HY:()=>c,IV:()=>_,Mn:()=>f,NW:()=>h,PU:()=>v,P_:()=>p,TO:()=>d,Tu:()=>g,W8:()=>b,Xc:()=>E,bm:()=>y,ep:()=>S,i8:()=>m,nO:()=>k,qr:()=>u,we:()=>l},{Zz:(...e)=>e.reduce((e,t)=>(...n)=>e(t(...n)),e=>e)})},947321(e,t,n){"use strict";let i=Object.freeze({CONNECT:"connect",RECONNECT:"reconnect",CLOSE:"close",ERROR:"error"}),r=Object.freeze({CONNECT:"lspConnect",READY:"lspReady",CLOSE:"lspClose",DISCONNECT:"lspDisconnect",ERROR:"lspError"}),o=Object.freeze({LOADING:"loading",READY:"ready",ERROR:"error",DISABLED:"disabled",NOT_SUPPORTED:"none"}),a={[`autocomplete.${o.LOADING}`]:"Autocomplete Loading",[`autocomplete.${o.READY}`]:"Autocomplete Ready",[`autocomplete.${o.ERROR}`]:"Autocomplete Errored",[`autocomplete.${o.DISABLED}`]:"Autocomplete Disabled",[`autocomplete.${o.NOT_SUPPORTED}`]:"Autocomplete Not Supported",[`autocomplete.${o.NOT_SUPPORTED}_tooltip`]:"We do not support Autocomplete for this language yet"},s=Object.freeze(["textDocument/codeLens","textDocument/formatting","textDocument/foldingRange","textDocument/rangeFormatting","textDocument/onTypeFormatting","workspace/executeCommand","textDocument/inlayHint"]),l=Object.freeze({EDITOR_MODE:"mode",THEME:"theme",TAB_SIZE:"tabSize",AUTOCOMPLETE:"intellisense"}),d=Object.freeze([{id:l.EDITOR_MODE,label:"Editor Mode",items:[{label:"Emacs",value:"emacs"},{label:"Normal",value:"normal"},{label:"Vim",value:"vim"}]},{id:l.THEME,label:"Theme",items:[{label:"Light",value:"light"},{label:"Dark",value:"dark"},{label:"High Contrast",value:"contrast"}]},{id:l.TAB_SIZE,label:"Tab Spaces",items:[{label:"2 spaces",value:2},{label:"4 spaces",value:4},{label:"8 spaces",value:8}]},{id:l.AUTOCOMPLETE,label:"Autocomplete",items:[{label:"Enable",value:!0},{label:"Disable",value:!1}]}]),c=Object.freeze({SPACE:32,ENTER:13,UP:38,DOWN:40,LEFT:37,RIGHT:39,ESC:27,TAB:9}),u=Object.freeze({TEXT_DOCUMENT_COMPLETION:"textDocument/completion",COMPLETION_ITEM_RESOLVE:"completionItem/resolve",TEXT_DOCUMENT_CODE_ACTION:"textDocument/codeAction"}),p=Object.freeze({LINEWISE:"linewise",BLOCKWISE:"blockwise",VISUAL:"VISUAL",VISUAL_LINE:"VISUAL LINE",VISUAL_BLOCK:"VISUAL BLOCK"}),f=Object.freeze({COMPLETION:"Completion",CODEACTION:"CodeAction"});Object.freeze({KRACKJACK_COMPLETION_RECEIVE:"KrackJackCompletionReceive",KRACKJACK_CODEACTION:"KrackJackCodeAction"});let m=Object.freeze(["css","html"]);n.d(t,{},{AS:o,Lb:c,NT:u,Ny:a,Tn:l,Un:f,el:m,g5:r,gX:s,tO:i,xx:p,yy:d})},143380(e,t,n){"use strict";n.r(t),n.d(t,{AVAILABLE_LANGUAGES:()=>r.AVAILABLE_LANGUAGES,AutocompleteStatus:()=>nt,BaseEditor:()=>tQ,Editor:()=>n$,KrackJackEditor:()=>nS,LANGUAGE_OPTIONS:()=>tP.mN,LSP_LANGUAGES:()=>tP.oN,default:()=>nW,generateFullCode:()=>eQ.qr,hasTemplateChanged:()=>eQ.HY,registerAllAvailableLanguages:()=>o.x6,revertTemplate:()=>e2.rZ,withAnalytics:()=>nV,withExtraLibs:()=>no,withInput:()=>nF,withLsp:()=>t6,withModes:()=>nq,withRunCode:()=>nP,withSettings:()=>nR,withStatusBar:()=>nC});var i,r=n(208780),o=n(599533),a=n(310467),s=n(364467),l=n(296540),d=n(926240),c=n(9396),u=n(485443);n(96126),n(432727);var p=n(192882),f=n(554349),m=n(905290),h=n(760603),g=n(74879),b=n(351475),v=n(639552),y=n(479984),x=n(286277),_=n(608342),k=n(651654),S=n(308656),E=n(461856),T=n(667863),L=n(335481),w=n(440584),I=n(626568),A=n(240914),R=n(167326),O=n(379299),C=n(552037),M=n(798283),P=n(614670),N=n(116756),D=n(170537),j=n(895659),U=n(410710),F=n(858450);let B=new P.Zv;class q extends C.G{constructor(){super(...arguments),this._extApiImpl=new M.zj}async getApi(e){let[t,n]=await Promise.all([this.getExtensionRegistry(),this._extHostConfiguration.getConfigProvider()]),i={mine:t,all:this._globalRegistry};if(null==e)return null==this._defaultApiImpl&&(this._defaultApiImpl=this._apiFactory(y.LR,i,n)),this._defaultApiImpl;let r=t.getExtensionDescription(e);if(null==r)throw Error(`Extension ${e} does not exist or is disabled`);let o=this._extApiImpl.get(r.identifier);return null==o&&(o=this._apiFactory(r,i,n),this._extApiImpl.set(r.identifier,o)),o}}(0,R.v9)(v.LJ,q,0),(0,R.v9)(O.G,O.j,0);let z=new class{constructor(){this.pid=void 0,this.exit=D.qO}async exists(e){return!0}async realpath(e){return e}},H=class{constructor(e,t,n,i,r,o,a,s,l,d,c){this.runningLocation=e,this.startup=t,this._initDataProvider=n,this._telemetryService=i,this._contextService=r,this._labelService=o,this._logService=a,this._loggerService=s,this._environmentService=l,this._productService=d,this._userDataProfilesService=c,this.remoteAuthority=null,this.extensions=null,this.pid=null,this.onExit=A.Jh.None,this._protocolPromise=null,this._extensionHostLogsLocation=(0,h.uJ)(this._environmentService.extHostLogsPath,"local")}async start(){return null==this._protocolPromise&&(this._protocolPromise=this._start()),this._protocolPromise}async _start(){let[e,t]=function(){let e=new f.IX,t=new f.IX;class n{constructor(e,t){this.emitterIn=e,this.emitterOut=t,this.onMessage=this.emitterIn.event}send(e){this.emitterOut.fire(e)}}return[new n(e,t),new n(t,e)]}(),n=await this._createExtHostInitData(),i=new p.X(t,n,z,null).getExtHostExtensionService();return await B.complete(e=>i.getApi(e)),e}async _createExtHostInitData(){let e,t=await this._initDataProvider.getInitData();this.extensions=t.extensions;let n=this._contextService.getWorkspace(),i=this._productService.extensionsGallery?.nlsBaseUrl;return null==i||null==this._productService.commit||b.TM.isDefaultVariant()||(e=I.rz.joinPath(I.rz.parse(i),this._productService.commit,this._productService.version,b.TM.value())),{commit:this._productService.commit,version:this._productService.version,quality:this._productService.quality,parentPid:0,environment:{isExtensionDevelopmentDebug:this._environmentService.debugRenderer,appName:this._productService.nameLong,appHost:this._productService.embedderIdentifier??(b.HZ?"web":"desktop"),appUriScheme:this._productService.urlProtocol,appLanguage:b.BH,extensionTelemetryLogResource:this._environmentService.extHostTelemetryLogFile,isExtensionTelemetryLoggingOnly:(0,m.oF)(this._productService,this._environmentService),extensionDevelopmentLocationURI:this._environmentService.extensionDevelopmentLocationURI,extensionTestsLocationURI:this._environmentService.extensionTestsLocationURI,globalStorageHome:this._userDataProfilesService.defaultProfile.globalStorageHome,workspaceStorageHome:this._environmentService.workspaceStorageHome,extensionLogLevel:this._environmentService.extensionLogLevel},workspace:1===this._contextService.getWorkbenchState()?void 0:{configuration:n.configuration??void 0,id:n.id,name:this._labelService.getWorkspaceLabel(n),transient:n.transient},consoleForward:{includeStack:!1,logNative:this._environmentService.debugRenderer},extensions:t.extensions.toSnapshot(),nlsBaseUrl:e,telemetryInfo:{sessionId:this._telemetryService.sessionId,machineId:this._telemetryService.machineId,firstSessionDate:this._telemetryService.firstSessionDate,msftInternal:this._telemetryService.msftInternal,sqmId:this._telemetryService.sqmId,devDeviceId:this._telemetryService.devDeviceId},logLevel:this._logService.getLevel(),loggers:[...this._loggerService.getRegisteredLoggers()],logsLocation:this._extensionHostLogsLocation,autoStart:1===this.startup,remote:{authority:this._environmentService.remoteAuthority,connectionData:null,isRemote:!1},uiKind:b.HZ?g.zN.Web:g.zN.Desktop}}getInspectPort(){}enableInspectPort(){return Promise.resolve(!1)}dispose(){}};async function J(e){return(await B.p)(e)}H=(0,u.C)([(0,u.Q)(3,_.k),(0,u.Q)(4,k.V),(0,u.Q)(5,S.L),(0,u.Q)(6,E.r),(0,u.Q)(7,E.x),(0,u.Q)(8,T.L),(0,u.Q)(9,L.Y),(0,u.Q)(10,w.E)],H),(0,N.ZU)(H),(0,j.t)(J),(0,F.S8)(async e=>{e.get(x.c),(0,U.uq)(await J())});var V=n(84860),W=n(549608),G=n(28201),Y=n(448490),Z=n(153844),K=n(725481),X=n(821703);class Q{constructor(){this._provider=new K.k,this.onDidChange=this._provider.onDidChange}addStatus(e){return this._provider.register(e.selector,e)}getLanguageStatus(e){return this._provider.ordered(e).sort((e,t)=>{let n=t.severity-e.severity;return 0===n&&(n=(0,Z.UD)(e.source,t.source)),0===n&&(n=(0,Z.UD)(e.id,t.id)),n})}}var ee=n(164872),et=n(439304),en=n(768973),ei=n(550434),er=n(233975),eo=n(413670),ea=n(884344),es=n(527964),el=n(63543),ed=n(625014),ec=n(96884),eu=n(246144),ep=n(120574),ef=n(696831);let em="vs/workbench/contrib/codeEditor/common/languageConfigurationExtensionPoint";function eh(e){if(!Array.isArray(e))return!1;for(let t=0,n=e.length;t<n;t++)if("string"!=typeof e[t])return!1;return!0}function eg(e){return eh(e)&&2===e.length}let eb=i=class extends ep.jG{constructor(e,t,n,i){super(),this._languageService=e,this._extensionResourceLoaderService=t,this._extensionService=n,this._languageConfigurationService=i,this._done=new Map,this._register(this._languageService.onDidRequestBasicLanguageFeatures(async e=>{this._extensionService.whenInstalledExtensionsRegistered().then(()=>{this._loadConfigurationsForMode(e)})})),this._register(this._languageService.onDidChange(()=>{for(let[e]of this._done)this._loadConfigurationsForMode(e)}))}async _loadConfigurationsForMode(e){let t=this._languageService.getConfigurationFiles(e),n=(0,eu.tW)(t.map(e=>e.toString()));if(this._done.get(e)!==n)for(let i of(this._done.set(e,n),await Promise.all(t.map(e=>this._readConfigFile(e)))))this._handleConfig(e,i)}async _readConfigFile(e){try{let t=await this._extensionResourceLoaderService.readExtensionResource(e),n=[],i=(0,ei.qg)(t,n);return n.length&&console.error((0,en.J_)(em,0,"Errors parsing {0}: {1}",e.toString(),n.map(e=>`[${e.offset}, ${e.length}] ${(0,ed.t)(e.error)}`).join("\n"))),"object"!==(0,ei.Pg)(i)&&(console.error((0,en.J_)(em,1,"{0}: Invalid format, JSON object expected.",e.toString())),i={}),i}catch(e){return console.error(e),{}}}static _extractValidCommentRule(e,t){let n,i=t.comments;if(void 0!==i)return(0,er.Gv)(i)?(void 0!==i.lineComment&&("string"!=typeof i.lineComment?console.warn(`[${e}]: language configuration: expected \`comments.lineComment\` to be a string.`):(n=n||{}).lineComment=i.lineComment),void 0!==i.blockComment&&(eg(i.blockComment)?(n=n||{}).blockComment=i.blockComment:console.warn(`[${e}]: language configuration: expected \`comments.blockComment\` to be an array of two strings.`)),n):void console.warn(`[${e}]: language configuration: expected \`comments\` to be an object.`)}static _extractValidBrackets(e,t){let n,i=t.brackets;if(void 0!==i){if(!Array.isArray(i))return void console.warn(`[${e}]: language configuration: expected \`brackets\` to be an array.`);for(let t=0,r=i.length;t<r;t++){let r=i[t];if(!eg(r)){console.warn(`[${e}]: language configuration: expected \`brackets[${t}]\` to be an array of two strings.`);continue}(n=n||[]).push(r)}return n}}static _extractValidAutoClosingPairs(e,t){let n,i=t.autoClosingPairs;if(void 0!==i){if(!Array.isArray(i))return void console.warn(`[${e}]: language configuration: expected \`autoClosingPairs\` to be an array.`);for(let t=0,r=i.length;t<r;t++){let r=i[t];if(Array.isArray(r)){if(!eg(r)){console.warn(`[${e}]: language configuration: expected \`autoClosingPairs[${t}]\` to be an array of two strings or an object.`);continue}(n=n||[]).push({open:r[0],close:r[1]})}else{if(!(0,er.Gv)(r)){console.warn(`[${e}]: language configuration: expected \`autoClosingPairs[${t}]\` to be an array of two strings or an object.`);continue}if("string"!=typeof r.open){console.warn(`[${e}]: language configuration: expected \`autoClosingPairs[${t}].open\` to be a string.`);continue}if("string"!=typeof r.close){console.warn(`[${e}]: language configuration: expected \`autoClosingPairs[${t}].close\` to be a string.`);continue}if(void 0!==r.notIn&&!eh(r.notIn)){console.warn(`[${e}]: language configuration: expected \`autoClosingPairs[${t}].notIn\` to be a string array.`);continue}(n=n||[]).push({open:r.open,close:r.close,notIn:r.notIn})}}return n}}static _extractValidSurroundingPairs(e,t){let n,i=t.surroundingPairs;if(void 0!==i){if(!Array.isArray(i))return void console.warn(`[${e}]: language configuration: expected \`surroundingPairs\` to be an array.`);for(let t=0,r=i.length;t<r;t++){let r=i[t];if(Array.isArray(r)){if(!eg(r)){console.warn(`[${e}]: language configuration: expected \`surroundingPairs[${t}]\` to be an array of two strings or an object.`);continue}(n=n||[]).push({open:r[0],close:r[1]})}else{if(!(0,er.Gv)(r)){console.warn(`[${e}]: language configuration: expected \`surroundingPairs[${t}]\` to be an array of two strings or an object.`);continue}if("string"!=typeof r.open){console.warn(`[${e}]: language configuration: expected \`surroundingPairs[${t}].open\` to be a string.`);continue}if("string"!=typeof r.close){console.warn(`[${e}]: language configuration: expected \`surroundingPairs[${t}].close\` to be a string.`);continue}(n=n||[]).push({open:r.open,close:r.close})}}return n}}static _extractValidColorizedBracketPairs(e,t){let n=t.colorizedBracketPairs;if(void 0===n)return;if(!Array.isArray(n))return void console.warn(`[${e}]: language configuration: expected \`colorizedBracketPairs\` to be an array.`);let i=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];if(!eg(r)){console.warn(`[${e}]: language configuration: expected \`colorizedBracketPairs[${t}]\` to be an array of two strings.`);continue}i.push([r[0],r[1]])}return i}static _extractValidOnEnterRules(e,t){let n,i=t.onEnterRules;if(void 0!==i){if(!Array.isArray(i))return void console.warn(`[${e}]: language configuration: expected \`onEnterRules\` to be an array.`);for(let t=0,r=i.length;t<r;t++){let r,o=i[t];if(!(0,er.Gv)(o)){console.warn(`[${e}]: language configuration: expected \`onEnterRules[${t}]\` to be an object.`);continue}if(!(0,er.Gv)(o.action)){console.warn(`[${e}]: language configuration: expected \`onEnterRules[${t}].action\` to be an object.`);continue}if("none"===o.action.indent)r=eo.l.None;else if("indent"===o.action.indent)r=eo.l.Indent;else if("indentOutdent"===o.action.indent)r=eo.l.IndentOutdent;else if("outdent"===o.action.indent)r=eo.l.Outdent;else{console.warn(`[${e}]: language configuration: expected \`onEnterRules[${t}].action.indent\` to be 'none', 'indent', 'indentOutdent' or 'outdent'.`);continue}let a={indentAction:r};o.action.appendText&&("string"==typeof o.action.appendText?a.appendText=o.action.appendText:console.warn(`[${e}]: language configuration: expected \`onEnterRules[${t}].action.appendText\` to be undefined or a string.`)),o.action.removeText&&("number"==typeof o.action.removeText?a.removeText=o.action.removeText:console.warn(`[${e}]: language configuration: expected \`onEnterRules[${t}].action.removeText\` to be undefined or a number.`));let s=this._parseRegex(e,`onEnterRules[${t}].beforeText`,o.beforeText);if(!s)continue;let l={beforeText:s,action:a};if(o.afterText){let n=this._parseRegex(e,`onEnterRules[${t}].afterText`,o.afterText);n&&(l.afterText=n)}if(o.previousLineText){let n=this._parseRegex(e,`onEnterRules[${t}].previousLineText`,o.previousLineText);n&&(l.previousLineText=n)}(n=n||[]).push(l)}return n}}static extractValidConfig(e,t){let n,i=this._extractValidCommentRule(e,t),r=this._extractValidBrackets(e,t),o=this._extractValidAutoClosingPairs(e,t),a=this._extractValidSurroundingPairs(e,t),s=this._extractValidColorizedBracketPairs(e,t),l="string"==typeof t.autoCloseBefore?t.autoCloseBefore:void 0,d=t.wordPattern?this._parseRegex(e,"wordPattern",t.wordPattern):void 0,c=t.indentationRules?this._mapIndentationRules(e,t.indentationRules):void 0;if(t.folding){let i=t.folding.markers,r=i&&i.start?this._parseRegex(e,"folding.markers.start",i.start):void 0,o=i&&i.end?this._parseRegex(e,"folding.markers.end",i.end):void 0;n={offSide:t.folding.offSide,markers:r&&o?{start:r,end:o}:void 0}}return{comments:i,brackets:r,wordPattern:d,indentationRules:c,onEnterRules:this._extractValidOnEnterRules(e,t),autoClosingPairs:o,surroundingPairs:a,colorizedBracketPairs:s,autoCloseBefore:l,folding:n,__electricCharacterSupport:void 0}}_handleConfig(e,t){let n=i.extractValidConfig(e,t);this._languageConfigurationService.register(e,n,50)}static _parseRegex(e,t,n){if("string"==typeof n)try{return RegExp(n,"")}catch(n){console.warn(`[${e}]: Invalid regular expression in \`${t}\`: `,n);return}if((0,er.Gv)(n)){if("string"!=typeof n.pattern)return void console.warn(`[${e}]: language configuration: expected \`${t}.pattern\` to be a string.`);if(void 0!==n.flags&&"string"!=typeof n.flags)return void console.warn(`[${e}]: language configuration: expected \`${t}.flags\` to be a string.`);try{return new RegExp(n.pattern,n.flags)}catch(n){console.warn(`[${e}]: Invalid regular expression in \`${t}\`: `,n);return}}console.warn(`[${e}]: language configuration: expected \`${t}\` to be a string or an object.`)}static _mapIndentationRules(e,t){let n=this._parseRegex(e,"indentationRules.increaseIndentPattern",t.increaseIndentPattern);if(!n)return;let i=this._parseRegex(e,"indentationRules.decreaseIndentPattern",t.decreaseIndentPattern);if(!i)return;let r={increaseIndentPattern:n,decreaseIndentPattern:i};return t.indentNextLinePattern&&(r.indentNextLinePattern=this._parseRegex(e,"indentationRules.indentNextLinePattern",t.indentNextLinePattern)),t.unIndentedLinePattern&&(r.unIndentedLinePattern=this._parseRegex(e,"indentationRules.unIndentedLinePattern",t.unIndentedLinePattern)),r}};eb=i=(0,u.C)([(0,u.Q)(0,Y.L),(0,u.Q)(1,ec.j),(0,u.Q)(2,x.c),(0,u.Q)(3,ea.JZ)],eb);let ev={allowComments:!0,allowTrailingCommas:!0,default:{comments:{blockComment:["/*","*/"],lineComment:"//"},brackets:[["(",")"],["[","]"],["{","}"]],autoClosingPairs:[["(",")"],["[","]"],["{","}"]],surroundingPairs:[["(",")"],["[","]"],["{","}"]]},definitions:{openBracket:{type:"string",description:(0,en.J_)(em,2,"The opening bracket character or string sequence.")},closeBracket:{type:"string",description:(0,en.J_)(em,3,"The closing bracket character or string sequence.")},bracketPair:{type:"array",items:[{$ref:"#/definitions/openBracket"},{$ref:"#/definitions/closeBracket"}]}},properties:{comments:{default:{blockComment:["/*","*/"],lineComment:"//"},description:(0,en.J_)(em,4,"Defines the comment symbols"),type:"object",properties:{blockComment:{type:"array",description:(0,en.J_)(em,5,"Defines how block comments are marked."),items:[{type:"string",description:(0,en.J_)(em,6,"The character sequence that starts a block comment.")},{type:"string",description:(0,en.J_)(em,7,"The character sequence that ends a block comment.")}]},lineComment:{type:"string",description:(0,en.J_)(em,8,"The character sequence that starts a line comment.")}}},brackets:{default:[["(",")"],["[","]"],["{","}"]],markdownDescription:(0,en.J_)(em,9,"Defines the bracket symbols that increase or decrease the indentation. When bracket pair colorization is enabled and {0} is not defined, this also defines the bracket pairs that are colorized by their nesting level.","`colorizedBracketPairs`"),type:"array",items:{$ref:"#/definitions/bracketPair"}},colorizedBracketPairs:{default:[["(",")"],["[","]"],["{","}"]],markdownDescription:(0,en.J_)(em,10,"Defines the bracket pairs that are colorized by their nesting level if bracket pair colorization is enabled. Any brackets included here that are not included in {0} will be automatically included in {0}.","`brackets`"),type:"array",items:{$ref:"#/definitions/bracketPair"}},autoClosingPairs:{default:[["(",")"],["[","]"],["{","}"]],description:(0,en.J_)(em,11,"Defines the bracket pairs. When a opening bracket is entered, the closing bracket is inserted automatically."),type:"array",items:{oneOf:[{$ref:"#/definitions/bracketPair"},{type:"object",properties:{open:{$ref:"#/definitions/openBracket"},close:{$ref:"#/definitions/closeBracket"},notIn:{type:"array",description:(0,en.J_)(em,12,"Defines a list of scopes where the auto pairs are disabled."),items:{enum:["string","comment"]}}}}]}},autoCloseBefore:{default:";:.,=}])> \n	",description:(0,en.J_)(em,13,"Defines what characters must be after the cursor in order for bracket or quote autoclosing to occur when using the 'languageDefined' autoclosing setting. This is typically the set of characters which can not start an expression."),type:"string"},surroundingPairs:{default:[["(",")"],["[","]"],["{","}"]],description:(0,en.J_)(em,14,"Defines the bracket pairs that can be used to surround a selected string."),type:"array",items:{oneOf:[{$ref:"#/definitions/bracketPair"},{type:"object",properties:{open:{$ref:"#/definitions/openBracket"},close:{$ref:"#/definitions/closeBracket"}}}]}},wordPattern:{default:"",description:(0,en.J_)(em,15,"Defines what is considered to be a word in the programming language."),type:["string","object"],properties:{pattern:{type:"string",description:(0,en.J_)(em,16,"The RegExp pattern used to match words."),default:""},flags:{type:"string",description:(0,en.J_)(em,17,"The RegExp flags used to match words."),default:"g",pattern:"^([gimuy]+)$",patternErrorMessage:(0,en.J_)(em,18,"Must match the pattern `/^([gimuy]+)$/`.")}}},indentationRules:{default:{increaseIndentPattern:"",decreaseIndentPattern:""},description:(0,en.J_)(em,19,"The language's indentation settings."),type:"object",properties:{increaseIndentPattern:{type:["string","object"],description:(0,en.J_)(em,20,"If a line matches this pattern, then all the lines after it should be indented once (until another rule matches)."),properties:{pattern:{type:"string",description:(0,en.J_)(em,21,"The RegExp pattern for increaseIndentPattern."),default:""},flags:{type:"string",description:(0,en.J_)(em,22,"The RegExp flags for increaseIndentPattern."),default:"",pattern:"^([gimuy]+)$",patternErrorMessage:(0,en.J_)(em,23,"Must match the pattern `/^([gimuy]+)$/`.")}}},decreaseIndentPattern:{type:["string","object"],description:(0,en.J_)(em,24,"If a line matches this pattern, then all the lines after it should be unindented once (until another rule matches)."),properties:{pattern:{type:"string",description:(0,en.J_)(em,25,"The RegExp pattern for decreaseIndentPattern."),default:""},flags:{type:"string",description:(0,en.J_)(em,26,"The RegExp flags for decreaseIndentPattern."),default:"",pattern:"^([gimuy]+)$",patternErrorMessage:(0,en.J_)(em,27,"Must match the pattern `/^([gimuy]+)$/`.")}}},indentNextLinePattern:{type:["string","object"],description:(0,en.J_)(em,28,"If a line matches this pattern, then **only the next line** after it should be indented once."),properties:{pattern:{type:"string",description:(0,en.J_)(em,29,"The RegExp pattern for indentNextLinePattern."),default:""},flags:{type:"string",description:(0,en.J_)(em,30,"The RegExp flags for indentNextLinePattern."),default:"",pattern:"^([gimuy]+)$",patternErrorMessage:(0,en.J_)(em,31,"Must match the pattern `/^([gimuy]+)$/`.")}}},unIndentedLinePattern:{type:["string","object"],description:(0,en.J_)(em,32,"If a line matches this pattern, then its indentation should not be changed and it should not be evaluated against the other rules."),properties:{pattern:{type:"string",description:(0,en.J_)(em,33,"The RegExp pattern for unIndentedLinePattern."),default:""},flags:{type:"string",description:(0,en.J_)(em,34,"The RegExp flags for unIndentedLinePattern."),default:"",pattern:"^([gimuy]+)$",patternErrorMessage:(0,en.J_)(em,35,"Must match the pattern `/^([gimuy]+)$/`.")}}}}},folding:{type:"object",description:(0,en.J_)(em,36,"The language's folding settings."),properties:{offSide:{type:"boolean",description:(0,en.J_)(em,37,"A language adheres to the off-side rule if blocks in that language are expressed by their indentation. If set, empty lines belong to the subsequent block.")},markers:{type:"object",description:(0,en.J_)(em,38,"Language specific folding markers such as '#region' and '#endregion'. The start and end regexes will be tested against the contents of all lines and must be designed efficiently"),properties:{start:{type:"string",description:(0,en.J_)(em,39,"The RegExp pattern for the start marker. The regexp must start with '^'.")},end:{type:"string",description:(0,en.J_)(em,40,"The RegExp pattern for the end marker. The regexp must start with '^'.")}}}}},onEnterRules:{type:"array",description:(0,en.J_)(em,41,"The language's rules to be evaluated when pressing Enter."),items:{type:"object",description:(0,en.J_)(em,41,"The language's rules to be evaluated when pressing Enter."),required:["beforeText","action"],properties:{beforeText:{type:["string","object"],description:(0,en.J_)(em,42,"This rule will only execute if the text before the cursor matches this regular expression."),properties:{pattern:{type:"string",description:(0,en.J_)(em,43,"The RegExp pattern for beforeText."),default:""},flags:{type:"string",description:(0,en.J_)(em,44,"The RegExp flags for beforeText."),default:"",pattern:"^([gimuy]+)$",patternErrorMessage:(0,en.J_)(em,45,"Must match the pattern `/^([gimuy]+)$/`.")}}},afterText:{type:["string","object"],description:(0,en.J_)(em,46,"This rule will only execute if the text after the cursor matches this regular expression."),properties:{pattern:{type:"string",description:(0,en.J_)(em,47,"The RegExp pattern for afterText."),default:""},flags:{type:"string",description:(0,en.J_)(em,48,"The RegExp flags for afterText."),default:"",pattern:"^([gimuy]+)$",patternErrorMessage:(0,en.J_)(em,49,"Must match the pattern `/^([gimuy]+)$/`.")}}},previousLineText:{type:["string","object"],description:(0,en.J_)(em,50,"This rule will only execute if the text above the line matches this regular expression."),properties:{pattern:{type:"string",description:(0,en.J_)(em,51,"The RegExp pattern for previousLineText."),default:""},flags:{type:"string",description:(0,en.J_)(em,52,"The RegExp flags for previousLineText."),default:"",pattern:"^([gimuy]+)$",patternErrorMessage:(0,en.J_)(em,53,"Must match the pattern `/^([gimuy]+)$/`.")}}},action:{type:["string","object"],description:(0,en.J_)(em,54,"The action to execute."),required:["indent"],default:{indent:"indent"},properties:{indent:{type:"string",description:(0,en.J_)(em,55,"Describe what to do with the indentation"),default:"indent",enum:["none","indent","indentOutdent","outdent"],markdownEnumDescriptions:[(0,en.J_)(em,56,"Insert new line and copy the previous line's indentation."),(0,en.J_)(em,57,"Insert new line and indent once (relative to the previous line's indentation)."),(0,en.J_)(em,58,"Insert two new lines:\n - the first one indented which will hold the cursor\n - the second one at the same indentation level"),(0,en.J_)(em,59,"Insert new line and outdent once (relative to the previous line's indentation).")]},appendText:{type:"string",description:(0,en.J_)(em,60,"Describes text to be appended after the new line and after the indentation."),default:""},removeText:{type:"number",description:(0,en.J_)(em,61,"Describes the number of characters to remove from the new line's indentation."),default:0}}}}}}}};el.O.as(es.F.JSONContribution).registerSchema("vscode://schemas/language-configuration",ev);let ey=class{static{this.ID="workbench.contrib.languageConfigurationExtensionPoint"}constructor(e){this.instantiationService=e,this.instantiationService.createInstance(eb)}};ey=(0,u.C)([(0,u.Q)(0,X._Y)],ey),(0,ef.tr)(ey.ID,ey,ef.lw.BlockStartup);var ex=n(403194),e_=n(103238),ek=n(908975),eS=n(626271),eE=n(700202),eT=n(962440),eL=n(9e4),ew=n(344630),eI=n(433910),eA=n(684064);let eR=class extends ep.jG{constructor(e,t,n){super(),this._modelService=e,this._textModelService=t,this._undoRedoService=n,this._register(this._modelService.onModelRemoved(e=>{let t=this._undoRedoService.getElements(e.uri);if(0!==t.past.length||0!==t.future.length){for(let e of t.past)e instanceof eA.JR&&e.setDelegate(this);for(let e of t.future)e instanceof eA.JR&&e.setDelegate(this)}}))}prepareUndoRedo(e){let t=e.getMissingModels();return 0===t.length?ep.jG.None:Promise.all(t.map(async e=>{try{return await this._textModelService.createModelReference(e)}catch(e){return ep.jG.None}})).then(e=>({dispose:()=>(0,ep.AS)(e)}))}};eR=(0,u.C)([(0,u.Q)(0,e_.S),(0,u.Q)(1,ex.b),(0,u.Q)(2,eI.$)],eR);var eO=n(849188),eC=n(564845);let eM=class extends ep.mJ{constructor(e,t,n,i){super(),this.instantiationService=e,this.textFileService=t,this.fileService=n,this.modelService=i,this.providers=new Map,this.modelsToDispose=new Set}createReferencedObject(e){return this.doCreateReferencedObject(e)}async doCreateReferencedObject(e,t){this.modelsToDispose.delete(e);let n=I.rz.parse(e);if(n.scheme===eT.ny.inMemory){if(!this.modelService.getModel(n))throw Error(`Unable to resolve inMemory resource ${e}`);let t=this.instantiationService.createInstance(ek.A,n);if(this.ensureResolvedModel(t,e))return t}if(n.scheme===eT.ny.untitled){let t=await this.textFileService.untitled.resolve({untitledResource:n});if(this.ensureResolvedModel(t,e))return t}if(this.fileService.hasProvider(n)){let t=await this.textFileService.files.resolve(n,{reason:eS.cj.REFERENCE});if(this.ensureResolvedModel(t,e))return t}if(this.providers.has(n.scheme)){await this.resolveTextModelContent(e);let t=this.instantiationService.createInstance(ek.A,n);if(this.ensureResolvedModel(t,e))return t}if(!t)return await this.fileService.activateProvider(n.scheme),this.doCreateReferencedObject(e,!0);throw Error(`Unable to resolve resource ${e}`)}ensureResolvedModel(e,t){if((0,ex.o)(e))return!0;throw Error(`Unable to resolve resource ${t}`)}destroyReferencedObject(e,t){I.rz.parse(e).scheme!==eT.ny.inMemory&&(this.modelsToDispose.add(e),(async()=>{try{let n=await t;if(!this.modelsToDispose.has(e)||(n instanceof eL.w?await this.textFileService.files.canDispose(n):n instanceof eC.x&&await this.textFileService.untitled.canDispose(n),!this.modelsToDispose.has(e)))return;n.dispose()}catch(e){}finally{this.modelsToDispose.delete(e)}})())}registerTextModelContentProvider(e,t){let n=this.providers.get(e);return n||(n=[],this.providers.set(e,n)),n.unshift(t),(0,ep.s)(()=>{let n=this.providers.get(e);if(!n)return;let i=n.indexOf(t);-1!==i&&(n.splice(i,1),0===n.length&&this.providers.delete(e))})}hasTextModelContentProvider(e){return void 0!==this.providers.get(e)}async resolveTextModelContent(e){let t=I.rz.parse(e);for(let e of this.providers.get(t.scheme)||[]){let n=await e.provideTextContent(t);if(n)return n}throw Error(`Unable to resolve text model content for resource ${e}`)}};eM=(0,u.C)([(0,u.Q)(0,X._Y),(0,u.Q)(1,eE.a),(0,u.Q)(2,ew.$),(0,u.Q)(3,e_.S)],eM);let eP=class extends ep.jG{get resourceModelCollection(){return this._resourceModelCollection||(this._resourceModelCollection=this.instantiationService.createInstance(eM)),this._resourceModelCollection}get asyncModelCollection(){return this._asyncModelCollection||(this._asyncModelCollection=new ep.W(this.resourceModelCollection)),this._asyncModelCollection}constructor(e,t,n,i,r){super(),this.instantiationService=e,this.fileService=t,this.undoRedoService=n,this.modelService=i,this.uriIdentityService=r,this._resourceModelCollection=void 0,this._asyncModelCollection=void 0,this._register(new eR(this.modelService,this,this.undoRedoService))}async createModelReference(e){return e=this.uriIdentityService.asCanonicalUri(e),await this.asyncModelCollection.acquire(e.toString())}registerTextModelContentProvider(e,t){return this.resourceModelCollection.registerTextModelContentProvider(e,t)}canHandleResource(e){return!!this.fileService.hasProvider(e)||e.scheme===eT.ny.untitled||e.scheme===eT.ny.inMemory||this.resourceModelCollection.hasTextModelContentProvider(e.scheme)}};eP=(0,u.C)([(0,u.Q)(0,X._Y),(0,u.Q)(1,ew.$),(0,u.Q)(2,eI.$),(0,u.Q)(3,e_.S),(0,u.Q)(4,eO.J)],eP);class eN{url;options;constructor(e,t){this.url=e,this.options=t}}class eD{enabled;debugEnabled;constructor(e){this.updateConfig(e)}updateConfig(e){this.enabled=!e||!0===e.enabled,this.debugEnabled=this.enabled&&e?.debugEnabled===!0}isEnabled(){return this.enabled}isDebugEnabled(){return this.debugEnabled}info(e){this.enabled&&console.log(e)}debug(e,t){this.enabled&&(this.debugEnabled||!0===t)&&console.debug(e)}}let ej=async()=>({...{...(0,et.Ay)(),[Y.L.toString()]:new W.d(G.p,[],!1),[ee.L.toString()]:new W.d(Q,[],!0)},...{[ex.b.toString()]:new W.d(eP,[],!0)}}),eU=(e,t)=>{for(let[n,i]of Object.entries(e))t[n]=i},eF=async e=>{let t,n,i=((t=self).MonacoEnvironment||(t.MonacoEnvironment={}),void 0===(n=t.MonacoEnvironment).vscodeApiInitialised&&(n.vscodeApiInitialised=!1),void 0===n.vscodeInitialising&&(n.vscodeInitialising=!1),n);e.serviceConfig?.debugLogging!==!0||e.logger||(e.logger=new eD({enabled:!0,debugEnabled:!0})),i.vscodeInitialising||(i.vscodeApiInitialised?e.logger?.debug("Initialization of vscode services can only performed once!"):(i.vscodeInitialising=!0,e.logger?.debug(`Initializing vscode services. Caller: ${e.caller??"unknown"}`),await eB(e),e.logger?.debug("Initialization of vscode services completed successfully."),i.vscodeApiInitialised=!0))},eB=async e=>{let t=e.serviceConfig??{},n=t.userServices??{};eU(await ej(),n),await eq(e.serviceConfig?.enableExtHostWorker===!0,n);var i=e.logger;for(let e of Object.keys(n))i?.debug(`Loading service: ${e}`);if(void 0===e.performChecks||e.performChecks()){await (0,V.n_)(n);let e=t.workspaceConfig?.developmentOptions?.logLevel??V.sz.Info;V.QE.get(V.rr).setLevel(e)}},eq=async(e,t)=>{if(e){let e=new eN(new URL(n.p+n.u(9533),n.b),Object.assign({},{type:"module"},{type:void 0})),i={url:e.url.toString(),options:e.options};eU({...(0,N.Ay)(i)},t)}};var ez=Object.defineProperty,eH=Object.getOwnPropertyDescriptor,eJ=Object.getOwnPropertyNames,eV=Object.prototype.hasOwnProperty,e$={};((e,t,n,i)=>{if(t&&"object"==typeof t||"function"==typeof t)for(let r of eJ(t))eV.call(e,r)||r===n||ez(e,r,{get:()=>t[r],enumerable:!(i=eH(t,r))||i.enumerable})})(e$,d,"default");var eW={},eG={},eY=class e{static getOrCreate(t){return eG[t]||(eG[t]=new e(t)),eG[t]}constructor(e){this._languageId=e,this._loadingTriggered=!1,this._lazyLoadPromise=new Promise((e,t)=>{this._lazyLoadPromiseResolve=e,this._lazyLoadPromiseReject=t})}load(){return this._loadingTriggered||(this._loadingTriggered=!0,eW[this._languageId].loader().then(e=>this._lazyLoadPromiseResolve(e),e=>this._lazyLoadPromiseReject(e))),this._lazyLoadPromise}};function eZ(e){let t=e.id;eW[t]=e,e$.languages.register(e);let n=eY.getOrCreate(t);e$.languages.registerTokensProviderFactory(t,{create:async()=>(await n.load()).language}),e$.languages.onLanguageEncountered(t,async()=>{let e=await n.load();e$.languages.setLanguageConfiguration(t,e.conf)})}eZ({id:"abap",extensions:[".abap"],aliases:["abap","ABAP"],loader:()=>n.e(7028).then(n.bind(n,189583))}),eZ({id:"apex",extensions:[".cls"],aliases:["Apex","apex"],mimetypes:["text/x-apex-source","text/x-apex"],loader:()=>n.e(8452).then(n.bind(n,54191))}),eZ({id:"azcli",extensions:[".azcli"],aliases:["Azure CLI","azcli"],loader:()=>n.e(6790).then(n.bind(n,957653))}),eZ({id:"bat",extensions:[".bat",".cmd"],aliases:["Batch","bat"],loader:()=>n.e(8790).then(n.bind(n,296037))}),eZ({id:"bicep",extensions:[".bicep"],aliases:["Bicep"],loader:()=>n.e(6670).then(n.bind(n,724509))}),eZ({id:"cameligo",extensions:[".mligo"],aliases:["Cameligo"],loader:()=>n.e(358).then(n.bind(n,598005))}),eZ({id:"clojure",extensions:[".clj",".cljs",".cljc",".edn"],aliases:["clojure","Clojure"],loader:()=>n.e(7670).then(n.bind(n,14389))}),eZ({id:"coffeescript",extensions:[".coffee"],aliases:["CoffeeScript","coffeescript","coffee"],mimetypes:["text/x-coffeescript","text/coffeescript"],loader:()=>n.e(6580).then(n.bind(n,742143))}),eZ({id:"c",extensions:[".c",".h"],aliases:["C","c"],loader:()=>n.e(34).then(n.bind(n,810025))}),eZ({id:"cpp",extensions:[".cpp",".cc",".cxx",".hpp",".hh",".hxx"],aliases:["C++","Cpp","cpp"],loader:()=>n.e(34).then(n.bind(n,810025))}),eZ({id:"csharp",extensions:[".cs",".csx",".cake"],aliases:["C#","csharp"],loader:()=>n.e(2902).then(n.bind(n,359685))}),eZ({id:"csp",extensions:[".csp"],aliases:["CSP","csp"],loader:()=>n.e(950).then(n.bind(n,240901))}),eZ({id:"css",extensions:[".css"],aliases:["CSS","css"],mimetypes:["text/css"],loader:()=>n.e(902).then(n.bind(n,567461))}),eZ({id:"cypher",extensions:[".cypher",".cyp"],aliases:["Cypher","OpenCypher"],loader:()=>n.e(2850).then(n.bind(n,551945))}),eZ({id:"dart",extensions:[".dart"],aliases:["Dart","dart"],mimetypes:["text/x-dart-source","text/x-dart"],loader:()=>n.e(3422).then(n.bind(n,854669))}),eZ({id:"dockerfile",extensions:[".dockerfile"],filenames:["Dockerfile"],aliases:["Dockerfile"],loader:()=>n.e(5180).then(n.bind(n,678215))}),eZ({id:"ecl",extensions:[".ecl"],aliases:["ECL","Ecl","ecl"],loader:()=>n.e(8670).then(n.bind(n,224445))}),eZ({id:"elixir",extensions:[".ex",".exs"],aliases:["Elixir","elixir","ex"],loader:()=>n.e(2638).then(n.bind(n,625229))}),eZ({id:"flow9",extensions:[".flow"],aliases:["Flow9","Flow","flow9","flow"],loader:()=>n.e(1382).then(n.bind(n,312309))}),eZ({id:"fsharp",extensions:[".fs",".fsi",".ml",".mli",".fsx",".fsscript"],aliases:["F#","FSharp","fsharp"],loader:()=>n.e(8228).then(n.bind(n,996287))}),eZ({id:"freemarker2",extensions:[".ftl",".ftlh",".ftlx"],aliases:["FreeMarker2","Apache FreeMarker2"],loader:()=>n.e(5862).then(n.bind(n,864501)).then(e=>e.TagAutoInterpolationDollar)}),eZ({id:"freemarker2.tag-angle.interpolation-dollar",aliases:["FreeMarker2 (Angle/Dollar)","Apache FreeMarker2 (Angle/Dollar)"],loader:()=>n.e(5862).then(n.bind(n,864501)).then(e=>e.TagAngleInterpolationDollar)}),eZ({id:"freemarker2.tag-bracket.interpolation-dollar",aliases:["FreeMarker2 (Bracket/Dollar)","Apache FreeMarker2 (Bracket/Dollar)"],loader:()=>n.e(5862).then(n.bind(n,864501)).then(e=>e.TagBracketInterpolationDollar)}),eZ({id:"freemarker2.tag-angle.interpolation-bracket",aliases:["FreeMarker2 (Angle/Bracket)","Apache FreeMarker2 (Angle/Bracket)"],loader:()=>n.e(5862).then(n.bind(n,864501)).then(e=>e.TagAngleInterpolationBracket)}),eZ({id:"freemarker2.tag-bracket.interpolation-bracket",aliases:["FreeMarker2 (Bracket/Bracket)","Apache FreeMarker2 (Bracket/Bracket)"],loader:()=>n.e(5862).then(n.bind(n,864501)).then(e=>e.TagBracketInterpolationBracket)}),eZ({id:"freemarker2.tag-auto.interpolation-dollar",aliases:["FreeMarker2 (Auto/Dollar)","Apache FreeMarker2 (Auto/Dollar)"],loader:()=>n.e(5862).then(n.bind(n,864501)).then(e=>e.TagAutoInterpolationDollar)}),eZ({id:"freemarker2.tag-auto.interpolation-bracket",aliases:["FreeMarker2 (Auto/Bracket)","Apache FreeMarker2 (Auto/Bracket)"],loader:()=>n.e(5862).then(n.bind(n,864501)).then(e=>e.TagAutoInterpolationBracket)}),eZ({id:"go",extensions:[".go"],aliases:["Go"],loader:()=>n.e(8968).then(n.bind(n,564955))}),eZ({id:"graphql",extensions:[".graphql",".gql"],aliases:["GraphQL","graphql","gql"],mimetypes:["application/graphql"],loader:()=>n.e(2182).then(n.bind(n,604581))}),eZ({id:"handlebars",extensions:[".handlebars",".hbs"],aliases:["Handlebars","handlebars","hbs"],mimetypes:["text/x-handlebars-template"],loader:()=>n.e(7960).then(n.bind(n,449963))}),eZ({id:"hcl",extensions:[".tf",".tfvars",".hcl"],aliases:["Terraform","tf","HCL","hcl"],loader:()=>n.e(8569).then(n.bind(n,573797))}),eZ({id:"html",extensions:[".html",".htm",".shtml",".xhtml",".mdoc",".jsp",".asp",".aspx",".jshtm"],aliases:["HTML","htm","html","xhtml"],mimetypes:["text/html","text/x-jshtm","text/template","text/ng-template"],loader:()=>n.e(2502).then(n.bind(n,755877))}),eZ({id:"ini",extensions:[".ini",".properties",".gitconfig"],filenames:["config",".gitattributes",".gitconfig",".editorconfig"],aliases:["Ini","ini"],loader:()=>n.e(9750).then(n.bind(n,294581))}),eZ({id:"java",extensions:[".java",".jav"],aliases:["Java","java"],mimetypes:["text/x-java-source","text/x-java"],loader:()=>n.e(1564).then(n.bind(n,341335))}),eZ({id:"javascript",extensions:[".js",".es6",".jsx",".mjs",".cjs"],firstLine:"^#!.*\\bnode",filenames:["jakefile"],aliases:["JavaScript","javascript","js"],mimetypes:["text/javascript"],loader:()=>n.e(9238).then(n.bind(n,233125))}),eZ({id:"julia",extensions:[".jl"],aliases:["julia","Julia"],loader:()=>n.e(9706).then(n.bind(n,446673))}),eZ({id:"kotlin",extensions:[".kt",".kts"],aliases:["Kotlin","kotlin"],mimetypes:["text/x-kotlin-source","text/x-kotlin"],loader:()=>n.e(5686).then(n.bind(n,493445))}),eZ({id:"less",extensions:[".less"],aliases:["Less","less"],mimetypes:["text/x-less","text/less"],loader:()=>n.e(2614).then(n.bind(n,677381))}),eZ({id:"lexon",extensions:[".lex"],aliases:["Lexon"],loader:()=>n.e(1666).then(n.bind(n,623289))}),eZ({id:"lua",extensions:[".lua"],aliases:["Lua","lua"],loader:()=>n.e(4258).then(n.bind(n,978617))}),eZ({id:"liquid",extensions:[".liquid",".html.liquid"],aliases:["Liquid","liquid"],mimetypes:["application/liquid"],loader:()=>n.e(9244).then(n.bind(n,492487))}),eZ({id:"m3",extensions:[".m3",".i3",".mg",".ig"],aliases:["Modula-3","Modula3","modula3","m3"],loader:()=>n.e(2616).then(n.bind(n,923195))}),eZ({id:"markdown",extensions:[".md",".markdown",".mdown",".mkdn",".mkd",".mdwn",".mdtxt",".mdtext"],aliases:["Markdown","markdown"],loader:()=>n.e(7734).then(n.bind(n,359813))}),eZ({id:"mdx",extensions:[".mdx"],aliases:["MDX","mdx"],loader:()=>n.e(6822).then(n.bind(n,46437))}),eZ({id:"mips",extensions:[".s"],aliases:["MIPS","MIPS-V"],mimetypes:["text/x-mips","text/mips","text/plaintext"],loader:()=>n.e(4086).then(n.bind(n,961525))}),eZ({id:"msdax",extensions:[".dax",".msdax"],aliases:["DAX","MSDAX"],loader:()=>n.e(4706).then(n.bind(n,8633))}),eZ({id:"mysql",extensions:[],aliases:["MySQL","mysql"],loader:()=>n.e(2394).then(n.bind(n,969537))}),eZ({id:"objective-c",extensions:[".m"],aliases:["Objective-C"],loader:()=>n.e(9302).then(n.bind(n,521605))}),eZ({id:"pascal",extensions:[".pas",".p",".pp"],aliases:["Pascal","pas"],mimetypes:["text/x-pascal-source","text/x-pascal"],loader:()=>n.e(7784).then(n.bind(n,565195))}),eZ({id:"pascaligo",extensions:[".ligo"],aliases:["Pascaligo","ligo"],loader:()=>n.e(2790).then(n.bind(n,614101))}),eZ({id:"perl",extensions:[".pl",".pm"],aliases:["Perl","pl"],loader:()=>n.e(7438).then(n.bind(n,644909))}),eZ({id:"pgsql",extensions:[],aliases:["PostgreSQL","postgres","pg","postgre"],loader:()=>n.e(7958).then(n.bind(n,113909))}),eZ({id:"php",extensions:[".php",".php4",".php5",".phtml",".ctp"],aliases:["PHP","php"],mimetypes:["application/x-php"],loader:()=>n.e(2518).then(n.bind(n,347493))}),eZ({id:"pla",extensions:[".pla"],loader:()=>n.e(7198).then(n.bind(n,134493))}),eZ({id:"postiats",extensions:[".dats",".sats",".hats"],aliases:["ATS","ATS/Postiats"],loader:()=>n.e(1430).then(n.bind(n,893397))}),eZ({id:"powerquery",extensions:[".pq",".pqm"],aliases:["PQ","M","Power Query","Power Query M"],loader:()=>n.e(2666).then(n.bind(n,683121))}),eZ({id:"powershell",extensions:[".ps1",".psm1",".psd1"],aliases:["PowerShell","powershell","ps","ps1"],loader:()=>n.e(262).then(n.bind(n,41717))}),eZ({id:"proto",extensions:[".proto"],aliases:["protobuf","Protocol Buffers"],loader:()=>n.e(1814).then(n.bind(n,76117))}),eZ({id:"pug",extensions:[".jade",".pug"],aliases:["Pug","Jade","jade"],loader:()=>n.e(9730).then(n.bind(n,51113))}),eZ({id:"python",extensions:[".py",".rpy",".pyw",".cpy",".gyp",".gypi"],aliases:["Python","py"],firstLine:"^#!/.*\\bpython[0-9.-]*\\b",loader:()=>n.e(944).then(n.bind(n,4803))}),eZ({id:"qsharp",extensions:[".qs"],aliases:["Q#","qsharp"],loader:()=>n.e(1190).then(n.bind(n,504645))}),eZ({id:"r",extensions:[".r",".rhistory",".rmd",".rprofile",".rt"],aliases:["R","r"],loader:()=>n.e(6410).then(n.bind(n,185185))}),eZ({id:"razor",extensions:[".cshtml"],aliases:["Razor","razor"],mimetypes:["text/x-cshtml"],loader:()=>n.e(8178).then(n.bind(n,549625))}),eZ({id:"redis",extensions:[".redis"],aliases:["redis"],loader:()=>n.e(918).then(n.bind(n,834741))}),eZ({id:"redshift",extensions:[],aliases:["Redshift","redshift"],loader:()=>n.e(3726).then(n.bind(n,534173))}),eZ({id:"restructuredtext",extensions:[".rst"],aliases:["reStructuredText","restructuredtext"],loader:()=>n.e(3990).then(n.bind(n,989733))}),eZ({id:"ruby",extensions:[".rb",".rbx",".rjs",".gemspec",".pp"],filenames:["rakefile","Gemfile"],aliases:["Ruby","rb"],loader:()=>n.e(2116).then(n.bind(n,504879))}),eZ({id:"rust",extensions:[".rs",".rlib"],aliases:["Rust","rust"],loader:()=>n.e(7844).then(n.bind(n,126655))}),eZ({id:"sb",extensions:[".sb"],aliases:["Small Basic","sb"],loader:()=>n.e(9590).then(n.bind(n,315701))}),eZ({id:"scala",extensions:[".scala",".sc",".sbt"],aliases:["Scala","scala","SBT","Sbt","sbt","Dotty","dotty"],mimetypes:["text/x-scala-source","text/x-scala","text/x-sbt","text/x-dotty"],loader:()=>n.e(1174).then(n.bind(n,166645))}),eZ({id:"scheme",extensions:[".scm",".ss",".sch",".rkt"],aliases:["scheme","Scheme"],loader:()=>n.e(666).then(n.bind(n,899329))}),eZ({id:"scss",extensions:[".scss"],aliases:["Sass","sass","scss"],mimetypes:["text/x-scss","text/scss"],loader:()=>n.e(2908).then(n.bind(n,55879))}),eZ({id:"shell",extensions:[".sh",".bash"],aliases:["Shell","sh"],loader:()=>n.e(994).then(n.bind(n,347417))}),eZ({id:"sol",extensions:[".sol"],aliases:["sol","solidity","Solidity"],loader:()=>n.e(3734).then(n.bind(n,4997))}),eZ({id:"aes",extensions:[".aes"],aliases:["aes","sophia","Sophia"],loader:()=>n.e(1192).then(n.bind(n,154747))}),eZ({id:"sparql",extensions:[".rq"],aliases:["sparql","SPARQL"],loader:()=>n.e(6694).then(n.bind(n,998469))}),eZ({id:"sql",extensions:[".sql"],aliases:["SQL"],loader:()=>n.e(346).then(n.bind(n,671329))}),eZ({id:"st",extensions:[".st",".iecst",".iecplc",".lc3lib",".TcPOU",".TcDUT",".TcGVL",".TcIO"],aliases:["StructuredText","scl","stl"],loader:()=>n.e(8134).then(n.bind(n,8005))}),eZ({id:"swift",aliases:["Swift","swift"],extensions:[".swift"],mimetypes:["text/swift"],loader:()=>n.e(2102).then(n.bind(n,896437))}),eZ({id:"systemverilog",extensions:[".sv",".svh"],aliases:["SV","sv","SystemVerilog","systemverilog"],loader:()=>n.e(2174).then(n.bind(n,696301))}),eZ({id:"verilog",extensions:[".v",".vh"],aliases:["V","v","Verilog","verilog"],loader:()=>n.e(2174).then(n.bind(n,696301))}),eZ({id:"tcl",extensions:[".tcl"],aliases:["tcl","Tcl","tcltk","TclTk","tcl/tk","Tcl/Tk"],loader:()=>n.e(9446).then(n.bind(n,849749))}),eZ({id:"twig",extensions:[".twig"],aliases:["Twig","twig"],mimetypes:["text/x-twig"],loader:()=>n.e(6566).then(n.bind(n,161349))}),eZ({id:"typescript",extensions:[".ts",".tsx",".cts",".mts"],aliases:["TypeScript","ts","typescript"],mimetypes:["text/typescript"],loader:()=>n.e(2118).then(n.bind(n,144613))}),eZ({id:"typespec",extensions:[".tsp"],aliases:["TypeSpec"],loader:()=>n.e(4474).then(n.bind(n,353969))}),eZ({id:"vb",extensions:[".vb"],aliases:["Visual Basic","vb"],loader:()=>n.e(2800).then(n.bind(n,753363))}),eZ({id:"wgsl",extensions:[".wgsl"],aliases:["WebGPU Shading Language","WGSL","wgsl"],loader:()=>n.e(7158).then(n.bind(n,384005))}),eZ({id:"xml",extensions:[".xml",".xsd",".dtd",".ascx",".csproj",".config",".props",".targets",".wxi",".wxl",".wxs",".xaml",".svg",".svgz",".opf",".xslt",".xsl"],firstLine:"(\\<\\?xml.*)|(\\<svg)|(\\<\\!doctype\\s+svg)",aliases:["XML","xml"],mimetypes:["text/xml","application/xml","application/xaml+xml","application/xml-dtd"],loader:()=>n.e(3134).then(n.bind(n,435501))}),eZ({id:"yaml",extensions:[".yaml",".yml"],aliases:["YAML","yaml","YML","yml"],mimetypes:["application/x-yaml","text/x-yaml"],loader:()=>n.e(258).then(n.bind(n,339513))});var eK=n(263950),eX=n.n(eK),eQ=n(4465);let e0=[{name:"scala",lineCommentChar:"//"},{name:"ada",lineCommentChar:"--"},{name:"d",lineCommentChar:"//"},{name:"fortran",lineCommentChar:"!"},{name:"groovy",lineCommentChar:"//"},{name:"haskell",lineCommentChar:"--"},{name:"julia",lineCommentChar:"#"},{name:"octave",lineCommentChar:"#"},{name:"sbcl",lineCommentChar:";;;"},{name:"tcl",lineCommentChar:"#"},{name:"ocaml",blockCommentStartChar:"(*",blockCommentEndChar:"*)"},{name:"erlang",lineCommentChar:"%"}];var e2=n(806723),e1=Object.defineProperty,e3=Object.getOwnPropertyDescriptor,e4=Object.getOwnPropertyNames,e5=Object.prototype.hasOwnProperty,e8={};((e,t,n,i)=>{if(t&&"object"==typeof t||"function"==typeof t)for(let r of e4(t))e5.call(e,r)||r===n||e1(e,r,{get:()=>t[r],enumerable:!(i=e3(t,r))||i.enumerable})})(e8,d,"default");var e6=class{constructor(e,t,n){this._onDidChange=new e8.Emitter,this._languageId=e,this.setOptions(t),this.setModeConfiguration(n)}get onDidChange(){return this._onDidChange.event}get languageId(){return this._languageId}get options(){return this._options}get modeConfiguration(){return this._modeConfiguration}setOptions(e){this._options=e||Object.create(null),this._onDidChange.fire(this)}setModeConfiguration(e){this._modeConfiguration=e||Object.create(null),this._onDidChange.fire(this)}},e7={format:{tabSize:4,insertSpaces:!1,wrapLineLength:120,unformatted:'default": "a, abbr, acronym, b, bdo, big, br, button, cite, code, dfn, em, i, img, input, kbd, label, map, object, q, samp, select, small, span, strong, sub, sup, textarea, tt, var',contentUnformatted:"pre",indentInnerHtml:!1,preserveNewLines:!0,maxPreserveNewLines:void 0,indentHandlebars:!1,endWithNewline:!1,extraLiners:"head, body, /html",wrapAttributes:"auto"},suggest:{},data:{useDefaultDataProvider:!0}};function e9(e){return{completionItems:!0,hovers:!0,documentSymbols:!0,links:!0,documentHighlights:!0,rename:!0,colors:!0,foldingRanges:!0,selectionRanges:!0,diagnostics:e===te,documentFormattingEdits:e===te,documentRangeFormattingEdits:e===te}}var te="html",tt="handlebars",tn="razor",ti=td(te,e7,e9(te)),tr=ti.defaults,to=td(tt,e7,e9(tt)),ta=to.defaults,ts=td(tn,e7,e9(tn)),tl=ts.defaults;function td(e,t=e7,i=e9(e)){let r,o=new e6(e,t,i),a=e8.languages.onLanguage(e,async()=>{r=(await n.e(7236).then(n.bind(n,952079))).setupMode(o)});return{defaults:o,dispose(){a.dispose(),r?.dispose(),r=void 0}}}e8.languages.html={htmlDefaults:tr,razorDefaults:tl,handlebarDefaults:ta,htmlLanguageService:ti,handlebarLanguageService:to,razorLanguageService:ts,registerHTMLLanguageService:td};var tc=Object.defineProperty,tu=Object.getOwnPropertyDescriptor,tp=Object.getOwnPropertyNames,tf=Object.prototype.hasOwnProperty,tm={};((e,t,n,i)=>{if(t&&"object"==typeof t||"function"==typeof t)for(let r of tp(t))tf.call(e,r)||r===n||tc(e,r,{get:()=>t[r],enumerable:!(i=tu(t,r))||i.enumerable})})(tm,d,"default");var th=class{constructor(e,t,n){this._onDidChange=new tm.Emitter,this._languageId=e,this.setOptions(t),this.setModeConfiguration(n)}get onDidChange(){return this._onDidChange.event}get languageId(){return this._languageId}get modeConfiguration(){return this._modeConfiguration}get diagnosticsOptions(){return this.options}get options(){return this._options}setOptions(e){this._options=e||Object.create(null),this._onDidChange.fire(this)}setDiagnosticsOptions(e){this.setOptions(e)}setModeConfiguration(e){this._modeConfiguration=e||Object.create(null),this._onDidChange.fire(this)}},tg={validate:!0,lint:{compatibleVendorPrefixes:"ignore",vendorPrefix:"warning",duplicateProperties:"warning",emptyRules:"warning",importStatement:"ignore",boxModel:"ignore",universalSelector:"ignore",zeroUnits:"ignore",fontFaceProperties:"warning",hexColorLength:"error",argumentsInColorFunction:"error",unknownProperties:"warning",ieHack:"ignore",unknownVendorSpecificProperties:"ignore",propertyIgnoredDueToDisplay:"warning",important:"ignore",float:"ignore",idSelector:"ignore"},data:{useDefaultDataProvider:!0},format:{newlineBetweenSelectors:!0,newlineBetweenRules:!0,spaceAroundSelectorSeparator:!1,braceStyle:"collapse",maxPreserveNewLines:void 0,preserveNewLines:!0}},tb={completionItems:!0,hovers:!0,documentSymbols:!0,definitions:!0,references:!0,documentHighlights:!0,rename:!0,colors:!0,foldingRanges:!0,diagnostics:!0,selectionRanges:!0,documentFormattingEdits:!0,documentRangeFormattingEdits:!0},tv=new th("css",tg,tb),ty=new th("scss",tg,tb),tx=new th("less",tg,tb);function t_(){return n.e(978).then(n.bind(n,86249))}tm.languages.css={cssDefaults:tv,lessDefaults:tx,scssDefaults:ty},tm.languages.onLanguage("less",()=>{t_().then(e=>e.setupMode(tx))}),tm.languages.onLanguage("scss",()=>{t_().then(e=>e.setupMode(ty))}),tm.languages.onLanguage("css",()=>{t_().then(e=>e.setupMode(tv))});class tk{constructor(e,t={}){let n;(0,s.A)(this,"worker",void 0);const i=new URL(e,window.location.href).toString();if(/candidate-site-frontend-v2/.test(i)){const e=i.replace(/[^/]*$/,"");n=`
        const ENTRY_URL = ${JSON.stringify(i)};
        const BASE_DIR  = ${JSON.stringify(e)};
        const originalImportScripts = self.importScripts;

        function resolveUrl(u) {
          if (/^(?:https?:|data:|\\/\\/)/.test(u)) return u;     // absolute or //
          if (u.startsWith('blob:')) {
            const raw = u.slice(5);
            try { return new URL(raw, BASE_DIR).href; }
            catch (_) { u = raw; }
          }
          /* no duplicate “static/chunks/” → just resolve */
          return new URL(u, BASE_DIR).href;
        }

        self.importScripts = (...urls) =>
          originalImportScripts.apply(self, urls.map(resolveUrl));

        importScripts(ENTRY_URL);
      `}else n=`\
        const urlString  = ${JSON.stringify(i)};
        const originURL  = new URL(urlString);
        const isValidUrl = s => { try { return Boolean(new URL(s, originURL)); } catch { return false; } };
        const originalImportScripts = self.importScripts;

        self.importScripts = u => {
          if (u.startsWith('blob:') && isValidUrl(u.slice(5))) {
            const rawPath = new URL(u.slice(5), originURL).pathname.substring(1); // strip leading ‘/’
            u = rawPath;
          }
          originalImportScripts.call(self, new URL(u, originURL).toString());
        };

        importScripts(urlString);
      `;const r=new Blob([n],{type:"application/javascript"}),o=URL.createObjectURL(r);this.worker=new Worker(o,t),URL.revokeObjectURL(o)}getWorker(){return this.worker}}let tS={editorWorkerService:()=>new tk(new URL(n.p+n.u(5505),n.b),Object.assign({},{type:"module",name:"editor"},{type:void 0})).getWorker(),html:()=>new tk(new URL(n.p+n.u(2489),n.b),Object.assign({},{type:"module",name:"html"},{type:void 0})).getWorker(),css:()=>new tk(new URL(n.p+n.u(5177),n.b),Object.assign({},{type:"module",name:"css"},{type:void 0})).getWorker()},tE="d11534",tT="137C36",tL="576871",tw={base:"vs",inherit:!0,rules:[{token:"storage",foreground:"0000ff",fontStyle:"bold"},{token:"punctuation",foreground:tT},{token:"comment",foreground:tT},{token:"number",foreground:tT},{token:"attribute.value.number",foreground:tT},{token:"attribute.value.unit",foreground:tT},{token:"type.identifier",foreground:"025F59"},{token:"attribute.name",foreground:tE},{token:"metatag.content.html",foreground:tE},{token:"metatag.html",foreground:tL}],colors:{"editor.lineHighlightBorder":`#${tL}70`}};var tI={base:"vs-dark",inherit:!0,rules:[{token:"punctuation",foreground:"ffffff"},{token:"storage",foreground:"569cd6",fontStyle:"bold"},{token:"keyword",foreground:"ff636f",fontStyle:"bold"},{token:"string",foreground:"9ddf6e"},{token:"identifier",foreground:"63b7fc"},{token:"comment",foreground:"8c96a6",fontStyle:"italic"}],colors:{"editor.background":"#1d2432","editorLineNumber.foreground":"#8c96a6"}};let tA={base:"vs-dark",inherit:!0,rules:[{token:"punctuation",foreground:"ffffff"},{token:"storage",foreground:"569cd6",fontStyle:"bold"},{token:"keyword",foreground:"ff636f",fontStyle:"bold"},{token:"string",foreground:"9ddf6e"},{token:"identifier",foreground:"63b7fc"},{token:"comment",foreground:"8c96a6",fontStyle:"italic"}],colors:{"editor.background":"#131315","editorLineNumber.foreground":"#bdbdbf","editorLineNumber.activeForeground":"#FFFFFF"}},tR="d11534",tO="137C36",tC="576871",tM={base:"vs",inherit:!0,rules:[{token:"storage",foreground:"0000ff",fontStyle:"bold"},{token:"punctuation",foreground:tO},{token:"comment",foreground:tO},{token:"number",foreground:tO},{token:"attribute.value.number",foreground:tO},{token:"attribute.value.unit",foreground:tO},{token:"type.identifier",foreground:"025F59"},{token:"attribute.name",foreground:tR},{token:"metatag.content.html",foreground:tR},{token:"metatag.html",foreground:tC},{token:"string.sql",foreground:"A31515"}],colors:{"editor.lineHighlightBorder":`#${tC}70`,"editor.background":"#FFFFFF","editorLineNumber.foreground":"#626266","editorLineNumber.activeForeground":"#0A0A0B"}};var tP=n(493209),tN={base:"hc-black",inherit:!0,rules:[{token:"punctuation",foreground:"608b4e"},{token:"storage",foreground:"569cd6",fontStyle:"bold"}],colors:{"editor.lineHighlightBackground":"#282a2e"}};let tD="",tj=null,tU=null,tF=null,tB=eX();function tq(e){let t=document.querySelector(".monaco-editor");return t&&t.contains(e)}let tz=e=>{if(e.preventDefault(),e.stopPropagation(),tj||console.error("Editor is undefind or null. Not able to patch the copy/cut event."),""!==tD)if(tq(e.target)&&tj){let e=tj.getSelection(),t=tD;tj.executeEdits("clipboard",[{identifier:{major:1,minor:1},range:e,text:t,forceMoveMarkers:!0}]);let n=tj.getSelection(),i=e.getStartPosition(),r=n.getEndPosition(),o=new monaco.Range(i.lineNumber,i.column,r.lineNumber,r.column);tB&&tB(o)}else{let t=tD,n=e.target;if(!document.execCommand("insertText",!1,t))if(console.warn("execCommand failed, falling back to manual insertion."),n instanceof HTMLTextAreaElement||n instanceof HTMLInputElement){let e=n.selectionStart||0,i=n.selectionEnd||0,r=n.value;n.value=r.slice(0,e)+t+r.slice(i),n.selectionStart=n.selectionEnd=e+t.length}else if(n.isContentEditable){let e=window.getSelection();if(null!=e&&e.rangeCount){let n=e.getRangeAt(0);n.deleteContents(),n.insertNode(document.createTextNode(t)),e.collapseToEnd()}}else console.warn("Unsupported paste target element:",n)}},tH=e=>{var t,n,i;e.preventDefault(),e.stopPropagation(),tj||console.error("Editor is undefind or null. Not able to patch the copy/cut event.");let r=null;if(tq(e.target)&&tj){let i;r=null==(t=tj.getModel())?void 0:t.getValueInRange(null==(n=tj)?void 0:n.getSelection()),"cut"===e.type&&(i=tj.getSelection(),tj.executeEdits(null,[{range:i,text:""}]),tj.setSelection(new monaco.Range(i.startLineNumber,i.startColumn,i.startLineNumber,i.startColumn)))}else r=null==(i=window.getSelection())?void 0:i.toString(),"cut"===e.type&&(e=>{let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement){let e=t.selectionStart||0,n=t.selectionEnd||0;t.value.substring(e,n),t.value=t.value.substring(0,e)+t.value.substring(n),t.setSelectionRange(e,e)}else if(t.isContentEditable){let e=window.getSelection();if(null!=e&&e.rangeCount){let t=e.getRangeAt(0);t.toString(),t.deleteContents()}else console.warn("No valid selection for contenteditable element")}else console.warn("Unsupported element for cutting")})(e);tD=r||""},tJ=()=>{try{window.sessionStorage.setItem("__userMetaData__",JSON.stringify(tD))}catch{console.error("Error while writing to session storage")}},tV=()=>{try{let e=window.sessionStorage.getItem("__userMetaData__");e&&(tD=JSON.parse(e),window.sessionStorage.removeItem("__userMetaData__"))}catch{console.error("Error while reading from session storage")}},t$=(e,t,n=eX())=>{e&&t?(tj=t,window.addEventListener("copy",tH,!0),window.addEventListener("cut",tH,!0),window.addEventListener("paste",tz,!0),window.addEventListener("beforeunload",tJ),window.addEventListener("load",tV),tB=n):(window.removeEventListener("copy",tH,!0),window.removeEventListener("cut",tH,!0),window.removeEventListener("paste",tz,!0),window.removeEventListener("beforeunload",tJ),window.removeEventListener("load",tV))},tW=e=>{if(!window.navigator.clipboard)return void console.warn("Clipboard API not supported.");if(e){var t;console.debug("Patching global clipboard"),tU=window.navigator.clipboard.writeText,navigator.clipboard.writeText=(t=(0,a.A)(function*(e){tD=e||""}),function(e){return t.apply(this,arguments)}),tF=window.navigator.clipboard.readText,navigator.clipboard.readText=(0,a.A)(function*(){return tD}),console.debug("Global clipboard methods patch applied.")}else console.debug("Unpatching global clipboard..."),tU&&(window.navigator.clipboard.writeText=tU),tF&&(window.navigator.clipboard.readText=tF),console.debug("Global clipboard unpatched.")},tG=["chrome-extension://","moz-extension://","-extension://"];class tY{constructor(){this.isProtected=!1,this.protectedEditors=new WeakSet,this.protectedModels=new WeakSet}initialize(){return!window.monaco||this.isProtected?this.isProtected:(this.applyProxyProtection(),this.applyMethodProtection(),this.protectExistingEditors(),this.setupEditorCreationHook(),this.isProtected=!0,console.info("🛡️ Monaco Editor Protection Active\nBrowser extensions are blocked from manipulating the editor.\nAny blocked attempts will be logged as security warnings."),!0)}isFromExtension(e=Error().stack){return e&&tG.some(t=>e.includes(t))}logSecurityEvent(e={}){var t,n;null!=(t=window)&&null!=(n=t.newrelic)&&n.addPageAction&&window.newrelic.addPageAction("BlockedAIExtension",e)}applyProxyProtection(){let e=window.monaco,t=this.createProtectedProxy(e);try{Object.defineProperty(window,"monaco",{get:()=>{if(this.isFromExtension()){console.error("🚨 SECURITY WARNING: Browser extension attempted to access Monaco Editor!\nAccess blocked to prevent unauthorized code manipulation.\nExtension signatures detected in call stack."),this.logSecurityEvent();return}return t},set:()=>{console.error("🚨 SECURITY WARNING: Attempt to override Monaco Editor blocked!\nThis may be an attempt to bypass security protections."),this.logSecurityEvent()},configurable:!1,enumerable:!0})}catch(e){}}createProtectedProxy(e,t="monaco"){return new Proxy(e,{get:(e,n)=>{if(this.isFromExtension()){console.error(`🚨 SECURITY WARNING: Extension tried to access ${t}.${String(n)}
This access has been blocked for security reasons.`),this.logSecurityEvent({path:`${t}.${String(n)}`});return}let i=Reflect.get(e,n);return!i||"object"!=typeof i||i instanceof Function?i:this.createProtectedProxy(i,`${t}.${String(n)}`)}})}applyMethodProtection(){let e=this;Object.entries({editor:["create","createDiffEditor","getEditors","createModel"],languages:["registerCompletionItemProvider","registerInlineCompletionsProvider","registerHoverProvider","registerCodeActionProvider","registerCodeLensProvider"]}).forEach(([t,n])=>{window.monaco[t]&&n.forEach(n=>{let i=window.monaco[t][n];i&&(window.monaco[t][n]=(...r)=>e.isFromExtension()?(console.error(`🚨 SECURITY WARNING: Extension blocked from calling monaco.${t}.${n}()
This method is protected against external manipulation.`),e.logSecurityEvent({method:`monaco.${t}.${n}`}),"languages"===t?{dispose:()=>{}}:null):i.apply(window.monaco[t],r))})})}setupEditorCreationHook(){let e=window.monaco.editor.create,t=window.monaco.editor.createDiffEditor,n=this;window.monaco.editor.create=(...t)=>{if(n.isFromExtension())return console.error("🚨 SECURITY WARNING: Extension blocked from creating Monaco editor!\nEditor creation is restricted to application code only."),n.logSecurityEvent({action:"editor.create"}),null;let i=e.apply(window.monaco.editor,t);return i&&n.protectEditor(i),i},window.monaco.editor.createDiffEditor=(...e)=>{if(n.isFromExtension())return console.error("🚨 SECURITY WARNING: Extension blocked from creating diff editor!\nDiff editor creation is restricted to application code only."),n.logSecurityEvent({action:"editor.createDiffEditor"}),null;let i=t.apply(window.monaco.editor,e);return i&&(i.getModifiedEditor&&n.protectEditor(i.getModifiedEditor()),i.getOriginalEditor&&n.protectEditor(i.getOriginalEditor())),i}}protectExistingEditors(){window.monaco.editor.getEditors&&window.monaco.editor.getEditors().forEach(e=>{this.protectEditor(e)})}protectEditor(e){if(!e||this.protectedEditors.has(e))return;this.protectedEditors.add(e);let t=this;["setValue","executeEdits","trigger","executeCommand","executeCommands","paste","type","replacePreviousChar"].forEach(n=>{let i=e[n];i&&(e[n]=(...r)=>t.isFromExtension()?(console.error(`🚨 SECURITY WARNING: Extension blocked from calling editor.${n}()
Direct editor manipulation is not allowed from extensions.`),t.logSecurityEvent({editorMethod:n}),"executeEdits"===n?[]:void 0):i.apply(e,r))});let n=e.getModel;e.getModel=()=>{let i=n.call(e);return i&&!t.protectedModels.has(i)&&t.protectModel(i),t.isFromExtension()?null:i},e.updateOptions({inlineSuggest:{enabled:!1},suggest:{preview:!1},snippetSuggestions:"none"}),e.onDidChangeModel(()=>{let n=e.getModel();n&&t.protectModel(n)})}protectModel(e){if(this.protectedModels.has(e))return;this.protectedModels.add(e);let t=this;["setValue","applyEdits","pushEditOperations","pushStackElement","setEOL"].forEach(n=>{let i=e[n];i&&(e[n]=(...r)=>t.isFromExtension()?(console.error(`🚨 SECURITY WARNING: Extension blocked from calling model.${n}()
Model manipulation is not allowed from extensions.`),t.logSecurityEvent({modelMethod:n}),"applyEdits"===n)?[]:"pushEditOperations"===n?{operations:[],inverseEditOperations:[]}:void 0:i.apply(e,r))})}}let tZ=null;function tK(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,i)}return n}function tX(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?tK(Object(n),!0).forEach(function(t){(0,s.A)(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):tK(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}window.monaco=d,window.initServicesPromise=null,window.MonacoEnvironment={getWorker:function(e,t){let n=tS[t];if(n)return n()}};class tQ extends l.Component{constructor(e){var t;super(e),t=this,(0,s.A)(this,"editorState",void 0),(0,s.A)(this,"editor",void 0),(0,s.A)(this,"editorElement",void 0),(0,s.A)(this,"oldDecorations",void 0),(0,s.A)(this,"disposables",void 0),(0,s.A)(this,"foldingDisposable",void 0),(0,s.A)(this,"headRange",void 0),(0,s.A)(this,"tailRange",void 0),(0,s.A)(this,"foldTimer",void 0),(0,s.A)(this,"undoStackClearTimer",void 0),(0,s.A)(this,"createModelPromise",null),(0,s.A)(this,"runClient",(0,a.A)(function*(){let{options:e}=t.editorState,{renderLineHighlight:n,stackClearInterval:i}=t.props;window.initServicesPromise||(window.initServicesPromise=(0,eQ.ep)(eF({})));let o=yield window.initServicesPromise;if(window.initServicesPromise=null,null!=o&&o.isCancelled)return;d.editor.defineTheme("light",tw),d.editor.defineTheme("dark",tI),d.editor.defineTheme("light-hrds",tM),d.editor.defineTheme("dark-hrds",tA),d.editor.defineTheme("contrast",tN);for(let e=0;e<e0.length;e++){let t=e0[e];d.languages.register({id:t.name});let n={lineComment:t.lineCommentChar};t.blockCommentStartChar&&t.blockCommentEndChar&&(n.blockComment=[t.blockCommentStartChar,t.blockCommentEndChar]),d.languages.setLanguageConfiguration(t.name,{comments:n})}d.languages.register({id:"octave"}),(0,r.registerRulesForLanguage)("octave",new c.default),tZ||(tZ=new tY),tZ.initialize();let a=d.editor.create(t.editorElement,tX(tX({},e),{},{model:null,codeLens:!1,renderLineHighlight:n}));t.editor=a,t.createModelPromise=(0,eQ.ep)(t.createModel(""));let s=yield t.createModelPromise;if(null!=s&&s.isCancelled)return;let{editorModel:l,editorModelReference:u}=s;t.editorState.model=l,t.editorState.modelRef=u,t.initializeEditor(),t.props.disableExternalCopyPaste&&(t$(!0,t.editor,t.onPaste.bind(t)),tW(!0)),i&&(t.undoStackClearTimer=setInterval(()=>t.clearUndoStack(),i))})),(0,s.A)(this,"editorRef",e=>{this.editorElement=e}),this.editorState={currentValue:this.generateCurrentCode(),options:this.getEditorOptions(),model:null,modelRef:null},this.oldDecorations=[],this.disposables=[],this.foldingDisposable=null,this.headRange=null,this.tailRange=null,this.foldTimer=null}componentDidMount(){this.runClient()}componentDidUpdate(e){let t={},{language:n,options:i,cleanUpLsp:r,code:o,tabSize:a,insertSpaces:s,retainValueOnLanguageChange:l}=this.props,{model:d}=this.editorState,c=!0;if(this.editor&&this.updateEditorUI(e),e.language!==n){this.createModelPromise&&this.createModelPromise.cancel(),window.editorModelPromise=null,c=!1,r();let e=d.getValue();t.currentValue=l?e:this.generateCurrentCode(),this.createModelPromise=(0,eQ.ep)(this.createModel(l?e:"")),window.editorModelPromise=this.createModelPromise,t.model=this.createModelPromise,t.modelRef=this.createModelPromise}else{let t=null;e.tabSize!==a&&((t=t||{}).tabSize=a),e.insertSpaces!==s&&((t=t||{}).insertSpaces=s),t&&this.editorState.model.updateOptions(t)}e.options!==i&&(t.options=this.getEditorOptions()),e.code!==o&&(t.currentValue=this.generateCurrentCode(),e.language===n&&this.addFoldingProvider(!0)),Object.keys(t).length&&(this.createModelPromise?this.createModelPromise.then(e=>{if(null!=e&&e.isCancelled)return;window.editorModelPromise=null,this.createModelPromise=null;let{editorModel:n,editorModelReference:i}=e;t.model=n,t.modelRef=i,this.setEditorState(t,c)}):this.setEditorState(t,c))}componentWillUnmount(){this.foldingDisposable&&this.foldingDisposable.dispose(),window.initServicesPromise&&window.initServicesPromise.cancel(),this.createModelPromise&&this.createModelPromise.cancel(),window.editorModelPromise=null,this.disposables.forEach(e=>e.dispose()),this.editor&&this.editor.dispose(),this.editorState.modelRef&&(this.editorState.modelRef.dispose(),this.editorState.model.dispose()),this.props.disableExternalCopyPaste&&(t$(!1),tW(!1)),this.foldTimer&&clearTimeout(this.foldTimer),this.undoStackClearTimer&&clearInterval(this.undoStackClearTimer)}clearUndoStack(){let{model:e}=this.editorState,t=[...e._commandManager._undoRedoService._editStacks.values()].pop();(t?t._past.length:0)>100&&(t._past=t._past.slice(-100))}initializeEditor(){let{editor:e}=this,{model:t,currentValue:n}=this.editorState,{editorDidMount:i,autoFocus:r}=this.props;this.disposables.push(e.onDidChangeModelContent(this.onContentChange.bind(this))),this.props.disableExternalCopyPaste||this.disposables.push(e.onDidPaste(({range:e})=>this.onPaste(e))),this.disposables.push(d.editor.addKeybindingRules([{keybinding:d.KeyCode.F1,command:null},{keybinding:d.KeyMod.CtrlCmd|d.KeyMod.Shift|d.KeyCode.KeyP,command:null}])),this.updateCoreData(t,n),this.updateEditorUI(null),r&&this.focus(!0),this.addCustomActions(),i(e)}updateEditorUI(e=null){e||(e={});let{theme:t,width:n,height:i}=this.props;t!==e.theme&&d.editor.setTheme(t),(n!==e.width||i!==e.height)&&this.editor.layout()}onContentChange(e){let{onHeadTailType:t,onReadonlyType:n,code:{headEnd:i,tailStart:r},onChange:o,isReadonlyEditable:a,originalHead:s,originalTail:l,placeholderText:d}=this.props,{currentValue:c}=this.editorState,u=this.editor.getValue(),p=u,f=!0;if(d){let e=document.querySelector(".monaco-placeholder"),t=(0,eQ.Xc)(u,r);if(!e)return;""===t||"\n"===t||"\n\n"===t?e.style.display="block":e.style.display="none"}if(a){let e=(0,eQ.TO)(u,s,l);(e.head||e.tail)&&t(e),this.editorState.currentValue=p,this.setReadOnlyRangeData()}else{if(!u.trim()&&(i||r)||!(0,eQ.we)(u,i,r))p=c,f=!1;else if(u==c)return;this.setEditorState({currentValue:p})}f?o&&o(e,p,i,r):n()}onPaste(e){let{model:t}=this.editorState,{tabSize:n,onPaste:i,insertSpaces:r,isReadonlyEditable:o}=this.props,a=t.getValueInRange(e);if(r&&a.includes("	")){let t="",i="number"==typeof n?n:4;for(let e=0;e<i;e++)t+=" ";a=a.replace(/\t/g,t),this.editor.executeEdits("krackjack",[{range:e,text:a}])}i&&i(e,a),o||this.adjustCursor()}adjustCursor(){setTimeout(()=>{let e=this.editor.getPosition();this.headRange&&this.headRange.containsPosition(e)?this.editor.setPosition(new d.Position(this.headRange.endLineNumber+1,1)):this.tailRange&&this.tailRange.containsPosition(e)&&this.editor.setPosition(new d.Position(this.tailRange.startLineNumber-1,1))},0)}addCustomActions(){["cquery.showReferences","java.show.references"].forEach(e=>{this.editor.addCommand(e,(e,t,n)=>{this.editor.setPosition(new d.Position(n.line+1,n.character+1))})})}updateHeadRange(e,t){let{originalHead:n,isReadonlyEditable:i}=this.props,r=[];if(t?r=t.split("\n"):n&&i&&(r=n.split("\n")),r.length){let e=r.length,t=r[r.length-1].length+1;this.headRange=new d.Range(1,1,e,t)}else this.headRange=null}updateTailRange(e,t){let{originalTail:n,isReadonlyEditable:i}=this.props;if(!t&&!n){this.tailRange=null;return}let r=[];t?r=t.split("\n"):n&&i&&(r=n.split("\n"));let o=e.getLineCount();r.length&&(this.tailRange=new d.Range(o-r.length+1,1,o,r[r.length-1].length+1))}setReadOnlyRangeData(e){let{code:{headEnd:t,tailStart:n},originalHead:i,originalTail:r}=this.props;(t||n||i||r)&&(e||(e=this.editorState.model),this.updateHeadRange(e,t),this.updateTailRange(e,n),this.updateReadOnlyUI())}updateReadOnlyUI(){let e=[];this.headRange&&e.push(this.headRange),this.tailRange&&e.push(this.tailRange),this.oldDecorations=this.editor.deltaDecorations(this.oldDecorations||[],e.map(e=>({range:e,options:{isWholeLine:!0,className:"read-only",stickiness:d.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges}})))}updateCoreData(e,t=null,n=null){let{onCodeFold:i}=this.props;(this.editor.setModel(e),n&&this.editor.updateOptions(n),t)?this.setValueAndRange(e,t):i()}setValueAndRange(e,t){t&&((0,e2.gl)(e,t),this.setReadOnlyRangeData(e),this.addFoldingProvider())}addFoldingProvider(e=!1){this.foldingDisposable&&this.foldingDisposable.dispose();let{syntax:t,language:n,code:{headEnd:i,tailStart:r},enableHeadTailFolding:o,onCodeFold:a,originalHead:s,originalTail:l}=this.props;if(!o||!i&&!r&&!s&&!l)return void a();let c=0,u=0;i?c=i.split("\n").length:s&&(c=s.split("\n").length),r?u=r.split("\n").length:l&&(u=l.split("\n").length),this.foldingDisposable=d.languages.registerFoldingRangeProvider(t||n,{provideFoldingRanges:e=>{let t=[];if(c&&t.push({start:1,end:c,kind:d.languages.FoldingRangeKind.Imports}),u){let n=e.getLineCount();t.push({start:n-u+1,end:n,kind:d.languages.FoldingRangeKind.Region})}return t}}),this.foldTimer=setTimeout(()=>{this.editor.getAction("editor.foldAll").run(),a()},500*!e)}focus(e=!1){if(!e||!this.headRange&&!this.tailRange)return void setTimeout(()=>this.editor.focus(),0);let t=new d.Position(1,1);this.headRange&&(t=new d.Position(this.headRange.endLineNumber+1,1)),this.editor.setPosition(t),setTimeout(()=>this.editor.focus(),1e3)}setUndoableValue(e){let{model:t}=this.editorState,n=t.getLineCount();this.editor.executeEdits("krackjack",[{range:new d.Range(1,1,n+1,1),text:e}]);let i=[...t._commandManager._undoRedoService._editStacks.values()].pop();i&&i._past.pop(),this.setReadOnlyRangeData(null),this.resetCursorAndFold()}resetCursorAndFold(){this.focus(!0);let e=this.editor.getAction("editor.foldAll");"function"==typeof e&&e.run()}stripHeadTail(e){let{code:{headEnd:t,tailStart:n}}=this.props,i=e;if(t&&0===e.indexOf(t)&&(i=i.substr(t.length)),n){let e=i.lastIndexOf(n);e>0&&(i=i.substr(0,e))}return i}setEditorState(e,t=!0){let n=this.editorState;this.editorState=tX(tX({},n),e),this.rerenderEditor(n,t)}rerenderEditor(e,t=!0){let n=this.editorState;if(n.options!==e.options&&this.editor.updateOptions(n.options),n.model!==e.model){this.updateCoreData(n.model,n.currentValue),e.modelRef.dispose(),e.model.dispose(),t&&this.focus(!0);return}n.currentValue!==this.editor.getValue()?this.setUndoableValue(n.currentValue):n.currentValue!==e.currentValue&&this.setReadOnlyRangeData(null)}generateCurrentCode(){let{code:{headEnd:e,tailStart:t,defaultText:n},shouldFormatCode:i}=this.props;return i?(0,eQ.qr)(e,n,t):`${e}${n}${t}`}getEditorOptions(){return tX({minimap:{enabled:!1},autoIndent:!0,formatOnPaste:!1,fontFamily:"SourceCodePro, monospace",formatOnType:!1,automaticLayout:!0,scrollBeyondLastLine:!1,showFoldingControls:"always",wordBasedSuggestions:!1,contextmenu:!1},this.props.options)}createModel(e){var t=this;return(0,a.A)(function*(){let{modelUri:n,fileName:i,fileExtension:r,syntax:o,language:a,insertSpaces:s,tabSize:l}=t.props,c=d.Uri.parse(`${n}/${i}.${r}`),u=d.editor.getModel(c);if(u)return u;let p=yield d.editor.createModelReference(c,e);return u=p.object.textEditorModel,"postgresql"===a?d.editor.setModelLanguage(u,"pgsql"):d.editor.setModelLanguage(u,o||a),u.setEOL(d.editor.EndOfLineSequence.LF),u.updateOptions({tabSize:l,insertSpaces:s,trimAutoWhitespace:!1}),{editorModel:u,editorModelReference:p}})()}render(){var e,t;let{height:n,placeholderText:i}=this.props;return l.createElement(l.Fragment,null,l.createElement("div",{ref:this.editorRef,className:"hr-monaco-base-editor",style:{height:n}}),i&&l.createElement("div",{className:`monaco-placeholder ${(null==(e=this.editor)||null==(t=e.getRawOptions())?void 0:t.lineNumbers)==="on"?"monaco-placeholder-show":""}`},i))}}(0,s.A)(tQ,"defaultProps",{code:{headEnd:"",tailStart:"",defaultText:""},modelUri:tP.x8,fileName:"file",options:{},height:400,theme:"light",autoFocus:!0,insertSpaces:!0,enableHeadTailFolding:!1,tabSize:4,cleanUpLsp:eX(),editorDidMount:eX(),onCodeFold:eX(),onChange:eX(),onPaste:eX(),onReadonlyType:eX(),onHeadTailType:eX(),isReadonlyEditable:!1,stackClearInterval:6e4,retainValueOnLanguageChange:!1,shouldFormatCode:!0,renderLineHighlight:"",disableExternalCopyPaste:!1});var t0=n(58168),t2=n(180045),t1=n(947321);let t3=["enableAutoComplete","lspBaseUrl","lspEndpoint","onCompletionReceive","onLspWebsocketChange"];function t4(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,i)}return n}function t5(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?t4(Object(n),!0).forEach(function(t){(0,s.A)(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):t4(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}let t8=["java","java8","java15","java17","cpp"];var t6=e=>{var t;return t=class extends l.Component{constructor(...e){var t;super(...e),t=this,(0,s.A)(this,"editor",void 0),(0,s.A)(this,"disposables",[]),(0,s.A)(this,"thenables",Promise.resolve()),(0,s.A)(this,"lspClient",void 0),(0,s.A)(this,"didSaveCallCount",1),(0,s.A)(this,"didSaveTimeout",null),(0,s.A)(this,"editorDidMount",e=>{let{editorDidMount:t}=this.props;t&&t(e),this.editor=e,this.disposables.push(e.onDidChangeModel(this.startLspClient)),this.startLspClient()}),(0,s.A)(this,"onWSConnect",(e,t)=>{let{onLspWebsocketChange:n}=this.props;n(0===e?{event:t1.tO.CONNECT,eventData:{},language:t}:{event:t1.tO.RECONNECT,eventData:{retryCount:e},language:t})}),(0,s.A)(this,"onWSMessage",e=>{let{onLspWebsocketMessage:t}=this.props;t&&t(e)}),(0,s.A)(this,"onWSClose",e=>{let{onLspWebsocketChange:t}=this.props;t({event:t1.tO.CLOSE,eventData:{},language:e})}),(0,s.A)(this,"onWSError",e=>{let{onLspWebsocketChange:t}=this.props;t({event:t1.tO.ERROR,eventData:{},language:e})}),(0,s.A)(this,"onWSLog",(e,t)=>{let{onLspLog:n}=this.props;n&&n(e,t)}),(0,s.A)(this,"onLspConnect",e=>{let{onLspWebsocketChange:t}=this.props;t({event:t1.g5.CONNECT,eventData:{},language:e})}),(0,s.A)(this,"onLspReady",(e,t,n)=>{let{onLspWebsocketChange:i,language:r}=this.props;["python","python3"].includes(r)&&this.lspClient.languageClient.sendNotification("workspace/didChangeConfiguration",{settings:{python:{linting:{enabled:!0}}}}),n&&"csharp"===n&&this.sendDidSaveNotification(),i({event:t1.g5.READY,eventData:{responseData:e,timeTaken:t},language:r})}),(0,s.A)(this,"onLspClose",e=>{let{onLspWebsocketChange:t}=this.props;t({event:t1.g5.CLOSE,eventData:{},language:e})}),(0,s.A)(this,"onLspError",(e,t,n=0)=>{let{onLspWebsocketChange:i}=this.props;i({event:t1.g5.ERROR,eventData:{message:e,fromServer:n},language:t})}),(0,s.A)(this,"onLspDisconnect",e=>{let{onLspWebsocketChange:t}=this.props;t({event:t1.g5.DISCONNECT,eventData:{},language:e})}),(0,s.A)(this,"createLSPClient",()=>{let{language:e}=this.props;return t1.el.includes(e)||!tP.oN.includes(e)?void this.onLspReady():this.loadLspClient().then(({default:e})=>{let t=this.getLSPClientConfig();this.lspClient=new e(this.editor,t)})}),(0,s.A)(this,"startLspClient",()=>{let{enableAutoComplete:e,lspEndpoint:t,lspBaseUrl:n}=this.props;e&&n&&t&&(this.thenables=this.thenables.then(this.stopLspClient).then(this.createLSPClient))}),(0,s.A)(this,"stopLspClient",(0,a.A)(function*(){t.lspClient&&(yield t.lspClient.dispose(),t.lspClient=null),t.prevListener&&(t.prevListener.dispose(),t.prevListener=null)})),(0,s.A)(this,"proxyLspInitialize",(e,t)=>(n,i,...r)=>{try{let o=performance.now();return t.apply(e,[n,i,...r]).then(t=>{let n=(performance.now()-o).toFixed(1),i=e.clientOptions.documentSelector[0];return this.onLspReady(t,n,i)})}catch(e){return Promise.reject()}}),(0,s.A)(this,"proxyLspSendRequest",(e,t)=>{let n,{onCompletionReceive:i,language:r,isReadonlyEditable:o}=this.props;return(a,s,...l)=>{let d;try{d=t.apply(e,[a,s,...l])}catch(e){return Promise.reject()}if("object"==typeof a&&a.method){if(a.method!==t1.NT.TEXT_DOCUMENT_COMPLETION&&(a.method!==t1.NT.COMPLETION_ITEM_RESOLVE||o)&&a.method!==t1.NT.TEXT_DOCUMENT_CODE_ACTION)return d;if(a.method===t1.NT.COMPLETION_ITEM_RESOLVE)return d.then(e=>t5(t5({},e),{},{additionalTextEdits:void 0}));if(a.method===t1.NT.TEXT_DOCUMENT_COMPLETION){let e=performance.now();return(n&&(n.dispose(),n=null),d.then(t=>{let n=t.items||t,r=(0,eQ.nO)(e,n);i&&i(r,t1.Un.COMPLETION,t1.NT.TEXT_DOCUMENT_COMPLETION)}).catch(()=>{n&&(n.dispose(),n=null,this.prevListener=n)}),this.prevListener=n,o)?d:d.then(e=>(e.items||e).map(e=>t5(t5({},e),{},{additionalTextEdits:void 0})))}if(a.method===t1.NT.TEXT_DOCUMENT_CODE_ACTION){let e=performance.now();if(t8.includes(r))return d.then(t=>{let n=(0,eQ.nO)(e,t);i&&i(n,t1.Un.CODEACTION,t1.NT.TEXT_DOCUMENT_CODE_ACTION)}).catch(()=>{}),d}}}}),(0,s.A)(this,"sendDidSaveNotification",()=>{let{fileName:e,language:t,modelUri:n}=this.props;if(this.didSaveCallCount>3||"csharp"!==t){clearTimeout(this.didSaveTimeout),this.didSaveTimeout=null,this.didSaveCallCount=1;return}let i=`${n}/${(0,e2.WP)(e,t)}`;this.lspClient.languageClient.sendNotification("textDocument/didSave",{textDocument:{uri:i},text:this.editor.getValue()}),this.didSaveTimeout=setTimeout(this.sendDidSaveNotification,2e3*this.didSaveCallCount),this.didSaveCallCount+=1})}componentDidUpdate(e){if(!this.editor)return;let{enableAutoComplete:t,language:n}=this.props,{language:i,enableAutoComplete:r}=e;t||(this.thenables=this.thenables.then(this.stopLspClient)),t&&!r&&n===i&&(this.thenables=this.thenables.then(this.createLSPClient))}componentWillUnmount(){this.didSaveTimeout&&clearTimeout(this.didSaveTimeout),this.thenables.then(this.stopLspClient),this.disposables.forEach(e=>e.dispose())}loadLspClient(){return n.e(8935).then(n.bind(n,146770))}getLSPClientConfig(){let{userId:e,lspEndpoint:t,lspBaseUrl:n,modelUri:i,language:r,syntax:o,onCompletionReceive:a,isReadonlyEditable:s,fileName:l,dbSchema:d}=this.props;return{userId:e,lspBaseUrl:n,lspEndpoint:t,modelUri:i,language:o||r,selectedLanguage:r,isReadonlyEditable:s,fileName:l,dbSchema:d,proxyInitialize:this.proxyLspInitialize,proxySendRequest:a?this.proxyLspSendRequest:null,onLspError:this.onLspError,onLspClose:this.onLspClose,onLspConnect:this.onLspConnect,onLspDisconnect:this.onLspDisconnect,onConnect:this.onWSConnect,onMessage:this.onWSMessage,onClose:this.onWSClose,onError:this.onWSError,onLspLog:this.onWSLog}}render(){let t=this.props,{enableAutoComplete:n,lspBaseUrl:i,lspEndpoint:r,onCompletionReceive:o,onLspWebsocketChange:a}=t,s=(0,t2.A)(t,t3);return l.createElement(e,(0,t0.A)({},s,{editorDidMount:this.editorDidMount,cleanUpLsp:this.stopLspClient}))}},(0,s.A)(t,"displayName",`withLsp(${(0,eQ.Mn)(e)})`),(0,s.A)(t,"defaultProps",{editorDidMount:eX(),enableAutoComplete:!1,lspBaseUrl:"hrc.suggest.hackerrank.com",lspEndpoint:"",onCompletionReceive:null,modelUri:"file:///workspace",syntax:"",dbSchema:"",onLspWebsocketChange:eX()}),t},t7=n(736040),t9=n(576702);let ne=Object.freeze({[t1.AS.LOADING]:{Icon:t7.LoadingIcon,className:"loading"},[t1.AS.READY]:{Icon:t7.CheckCircleIcon,className:"ready"},[t1.AS.ERROR]:{Icon:t7.CrossCircleIcon,className:"error"},[t1.AS.DISABLED]:{Icon:t7.AlertTriangleIcon,className:"disabled"},[t1.AS.NOT_SUPPORTED]:{Icon:t7.AlertTriangleIcon,className:"alert"}});function nt(e){let{status:t,language:n,showAutocompleteStatus:i,tooltipPosition:r,t:o}=e,a={height:"1em",width:"1em"},s=ne[t],d=o(`autocomplete.${t}`,{language:n}),c=o(`autocomplete.${t}_tooltip`,{language:n});return l.createElement("span",{className:"autocomplete-status","data-lsp-state":t,"aria-atomic":"true",role:"status"},i?l.createElement(t9.m_,{content:c,align:r,id:"autocomplete-tooltip"},l.createElement("i",{className:`autocomplete-status--${s.className}`},l.createElement(s.Icon,(0,t0.A)({},a,{"aria-label":`${s.className} icon`,role:"button",tabIndex:0,"aria-describedby":"autocomplete-tooltip"})))):null,l.createElement("span",{className:`autocomplete-status__text${i?` autocomplete-status__text--${s.className}`:""}`},d),!i&&l.createElement(t9.m_,{content:c,align:r,id:"autocomplete-tooltip"},l.createElement(t7.InfoIcon,(0,t0.A)({},a,{tabIndex:0,"aria-label":"Info icon",role:"button","aria-describedby":"autocomplete-tooltip"}))))}nt.defaultProps={status:t1.AS.NOT_SUPPORTED,t:eQ.i8,showAutocompleteStatus:!1,tooltipPosition:"bottom"};var nn=n(212880),ni={"net.d.ts":`
declare module 'node:net' {
    export * from 'net';
}

declare module 'net' {
    import * as stream from 'node:stream';
    import EventEmitter = require('node:events');
    import * as dns from 'node:dns';

    type LookupFunction = (
        hostname: string,
        options: dns.LookupOneOptions,
        callback: (err: NodeJS.ErrnoException | null, address: string, family: number) => void,
    ) => void;

    interface AddressInfo {
        address: string;
        family: string;
        port: number;
    }

    interface SocketConstructorOpts {
        fd?: number;
        allowHalfOpen?: boolean;
        readable?: boolean;
        writable?: boolean;
    }

    interface OnReadOpts {
        buffer: Uint8Array | (() => Uint8Array);
        /**
         * This function is called for every chunk of incoming data.
         * Two arguments are passed to it: the number of bytes written to buffer and a reference to buffer.
         * Return false from this function to implicitly pause() the socket.
         */
        callback(bytesWritten: number, buf: Uint8Array): boolean;
    }

    interface ConnectOpts {
        /**
         * If specified, incoming data is stored in a single buffer and passed to the supplied callback when data arrives on the socket.
         * Note: this will cause the streaming functionality to not provide any data, however events like 'error', 'end', and 'close' will
         * still be emitted as normal and methods like pause() and resume() will also behave as expected.
         */
        onread?: OnReadOpts;
    }

    interface TcpSocketConnectOpts extends ConnectOpts {
        port: number;
        host?: string;
        localAddress?: string;
        localPort?: number;
        hints?: number;
        family?: number;
        lookup?: LookupFunction;
    }

    interface IpcSocketConnectOpts extends ConnectOpts {
        path: string;
    }

    type SocketConnectOpts = TcpSocketConnectOpts | IpcSocketConnectOpts;

    class Socket extends stream.Duplex {
        constructor(options?: SocketConstructorOpts);

        // Extended base methods
        write(buffer: Uint8Array | string, cb?: (err?: Error) => void): boolean;
        write(str: Uint8Array | string, encoding?: BufferEncoding, cb?: (err?: Error) => void): boolean;

        connect(options: SocketConnectOpts, connectionListener?: () => void): this;
        connect(port: number, host: string, connectionListener?: () => void): this;
        connect(port: number, connectionListener?: () => void): this;
        connect(path: string, connectionListener?: () => void): this;

        setEncoding(encoding?: BufferEncoding): this;
        pause(): this;
        resume(): this;
        setTimeout(timeout: number, callback?: () => void): this;
        setNoDelay(noDelay?: boolean): this;
        setKeepAlive(enable?: boolean, initialDelay?: number): this;
        address(): AddressInfo | {};
        unref(): this;
        ref(): this;

        /** @deprecated since v14.6.0 - Use \`writableLength\` instead. */
        readonly bufferSize: number;
        readonly bytesRead: number;
        readonly bytesWritten: number;
        readonly connecting: boolean;
        readonly destroyed: boolean;
        readonly localAddress: string;
        readonly localPort: number;
        readonly remoteAddress?: string;
        readonly remoteFamily?: string;
        readonly remotePort?: number;

        // Extended base methods
        end(cb?: () => void): void;
        end(buffer: Uint8Array | string, cb?: () => void): void;
        end(str: Uint8Array | string, encoding?: BufferEncoding, cb?: () => void): void;

        /**
         * events.EventEmitter
         *   1. close
         *   2. connect
         *   3. data
         *   4. drain
         *   5. end
         *   6. error
         *   7. lookup
         *   8. timeout
         */
        addListener(event: string, listener: (...args: any[]) => void): this;
        addListener(event: "close", listener: (had_error: boolean) => void): this;
        addListener(event: "connect", listener: () => void): this;
        addListener(event: "data", listener: (data: Buffer) => void): this;
        addListener(event: "drain", listener: () => void): this;
        addListener(event: "end", listener: () => void): this;
        addListener(event: "error", listener: (err: Error) => void): this;
        addListener(event: "lookup", listener: (err: Error, address: string, family: string | number, host: string) => void): this;
        addListener(event: "timeout", listener: () => void): this;

        emit(event: string | symbol, ...args: any[]): boolean;
        emit(event: "close", had_error: boolean): boolean;
        emit(event: "connect"): boolean;
        emit(event: "data", data: Buffer): boolean;
        emit(event: "drain"): boolean;
        emit(event: "end"): boolean;
        emit(event: "error", err: Error): boolean;
        emit(event: "lookup", err: Error, address: string, family: string | number, host: string): boolean;
        emit(event: "timeout"): boolean;

        on(event: string, listener: (...args: any[]) => void): this;
        on(event: "close", listener: (had_error: boolean) => void): this;
        on(event: "connect", listener: () => void): this;
        on(event: "data", listener: (data: Buffer) => void): this;
        on(event: "drain", listener: () => void): this;
        on(event: "end", listener: () => void): this;
        on(event: "error", listener: (err: Error) => void): this;
        on(event: "lookup", listener: (err: Error, address: string, family: string | number, host: string) => void): this;
        on(event: "timeout", listener: () => void): this;

        once(event: string, listener: (...args: any[]) => void): this;
        once(event: "close", listener: (had_error: boolean) => void): this;
        once(event: "connect", listener: () => void): this;
        once(event: "data", listener: (data: Buffer) => void): this;
        once(event: "drain", listener: () => void): this;
        once(event: "end", listener: () => void): this;
        once(event: "error", listener: (err: Error) => void): this;
        once(event: "lookup", listener: (err: Error, address: string, family: string | number, host: string) => void): this;
        once(event: "timeout", listener: () => void): this;

        prependListener(event: string, listener: (...args: any[]) => void): this;
        prependListener(event: "close", listener: (had_error: boolean) => void): this;
        prependListener(event: "connect", listener: () => void): this;
        prependListener(event: "data", listener: (data: Buffer) => void): this;
        prependListener(event: "drain", listener: () => void): this;
        prependListener(event: "end", listener: () => void): this;
        prependListener(event: "error", listener: (err: Error) => void): this;
        prependListener(event: "lookup", listener: (err: Error, address: string, family: string | number, host: string) => void): this;
        prependListener(event: "timeout", listener: () => void): this;

        prependOnceListener(event: string, listener: (...args: any[]) => void): this;
        prependOnceListener(event: "close", listener: (had_error: boolean) => void): this;
        prependOnceListener(event: "connect", listener: () => void): this;
        prependOnceListener(event: "data", listener: (data: Buffer) => void): this;
        prependOnceListener(event: "drain", listener: () => void): this;
        prependOnceListener(event: "end", listener: () => void): this;
        prependOnceListener(event: "error", listener: (err: Error) => void): this;
        prependOnceListener(event: "lookup", listener: (err: Error, address: string, family: string | number, host: string) => void): this;
        prependOnceListener(event: "timeout", listener: () => void): this;
    }

    interface ListenOptions {
        port?: number;
        host?: string;
        backlog?: number;
        path?: string;
        exclusive?: boolean;
        readableAll?: boolean;
        writableAll?: boolean;
        /**
         * @default false
         */
        ipv6Only?: boolean;
    }

    interface ServerOpts {
        /**
         * Indicates whether half-opened TCP connections are allowed. __Default:__ \`false\`.
         */
        allowHalfOpen?: boolean;

        /**
         * Indicates whether the socket should be paused on incoming connections. __Default:__ \`false\`.
         */
        pauseOnConnect?: boolean;
    }

    // https://github.com/nodejs/node/blob/master/lib/net.js
    class Server extends EventEmitter {
        constructor(connectionListener?: (socket: Socket) => void);
        constructor(options?: ServerOpts, connectionListener?: (socket: Socket) => void);

        listen(port?: number, hostname?: string, backlog?: number, listeningListener?: () => void): this;
        listen(port?: number, hostname?: string, listeningListener?: () => void): this;
        listen(port?: number, backlog?: number, listeningListener?: () => void): this;
        listen(port?: number, listeningListener?: () => void): this;
        listen(path: string, backlog?: number, listeningListener?: () => void): this;
        listen(path: string, listeningListener?: () => void): this;
        listen(options: ListenOptions, listeningListener?: () => void): this;
        listen(handle: any, backlog?: number, listeningListener?: () => void): this;
        listen(handle: any, listeningListener?: () => void): this;
        close(callback?: (err?: Error) => void): this;
        address(): AddressInfo | string | null;
        getConnections(cb: (error: Error | null, count: number) => void): void;
        ref(): this;
        unref(): this;
        maxConnections: number;
        connections: number;
        listening: boolean;

        /**
         * events.EventEmitter
         *   1. close
         *   2. connection
         *   3. error
         *   4. listening
         */
        addListener(event: string, listener: (...args: any[]) => void): this;
        addListener(event: "close", listener: () => void): this;
        addListener(event: "connection", listener: (socket: Socket) => void): this;
        addListener(event: "error", listener: (err: Error) => void): this;
        addListener(event: "listening", listener: () => void): this;

        emit(event: string | symbol, ...args: any[]): boolean;
        emit(event: "close"): boolean;
        emit(event: "connection", socket: Socket): boolean;
        emit(event: "error", err: Error): boolean;
        emit(event: "listening"): boolean;

        on(event: string, listener: (...args: any[]) => void): this;
        on(event: "close", listener: () => void): this;
        on(event: "connection", listener: (socket: Socket) => void): this;
        on(event: "error", listener: (err: Error) => void): this;
        on(event: "listening", listener: () => void): this;

        once(event: string, listener: (...args: any[]) => void): this;
        once(event: "close", listener: () => void): this;
        once(event: "connection", listener: (socket: Socket) => void): this;
        once(event: "error", listener: (err: Error) => void): this;
        once(event: "listening", listener: () => void): this;

        prependListener(event: string, listener: (...args: any[]) => void): this;
        prependListener(event: "close", listener: () => void): this;
        prependListener(event: "connection", listener: (socket: Socket) => void): this;
        prependListener(event: "error", listener: (err: Error) => void): this;
        prependListener(event: "listening", listener: () => void): this;

        prependOnceListener(event: string, listener: (...args: any[]) => void): this;
        prependOnceListener(event: "close", listener: () => void): this;
        prependOnceListener(event: "connection", listener: (socket: Socket) => void): this;
        prependOnceListener(event: "error", listener: (err: Error) => void): this;
        prependOnceListener(event: "listening", listener: () => void): this;
    }

    interface TcpNetConnectOpts extends TcpSocketConnectOpts, SocketConstructorOpts {
        timeout?: number;
    }

    interface IpcNetConnectOpts extends IpcSocketConnectOpts, SocketConstructorOpts {
        timeout?: number;
    }

    type NetConnectOpts = TcpNetConnectOpts | IpcNetConnectOpts;

    function createServer(connectionListener?: (socket: Socket) => void): Server;
    function createServer(options?: ServerOpts, connectionListener?: (socket: Socket) => void): Server;
    function connect(options: NetConnectOpts, connectionListener?: () => void): Socket;
    function connect(port: number, host?: string, connectionListener?: () => void): Socket;
    function connect(path: string, connectionListener?: () => void): Socket;
    function createConnection(options: NetConnectOpts, connectionListener?: () => void): Socket;
    function createConnection(port: number, host?: string, connectionListener?: () => void): Socket;
    function createConnection(path: string, connectionListener?: () => void): Socket;
    function isIP(input: string): number;
    function isIPv4(input: string): boolean;
    function isIPv6(input: string): boolean;
}`,"process.d.ts":`
declare module 'node:process' {
    export = process;
}

declare module 'process' {
    import * as tty from 'node:tty';

    global {
        var process: NodeJS.Process;

        namespace NodeJS {
            // this namespace merge is here because these are specifically used
            // as the type for process.stdin, process.stdout, and process.stderr.
            // they can't live in tty.d.ts because we need to disambiguate the imported name.
            interface ReadStream extends tty.ReadStream {}
            interface WriteStream extends tty.WriteStream {}

            interface MemoryUsage {
                rss: number;
                heapTotal: number;
                heapUsed: number;
                external: number;
                arrayBuffers: number;
            }

            interface CpuUsage {
                user: number;
                system: number;
            }

            interface ProcessRelease {
                name: string;
                sourceUrl?: string;
                headersUrl?: string;
                libUrl?: string;
                lts?: string;
            }

            interface ProcessVersions extends Dict<string> {
                http_parser: string;
                node: string;
                v8: string;
                ares: string;
                uv: string;
                zlib: string;
                modules: string;
                openssl: string;
            }

            type Platform = 'aix'
                | 'android'
                | 'darwin'
                | 'freebsd'
                | 'linux'
                | 'openbsd'
                | 'sunos'
                | 'win32'
                | 'cygwin'
                | 'netbsd';

            type Signals =
                "SIGABRT" | "SIGALRM" | "SIGBUS" | "SIGCHLD" | "SIGCONT" | "SIGFPE" | "SIGHUP" | "SIGILL" | "SIGINT" | "SIGIO" |
                "SIGIOT" | "SIGKILL" | "SIGPIPE" | "SIGPOLL" | "SIGPROF" | "SIGPWR" | "SIGQUIT" | "SIGSEGV" | "SIGSTKFLT" |
                "SIGSTOP" | "SIGSYS" | "SIGTERM" | "SIGTRAP" | "SIGTSTP" | "SIGTTIN" | "SIGTTOU" | "SIGUNUSED" | "SIGURG" |
                "SIGUSR1" | "SIGUSR2" | "SIGVTALRM" | "SIGWINCH" | "SIGXCPU" | "SIGXFSZ" | "SIGBREAK" | "SIGLOST" | "SIGINFO";

            type MultipleResolveType = 'resolve' | 'reject';

            type BeforeExitListener = (code: number) => void;
            type DisconnectListener = () => void;
            type ExitListener = (code: number) => void;
            type RejectionHandledListener = (promise: Promise<any>) => void;
            type UncaughtExceptionListener = (error: Error) => void;
            type UnhandledRejectionListener = (reason: {} | null | undefined, promise: Promise<any>) => void;
            type WarningListener = (warning: Error) => void;
            type MessageListener = (message: any, sendHandle: any) => void;
            type SignalsListener = (signal: Signals) => void;
            type NewListenerListener = (type: string | symbol, listener: (...args: any[]) => void) => void;
            type RemoveListenerListener = (type: string | symbol, listener: (...args: any[]) => void) => void;
            type MultipleResolveListener = (type: MultipleResolveType, promise: Promise<any>, value: any) => void;

            interface Socket extends ReadWriteStream {
                isTTY?: true;
            }

            // Alias for compatibility
            interface ProcessEnv extends Dict<string> {}

            interface HRTime {
                (time?: [number, number]): [number, number];
                bigint(): bigint;
            }

            interface ProcessReport {
                /**
                 * Directory where the report is written.
                 * working directory of the Node.js process.
                 * @default '' indicating that reports are written to the current
                 */
                directory: string;

                /**
                 * Filename where the report is written.
                 * The default value is the empty string.
                 * @default '' the output filename will be comprised of a timestamp,
                 * PID, and sequence number.
                 */
                filename: string;

                /**
                 * Returns a JSON-formatted diagnostic report for the running process.
                 * The report's JavaScript stack trace is taken from err, if present.
                 */
                getReport(err?: Error): string;

                /**
                 * If true, a diagnostic report is generated on fatal errors,
                 * such as out of memory errors or failed C++ assertions.
                 * @default false
                 */
                reportOnFatalError: boolean;

                /**
                 * If true, a diagnostic report is generated when the process
                 * receives the signal specified by process.report.signal.
                 * @defaul false
                 */
                reportOnSignal: boolean;

                /**
                 * If true, a diagnostic report is generated on uncaught exception.
                 * @default false
                 */
                reportOnUncaughtException: boolean;

                /**
                 * The signal used to trigger the creation of a diagnostic report.
                 * @default 'SIGUSR2'
                 */
                signal: Signals;

                /**
                 * Writes a diagnostic report to a file. If filename is not provided, the default filename
                 * includes the date, time, PID, and a sequence number.
                 * The report's JavaScript stack trace is taken from err, if present.
                 *
                 * @param fileName Name of the file where the report is written.
                 * This should be a relative path, that will be appended to the directory specified in
                 * \`process.report.directory\`, or the current working directory of the Node.js process,
                 * if unspecified.
                 * @param error A custom error used for reporting the JavaScript stack.
                 * @return Filename of the generated report.
                 */
                writeReport(fileName?: string): string;
                writeReport(error?: Error): string;
                writeReport(fileName?: string, err?: Error): string;
            }

            interface ResourceUsage {
                fsRead: number;
                fsWrite: number;
                involuntaryContextSwitches: number;
                ipcReceived: number;
                ipcSent: number;
                majorPageFault: number;
                maxRSS: number;
                minorPageFault: number;
                sharedMemorySize: number;
                signalsCount: number;
                swappedOut: number;
                systemCPUTime: number;
                unsharedDataSize: number;
                unsharedStackSize: number;
                userCPUTime: number;
                voluntaryContextSwitches: number;
            }

            interface Process extends EventEmitter {
                /**
                 * Can also be a tty.WriteStream, not typed due to limitations.
                 */
                stdout: WriteStream & {
                    fd: 1;
                };
                /**
                 * Can also be a tty.WriteStream, not typed due to limitations.
                 */
                stderr: WriteStream & {
                    fd: 2;
                };
                stdin: ReadStream & {
                    fd: 0;
                };
                openStdin(): Socket;
                argv: string[];
                argv0: string;
                execArgv: string[];
                execPath: string;
                abort(): never;
                chdir(directory: string): void;
                cwd(): string;
                debugPort: number;
                emitWarning(warning: string | Error, name?: string, ctor?: Function): void;
                env: ProcessEnv;
                exit(code?: number): never;
                exitCode?: number;
                getgid(): number;
                setgid(id: number | string): void;
                getuid(): number;
                setuid(id: number | string): void;
                geteuid(): number;
                seteuid(id: number | string): void;
                getegid(): number;
                setegid(id: number | string): void;
                getgroups(): number[];
                setgroups(groups: ReadonlyArray<string | number>): void;
                setUncaughtExceptionCaptureCallback(cb: ((err: Error) => void) | null): void;
                hasUncaughtExceptionCaptureCallback(): boolean;
                version: string;
                versions: ProcessVersions;
                config: {
                    target_defaults: {
                        cflags: any[];
                        default_configuration: string;
                        defines: string[];
                        include_dirs: string[];
                        libraries: string[];
                    };
                    variables: {
                        clang: number;
                        host_arch: string;
                        node_install_npm: boolean;
                        node_install_waf: boolean;
                        node_prefix: string;
                        node_shared_openssl: boolean;
                        node_shared_v8: boolean;
                        node_shared_zlib: boolean;
                        node_use_dtrace: boolean;
                        node_use_etw: boolean;
                        node_use_openssl: boolean;
                        target_arch: string;
                        v8_no_strict_aliasing: number;
                        v8_use_snapshot: boolean;
                        visibility: string;
                    };
                };
                kill(pid: number, signal?: string | number): true;
                pid: number;
                ppid: number;
                title: string;
                arch: string;
                platform: Platform;
                /** @deprecated since v14.0.0 - use \`require.main\` instead. */
                mainModule?: Module;
                memoryUsage(): MemoryUsage;
                cpuUsage(previousValue?: CpuUsage): CpuUsage;
                nextTick(callback: Function, ...args: any[]): void;
                release: ProcessRelease;
                features: {
                    inspector: boolean;
                    debug: boolean;
                    uv: boolean;
                    ipv6: boolean;
                    tls_alpn: boolean;
                    tls_sni: boolean;
                    tls_ocsp: boolean;
                    tls: boolean;
                };
                /**
                 * @deprecated since v14.0.0 - Calling process.umask() with no argument causes
                 * the process-wide umask to be written twice. This introduces a race condition between threads,
                 * and is a potential security vulnerability. There is no safe, cross-platform alternative API.
                 */
                umask(): number;
                /**
                 * Can only be set if not in worker thread.
                 */
                umask(mask: string | number): number;
                uptime(): number;
                hrtime: HRTime;
                domain: Domain;

                // Worker
                send?(message: any, sendHandle?: any, options?: { swallowErrors?: boolean}, callback?: (error: Error | null) => void): boolean;
                disconnect(): void;
                connected: boolean;

                /**
                 * The \`process.allowedNodeEnvironmentFlags\` property is a special,
                 * read-only \`Set\` of flags allowable within the [\`NODE_OPTIONS\`][]
                 * environment variable.
                 */
                allowedNodeEnvironmentFlags: ReadonlySet<string>;

                /**
                 * Only available with \`--experimental - report\`
                 */
                report?: ProcessReport;

                resourceUsage(): ResourceUsage;

                traceDeprecation: boolean;

                /* EventEmitter */
                addListener(event: "beforeExit", listener: BeforeExitListener): this;
                addListener(event: "disconnect", listener: DisconnectListener): this;
                addListener(event: "exit", listener: ExitListener): this;
                addListener(event: "rejectionHandled", listener: RejectionHandledListener): this;
                addListener(event: "uncaughtException", listener: UncaughtExceptionListener): this;
                addListener(event: "uncaughtExceptionMonitor", listener: UncaughtExceptionListener): this;
                addListener(event: "unhandledRejection", listener: UnhandledRejectionListener): this;
                addListener(event: "warning", listener: WarningListener): this;
                addListener(event: "message", listener: MessageListener): this;
                addListener(event: Signals, listener: SignalsListener): this;
                addListener(event: "newListener", listener: NewListenerListener): this;
                addListener(event: "removeListener", listener: RemoveListenerListener): this;
                addListener(event: "multipleResolves", listener: MultipleResolveListener): this;

                emit(event: "beforeExit", code: number): boolean;
                emit(event: "disconnect"): boolean;
                emit(event: "exit", code: number): boolean;
                emit(event: "rejectionHandled", promise: Promise<any>): boolean;
                emit(event: "uncaughtException", error: Error): boolean;
                emit(event: "uncaughtExceptionMonitor", error: Error): boolean;
                emit(event: "unhandledRejection", reason: any, promise: Promise<any>): boolean;
                emit(event: "warning", warning: Error): boolean;
                emit(event: "message", message: any, sendHandle: any): this;
                emit(event: Signals, signal: Signals): boolean;
                emit(event: "newListener", eventName: string | symbol, listener: (...args: any[]) => void): this;
                emit(event: "removeListener", eventName: string, listener: (...args: any[]) => void): this;
                emit(event: "multipleResolves", listener: MultipleResolveListener): this;

                on(event: "beforeExit", listener: BeforeExitListener): this;
                on(event: "disconnect", listener: DisconnectListener): this;
                on(event: "exit", listener: ExitListener): this;
                on(event: "rejectionHandled", listener: RejectionHandledListener): this;
                on(event: "uncaughtException", listener: UncaughtExceptionListener): this;
                on(event: "uncaughtExceptionMonitor", listener: UncaughtExceptionListener): this;
                on(event: "unhandledRejection", listener: UnhandledRejectionListener): this;
                on(event: "warning", listener: WarningListener): this;
                on(event: "message", listener: MessageListener): this;
                on(event: Signals, listener: SignalsListener): this;
                on(event: "newListener", listener: NewListenerListener): this;
                on(event: "removeListener", listener: RemoveListenerListener): this;
                on(event: "multipleResolves", listener: MultipleResolveListener): this;
                on(event: string | symbol, listener: (...args: any[]) => void): this;

                once(event: "beforeExit", listener: BeforeExitListener): this;
                once(event: "disconnect", listener: DisconnectListener): this;
                once(event: "exit", listener: ExitListener): this;
                once(event: "rejectionHandled", listener: RejectionHandledListener): this;
                once(event: "uncaughtException", listener: UncaughtExceptionListener): this;
                once(event: "uncaughtExceptionMonitor", listener: UncaughtExceptionListener): this;
                once(event: "unhandledRejection", listener: UnhandledRejectionListener): this;
                once(event: "warning", listener: WarningListener): this;
                once(event: "message", listener: MessageListener): this;
                once(event: Signals, listener: SignalsListener): this;
                once(event: "newListener", listener: NewListenerListener): this;
                once(event: "removeListener", listener: RemoveListenerListener): this;
                once(event: "multipleResolves", listener: MultipleResolveListener): this;

                prependListener(event: "beforeExit", listener: BeforeExitListener): this;
                prependListener(event: "disconnect", listener: DisconnectListener): this;
                prependListener(event: "exit", listener: ExitListener): this;
                prependListener(event: "rejectionHandled", listener: RejectionHandledListener): this;
                prependListener(event: "uncaughtException", listener: UncaughtExceptionListener): this;
                prependListener(event: "uncaughtExceptionMonitor", listener: UncaughtExceptionListener): this;
                prependListener(event: "unhandledRejection", listener: UnhandledRejectionListener): this;
                prependListener(event: "warning", listener: WarningListener): this;
                prependListener(event: "message", listener: MessageListener): this;
                prependListener(event: Signals, listener: SignalsListener): this;
                prependListener(event: "newListener", listener: NewListenerListener): this;
                prependListener(event: "removeListener", listener: RemoveListenerListener): this;
                prependListener(event: "multipleResolves", listener: MultipleResolveListener): this;

                prependOnceListener(event: "beforeExit", listener: BeforeExitListener): this;
                prependOnceListener(event: "disconnect", listener: DisconnectListener): this;
                prependOnceListener(event: "exit", listener: ExitListener): this;
                prependOnceListener(event: "rejectionHandled", listener: RejectionHandledListener): this;
                prependOnceListener(event: "uncaughtException", listener: UncaughtExceptionListener): this;
                prependOnceListener(event: "uncaughtExceptionMonitor", listener: UncaughtExceptionListener): this;
                prependOnceListener(event: "unhandledRejection", listener: UnhandledRejectionListener): this;
                prependOnceListener(event: "warning", listener: WarningListener): this;
                prependOnceListener(event: "message", listener: MessageListener): this;
                prependOnceListener(event: Signals, listener: SignalsListener): this;
                prependOnceListener(event: "newListener", listener: NewListenerListener): this;
                prependOnceListener(event: "removeListener", listener: RemoveListenerListener): this;
                prependOnceListener(event: "multipleResolves", listener: MultipleResolveListener): this;

                listeners(event: "beforeExit"): BeforeExitListener[];
                listeners(event: "disconnect"): DisconnectListener[];
                listeners(event: "exit"): ExitListener[];
                listeners(event: "rejectionHandled"): RejectionHandledListener[];
                listeners(event: "uncaughtException"): UncaughtExceptionListener[];
                listeners(event: "uncaughtExceptionMonitor"): UncaughtExceptionListener[];
                listeners(event: "unhandledRejection"): UnhandledRejectionListener[];
                listeners(event: "warning"): WarningListener[];
                listeners(event: "message"): MessageListener[];
                listeners(event: Signals): SignalsListener[];
                listeners(event: "newListener"): NewListenerListener[];
                listeners(event: "removeListener"): RemoveListenerListener[];
                listeners(event: "multipleResolves"): MultipleResolveListener[];
            }

            interface Global {
                process: Process;
            }
        }
    }

    export = process;
}`,"tty.d.ts":`
declare module 'node:tty' {
    export * from 'tty';
}

declare module 'tty' {
    import * as net from 'node:net';

    function isatty(fd: number): boolean;
    class ReadStream extends net.Socket {
        constructor(fd: number, options?: net.SocketConstructorOpts);
        isRaw: boolean;
        setRawMode(mode: boolean): this;
        isTTY: boolean;
    }
    /**
     * -1 - to the left from cursor
     *  0 - the entire line
     *  1 - to the right from cursor
     */
    type Direction = -1 | 0 | 1;
    class WriteStream extends net.Socket {
        constructor(fd: number);
        addListener(event: string, listener: (...args: any[]) => void): this;
        addListener(event: "resize", listener: () => void): this;

        emit(event: string | symbol, ...args: any[]): boolean;
        emit(event: "resize"): boolean;

        on(event: string, listener: (...args: any[]) => void): this;
        on(event: "resize", listener: () => void): this;

        once(event: string, listener: (...args: any[]) => void): this;
        once(event: "resize", listener: () => void): this;

        prependListener(event: string, listener: (...args: any[]) => void): this;
        prependListener(event: "resize", listener: () => void): this;

        prependOnceListener(event: string, listener: (...args: any[]) => void): this;
        prependOnceListener(event: "resize", listener: () => void): this;

        /**
         * Clears the current line of this WriteStream in a direction identified by \`dir\`.
         */
        clearLine(dir: Direction, callback?: () => void): boolean;
        /**
         * Clears this \`WriteStream\` from the current cursor down.
         */
        clearScreenDown(callback?: () => void): boolean;
        /**
         * Moves this WriteStream's cursor to the specified position.
         */
        cursorTo(x: number, y?: number, callback?: () => void): boolean;
        cursorTo(x: number, callback: () => void): boolean;
        /**
         * Moves this WriteStream's cursor relative to its current position.
         */
        moveCursor(dx: number, dy: number, callback?: () => void): boolean;
        /**
         * @default \`process.env\`
         */
        getColorDepth(env?: {}): number;
        hasColors(depth?: number): boolean;
        hasColors(env?: {}): boolean;
        hasColors(depth: number, env?: {}): boolean;
        getWindowSize(): [number, number];
        columns: number;
        rows: number;
        isTTY: boolean;
    }
}`,"fs.d.ts":`declare module "fs" {
    import * as stream from "stream";
    import * as events from "events";
    import { URL } from "url";

    /**
     * Valid types for path values in "fs".
     */
    type PathLike = string | Buffer | URL;

    type NoParamCallback = (err: NodeJS.ErrnoException | null) => void;

    interface StatsBase<T> {
        isFile(): boolean;
        isDirectory(): boolean;
        isBlockDevice(): boolean;
        isCharacterDevice(): boolean;
        isSymbolicLink(): boolean;
        isFIFO(): boolean;
        isSocket(): boolean;

        dev: T;
        ino: T;
        mode: T;
        nlink: T;
        uid: T;
        gid: T;
        rdev: T;
        size: T;
        blksize: T;
        blocks: T;
        atimeMs: T;
        mtimeMs: T;
        ctimeMs: T;
        birthtimeMs: T;
        atime: Date;
        mtime: Date;
        ctime: Date;
        birthtime: Date;
    }

    interface Stats extends StatsBase<number> {
    }

    class Stats {
    }

    class Dirent {
        isFile(): boolean;
        isDirectory(): boolean;
        isBlockDevice(): boolean;
        isCharacterDevice(): boolean;
        isSymbolicLink(): boolean;
        isFIFO(): boolean;
        isSocket(): boolean;
        name: string;
    }

    /**
     * A class representing a directory stream.
     */
    class Dir {
        readonly path: string;

        /**
         * Asynchronously iterates over the directory via 'readdir(3)' until all entries have been read.
         */
        [Symbol.asyncIterator](): AsyncIterableIterator<Dirent>;

        /**
         * Asynchronously close the directory's underlying resource handle.
         * Subsequent reads will result in errors.
         */
        close(): Promise<void>;
        close(cb: NoParamCallback): void;

        /**
         * Synchronously close the directory's underlying resource handle.
         * Subsequent reads will result in errors.
         */
        closeSync(): void;

        /**
         * Asynchronously read the next directory entry via 'readdir(3)' as an 'Dirent'.
         * After the read is completed, a value is returned that will be resolved with an 'Dirent', or 'null' if there are no more directory entries to read.
         * Directory entries returned by this function are in no particular order as provided by the operating system's underlying directory mechanisms.
         */
        read(): Promise<Dirent | null>;
        read(cb: (err: NodeJS.ErrnoException | null, dirEnt: Dirent | null) => void): void;

        /**
         * Synchronously read the next directory entry via 'readdir(3)' as a 'Dirent'.
         * If there are no more directory entries to read, null will be returned.
         * Directory entries returned by this function are in no particular order as provided by the operating system's underlying directory mechanisms.
         */
        readSync(): Dirent;
    }

    interface FSWatcher extends events.EventEmitter {
        close(): void;

        /**
         * events.EventEmitter
         *   1. change
         *   2. error
         */
        addListener(event: string, listener: (...args: any[]) => void): this;
        addListener(event: "change", listener: (eventType: string, filename: string | Buffer) => void): this;
        addListener(event: "error", listener: (error: Error) => void): this;
        addListener(event: "close", listener: () => void): this;

        on(event: string, listener: (...args: any[]) => void): this;
        on(event: "change", listener: (eventType: string, filename: string | Buffer) => void): this;
        on(event: "error", listener: (error: Error) => void): this;
        on(event: "close", listener: () => void): this;

        once(event: string, listener: (...args: any[]) => void): this;
        once(event: "change", listener: (eventType: string, filename: string | Buffer) => void): this;
        once(event: "error", listener: (error: Error) => void): this;
        once(event: "close", listener: () => void): this;

        prependListener(event: string, listener: (...args: any[]) => void): this;
        prependListener(event: "change", listener: (eventType: string, filename: string | Buffer) => void): this;
        prependListener(event: "error", listener: (error: Error) => void): this;
        prependListener(event: "close", listener: () => void): this;

        prependOnceListener(event: string, listener: (...args: any[]) => void): this;
        prependOnceListener(event: "change", listener: (eventType: string, filename: string | Buffer) => void): this;
        prependOnceListener(event: "error", listener: (error: Error) => void): this;
        prependOnceListener(event: "close", listener: () => void): this;
    }

    class ReadStream extends stream.Readable {
        close(): void;
        bytesRead: number;
        path: string | Buffer;
        pending: boolean;

        /**
         * events.EventEmitter
         *   1. open
         *   2. close
         *   3. ready
         */
        addListener(event: "close", listener: () => void): this;
        addListener(event: "data", listener: (chunk: Buffer | string) => void): this;
        addListener(event: "end", listener: () => void): this;
        addListener(event: "error", listener: (err: Error) => void): this;
        addListener(event: "open", listener: (fd: number) => void): this;
        addListener(event: "pause", listener: () => void): this;
        addListener(event: "readable", listener: () => void): this;
        addListener(event: "ready", listener: () => void): this;
        addListener(event: "resume", listener: () => void): this;
        addListener(event: string | symbol, listener: (...args: any[]) => void): this;

        on(event: "close", listener: () => void): this;
        on(event: "data", listener: (chunk: Buffer | string) => void): this;
        on(event: "end", listener: () => void): this;
        on(event: "error", listener: (err: Error) => void): this;
        on(event: "open", listener: (fd: number) => void): this;
        on(event: "pause", listener: () => void): this;
        on(event: "readable", listener: () => void): this;
        on(event: "ready", listener: () => void): this;
        on(event: "resume", listener: () => void): this;
        on(event: string | symbol, listener: (...args: any[]) => void): this;

        once(event: "close", listener: () => void): this;
        once(event: "data", listener: (chunk: Buffer | string) => void): this;
        once(event: "end", listener: () => void): this;
        once(event: "error", listener: (err: Error) => void): this;
        once(event: "open", listener: (fd: number) => void): this;
        once(event: "pause", listener: () => void): this;
        once(event: "readable", listener: () => void): this;
        once(event: "ready", listener: () => void): this;
        once(event: "resume", listener: () => void): this;
        once(event: string | symbol, listener: (...args: any[]) => void): this;

        prependListener(event: "close", listener: () => void): this;
        prependListener(event: "data", listener: (chunk: Buffer | string) => void): this;
        prependListener(event: "end", listener: () => void): this;
        prependListener(event: "error", listener: (err: Error) => void): this;
        prependListener(event: "open", listener: (fd: number) => void): this;
        prependListener(event: "pause", listener: () => void): this;
        prependListener(event: "readable", listener: () => void): this;
        prependListener(event: "ready", listener: () => void): this;
        prependListener(event: "resume", listener: () => void): this;
        prependListener(event: string | symbol, listener: (...args: any[]) => void): this;

        prependOnceListener(event: "close", listener: () => void): this;
        prependOnceListener(event: "data", listener: (chunk: Buffer | string) => void): this;
        prependOnceListener(event: "end", listener: () => void): this;
        prependOnceListener(event: "error", listener: (err: Error) => void): this;
        prependOnceListener(event: "open", listener: (fd: number) => void): this;
        prependOnceListener(event: "pause", listener: () => void): this;
        prependOnceListener(event: "readable", listener: () => void): this;
        prependOnceListener(event: "ready", listener: () => void): this;
        prependOnceListener(event: "resume", listener: () => void): this;
        prependOnceListener(event: string | symbol, listener: (...args: any[]) => void): this;
    }

    class WriteStream extends stream.Writable {
        close(): void;
        bytesWritten: number;
        path: string | Buffer;
        pending: boolean;

        /**
         * events.EventEmitter
         *   1. open
         *   2. close
         *   3. ready
         */
        addListener(event: "close", listener: () => void): this;
        addListener(event: "drain", listener: () => void): this;
        addListener(event: "error", listener: (err: Error) => void): this;
        addListener(event: "finish", listener: () => void): this;
        addListener(event: "open", listener: (fd: number) => void): this;
        addListener(event: "pipe", listener: (src: stream.Readable) => void): this;
        addListener(event: "ready", listener: () => void): this;
        addListener(event: "unpipe", listener: (src: stream.Readable) => void): this;
        addListener(event: string | symbol, listener: (...args: any[]) => void): this;

        on(event: "close", listener: () => void): this;
        on(event: "drain", listener: () => void): this;
        on(event: "error", listener: (err: Error) => void): this;
        on(event: "finish", listener: () => void): this;
        on(event: "open", listener: (fd: number) => void): this;
        on(event: "pipe", listener: (src: stream.Readable) => void): this;
        on(event: "ready", listener: () => void): this;
        on(event: "unpipe", listener: (src: stream.Readable) => void): this;
        on(event: string | symbol, listener: (...args: any[]) => void): this;

        once(event: "close", listener: () => void): this;
        once(event: "drain", listener: () => void): this;
        once(event: "error", listener: (err: Error) => void): this;
        once(event: "finish", listener: () => void): this;
        once(event: "open", listener: (fd: number) => void): this;
        once(event: "pipe", listener: (src: stream.Readable) => void): this;
        once(event: "ready", listener: () => void): this;
        once(event: "unpipe", listener: (src: stream.Readable) => void): this;
        once(event: string | symbol, listener: (...args: any[]) => void): this;

        prependListener(event: "close", listener: () => void): this;
        prependListener(event: "drain", listener: () => void): this;
        prependListener(event: "error", listener: (err: Error) => void): this;
        prependListener(event: "finish", listener: () => void): this;
        prependListener(event: "open", listener: (fd: number) => void): this;
        prependListener(event: "pipe", listener: (src: stream.Readable) => void): this;
        prependListener(event: "ready", listener: () => void): this;
        prependListener(event: "unpipe", listener: (src: stream.Readable) => void): this;
        prependListener(event: string | symbol, listener: (...args: any[]) => void): this;

        prependOnceListener(event: "close", listener: () => void): this;
        prependOnceListener(event: "drain", listener: () => void): this;
        prependOnceListener(event: "error", listener: (err: Error) => void): this;
        prependOnceListener(event: "finish", listener: () => void): this;
        prependOnceListener(event: "open", listener: (fd: number) => void): this;
        prependOnceListener(event: "pipe", listener: (src: stream.Readable) => void): this;
        prependOnceListener(event: "ready", listener: () => void): this;
        prependOnceListener(event: "unpipe", listener: (src: stream.Readable) => void): this;
        prependOnceListener(event: string | symbol, listener: (...args: any[]) => void): this;
    }

    /**
     * Asynchronous rename(2) - Change the name or location of a file or directory.
     * @param oldPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * @param newPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function rename(oldPath: PathLike, newPath: PathLike, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace rename {
        /**
         * Asynchronous rename(2) - Change the name or location of a file or directory.
         * @param oldPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         * @param newPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         */
        function __promisify__(oldPath: PathLike, newPath: PathLike): Promise<void>;
    }

    /**
     * Synchronous rename(2) - Change the name or location of a file or directory.
     * @param oldPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * @param newPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function renameSync(oldPath: PathLike, newPath: PathLike): void;

    /**
     * Asynchronous truncate(2) - Truncate a file to a specified length.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param len If not specified, defaults to '0'.
     */
    function truncate(path: PathLike, len: number | undefined | null, callback: NoParamCallback): void;

    /**
     * Asynchronous truncate(2) - Truncate a file to a specified length.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function truncate(path: PathLike, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace truncate {
        /**
         * Asynchronous truncate(2) - Truncate a file to a specified length.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param len If not specified, defaults to '0'.
         */
        function __promisify__(path: PathLike, len?: number | null): Promise<void>;
    }

    /**
     * Synchronous truncate(2) - Truncate a file to a specified length.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param len If not specified, defaults to '0'.
     */
    function truncateSync(path: PathLike, len?: number | null): void;

    /**
     * Asynchronous ftruncate(2) - Truncate a file to a specified length.
     * @param fd A file descriptor.
     * @param len If not specified, defaults to '0'.
     */
    function ftruncate(fd: number, len: number | undefined | null, callback: NoParamCallback): void;

    /**
     * Asynchronous ftruncate(2) - Truncate a file to a specified length.
     * @param fd A file descriptor.
     */
    function ftruncate(fd: number, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace ftruncate {
        /**
         * Asynchronous ftruncate(2) - Truncate a file to a specified length.
         * @param fd A file descriptor.
         * @param len If not specified, defaults to '0'.
         */
        function __promisify__(fd: number, len?: number | null): Promise<void>;
    }

    /**
     * Synchronous ftruncate(2) - Truncate a file to a specified length.
     * @param fd A file descriptor.
     * @param len If not specified, defaults to '0'.
     */
    function ftruncateSync(fd: number, len?: number | null): void;

    /**
     * Asynchronous chown(2) - Change ownership of a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function chown(path: PathLike, uid: number, gid: number, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace chown {
        /**
         * Asynchronous chown(2) - Change ownership of a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function __promisify__(path: PathLike, uid: number, gid: number): Promise<void>;
    }

    /**
     * Synchronous chown(2) - Change ownership of a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function chownSync(path: PathLike, uid: number, gid: number): void;

    /**
     * Asynchronous fchown(2) - Change ownership of a file.
     * @param fd A file descriptor.
     */
    function fchown(fd: number, uid: number, gid: number, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace fchown {
        /**
         * Asynchronous fchown(2) - Change ownership of a file.
         * @param fd A file descriptor.
         */
        function __promisify__(fd: number, uid: number, gid: number): Promise<void>;
    }

    /**
     * Synchronous fchown(2) - Change ownership of a file.
     * @param fd A file descriptor.
     */
    function fchownSync(fd: number, uid: number, gid: number): void;

    /**
     * Asynchronous lchown(2) - Change ownership of a file. Does not dereference symbolic links.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function lchown(path: PathLike, uid: number, gid: number, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace lchown {
        /**
         * Asynchronous lchown(2) - Change ownership of a file. Does not dereference symbolic links.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function __promisify__(path: PathLike, uid: number, gid: number): Promise<void>;
    }

    /**
     * Synchronous lchown(2) - Change ownership of a file. Does not dereference symbolic links.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function lchownSync(path: PathLike, uid: number, gid: number): void;

    /**
     * Asynchronous chmod(2) - Change permissions of a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
     */
    function chmod(path: PathLike, mode: string | number, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace chmod {
        /**
         * Asynchronous chmod(2) - Change permissions of a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
         */
        function __promisify__(path: PathLike, mode: string | number): Promise<void>;
    }

    /**
     * Synchronous chmod(2) - Change permissions of a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
     */
    function chmodSync(path: PathLike, mode: string | number): void;

    /**
     * Asynchronous fchmod(2) - Change permissions of a file.
     * @param fd A file descriptor.
     * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
     */
    function fchmod(fd: number, mode: string | number, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace fchmod {
        /**
         * Asynchronous fchmod(2) - Change permissions of a file.
         * @param fd A file descriptor.
         * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
         */
        function __promisify__(fd: number, mode: string | number): Promise<void>;
    }

    /**
     * Synchronous fchmod(2) - Change permissions of a file.
     * @param fd A file descriptor.
     * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
     */
    function fchmodSync(fd: number, mode: string | number): void;

    /**
     * Asynchronous lchmod(2) - Change permissions of a file. Does not dereference symbolic links.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
     */
    function lchmod(path: PathLike, mode: string | number, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace lchmod {
        /**
         * Asynchronous lchmod(2) - Change permissions of a file. Does not dereference symbolic links.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
         */
        function __promisify__(path: PathLike, mode: string | number): Promise<void>;
    }

    /**
     * Synchronous lchmod(2) - Change permissions of a file. Does not dereference symbolic links.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
     */
    function lchmodSync(path: PathLike, mode: string | number): void;

    /**
     * Asynchronous stat(2) - Get file status.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function stat(path: PathLike, callback: (err: NodeJS.ErrnoException | null, stats: Stats) => void): void;
    function stat(path: PathLike, options: StatOptions & { bigint?: false } | undefined, callback: (err: NodeJS.ErrnoException | null, stats: Stats) => void): void;
    function stat(path: PathLike, options: StatOptions & { bigint: true }, callback: (err: NodeJS.ErrnoException | null, stats: BigIntStats) => void): void;
    function stat(path: PathLike, options: StatOptions | undefined, callback: (err: NodeJS.ErrnoException | null, stats: Stats | BigIntStats) => void): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace stat {
        /**
         * Asynchronous stat(2) - Get file status.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function __promisify__(path: PathLike, options?: StatOptions & { bigint?: false }): Promise<Stats>;
        function __promisify__(path: PathLike, options: StatOptions & { bigint: true }): Promise<BigIntStats>;
        function __promisify__(path: PathLike, options?: StatOptions): Promise<Stats | BigIntStats>;
    }

    /**
     * Synchronous stat(2) - Get file status.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function statSync(path: PathLike, options?: StatOptions & { bigint?: false }): Stats;
    function statSync(path: PathLike, options: StatOptions & { bigint: true }): BigIntStats;
    function statSync(path: PathLike, options?: StatOptions): Stats | BigIntStats;

    /**
     * Asynchronous fstat(2) - Get file status.
     * @param fd A file descriptor.
     */
    function fstat(fd: number, callback: (err: NodeJS.ErrnoException | null, stats: Stats) => void): void;
    function fstat(fd: number, options: StatOptions & { bigint?: false } | undefined, callback: (err: NodeJS.ErrnoException | null, stats: Stats) => void): void;
    function fstat(fd: number, options: StatOptions & { bigint: true }, callback: (err: NodeJS.ErrnoException | null, stats: BigIntStats) => void): void;
    function fstat(fd: number, options: StatOptions | undefined, callback: (err: NodeJS.ErrnoException | null, stats: Stats | BigIntStats) => void): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace fstat {
        /**
         * Asynchronous fstat(2) - Get file status.
         * @param fd A file descriptor.
         */
        function __promisify__(fd: number, options?: StatOptions & { bigint?: false }): Promise<Stats>;
        function __promisify__(fd: number, options: StatOptions & { bigint: true }): Promise<BigIntStats>;
        function __promisify__(fd: number, options?: StatOptions): Promise<Stats | BigIntStats>;
    }

    /**
     * Synchronous fstat(2) - Get file status.
     * @param fd A file descriptor.
     */
    function fstatSync(fd: number, options?: StatOptions & { bigint?: false }): Stats;
    function fstatSync(fd: number, options: StatOptions & { bigint: true }): BigIntStats;
    function fstatSync(fd: number, options?: StatOptions): Stats | BigIntStats;

    /**
     * Asynchronous lstat(2) - Get file status. Does not dereference symbolic links.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function lstat(path: PathLike, callback: (err: NodeJS.ErrnoException | null, stats: Stats) => void): void;
    function lstat(path: PathLike, options: StatOptions & { bigint?: false } | undefined, callback: (err: NodeJS.ErrnoException | null, stats: Stats) => void): void;
    function lstat(path: PathLike, options: StatOptions & { bigint: true }, callback: (err: NodeJS.ErrnoException | null, stats: BigIntStats) => void): void;
    function lstat(path: PathLike, options: StatOptions | undefined, callback: (err: NodeJS.ErrnoException | null, stats: Stats | BigIntStats) => void): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace lstat {
        /**
         * Asynchronous lstat(2) - Get file status. Does not dereference symbolic links.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function __promisify__(path: PathLike, options?: StatOptions & { bigint?: false }): Promise<Stats>;
        function __promisify__(path: PathLike, options: StatOptions & { bigint: true }): Promise<BigIntStats>;
        function __promisify__(path: PathLike, options?: StatOptions): Promise<Stats | BigIntStats>;
    }

    /**
     * Synchronous lstat(2) - Get file status. Does not dereference symbolic links.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function lstatSync(path: PathLike, options?: StatOptions & { bigint?: false }): Stats;
    function lstatSync(path: PathLike, options: StatOptions & { bigint: true }): BigIntStats;
    function lstatSync(path: PathLike, options?: StatOptions): Stats | BigIntStats;

    /**
     * Asynchronous link(2) - Create a new link (also known as a hard link) to an existing file.
     * @param existingPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param newPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function link(existingPath: PathLike, newPath: PathLike, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace link {
        /**
         * Asynchronous link(2) - Create a new link (also known as a hard link) to an existing file.
         * @param existingPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param newPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function __promisify__(existingPath: PathLike, newPath: PathLike): Promise<void>;
    }

    /**
     * Synchronous link(2) - Create a new link (also known as a hard link) to an existing file.
     * @param existingPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param newPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function linkSync(existingPath: PathLike, newPath: PathLike): void;

    /**
     * Asynchronous symlink(2) - Create a new symbolic link to an existing file.
     * @param target A path to an existing file. If a URL is provided, it must use the 'file:' protocol.
     * @param path A path to the new symlink. If a URL is provided, it must use the 'file:' protocol.
     * @param type May be set to ''dir'', ''file'', or ''junction'' (default is ''file'') and is only available on Windows (ignored on other platforms).
     * When using ''junction'', the 'target' argument will automatically be normalized to an absolute path.
     */
    function symlink(target: PathLike, path: PathLike, type: symlink.Type | undefined | null, callback: NoParamCallback): void;

    /**
     * Asynchronous symlink(2) - Create a new symbolic link to an existing file.
     * @param target A path to an existing file. If a URL is provided, it must use the 'file:' protocol.
     * @param path A path to the new symlink. If a URL is provided, it must use the 'file:' protocol.
     */
    function symlink(target: PathLike, path: PathLike, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace symlink {
        /**
         * Asynchronous symlink(2) - Create a new symbolic link to an existing file.
         * @param target A path to an existing file. If a URL is provided, it must use the 'file:' protocol.
         * @param path A path to the new symlink. If a URL is provided, it must use the 'file:' protocol.
         * @param type May be set to ''dir'', ''file'', or ''junction'' (default is ''file'') and is only available on Windows (ignored on other platforms).
         * When using ''junction'', the 'target' argument will automatically be normalized to an absolute path.
         */
        function __promisify__(target: PathLike, path: PathLike, type?: string | null): Promise<void>;

        type Type = "dir" | "file" | "junction";
    }

    /**
     * Synchronous symlink(2) - Create a new symbolic link to an existing file.
     * @param target A path to an existing file. If a URL is provided, it must use the 'file:' protocol.
     * @param path A path to the new symlink. If a URL is provided, it must use the 'file:' protocol.
     * @param type May be set to ''dir'', ''file'', or ''junction'' (default is ''file'') and is only available on Windows (ignored on other platforms).
     * When using ''junction'', the 'target' argument will automatically be normalized to an absolute path.
     */
    function symlinkSync(target: PathLike, path: PathLike, type?: symlink.Type | null): void;

    /**
     * Asynchronous readlink(2) - read value of a symbolic link.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readlink(
        path: PathLike,
        options: { encoding?: BufferEncoding | null } | BufferEncoding | undefined | null,
        callback: (err: NodeJS.ErrnoException | null, linkString: string) => void
    ): void;

    /**
     * Asynchronous readlink(2) - read value of a symbolic link.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readlink(path: PathLike, options: { encoding: "buffer" } | "buffer", callback: (err: NodeJS.ErrnoException | null, linkString: Buffer) => void): void;

    /**
     * Asynchronous readlink(2) - read value of a symbolic link.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readlink(path: PathLike, options: { encoding?: string | null } | string | undefined | null, callback: (err: NodeJS.ErrnoException | null, linkString: string | Buffer) => void): void;

    /**
     * Asynchronous readlink(2) - read value of a symbolic link.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function readlink(path: PathLike, callback: (err: NodeJS.ErrnoException | null, linkString: string) => void): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace readlink {
        /**
         * Asynchronous readlink(2) - read value of a symbolic link.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(path: PathLike, options?: { encoding?: BufferEncoding | null } | BufferEncoding | null): Promise<string>;

        /**
         * Asynchronous readlink(2) - read value of a symbolic link.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(path: PathLike, options: { encoding: "buffer" } | "buffer"): Promise<Buffer>;

        /**
         * Asynchronous readlink(2) - read value of a symbolic link.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(path: PathLike, options?: { encoding?: string | null } | string | null): Promise<string | Buffer>;
    }

    /**
     * Synchronous readlink(2) - read value of a symbolic link.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readlinkSync(path: PathLike, options?: { encoding?: BufferEncoding | null } | BufferEncoding | null): string;

    /**
     * Synchronous readlink(2) - read value of a symbolic link.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readlinkSync(path: PathLike, options: { encoding: "buffer" } | "buffer"): Buffer;

    /**
     * Synchronous readlink(2) - read value of a symbolic link.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readlinkSync(path: PathLike, options?: { encoding?: string | null } | string | null): string | Buffer;

    /**
     * Asynchronous realpath(3) - return the canonicalized absolute pathname.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function realpath(
        path: PathLike,
        options: { encoding?: BufferEncoding | null } | BufferEncoding | undefined | null,
        callback: (err: NodeJS.ErrnoException | null, resolvedPath: string) => void
    ): void;

    /**
     * Asynchronous realpath(3) - return the canonicalized absolute pathname.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function realpath(path: PathLike, options: { encoding: "buffer" } | "buffer", callback: (err: NodeJS.ErrnoException | null, resolvedPath: Buffer) => void): void;

    /**
     * Asynchronous realpath(3) - return the canonicalized absolute pathname.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function realpath(path: PathLike, options: { encoding?: string | null } | string | undefined | null, callback: (err: NodeJS.ErrnoException | null, resolvedPath: string | Buffer) => void): void;

    /**
     * Asynchronous realpath(3) - return the canonicalized absolute pathname.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function realpath(path: PathLike, callback: (err: NodeJS.ErrnoException | null, resolvedPath: string) => void): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace realpath {
        /**
         * Asynchronous realpath(3) - return the canonicalized absolute pathname.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(path: PathLike, options?: { encoding?: BufferEncoding | null } | BufferEncoding | null): Promise<string>;

        /**
         * Asynchronous realpath(3) - return the canonicalized absolute pathname.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(path: PathLike, options: { encoding: "buffer" } | "buffer"): Promise<Buffer>;

        /**
         * Asynchronous realpath(3) - return the canonicalized absolute pathname.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(path: PathLike, options?: { encoding?: string | null } | string | null): Promise<string | Buffer>;

        function native(
            path: PathLike,
            options: { encoding?: BufferEncoding | null } | BufferEncoding | undefined | null,
            callback: (err: NodeJS.ErrnoException | null, resolvedPath: string) => void
        ): void;
        function native(path: PathLike, options: { encoding: "buffer" } | "buffer", callback: (err: NodeJS.ErrnoException | null, resolvedPath: Buffer) => void): void;
        function native(path: PathLike, options: { encoding?: string | null } | string | undefined | null, callback: (err: NodeJS.ErrnoException | null, resolvedPath: string | Buffer) => void): void;
        function native(path: PathLike, callback: (err: NodeJS.ErrnoException | null, resolvedPath: string) => void): void;
    }

    /**
     * Synchronous realpath(3) - return the canonicalized absolute pathname.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function realpathSync(path: PathLike, options?: { encoding?: BufferEncoding | null } | BufferEncoding | null): string;

    /**
     * Synchronous realpath(3) - return the canonicalized absolute pathname.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function realpathSync(path: PathLike, options: { encoding: "buffer" } | "buffer"): Buffer;

    /**
     * Synchronous realpath(3) - return the canonicalized absolute pathname.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function realpathSync(path: PathLike, options?: { encoding?: string | null } | string | null): string | Buffer;

    namespace realpathSync {
        function native(path: PathLike, options?: { encoding?: BufferEncoding | null } | BufferEncoding | null): string;
        function native(path: PathLike, options: { encoding: "buffer" } | "buffer"): Buffer;
        function native(path: PathLike, options?: { encoding?: string | null } | string | null): string | Buffer;
    }

    /**
     * Asynchronous unlink(2) - delete a name and possibly the file it refers to.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function unlink(path: PathLike, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace unlink {
        /**
         * Asynchronous unlink(2) - delete a name and possibly the file it refers to.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function __promisify__(path: PathLike): Promise<void>;
    }

    /**
     * Synchronous unlink(2) - delete a name and possibly the file it refers to.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function unlinkSync(path: PathLike): void;

    interface RmDirOptions {
        /**
         * If an 'EBUSY', 'EMFILE', 'ENFILE', 'ENOTEMPTY', or
         * 'EPERM' error is encountered, Node.js will retry the operation with a linear
         * backoff wait of 'retryDelay' ms longer on each try. This option represents the
         * number of retries. This option is ignored if the 'recursive' option is not
         * 'true'.
         * @default 0
         */
        maxRetries?: number;
        /**
         * If 'true', perform a recursive directory removal. In
         * recursive mode, errors are not reported if 'path' does not exist, and
         * operations are retried on failure.
         * @experimental
         * @default false
         */
        recursive?: boolean;
        /**
         * The amount of time in milliseconds to wait between retries.
         * This option is ignored if the 'recursive' option is not 'true'.
         * @default 100
         */
        retryDelay?: number;
    }

    /**
     * Asynchronous rmdir(2) - delete a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function rmdir(path: PathLike, callback: NoParamCallback): void;
    function rmdir(path: PathLike, options: RmDirOptions, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace rmdir {
        /**
         * Asynchronous rmdir(2) - delete a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function __promisify__(path: PathLike, options?: RmDirOptions): Promise<void>;
    }

    /**
     * Synchronous rmdir(2) - delete a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function rmdirSync(path: PathLike, options?: RmDirOptions): void;

    interface MakeDirectoryOptions {
        /**
         * Indicates whether parent folders should be created.
         * If a folder was created, the path to the first created folder will be returned.
         * @default false
         */
        recursive?: boolean;
        /**
         * A file mode. If a string is passed, it is parsed as an octal integer. If not specified
         * @default 0o777
         */
        mode?: number | string;
    }

    /**
     * Asynchronous mkdir(2) - create a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
     * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
     */
    function mkdir(path: PathLike, options: MakeDirectoryOptions & { recursive: true }, callback: (err: NodeJS.ErrnoException | null, path?: string) => void): void;

    /**
     * Asynchronous mkdir(2) - create a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
     * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
     */
    function mkdir(path: PathLike, options: number | string | (MakeDirectoryOptions & { recursive?: false; }) | null | undefined, callback: NoParamCallback): void;

    /**
     * Asynchronous mkdir(2) - create a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
     * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
     */
    function mkdir(path: PathLike, options: number | string | MakeDirectoryOptions | null | undefined, callback: (err: NodeJS.ErrnoException | null, path?: string) => void): void;

    /**
     * Asynchronous mkdir(2) - create a directory with a mode of '0o777'.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function mkdir(path: PathLike, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace mkdir {
        /**
         * Asynchronous mkdir(2) - create a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
         * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
         */
        function __promisify__(path: PathLike, options: MakeDirectoryOptions & { recursive: true; }): Promise<string | undefined>;

        /**
         * Asynchronous mkdir(2) - create a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
         * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
         */
        function __promisify__(path: PathLike, options?: number | string | (MakeDirectoryOptions & { recursive?: false; }) | null): Promise<void>;

        /**
         * Asynchronous mkdir(2) - create a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
         * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
         */
        function __promisify__(path: PathLike, options?: number | string | MakeDirectoryOptions | null): Promise<string | undefined>;
    }

    /**
     * Synchronous mkdir(2) - create a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
     * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
     */
    function mkdirSync(path: PathLike, options: MakeDirectoryOptions & { recursive: true; }): string | undefined;

    /**
     * Synchronous mkdir(2) - create a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
     * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
     */
    function mkdirSync(path: PathLike, options?: number | string | (MakeDirectoryOptions & { recursive?: false; }) | null): void;

    /**
     * Synchronous mkdir(2) - create a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
     * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
     */
    function mkdirSync(path: PathLike, options?: number | string | MakeDirectoryOptions | null): string | undefined;

    /**
     * Asynchronously creates a unique temporary directory.
     * Generates six random characters to be appended behind a required prefix to create a unique temporary directory.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function mkdtemp(prefix: string, options: { encoding?: BufferEncoding | null } | BufferEncoding | undefined | null, callback: (err: NodeJS.ErrnoException | null, folder: string) => void): void;

    /**
     * Asynchronously creates a unique temporary directory.
     * Generates six random characters to be appended behind a required prefix to create a unique temporary directory.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function mkdtemp(prefix: string, options: "buffer" | { encoding: "buffer" }, callback: (err: NodeJS.ErrnoException | null, folder: Buffer) => void): void;

    /**
     * Asynchronously creates a unique temporary directory.
     * Generates six random characters to be appended behind a required prefix to create a unique temporary directory.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function mkdtemp(prefix: string, options: { encoding?: string | null } | string | undefined | null, callback: (err: NodeJS.ErrnoException | null, folder: string | Buffer) => void): void;

    /**
     * Asynchronously creates a unique temporary directory.
     * Generates six random characters to be appended behind a required prefix to create a unique temporary directory.
     */
    function mkdtemp(prefix: string, callback: (err: NodeJS.ErrnoException | null, folder: string) => void): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace mkdtemp {
        /**
         * Asynchronously creates a unique temporary directory.
         * Generates six random characters to be appended behind a required prefix to create a unique temporary directory.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(prefix: string, options?: { encoding?: BufferEncoding | null } | BufferEncoding | null): Promise<string>;

        /**
         * Asynchronously creates a unique temporary directory.
         * Generates six random characters to be appended behind a required prefix to create a unique temporary directory.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(prefix: string, options: { encoding: "buffer" } | "buffer"): Promise<Buffer>;

        /**
         * Asynchronously creates a unique temporary directory.
         * Generates six random characters to be appended behind a required prefix to create a unique temporary directory.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(prefix: string, options?: { encoding?: string | null } | string | null): Promise<string | Buffer>;
    }

    /**
     * Synchronously creates a unique temporary directory.
     * Generates six random characters to be appended behind a required prefix to create a unique temporary directory.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function mkdtempSync(prefix: string, options?: { encoding?: BufferEncoding | null } | BufferEncoding | null): string;

    /**
     * Synchronously creates a unique temporary directory.
     * Generates six random characters to be appended behind a required prefix to create a unique temporary directory.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function mkdtempSync(prefix: string, options: { encoding: "buffer" } | "buffer"): Buffer;

    /**
     * Synchronously creates a unique temporary directory.
     * Generates six random characters to be appended behind a required prefix to create a unique temporary directory.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function mkdtempSync(prefix: string, options?: { encoding?: string | null } | string | null): string | Buffer;

    /**
     * Asynchronous readdir(3) - read a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readdir(
        path: PathLike,
        options: { encoding: BufferEncoding | null; withFileTypes?: false } | BufferEncoding | undefined | null,
        callback: (err: NodeJS.ErrnoException | null, files: string[]) => void,
    ): void;

    /**
     * Asynchronous readdir(3) - read a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readdir(path: PathLike, options: { encoding: "buffer"; withFileTypes?: false } | "buffer", callback: (err: NodeJS.ErrnoException | null, files: Buffer[]) => void): void;

    /**
     * Asynchronous readdir(3) - read a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readdir(
        path: PathLike,
        options: { encoding?: string | null; withFileTypes?: false } | string | undefined | null,
        callback: (err: NodeJS.ErrnoException | null, files: string[] | Buffer[]) => void,
    ): void;

    /**
     * Asynchronous readdir(3) - read a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function readdir(path: PathLike, callback: (err: NodeJS.ErrnoException | null, files: string[]) => void): void;

    /**
     * Asynchronous readdir(3) - read a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options If called with 'withFileTypes: true' the result data will be an array of Dirent.
     */
    function readdir(path: PathLike, options: { encoding?: string | null; withFileTypes: true }, callback: (err: NodeJS.ErrnoException | null, files: Dirent[]) => void): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace readdir {
        /**
         * Asynchronous readdir(3) - read a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(path: PathLike, options?: { encoding: BufferEncoding | null; withFileTypes?: false } | BufferEncoding | null): Promise<string[]>;

        /**
         * Asynchronous readdir(3) - read a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(path: PathLike, options: "buffer" | { encoding: "buffer"; withFileTypes?: false }): Promise<Buffer[]>;

        /**
         * Asynchronous readdir(3) - read a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function __promisify__(path: PathLike, options?: { encoding?: string | null; withFileTypes?: false } | string | null): Promise<string[] | Buffer[]>;

        /**
         * Asynchronous readdir(3) - read a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options If called with 'withFileTypes: true' the result data will be an array of Dirent
         */
        function __promisify__(path: PathLike, options: { encoding?: string | null; withFileTypes: true }): Promise<Dirent[]>;
    }

    /**
     * Synchronous readdir(3) - read a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readdirSync(path: PathLike, options?: { encoding: BufferEncoding | null; withFileTypes?: false } | BufferEncoding | null): string[];

    /**
     * Synchronous readdir(3) - read a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readdirSync(path: PathLike, options: { encoding: "buffer"; withFileTypes?: false } | "buffer"): Buffer[];

    /**
     * Synchronous readdir(3) - read a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
     */
    function readdirSync(path: PathLike, options?: { encoding?: string | null; withFileTypes?: false } | string | null): string[] | Buffer[];

    /**
     * Synchronous readdir(3) - read a directory.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param options If called with 'withFileTypes: true' the result data will be an array of Dirent.
     */
    function readdirSync(path: PathLike, options: { encoding?: string | null; withFileTypes: true }): Dirent[];

    /**
     * Asynchronous close(2) - close a file descriptor.
     * @param fd A file descriptor.
     */
    function close(fd: number, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace close {
        /**
         * Asynchronous close(2) - close a file descriptor.
         * @param fd A file descriptor.
         */
        function __promisify__(fd: number): Promise<void>;
    }

    /**
     * Synchronous close(2) - close a file descriptor.
     * @param fd A file descriptor.
     */
    function closeSync(fd: number): void;

    /**
     * Asynchronous open(2) - open and possibly create a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param mode A file mode. If a string is passed, it is parsed as an octal integer. If not supplied, defaults to '0o666'.
     */
    function open(path: PathLike, flags: string | number, mode: string | number | undefined | null, callback: (err: NodeJS.ErrnoException | null, fd: number) => void): void;

    /**
     * Asynchronous open(2) - open and possibly create a file. If the file is created, its mode will be '0o666'.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     */
    function open(path: PathLike, flags: string | number, callback: (err: NodeJS.ErrnoException | null, fd: number) => void): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace open {
        /**
         * Asynchronous open(2) - open and possibly create a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param mode A file mode. If a string is passed, it is parsed as an octal integer. If not supplied, defaults to '0o666'.
         */
        function __promisify__(path: PathLike, flags: string | number, mode?: string | number | null): Promise<number>;
    }

    /**
     * Synchronous open(2) - open and possibly create a file, returning a file descriptor..
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param mode A file mode. If a string is passed, it is parsed as an octal integer. If not supplied, defaults to '0o666'.
     */
    function openSync(path: PathLike, flags: string | number, mode?: string | number | null): number;

    /**
     * Asynchronously change file timestamps of the file referenced by the supplied path.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param atime The last access time. If a string is provided, it will be coerced to number.
     * @param mtime The last modified time. If a string is provided, it will be coerced to number.
     */
    function utimes(path: PathLike, atime: string | number | Date, mtime: string | number | Date, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace utimes {
        /**
         * Asynchronously change file timestamps of the file referenced by the supplied path.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param atime The last access time. If a string is provided, it will be coerced to number.
         * @param mtime The last modified time. If a string is provided, it will be coerced to number.
         */
        function __promisify__(path: PathLike, atime: string | number | Date, mtime: string | number | Date): Promise<void>;
    }

    /**
     * Synchronously change file timestamps of the file referenced by the supplied path.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * @param atime The last access time. If a string is provided, it will be coerced to number.
     * @param mtime The last modified time. If a string is provided, it will be coerced to number.
     */
    function utimesSync(path: PathLike, atime: string | number | Date, mtime: string | number | Date): void;

    /**
     * Asynchronously change file timestamps of the file referenced by the supplied file descriptor.
     * @param fd A file descriptor.
     * @param atime The last access time. If a string is provided, it will be coerced to number.
     * @param mtime The last modified time. If a string is provided, it will be coerced to number.
     */
    function futimes(fd: number, atime: string | number | Date, mtime: string | number | Date, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace futimes {
        /**
         * Asynchronously change file timestamps of the file referenced by the supplied file descriptor.
         * @param fd A file descriptor.
         * @param atime The last access time. If a string is provided, it will be coerced to number.
         * @param mtime The last modified time. If a string is provided, it will be coerced to number.
         */
        function __promisify__(fd: number, atime: string | number | Date, mtime: string | number | Date): Promise<void>;
    }

    /**
     * Synchronously change file timestamps of the file referenced by the supplied file descriptor.
     * @param fd A file descriptor.
     * @param atime The last access time. If a string is provided, it will be coerced to number.
     * @param mtime The last modified time. If a string is provided, it will be coerced to number.
     */
    function futimesSync(fd: number, atime: string | number | Date, mtime: string | number | Date): void;

    /**
     * Asynchronous fsync(2) - synchronize a file's in-core state with the underlying storage device.
     * @param fd A file descriptor.
     */
    function fsync(fd: number, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace fsync {
        /**
         * Asynchronous fsync(2) - synchronize a file's in-core state with the underlying storage device.
         * @param fd A file descriptor.
         */
        function __promisify__(fd: number): Promise<void>;
    }

    /**
     * Synchronous fsync(2) - synchronize a file's in-core state with the underlying storage device.
     * @param fd A file descriptor.
     */
    function fsyncSync(fd: number): void;

    /**
     * Asynchronously writes 'buffer' to the file referenced by the supplied file descriptor.
     * @param fd A file descriptor.
     * @param offset The part of the buffer to be written. If not supplied, defaults to '0'.
     * @param length The number of bytes to write. If not supplied, defaults to 'buffer.length - offset'.
     * @param position The offset from the beginning of the file where this data should be written. If not supplied, defaults to the current position.
     */
    function write<TBuffer extends NodeJS.ArrayBufferView>(
        fd: number,
        buffer: TBuffer,
        offset: number | undefined | null,
        length: number | undefined | null,
        position: number | undefined | null,
        callback: (err: NodeJS.ErrnoException | null, written: number, buffer: TBuffer) => void,
    ): void;

    /**
     * Asynchronously writes 'buffer' to the file referenced by the supplied file descriptor.
     * @param fd A file descriptor.
     * @param offset The part of the buffer to be written. If not supplied, defaults to '0'.
     * @param length The number of bytes to write. If not supplied, defaults to 'buffer.length - offset'.
     */
    function write<TBuffer extends NodeJS.ArrayBufferView>(
        fd: number,
        buffer: TBuffer,
        offset: number | undefined | null,
        length: number | undefined | null,
        callback: (err: NodeJS.ErrnoException | null, written: number, buffer: TBuffer) => void,
    ): void;

    /**
     * Asynchronously writes 'buffer' to the file referenced by the supplied file descriptor.
     * @param fd A file descriptor.
     * @param offset The part of the buffer to be written. If not supplied, defaults to '0'.
     */
    function write<TBuffer extends NodeJS.ArrayBufferView>(
        fd: number,
        buffer: TBuffer,
        offset: number | undefined | null,
        callback: (err: NodeJS.ErrnoException | null, written: number, buffer: TBuffer) => void
    ): void;

    /**
     * Asynchronously writes 'buffer' to the file referenced by the supplied file descriptor.
     * @param fd A file descriptor.
     */
    function write<TBuffer extends NodeJS.ArrayBufferView>(fd: number, buffer: TBuffer, callback: (err: NodeJS.ErrnoException | null, written: number, buffer: TBuffer) => void): void;

    /**
     * Asynchronously writes 'string' to the file referenced by the supplied file descriptor.
     * @param fd A file descriptor.
     * @param string A string to write. If something other than a string is supplied it will be coerced to a string.
     * @param position The offset from the beginning of the file where this data should be written. If not supplied, defaults to the current position.
     * @param encoding The expected string encoding.
     */
    function write(
        fd: number,
        string: any,
        position: number | undefined | null,
        encoding: string | undefined | null,
        callback: (err: NodeJS.ErrnoException | null, written: number, str: string) => void,
    ): void;

    /**
     * Asynchronously writes 'string' to the file referenced by the supplied file descriptor.
     * @param fd A file descriptor.
     * @param string A string to write. If something other than a string is supplied it will be coerced to a string.
     * @param position The offset from the beginning of the file where this data should be written. If not supplied, defaults to the current position.
     */
    function write(fd: number, string: any, position: number | undefined | null, callback: (err: NodeJS.ErrnoException | null, written: number, str: string) => void): void;

    /**
     * Asynchronously writes 'string' to the file referenced by the supplied file descriptor.
     * @param fd A file descriptor.
     * @param string A string to write. If something other than a string is supplied it will be coerced to a string.
     */
    function write(fd: number, string: any, callback: (err: NodeJS.ErrnoException | null, written: number, str: string) => void): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace write {
        /**
         * Asynchronously writes 'buffer' to the file referenced by the supplied file descriptor.
         * @param fd A file descriptor.
         * @param offset The part of the buffer to be written. If not supplied, defaults to '0'.
         * @param length The number of bytes to write. If not supplied, defaults to 'buffer.length - offset'.
         * @param position The offset from the beginning of the file where this data should be written. If not supplied, defaults to the current position.
         */
        function __promisify__<TBuffer extends NodeJS.ArrayBufferView>(
            fd: number,
            buffer?: TBuffer,
            offset?: number,
            length?: number,
            position?: number | null,
        ): Promise<{ bytesWritten: number, buffer: TBuffer }>;

        /**
         * Asynchronously writes 'string' to the file referenced by the supplied file descriptor.
         * @param fd A file descriptor.
         * @param string A string to write. If something other than a string is supplied it will be coerced to a string.
         * @param position The offset from the beginning of the file where this data should be written. If not supplied, defaults to the current position.
         * @param encoding The expected string encoding.
         */
        function __promisify__(fd: number, string: any, position?: number | null, encoding?: string | null): Promise<{ bytesWritten: number, buffer: string }>;
    }

    /**
     * Synchronously writes 'buffer' to the file referenced by the supplied file descriptor, returning the number of bytes written.
     * @param fd A file descriptor.
     * @param offset The part of the buffer to be written. If not supplied, defaults to '0'.
     * @param length The number of bytes to write. If not supplied, defaults to 'buffer.length - offset'.
     * @param position The offset from the beginning of the file where this data should be written. If not supplied, defaults to the current position.
     */
    function writeSync(fd: number, buffer: NodeJS.ArrayBufferView, offset?: number | null, length?: number | null, position?: number | null): number;

    /**
     * Synchronously writes 'string' to the file referenced by the supplied file descriptor, returning the number of bytes written.
     * @param fd A file descriptor.
     * @param string A string to write. If something other than a string is supplied it will be coerced to a string.
     * @param position The offset from the beginning of the file where this data should be written. If not supplied, defaults to the current position.
     * @param encoding The expected string encoding.
     */
    function writeSync(fd: number, string: any, position?: number | null, encoding?: string | null): number;

    /**
     * Asynchronously reads data from the file referenced by the supplied file descriptor.
     * @param fd A file descriptor.
     * @param buffer The buffer that the data will be written to.
     * @param offset The offset in the buffer at which to start writing.
     * @param length The number of bytes to read.
     * @param position The offset from the beginning of the file from which data should be read. If 'null', data will be read from the current position.
     */
    function read<TBuffer extends NodeJS.ArrayBufferView>(
        fd: number,
        buffer: TBuffer,
        offset: number,
        length: number,
        position: number | null,
        callback: (err: NodeJS.ErrnoException | null, bytesRead: number, buffer: TBuffer) => void,
    ): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace read {
        /**
         * @param fd A file descriptor.
         * @param buffer The buffer that the data will be written to.
         * @param offset The offset in the buffer at which to start writing.
         * @param length The number of bytes to read.
         * @param position The offset from the beginning of the file from which data should be read. If 'null', data will be read from the current position.
         */
        function __promisify__<TBuffer extends NodeJS.ArrayBufferView>(
            fd: number,
            buffer: TBuffer,
            offset: number,
            length: number,
            position: number | null
        ): Promise<{ bytesRead: number, buffer: TBuffer }>;
    }

    interface ReadSyncOptions {
        /**
         * @default 0
         */
        offset?: number;
        /**
         * @default 'length of buffer'
         */
        length?: number;
        /**
         * @default null
         */
        position?: number | null;
    }

    /**
     * Synchronously reads data from the file referenced by the supplied file descriptor, returning the number of bytes read.
     * @param fd A file descriptor.
     * @param buffer The buffer that the data will be written to.
     * @param offset The offset in the buffer at which to start writing.
     * @param length The number of bytes to read.
     * @param position The offset from the beginning of the file from which data should be read. If 'null', data will be read from the current position.
     */
    function readSync(fd: number, buffer: NodeJS.ArrayBufferView, offset: number, length: number, position: number | null): number;

    /**
     * Similar to the above 'fs.readSync' function, this version takes an optional 'options' object.
     * If no 'options' object is specified, it will default with the above values.
     */
    function readSync(fd: number, buffer: NodeJS.ArrayBufferView, opts?: ReadSyncOptions): number;

    /**
     * Asynchronously reads the entire contents of a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param options An object that may contain an optional flag.
     * If a flag is not provided, it defaults to ''r''.
     */
    function readFile(path: PathLike | number, options: { encoding?: null; flag?: string; } | undefined | null, callback: (err: NodeJS.ErrnoException | null, data: Buffer) => void): void;

    /**
     * Asynchronously reads the entire contents of a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param options Either the encoding for the result, or an object that contains the encoding and an optional flag.
     * If a flag is not provided, it defaults to ''r''.
     */
    function readFile(path: PathLike | number, options: { encoding: string; flag?: string; } | string, callback: (err: NodeJS.ErrnoException | null, data: string) => void): void;

    /**
     * Asynchronously reads the entire contents of a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param options Either the encoding for the result, or an object that contains the encoding and an optional flag.
     * If a flag is not provided, it defaults to ''r''.
     */
    function readFile(
        path: PathLike | number,
        options: { encoding?: string | null; flag?: string; } | string | undefined | null,
        callback: (err: NodeJS.ErrnoException | null, data: string | Buffer) => void,
    ): void;

    /**
     * Asynchronously reads the entire contents of a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     */
    function readFile(path: PathLike | number, callback: (err: NodeJS.ErrnoException | null, data: Buffer) => void): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace readFile {
        /**
         * Asynchronously reads the entire contents of a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
         * @param options An object that may contain an optional flag.
         * If a flag is not provided, it defaults to ''r''.
         */
        function __promisify__(path: PathLike | number, options?: { encoding?: null; flag?: string; } | null): Promise<Buffer>;

        /**
         * Asynchronously reads the entire contents of a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
         * @param options Either the encoding for the result, or an object that contains the encoding and an optional flag.
         * If a flag is not provided, it defaults to ''r''.
         */
        function __promisify__(path: PathLike | number, options: { encoding: string; flag?: string; } | string): Promise<string>;

        /**
         * Asynchronously reads the entire contents of a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
         * @param options Either the encoding for the result, or an object that contains the encoding and an optional flag.
         * If a flag is not provided, it defaults to ''r''.
         */
        function __promisify__(path: PathLike | number, options?: { encoding?: string | null; flag?: string; } | string | null): Promise<string | Buffer>;
    }

    /**
     * Synchronously reads the entire contents of a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param options An object that may contain an optional flag. If a flag is not provided, it defaults to ''r''.
     */
    function readFileSync(path: PathLike | number, options?: { encoding?: null; flag?: string; } | null): Buffer;

    /**
     * Synchronously reads the entire contents of a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param options Either the encoding for the result, or an object that contains the encoding and an optional flag.
     * If a flag is not provided, it defaults to ''r''.
     */
    function readFileSync(path: PathLike | number, options: { encoding: string; flag?: string; } | string): string;

    /**
     * Synchronously reads the entire contents of a file.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param options Either the encoding for the result, or an object that contains the encoding and an optional flag.
     * If a flag is not provided, it defaults to ''r''.
     */
    function readFileSync(path: PathLike | number, options?: { encoding?: string | null; flag?: string; } | string | null): string | Buffer;

    type WriteFileOptions = { encoding?: string | null; mode?: number | string; flag?: string; } | string | null;

    /**
     * Asynchronously writes data to a file, replacing the file if it already exists.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param data The data to write. If something other than a Buffer or Uint8Array is provided, the value is coerced to a string.
     * @param options Either the encoding for the file, or an object optionally specifying the encoding, file mode, and flag.
     * If 'encoding' is not supplied, the default of ''utf8'' is used.
     * If 'mode' is not supplied, the default of '0o666' is used.
     * If 'mode' is a string, it is parsed as an octal integer.
     * If 'flag' is not supplied, the default of ''w'' is used.
     */
    function writeFile(path: PathLike | number, data: any, options: WriteFileOptions, callback: NoParamCallback): void;

    /**
     * Asynchronously writes data to a file, replacing the file if it already exists.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param data The data to write. If something other than a Buffer or Uint8Array is provided, the value is coerced to a string.
     */
    function writeFile(path: PathLike | number, data: any, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace writeFile {
        /**
         * Asynchronously writes data to a file, replacing the file if it already exists.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
         * @param data The data to write. If something other than a Buffer or Uint8Array is provided, the value is coerced to a string.
         * @param options Either the encoding for the file, or an object optionally specifying the encoding, file mode, and flag.
         * If 'encoding' is not supplied, the default of ''utf8'' is used.
         * If 'mode' is not supplied, the default of '0o666' is used.
         * If 'mode' is a string, it is parsed as an octal integer.
         * If 'flag' is not supplied, the default of ''w'' is used.
         */
        function __promisify__(path: PathLike | number, data: any, options?: WriteFileOptions): Promise<void>;
    }

    /**
     * Synchronously writes data to a file, replacing the file if it already exists.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param data The data to write. If something other than a Buffer or Uint8Array is provided, the value is coerced to a string.
     * @param options Either the encoding for the file, or an object optionally specifying the encoding, file mode, and flag.
     * If 'encoding' is not supplied, the default of ''utf8'' is used.
     * If 'mode' is not supplied, the default of '0o666' is used.
     * If 'mode' is a string, it is parsed as an octal integer.
     * If 'flag' is not supplied, the default of ''w'' is used.
     */
    function writeFileSync(path: PathLike | number, data: any, options?: WriteFileOptions): void;

    /**
     * Asynchronously append data to a file, creating the file if it does not exist.
     * @param file A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param data The data to write. If something other than a Buffer or Uint8Array is provided, the value is coerced to a string.
     * @param options Either the encoding for the file, or an object optionally specifying the encoding, file mode, and flag.
     * If 'encoding' is not supplied, the default of ''utf8'' is used.
     * If 'mode' is not supplied, the default of '0o666' is used.
     * If 'mode' is a string, it is parsed as an octal integer.
     * If 'flag' is not supplied, the default of ''a'' is used.
     */
    function appendFile(file: PathLike | number, data: any, options: WriteFileOptions, callback: NoParamCallback): void;

    /**
     * Asynchronously append data to a file, creating the file if it does not exist.
     * @param file A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param data The data to write. If something other than a Buffer or Uint8Array is provided, the value is coerced to a string.
     */
    function appendFile(file: PathLike | number, data: any, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace appendFile {
        /**
         * Asynchronously append data to a file, creating the file if it does not exist.
         * @param file A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
         * @param data The data to write. If something other than a Buffer or Uint8Array is provided, the value is coerced to a string.
         * @param options Either the encoding for the file, or an object optionally specifying the encoding, file mode, and flag.
         * If 'encoding' is not supplied, the default of ''utf8'' is used.
         * If 'mode' is not supplied, the default of '0o666' is used.
         * If 'mode' is a string, it is parsed as an octal integer.
         * If 'flag' is not supplied, the default of ''a'' is used.
         */
        function __promisify__(file: PathLike | number, data: any, options?: WriteFileOptions): Promise<void>;
    }

    /**
     * Synchronously append data to a file, creating the file if it does not exist.
     * @param file A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * If a file descriptor is provided, the underlying file will _not_ be closed automatically.
     * @param data The data to write. If something other than a Buffer or Uint8Array is provided, the value is coerced to a string.
     * @param options Either the encoding for the file, or an object optionally specifying the encoding, file mode, and flag.
     * If 'encoding' is not supplied, the default of ''utf8'' is used.
     * If 'mode' is not supplied, the default of '0o666' is used.
     * If 'mode' is a string, it is parsed as an octal integer.
     * If 'flag' is not supplied, the default of ''a'' is used.
     */
    function appendFileSync(file: PathLike | number, data: any, options?: WriteFileOptions): void;

    /**
     * Watch for changes on 'filename'. The callback 'listener' will be called each time the file is accessed.
     */
    function watchFile(filename: PathLike, options: { persistent?: boolean; interval?: number; } | undefined, listener: (curr: Stats, prev: Stats) => void): void;

    /**
     * Watch for changes on 'filename'. The callback 'listener' will be called each time the file is accessed.
     * @param filename A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function watchFile(filename: PathLike, listener: (curr: Stats, prev: Stats) => void): void;

    /**
     * Stop watching for changes on 'filename'.
     * @param filename A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function unwatchFile(filename: PathLike, listener?: (curr: Stats, prev: Stats) => void): void;

    /**
     * Watch for changes on 'filename', where 'filename' is either a file or a directory, returning an 'FSWatcher'.
     * @param filename A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * @param options Either the encoding for the filename provided to the listener, or an object optionally specifying encoding, persistent, and recursive options.
     * If 'encoding' is not supplied, the default of ''utf8'' is used.
     * If 'persistent' is not supplied, the default of 'true' is used.
     * If 'recursive' is not supplied, the default of 'false' is used.
     */
    function watch(
        filename: PathLike,
        options: { encoding?: BufferEncoding | null, persistent?: boolean, recursive?: boolean } | BufferEncoding | undefined | null,
        listener?: (event: string, filename: string) => void,
    ): FSWatcher;

    /**
     * Watch for changes on 'filename', where 'filename' is either a file or a directory, returning an 'FSWatcher'.
     * @param filename A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * @param options Either the encoding for the filename provided to the listener, or an object optionally specifying encoding, persistent, and recursive options.
     * If 'encoding' is not supplied, the default of ''utf8'' is used.
     * If 'persistent' is not supplied, the default of 'true' is used.
     * If 'recursive' is not supplied, the default of 'false' is used.
     */
    function watch(filename: PathLike, options: { encoding: "buffer", persistent?: boolean, recursive?: boolean } | "buffer", listener?: (event: string, filename: Buffer) => void): FSWatcher;

    /**
     * Watch for changes on 'filename', where 'filename' is either a file or a directory, returning an 'FSWatcher'.
     * @param filename A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     * @param options Either the encoding for the filename provided to the listener, or an object optionally specifying encoding, persistent, and recursive options.
     * If 'encoding' is not supplied, the default of ''utf8'' is used.
     * If 'persistent' is not supplied, the default of 'true' is used.
     * If 'recursive' is not supplied, the default of 'false' is used.
     */
    function watch(
        filename: PathLike,
        options: { encoding?: string | null, persistent?: boolean, recursive?: boolean } | string | null,
        listener?: (event: string, filename: string | Buffer) => void,
    ): FSWatcher;

    /**
     * Watch for changes on 'filename', where 'filename' is either a file or a directory, returning an 'FSWatcher'.
     * @param filename A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function watch(filename: PathLike, listener?: (event: string, filename: string) => any): FSWatcher;

    /**
     * Asynchronously tests whether or not the given path exists by checking with the file system.
     * @deprecated
     * @param path A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function exists(path: PathLike, callback: (exists: boolean) => void): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace exists {
        /**
         * @param path A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         */
        function __promisify__(path: PathLike): Promise<boolean>;
    }

    /**
     * Synchronously tests whether or not the given path exists by checking with the file system.
     * @param path A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function existsSync(path: PathLike): boolean;

    namespace constants {
        // File Access Constants

        /** Constant for fs.access(). File is visible to the calling process. */
        const F_OK: number;

        /** Constant for fs.access(). File can be read by the calling process. */
        const R_OK: number;

        /** Constant for fs.access(). File can be written by the calling process. */
        const W_OK: number;

        /** Constant for fs.access(). File can be executed by the calling process. */
        const X_OK: number;

        // File Copy Constants

        /** Constant for fs.copyFile. Flag indicating the destination file should not be overwritten if it already exists. */
        const COPYFILE_EXCL: number;

        /**
         * Constant for fs.copyFile. copy operation will attempt to create a copy-on-write reflink.
         * If the underlying platform does not support copy-on-write, then a fallback copy mechanism is used.
         */
        const COPYFILE_FICLONE: number;

        /**
         * Constant for fs.copyFile. Copy operation will attempt to create a copy-on-write reflink.
         * If the underlying platform does not support copy-on-write, then the operation will fail with an error.
         */
        const COPYFILE_FICLONE_FORCE: number;

        // File Open Constants

        /** Constant for fs.open(). Flag indicating to open a file for read-only access. */
        const O_RDONLY: number;

        /** Constant for fs.open(). Flag indicating to open a file for write-only access. */
        const O_WRONLY: number;

        /** Constant for fs.open(). Flag indicating to open a file for read-write access. */
        const O_RDWR: number;

        /** Constant for fs.open(). Flag indicating to create the file if it does not already exist. */
        const O_CREAT: number;

        /** Constant for fs.open(). Flag indicating that opening a file should fail if the O_CREAT flag is set and the file already exists. */
        const O_EXCL: number;

        /**
         * Constant for fs.open(). Flag indicating that if path identifies a terminal device,
         * opening the path shall not cause that terminal to become the controlling terminal for the process
         * (if the process does not already have one).
         */
        const O_NOCTTY: number;

        /** Constant for fs.open(). Flag indicating that if the file exists and is a regular file, and the file is opened successfully for write access, its length shall be truncated to zero. */
        const O_TRUNC: number;

        /** Constant for fs.open(). Flag indicating that data will be appended to the end of the file. */
        const O_APPEND: number;

        /** Constant for fs.open(). Flag indicating that the open should fail if the path is not a directory. */
        const O_DIRECTORY: number;

        /**
         * constant for fs.open().
         * Flag indicating reading accesses to the file system will no longer result in
         * an update to the atime information associated with the file.
         * This flag is available on Linux operating systems only.
         */
        const O_NOATIME: number;

        /** Constant for fs.open(). Flag indicating that the open should fail if the path is a symbolic link. */
        const O_NOFOLLOW: number;

        /** Constant for fs.open(). Flag indicating that the file is opened for synchronous I/O. */
        const O_SYNC: number;

        /** Constant for fs.open(). Flag indicating that the file is opened for synchronous I/O with write operations waiting for data integrity. */
        const O_DSYNC: number;

        /** Constant for fs.open(). Flag indicating to open the symbolic link itself rather than the resource it is pointing to. */
        const O_SYMLINK: number;

        /** Constant for fs.open(). When set, an attempt will be made to minimize caching effects of file I/O. */
        const O_DIRECT: number;

        /** Constant for fs.open(). Flag indicating to open the file in nonblocking mode when possible. */
        const O_NONBLOCK: number;

        // File Type Constants

        /** Constant for fs.Stats mode property for determining a file's type. Bit mask used to extract the file type code. */
        const S_IFMT: number;

        /** Constant for fs.Stats mode property for determining a file's type. File type constant for a regular file. */
        const S_IFREG: number;

        /** Constant for fs.Stats mode property for determining a file's type. File type constant for a directory. */
        const S_IFDIR: number;

        /** Constant for fs.Stats mode property for determining a file's type. File type constant for a character-oriented device file. */
        const S_IFCHR: number;

        /** Constant for fs.Stats mode property for determining a file's type. File type constant for a block-oriented device file. */
        const S_IFBLK: number;

        /** Constant for fs.Stats mode property for determining a file's type. File type constant for a FIFO/pipe. */
        const S_IFIFO: number;

        /** Constant for fs.Stats mode property for determining a file's type. File type constant for a symbolic link. */
        const S_IFLNK: number;

        /** Constant for fs.Stats mode property for determining a file's type. File type constant for a socket. */
        const S_IFSOCK: number;

        // File Mode Constants

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating readable, writable and executable by owner. */
        const S_IRWXU: number;

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating readable by owner. */
        const S_IRUSR: number;

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating writable by owner. */
        const S_IWUSR: number;

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating executable by owner. */
        const S_IXUSR: number;

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating readable, writable and executable by group. */
        const S_IRWXG: number;

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating readable by group. */
        const S_IRGRP: number;

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating writable by group. */
        const S_IWGRP: number;

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating executable by group. */
        const S_IXGRP: number;

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating readable, writable and executable by others. */
        const S_IRWXO: number;

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating readable by others. */
        const S_IROTH: number;

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating writable by others. */
        const S_IWOTH: number;

        /** Constant for fs.Stats mode property for determining access permissions for a file. File mode indicating executable by others. */
        const S_IXOTH: number;

        /**
         * When set, a memory file mapping is used to access the file. This flag
         * is available on Windows operating systems only. On other operating systems,
         * this flag is ignored.
         */
        const UV_FS_O_FILEMAP: number;
    }

    /**
     * Asynchronously tests a user's permissions for the file specified by path.
     * @param path A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function access(path: PathLike, mode: number | undefined, callback: NoParamCallback): void;

    /**
     * Asynchronously tests a user's permissions for the file specified by path.
     * @param path A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function access(path: PathLike, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace access {
        /**
         * Asynchronously tests a user's permissions for the file specified by path.
         * @param path A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         */
        function __promisify__(path: PathLike, mode?: number): Promise<void>;
    }

    /**
     * Synchronously tests a user's permissions for the file specified by path.
     * @param path A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function accessSync(path: PathLike, mode?: number): void;

    /**
     * Returns a new 'ReadStream' object.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function createReadStream(path: PathLike, options?: string | {
        flags?: string;
        encoding?: string;
        fd?: number;
        mode?: number;
        autoClose?: boolean;
        /**
         * @default false
         */
        emitClose?: boolean;
        start?: number;
        end?: number;
        highWaterMark?: number;
    }): ReadStream;

    /**
     * Returns a new 'WriteStream' object.
     * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
     * URL support is _experimental_.
     */
    function createWriteStream(path: PathLike, options?: string | {
        flags?: string;
        encoding?: string;
        fd?: number;
        mode?: number;
        autoClose?: boolean;
        emitClose?: boolean;
        start?: number;
        highWaterMark?: number;
    }): WriteStream;

    /**
     * Asynchronous fdatasync(2) - synchronize a file's in-core state with storage device.
     * @param fd A file descriptor.
     */
    function fdatasync(fd: number, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace fdatasync {
        /**
         * Asynchronous fdatasync(2) - synchronize a file's in-core state with storage device.
         * @param fd A file descriptor.
         */
        function __promisify__(fd: number): Promise<void>;
    }

    /**
     * Synchronous fdatasync(2) - synchronize a file's in-core state with storage device.
     * @param fd A file descriptor.
     */
    function fdatasyncSync(fd: number): void;

    /**
     * Asynchronously copies src to dest. By default, dest is overwritten if it already exists.
     * No arguments other than a possible exception are given to the callback function.
     * Node.js makes no guarantees about the atomicity of the copy operation.
     * If an error occurs after the destination file has been opened for writing, Node.js will attempt
     * to remove the destination.
     * @param src A path to the source file.
     * @param dest A path to the destination file.
     */
    function copyFile(src: PathLike, dest: PathLike, callback: NoParamCallback): void;
    /**
     * Asynchronously copies src to dest. By default, dest is overwritten if it already exists.
     * No arguments other than a possible exception are given to the callback function.
     * Node.js makes no guarantees about the atomicity of the copy operation.
     * If an error occurs after the destination file has been opened for writing, Node.js will attempt
     * to remove the destination.
     * @param src A path to the source file.
     * @param dest A path to the destination file.
     * @param flags An integer that specifies the behavior of the copy operation. The only supported flag is fs.constants.COPYFILE_EXCL, which causes the copy operation to fail if dest already exists.
     */
    function copyFile(src: PathLike, dest: PathLike, flags: number, callback: NoParamCallback): void;

    // NOTE: This namespace provides design-time support for util.promisify. Exported members do not exist at runtime.
    namespace copyFile {
        /**
         * Asynchronously copies src to dest. By default, dest is overwritten if it already exists.
         * No arguments other than a possible exception are given to the callback function.
         * Node.js makes no guarantees about the atomicity of the copy operation.
         * If an error occurs after the destination file has been opened for writing, Node.js will attempt
         * to remove the destination.
         * @param src A path to the source file.
         * @param dest A path to the destination file.
         * @param flags An optional integer that specifies the behavior of the copy operation.
         * The only supported flag is fs.constants.COPYFILE_EXCL,
         * which causes the copy operation to fail if dest already exists.
         */
        function __promisify__(src: PathLike, dst: PathLike, flags?: number): Promise<void>;
    }

    /**
     * Synchronously copies src to dest. By default, dest is overwritten if it already exists.
     * Node.js makes no guarantees about the atomicity of the copy operation.
     * If an error occurs after the destination file has been opened for writing, Node.js will attempt
     * to remove the destination.
     * @param src A path to the source file.
     * @param dest A path to the destination file.
     * @param flags An optional integer that specifies the behavior of the copy operation.
     * The only supported flag is fs.constants.COPYFILE_EXCL, which causes the copy operation to fail if dest already exists.
     */
    function copyFileSync(src: PathLike, dest: PathLike, flags?: number): void;

    /**
     * Write an array of ArrayBufferViews to the file specified by fd using writev().
     * position is the offset from the beginning of the file where this data should be written.
     * It is unsafe to use fs.writev() multiple times on the same file without waiting for the callback. For this scenario, use fs.createWriteStream().
     * On Linux, positional writes don't work when the file is opened in append mode.
     * The kernel ignores the position argument and always appends the data to the end of the file.
     */
    function writev(
        fd: number,
        buffers: ReadonlyArray<NodeJS.ArrayBufferView>,
        cb: (err: NodeJS.ErrnoException | null, bytesWritten: number, buffers: NodeJS.ArrayBufferView[]) => void
    ): void;
    function writev(
        fd: number,
        buffers: ReadonlyArray<NodeJS.ArrayBufferView>,
        position: number,
        cb: (err: NodeJS.ErrnoException | null, bytesWritten: number, buffers: NodeJS.ArrayBufferView[]) => void
    ): void;

    interface WriteVResult {
        bytesWritten: number;
        buffers: NodeJS.ArrayBufferView[];
    }

    namespace writev {
        function __promisify__(fd: number, buffers: ReadonlyArray<NodeJS.ArrayBufferView>, position?: number): Promise<WriteVResult>;
    }

    /**
     * See 'writev'.
     */
    function writevSync(fd: number, buffers: ReadonlyArray<NodeJS.ArrayBufferView>, position?: number): number;

    function readv(
        fd: number,
        buffers: ReadonlyArray<NodeJS.ArrayBufferView>,
        cb: (err: NodeJS.ErrnoException | null, bytesRead: number, buffers: NodeJS.ArrayBufferView[]) => void
    ): void;
    function readv(
        fd: number,
        buffers: ReadonlyArray<NodeJS.ArrayBufferView>,
        position: number,
        cb: (err: NodeJS.ErrnoException | null, bytesRead: number, buffers: NodeJS.ArrayBufferView[]) => void
    ): void;

    interface ReadVResult {
        bytesRead: number;
        buffers: NodeJS.ArrayBufferView[];
    }

    namespace readv {
        function __promisify__(fd: number, buffers: ReadonlyArray<NodeJS.ArrayBufferView>, position?: number): Promise<ReadVResult>;
    }

    /**
     * See 'readv'.
     */
    function readvSync(fd: number, buffers: ReadonlyArray<NodeJS.ArrayBufferView>, position?: number): number;

    interface OpenDirOptions {
        encoding?: BufferEncoding;
        /**
         * Number of directory entries that are buffered
         * internally when reading from the directory. Higher values lead to better
         * performance but higher memory usage.
         * @default 32
         */
        bufferSize?: number;
    }

    function opendirSync(path: string, options?: OpenDirOptions): Dir;

    function opendir(path: string, cb: (err: NodeJS.ErrnoException | null, dir: Dir) => void): void;
    function opendir(path: string, options: OpenDirOptions, cb: (err: NodeJS.ErrnoException | null, dir: Dir) => void): void;

    namespace opendir {
        function __promisify__(path: string, options?: OpenDirOptions): Promise<Dir>;
    }

    namespace promises {
        interface FileHandle {
            /**
             * Gets the file descriptor for this file handle.
             */
            readonly fd: number;

            /**
             * Asynchronously append data to a file, creating the file if it does not exist. The underlying file will _not_ be closed automatically.
             * The 'FileHandle' must have been opened for appending.
             * @param data The data to write. If something other than a 'Buffer' or 'Uint8Array' is provided, the value is coerced to a string.
             * @param options Either the encoding for the file, or an object optionally specifying the encoding, file mode, and flag.
             * If 'encoding' is not supplied, the default of ''utf8'' is used.
             * If 'mode' is not supplied, the default of '0o666' is used.
             * If 'mode' is a string, it is parsed as an octal integer.
             * If 'flag' is not supplied, the default of ''a'' is used.
             */
            appendFile(data: any, options?: { encoding?: string | null, mode?: string | number, flag?: string | number } | string | null): Promise<void>;

            /**
             * Asynchronous fchown(2) - Change ownership of a file.
             */
            chown(uid: number, gid: number): Promise<void>;

            /**
             * Asynchronous fchmod(2) - Change permissions of a file.
             * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
             */
            chmod(mode: string | number): Promise<void>;

            /**
             * Asynchronous fdatasync(2) - synchronize a file's in-core state with storage device.
             */
            datasync(): Promise<void>;

            /**
             * Asynchronous fsync(2) - synchronize a file's in-core state with the underlying storage device.
             */
            sync(): Promise<void>;

            /**
             * Asynchronously reads data from the file.
             * The 'FileHandle' must have been opened for reading.
             * @param buffer The buffer that the data will be written to.
             * @param offset The offset in the buffer at which to start writing.
             * @param length The number of bytes to read.
             * @param position The offset from the beginning of the file from which data should be read. If 'null', data will be read from the current position.
             */
            read<TBuffer extends Uint8Array>(buffer: TBuffer, offset?: number | null, length?: number | null, position?: number | null): Promise<{ bytesRead: number, buffer: TBuffer }>;

            /**
             * Asynchronously reads the entire contents of a file. The underlying file will _not_ be closed automatically.
             * The 'FileHandle' must have been opened for reading.
             * @param options An object that may contain an optional flag.
             * If a flag is not provided, it defaults to ''r''.
             */
            readFile(options?: { encoding?: null, flag?: string | number } | null): Promise<Buffer>;

            /**
             * Asynchronously reads the entire contents of a file. The underlying file will _not_ be closed automatically.
             * The 'FileHandle' must have been opened for reading.
             * @param options An object that may contain an optional flag.
             * If a flag is not provided, it defaults to ''r''.
             */
            readFile(options: { encoding: BufferEncoding, flag?: string | number } | BufferEncoding): Promise<string>;

            /**
             * Asynchronously reads the entire contents of a file. The underlying file will _not_ be closed automatically.
             * The 'FileHandle' must have been opened for reading.
             * @param options An object that may contain an optional flag.
             * If a flag is not provided, it defaults to ''r''.
             */
            readFile(options?: { encoding?: string | null, flag?: string | number } | string | null): Promise<string | Buffer>;

            /**
             * Asynchronous fstat(2) - Get file status.
             */
            stat(opts?: StatOptions & { bigint?: false }): Promise<Stats>;
            stat(opts: StatOptions & { bigint: true }): Promise<BigIntStats>;
            stat(opts?: StatOptions): Promise<Stats | BigIntStats>;

            /**
             * Asynchronous ftruncate(2) - Truncate a file to a specified length.
             * @param len If not specified, defaults to '0'.
             */
            truncate(len?: number): Promise<void>;

            /**
             * Asynchronously change file timestamps of the file.
             * @param atime The last access time. If a string is provided, it will be coerced to number.
             * @param mtime The last modified time. If a string is provided, it will be coerced to number.
             */
            utimes(atime: string | number | Date, mtime: string | number | Date): Promise<void>;

            /**
             * Asynchronously writes 'buffer' to the file.
             * The 'FileHandle' must have been opened for writing.
             * @param buffer The buffer that the data will be written to.
             * @param offset The part of the buffer to be written. If not supplied, defaults to '0'.
             * @param length The number of bytes to write. If not supplied, defaults to 'buffer.length - offset'.
             * @param position The offset from the beginning of the file where this data should be written. If not supplied, defaults to the current position.
             */
            write<TBuffer extends Uint8Array>(buffer: TBuffer, offset?: number | null, length?: number | null, position?: number | null): Promise<{ bytesWritten: number, buffer: TBuffer }>;

            /**
             * Asynchronously writes 'string' to the file.
             * The 'FileHandle' must have been opened for writing.
             * It is unsafe to call 'write()' multiple times on the same file without waiting for the 'Promise'
             * to be resolved (or rejected). For this scenario, 'fs.createWriteStream' is strongly recommended.
             * @param string A string to write. If something other than a string is supplied it will be coerced to a string.
             * @param position The offset from the beginning of the file where this data should be written. If not supplied, defaults to the current position.
             * @param encoding The expected string encoding.
             */
            write(data: any, position?: number | null, encoding?: string | null): Promise<{ bytesWritten: number, buffer: string }>;

            /**
             * Asynchronously writes data to a file, replacing the file if it already exists. The underlying file will _not_ be closed automatically.
             * The 'FileHandle' must have been opened for writing.
             * It is unsafe to call 'writeFile()' multiple times on the same file without waiting for the 'Promise' to be resolved (or rejected).
             * @param data The data to write. If something other than a 'Buffer' or 'Uint8Array' is provided, the value is coerced to a string.
             * @param options Either the encoding for the file, or an object optionally specifying the encoding, file mode, and flag.
             * If 'encoding' is not supplied, the default of ''utf8'' is used.
             * If 'mode' is not supplied, the default of '0o666' is used.
             * If 'mode' is a string, it is parsed as an octal integer.
             * If 'flag' is not supplied, the default of ''w'' is used.
             */
            writeFile(data: any, options?: { encoding?: string | null, mode?: string | number, flag?: string | number } | string | null): Promise<void>;

            /**
             * See 'fs.writev' promisified version.
             */
            writev(buffers: ReadonlyArray<NodeJS.ArrayBufferView>, position?: number): Promise<WriteVResult>;

            /**
             * See 'fs.readv' promisified version.
             */
            readv(buffers: ReadonlyArray<NodeJS.ArrayBufferView>, position?: number): Promise<ReadVResult>;

            /**
             * Asynchronous close(2) - close a 'FileHandle'.
             */
            close(): Promise<void>;
        }

        /**
         * Asynchronously tests a user's permissions for the file specified by path.
         * @param path A path to a file or directory. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         */
        function access(path: PathLike, mode?: number): Promise<void>;

        /**
         * Asynchronously copies 'src' to 'dest'. By default, 'dest' is overwritten if it already exists.
         * Node.js makes no guarantees about the atomicity of the copy operation.
         * If an error occurs after the destination file has been opened for writing, Node.js will attempt
         * to remove the destination.
         * @param src A path to the source file.
         * @param dest A path to the destination file.
         * @param flags An optional integer that specifies the behavior of the copy operation. The only
         * supported flag is 'fs.constants.COPYFILE_EXCL', which causes the copy operation to fail if
         * 'dest' already exists.
         */
        function copyFile(src: PathLike, dest: PathLike, flags?: number): Promise<void>;

        /**
         * Asynchronous open(2) - open and possibly create a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param mode A file mode. If a string is passed, it is parsed as an octal integer. If not
         * supplied, defaults to '0o666'.
         */
        function open(path: PathLike, flags: string | number, mode?: string | number): Promise<FileHandle>;

        /**
         * Asynchronously reads data from the file referenced by the supplied 'FileHandle'.
         * @param handle A 'FileHandle'.
         * @param buffer The buffer that the data will be written to.
         * @param offset The offset in the buffer at which to start writing.
         * @param length The number of bytes to read.
         * @param position The offset from the beginning of the file from which data should be read. If
         * 'null', data will be read from the current position.
         */
        function read<TBuffer extends Uint8Array>(
            handle: FileHandle,
            buffer: TBuffer,
            offset?: number | null,
            length?: number | null,
            position?: number | null,
        ): Promise<{ bytesRead: number, buffer: TBuffer }>;

        /**
         * Asynchronously writes 'buffer' to the file referenced by the supplied 'FileHandle'.
         * It is unsafe to call 'fsPromises.write()' multiple times on the same file without waiting for the 'Promise'
         * to be resolved (or rejected). For this scenario, 'fs.createWriteStream' is strongly recommended.
         * @param handle A 'FileHandle'.
         * @param buffer The buffer that the data will be written to.
         * @param offset The part of the buffer to be written. If not supplied, defaults to '0'.
         * @param length The number of bytes to write. If not supplied, defaults to 'buffer.length - offset'.
         * @param position The offset from the beginning of the file where this data should be written. If not supplied, defaults to the current position.
         */
        function write<TBuffer extends Uint8Array>(
            handle: FileHandle,
            buffer: TBuffer,
            offset?: number | null,
            length?: number | null, position?: number | null): Promise<{ bytesWritten: number, buffer: TBuffer }>;

        /**
         * Asynchronously writes 'string' to the file referenced by the supplied 'FileHandle'.
         * It is unsafe to call 'fsPromises.write()' multiple times on the same file without waiting for the 'Promise'
         * to be resolved (or rejected). For this scenario, 'fs.createWriteStream' is strongly recommended.
         * @param handle A 'FileHandle'.
         * @param string A string to write. If something other than a string is supplied it will be coerced to a string.
         * @param position The offset from the beginning of the file where this data should be written. If not supplied, defaults to the current position.
         * @param encoding The expected string encoding.
         */
        function write(handle: FileHandle, string: any, position?: number | null, encoding?: string | null): Promise<{ bytesWritten: number, buffer: string }>;

        /**
         * Asynchronous rename(2) - Change the name or location of a file or directory.
         * @param oldPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         * @param newPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         */
        function rename(oldPath: PathLike, newPath: PathLike): Promise<void>;

        /**
         * Asynchronous truncate(2) - Truncate a file to a specified length.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param len If not specified, defaults to '0'.
         */
        function truncate(path: PathLike, len?: number): Promise<void>;

        /**
         * Asynchronous ftruncate(2) - Truncate a file to a specified length.
         * @param handle A 'FileHandle'.
         * @param len If not specified, defaults to '0'.
         */
        function ftruncate(handle: FileHandle, len?: number): Promise<void>;

        /**
         * Asynchronous rmdir(2) - delete a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function rmdir(path: PathLike, options?: RmDirOptions): Promise<void>;

        /**
         * Asynchronous fdatasync(2) - synchronize a file's in-core state with storage device.
         * @param handle A 'FileHandle'.
         */
        function fdatasync(handle: FileHandle): Promise<void>;

        /**
         * Asynchronous fsync(2) - synchronize a file's in-core state with the underlying storage device.
         * @param handle A 'FileHandle'.
         */
        function fsync(handle: FileHandle): Promise<void>;

        /**
         * Asynchronous mkdir(2) - create a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
         * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
         */
        function mkdir(path: PathLike, options: MakeDirectoryOptions & { recursive: true; }): Promise<string | undefined>;

        /**
         * Asynchronous mkdir(2) - create a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
         * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
         */
        function mkdir(path: PathLike, options?: number | string | (MakeDirectoryOptions & { recursive?: false; }) | null): Promise<void>;

        /**
         * Asynchronous mkdir(2) - create a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options Either the file mode, or an object optionally specifying the file mode and whether parent folders
         * should be created. If a string is passed, it is parsed as an octal integer. If not specified, defaults to '0o777'.
         */
        function mkdir(path: PathLike, options?: number | string | MakeDirectoryOptions | null): Promise<string | undefined>;

        /**
         * Asynchronous readdir(3) - read a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function readdir(path: PathLike, options?: { encoding?: BufferEncoding | null; withFileTypes?: false } | BufferEncoding | null): Promise<string[]>;

        /**
         * Asynchronous readdir(3) - read a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function readdir(path: PathLike, options: { encoding: "buffer"; withFileTypes?: false } | "buffer"): Promise<Buffer[]>;

        /**
         * Asynchronous readdir(3) - read a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function readdir(path: PathLike, options?: { encoding?: string | null; withFileTypes?: false } | string | null): Promise<string[] | Buffer[]>;

        /**
         * Asynchronous readdir(3) - read a directory.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options If called with 'withFileTypes: true' the result data will be an array of Dirent.
         */
        function readdir(path: PathLike, options: { encoding?: string | null; withFileTypes: true }): Promise<Dirent[]>;

        /**
         * Asynchronous readlink(2) - read value of a symbolic link.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function readlink(path: PathLike, options?: { encoding?: BufferEncoding | null } | BufferEncoding | null): Promise<string>;

        /**
         * Asynchronous readlink(2) - read value of a symbolic link.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function readlink(path: PathLike, options: { encoding: "buffer" } | "buffer"): Promise<Buffer>;

        /**
         * Asynchronous readlink(2) - read value of a symbolic link.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function readlink(path: PathLike, options?: { encoding?: string | null } | string | null): Promise<string | Buffer>;

        /**
         * Asynchronous symlink(2) - Create a new symbolic link to an existing file.
         * @param target A path to an existing file. If a URL is provided, it must use the 'file:' protocol.
         * @param path A path to the new symlink. If a URL is provided, it must use the 'file:' protocol.
         * @param type May be set to ''dir'', ''file'', or ''junction'' (default is ''file'') and is only available on Windows (ignored on other platforms).
         * When using ''junction'', the 'target' argument will automatically be normalized to an absolute path.
         */
        function symlink(target: PathLike, path: PathLike, type?: string | null): Promise<void>;

        /**
         * Asynchronous lstat(2) - Get file status. Does not dereference symbolic links.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function lstat(path: PathLike, opts?: StatOptions & { bigint?: false }): Promise<Stats>;
        function lstat(path: PathLike, opts: StatOptions & { bigint: true }): Promise<BigIntStats>;
        function lstat(path: PathLike, opts?: StatOptions): Promise<Stats | BigIntStats>;

        /**
         * Asynchronous stat(2) - Get file status.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function stat(path: PathLike, opts?: StatOptions & { bigint?: false }): Promise<Stats>;
        function stat(path: PathLike, opts: StatOptions & { bigint: true }): Promise<BigIntStats>;
        function stat(path: PathLike, opts?: StatOptions): Promise<Stats | BigIntStats>;

        /**
         * Asynchronous link(2) - Create a new link (also known as a hard link) to an existing file.
         * @param existingPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param newPath A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function link(existingPath: PathLike, newPath: PathLike): Promise<void>;

        /**
         * Asynchronous unlink(2) - delete a name and possibly the file it refers to.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function unlink(path: PathLike): Promise<void>;

        /**
         * Asynchronous fchmod(2) - Change permissions of a file.
         * @param handle A 'FileHandle'.
         * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
         */
        function fchmod(handle: FileHandle, mode: string | number): Promise<void>;

        /**
         * Asynchronous chmod(2) - Change permissions of a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
         */
        function chmod(path: PathLike, mode: string | number): Promise<void>;

        /**
         * Asynchronous lchmod(2) - Change permissions of a file. Does not dereference symbolic links.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param mode A file mode. If a string is passed, it is parsed as an octal integer.
         */
        function lchmod(path: PathLike, mode: string | number): Promise<void>;

        /**
         * Asynchronous lchown(2) - Change ownership of a file. Does not dereference symbolic links.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function lchown(path: PathLike, uid: number, gid: number): Promise<void>;

        /**
         * Asynchronous fchown(2) - Change ownership of a file.
         * @param handle A 'FileHandle'.
         */
        function fchown(handle: FileHandle, uid: number, gid: number): Promise<void>;

        /**
         * Asynchronous chown(2) - Change ownership of a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         */
        function chown(path: PathLike, uid: number, gid: number): Promise<void>;

        /**
         * Asynchronously change file timestamps of the file referenced by the supplied path.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param atime The last access time. If a string is provided, it will be coerced to number.
         * @param mtime The last modified time. If a string is provided, it will be coerced to number.
         */
        function utimes(path: PathLike, atime: string | number | Date, mtime: string | number | Date): Promise<void>;

        /**
         * Asynchronously change file timestamps of the file referenced by the supplied 'FileHandle'.
         * @param handle A 'FileHandle'.
         * @param atime The last access time. If a string is provided, it will be coerced to number.
         * @param mtime The last modified time. If a string is provided, it will be coerced to number.
         */
        function futimes(handle: FileHandle, atime: string | number | Date, mtime: string | number | Date): Promise<void>;

        /**
         * Asynchronous realpath(3) - return the canonicalized absolute pathname.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function realpath(path: PathLike, options?: { encoding?: BufferEncoding | null } | BufferEncoding | null): Promise<string>;

        /**
         * Asynchronous realpath(3) - return the canonicalized absolute pathname.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function realpath(path: PathLike, options: { encoding: "buffer" } | "buffer"): Promise<Buffer>;

        /**
         * Asynchronous realpath(3) - return the canonicalized absolute pathname.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function realpath(path: PathLike, options?: { encoding?: string | null } | string | null): Promise<string | Buffer>;

        /**
         * Asynchronously creates a unique temporary directory.
         * Generates six random characters to be appended behind a required 'prefix' to create a unique temporary directory.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function mkdtemp(prefix: string, options?: { encoding?: BufferEncoding | null } | BufferEncoding | null): Promise<string>;

        /**
         * Asynchronously creates a unique temporary directory.
         * Generates six random characters to be appended behind a required 'prefix' to create a unique temporary directory.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function mkdtemp(prefix: string, options: { encoding: "buffer" } | "buffer"): Promise<Buffer>;

        /**
         * Asynchronously creates a unique temporary directory.
         * Generates six random characters to be appended behind a required 'prefix' to create a unique temporary directory.
         * @param options The encoding (or an object specifying the encoding), used as the encoding of the result. If not provided, ''utf8'' is used.
         */
        function mkdtemp(prefix: string, options?: { encoding?: string | null } | string | null): Promise<string | Buffer>;

        /**
         * Asynchronously writes data to a file, replacing the file if it already exists.
         * It is unsafe to call 'fsPromises.writeFile()' multiple times on the same file without waiting for the 'Promise' to be resolved (or rejected).
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         * If a 'FileHandle' is provided, the underlying file will _not_ be closed automatically.
         * @param data The data to write. If something other than a 'Buffer' or 'Uint8Array' is provided, the value is coerced to a string.
         * @param options Either the encoding for the file, or an object optionally specifying the encoding, file mode, and flag.
         * If 'encoding' is not supplied, the default of ''utf8'' is used.
         * If 'mode' is not supplied, the default of '0o666' is used.
         * If 'mode' is a string, it is parsed as an octal integer.
         * If 'flag' is not supplied, the default of ''w'' is used.
         */
        function writeFile(path: PathLike | FileHandle, data: any, options?: { encoding?: string | null, mode?: string | number, flag?: string | number } | string | null): Promise<void>;

        /**
         * Asynchronously append data to a file, creating the file if it does not exist.
         * @param file A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * URL support is _experimental_.
         * If a 'FileHandle' is provided, the underlying file will _not_ be closed automatically.
         * @param data The data to write. If something other than a 'Buffer' or 'Uint8Array' is provided, the value is coerced to a string.
         * @param options Either the encoding for the file, or an object optionally specifying the encoding, file mode, and flag.
         * If 'encoding' is not supplied, the default of ''utf8'' is used.
         * If 'mode' is not supplied, the default of '0o666' is used.
         * If 'mode' is a string, it is parsed as an octal integer.
         * If 'flag' is not supplied, the default of ''a'' is used.
         */
        function appendFile(path: PathLike | FileHandle, data: any, options?: { encoding?: string | null, mode?: string | number, flag?: string | number } | string | null): Promise<void>;

        /**
         * Asynchronously reads the entire contents of a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * If a 'FileHandle' is provided, the underlying file will _not_ be closed automatically.
         * @param options An object that may contain an optional flag.
         * If a flag is not provided, it defaults to ''r''.
         */
        function readFile(path: PathLike | FileHandle, options?: { encoding?: null, flag?: string | number } | null): Promise<Buffer>;

        /**
         * Asynchronously reads the entire contents of a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * If a 'FileHandle' is provided, the underlying file will _not_ be closed automatically.
         * @param options An object that may contain an optional flag.
         * If a flag is not provided, it defaults to ''r''.
         */
        function readFile(path: PathLike | FileHandle, options: { encoding: BufferEncoding, flag?: string | number } | BufferEncoding): Promise<string>;

        /**
         * Asynchronously reads the entire contents of a file.
         * @param path A path to a file. If a URL is provided, it must use the 'file:' protocol.
         * If a 'FileHandle' is provided, the underlying file will _not_ be closed automatically.
         * @param options An object that may contain an optional flag.
         * If a flag is not provided, it defaults to ''r''.
         */
        function readFile(path: PathLike | FileHandle, options?: { encoding?: string | null, flag?: string | number } | string | null): Promise<string | Buffer>;

        function opendir(path: string, options?: OpenDirOptions): Promise<Dir>;
    }

    interface BigIntStats extends StatsBase<bigint> {
    }

    class BigIntStats {
        atimeNs: bigint;
        mtimeNs: bigint;
        ctimeNs: bigint;
        birthtimeNs: bigint;
    }

    interface BigIntOptions {
        bigint: true;
    }

    interface StatOptions {
        bigint: boolean;
    }
}`,"stream.d.ts":`declare module 'stream' {
    import EventEmitter = require('events');

    class internal extends EventEmitter {
        pipe<T extends NodeJS.WritableStream>(destination: T, options?: { end?: boolean; }): T;
    }

    namespace internal {
        class Stream extends internal {
            constructor(opts?: ReadableOptions);
        }

        interface ReadableOptions {
            highWaterMark?: number;
            encoding?: string;
            objectMode?: boolean;
            read?(this: Readable, size: number): void;
            destroy?(this: Readable, error: Error | null, callback: (error: Error | null) => void): void;
            autoDestroy?: boolean;
        }

        class Readable extends Stream implements NodeJS.ReadableStream {
            /**
             * A utility method for creating Readable Streams out of iterators.
             */
            static from(iterable: Iterable<any> | AsyncIterable<any>, options?: ReadableOptions): Readable;

            readable: boolean;
            readonly readableEncoding: BufferEncoding | null;
            readonly readableEnded: boolean;
            readonly readableFlowing: boolean | null;
            readonly readableHighWaterMark: number;
            readonly readableLength: number;
            readonly readableObjectMode: boolean;
            destroyed: boolean;
            constructor(opts?: ReadableOptions);
            _read(size: number): void;
            read(size?: number): any;
            setEncoding(encoding: string): this;
            pause(): this;
            resume(): this;
            isPaused(): boolean;
            unpipe(destination?: NodeJS.WritableStream): this;
            unshift(chunk: any, encoding?: BufferEncoding): void;
            wrap(oldStream: NodeJS.ReadableStream): this;
            push(chunk: any, encoding?: string): boolean;
            _destroy(error: Error | null, callback: (error?: Error | null) => void): void;
            destroy(error?: Error): void;

            /**
             * Event emitter
             * The defined events on documents including:
             * 1. close
             * 2. data
             * 3. end
             * 4. error
             * 5. pause
             * 6. readable
             * 7. resume
             */
            addListener(event: "close", listener: () => void): this;
            addListener(event: "data", listener: (chunk: any) => void): this;
            addListener(event: "end", listener: () => void): this;
            addListener(event: "error", listener: (err: Error) => void): this;
            addListener(event: "pause", listener: () => void): this;
            addListener(event: "readable", listener: () => void): this;
            addListener(event: "resume", listener: () => void): this;
            addListener(event: string | symbol, listener: (...args: any[]) => void): this;

            emit(event: "close"): boolean;
            emit(event: "data", chunk: any): boolean;
            emit(event: "end"): boolean;
            emit(event: "error", err: Error): boolean;
            emit(event: "pause"): boolean;
            emit(event: "readable"): boolean;
            emit(event: "resume"): boolean;
            emit(event: string | symbol, ...args: any[]): boolean;

            on(event: "close", listener: () => void): this;
            on(event: "data", listener: (chunk: any) => void): this;
            on(event: "end", listener: () => void): this;
            on(event: "error", listener: (err: Error) => void): this;
            on(event: "pause", listener: () => void): this;
            on(event: "readable", listener: () => void): this;
            on(event: "resume", listener: () => void): this;
            on(event: string | symbol, listener: (...args: any[]) => void): this;

            once(event: "close", listener: () => void): this;
            once(event: "data", listener: (chunk: any) => void): this;
            once(event: "end", listener: () => void): this;
            once(event: "error", listener: (err: Error) => void): this;
            once(event: "pause", listener: () => void): this;
            once(event: "readable", listener: () => void): this;
            once(event: "resume", listener: () => void): this;
            once(event: string | symbol, listener: (...args: any[]) => void): this;

            prependListener(event: "close", listener: () => void): this;
            prependListener(event: "data", listener: (chunk: any) => void): this;
            prependListener(event: "end", listener: () => void): this;
            prependListener(event: "error", listener: (err: Error) => void): this;
            prependListener(event: "pause", listener: () => void): this;
            prependListener(event: "readable", listener: () => void): this;
            prependListener(event: "resume", listener: () => void): this;
            prependListener(event: string | symbol, listener: (...args: any[]) => void): this;

            prependOnceListener(event: "close", listener: () => void): this;
            prependOnceListener(event: "data", listener: (chunk: any) => void): this;
            prependOnceListener(event: "end", listener: () => void): this;
            prependOnceListener(event: "error", listener: (err: Error) => void): this;
            prependOnceListener(event: "pause", listener: () => void): this;
            prependOnceListener(event: "readable", listener: () => void): this;
            prependOnceListener(event: "resume", listener: () => void): this;
            prependOnceListener(event: string | symbol, listener: (...args: any[]) => void): this;

            removeListener(event: "close", listener: () => void): this;
            removeListener(event: "data", listener: (chunk: any) => void): this;
            removeListener(event: "end", listener: () => void): this;
            removeListener(event: "error", listener: (err: Error) => void): this;
            removeListener(event: "pause", listener: () => void): this;
            removeListener(event: "readable", listener: () => void): this;
            removeListener(event: "resume", listener: () => void): this;
            removeListener(event: string | symbol, listener: (...args: any[]) => void): this;

            [Symbol.asyncIterator](): AsyncIterableIterator<any>;
        }

        interface WritableOptions {
            highWaterMark?: number;
            decodeStrings?: boolean;
            defaultEncoding?: string;
            objectMode?: boolean;
            emitClose?: boolean;
            write?(this: Writable, chunk: any, encoding: string, callback: (error?: Error | null) => void): void;
            writev?(this: Writable, chunks: Array<{ chunk: any, encoding: string }>, callback: (error?: Error | null) => void): void;
            destroy?(this: Writable, error: Error | null, callback: (error: Error | null) => void): void;
            final?(this: Writable, callback: (error?: Error | null) => void): void;
            autoDestroy?: boolean;
        }

        class Writable extends Stream implements NodeJS.WritableStream {
            readonly writable: boolean;
            readonly writableEnded: boolean;
            readonly writableFinished: boolean;
            readonly writableHighWaterMark: number;
            readonly writableLength: number;
            readonly writableObjectMode: boolean;
            readonly writableCorked: number;
            destroyed: boolean;
            constructor(opts?: WritableOptions);
            _write(chunk: any, encoding: string, callback: (error?: Error | null) => void): void;
            _writev?(chunks: Array<{ chunk: any, encoding: string }>, callback: (error?: Error | null) => void): void;
            _destroy(error: Error | null, callback: (error?: Error | null) => void): void;
            _final(callback: (error?: Error | null) => void): void;
            write(chunk: any, cb?: (error: Error | null | undefined) => void): boolean;
            write(chunk: any, encoding: string, cb?: (error: Error | null | undefined) => void): boolean;
            setDefaultEncoding(encoding: string): this;
            end(cb?: () => void): void;
            end(chunk: any, cb?: () => void): void;
            end(chunk: any, encoding: string, cb?: () => void): void;
            cork(): void;
            uncork(): void;
            destroy(error?: Error): void;

            /**
             * Event emitter
             * The defined events on documents including:
             * 1. close
             * 2. drain
             * 3. error
             * 4. finish
             * 5. pipe
             * 6. unpipe
             */
            addListener(event: "close", listener: () => void): this;
            addListener(event: "drain", listener: () => void): this;
            addListener(event: "error", listener: (err: Error) => void): this;
            addListener(event: "finish", listener: () => void): this;
            addListener(event: "pipe", listener: (src: Readable) => void): this;
            addListener(event: "unpipe", listener: (src: Readable) => void): this;
            addListener(event: string | symbol, listener: (...args: any[]) => void): this;

            emit(event: "close"): boolean;
            emit(event: "drain"): boolean;
            emit(event: "error", err: Error): boolean;
            emit(event: "finish"): boolean;
            emit(event: "pipe", src: Readable): boolean;
            emit(event: "unpipe", src: Readable): boolean;
            emit(event: string | symbol, ...args: any[]): boolean;

            on(event: "close", listener: () => void): this;
            on(event: "drain", listener: () => void): this;
            on(event: "error", listener: (err: Error) => void): this;
            on(event: "finish", listener: () => void): this;
            on(event: "pipe", listener: (src: Readable) => void): this;
            on(event: "unpipe", listener: (src: Readable) => void): this;
            on(event: string | symbol, listener: (...args: any[]) => void): this;

            once(event: "close", listener: () => void): this;
            once(event: "drain", listener: () => void): this;
            once(event: "error", listener: (err: Error) => void): this;
            once(event: "finish", listener: () => void): this;
            once(event: "pipe", listener: (src: Readable) => void): this;
            once(event: "unpipe", listener: (src: Readable) => void): this;
            once(event: string | symbol, listener: (...args: any[]) => void): this;

            prependListener(event: "close", listener: () => void): this;
            prependListener(event: "drain", listener: () => void): this;
            prependListener(event: "error", listener: (err: Error) => void): this;
            prependListener(event: "finish", listener: () => void): this;
            prependListener(event: "pipe", listener: (src: Readable) => void): this;
            prependListener(event: "unpipe", listener: (src: Readable) => void): this;
            prependListener(event: string | symbol, listener: (...args: any[]) => void): this;

            prependOnceListener(event: "close", listener: () => void): this;
            prependOnceListener(event: "drain", listener: () => void): this;
            prependOnceListener(event: "error", listener: (err: Error) => void): this;
            prependOnceListener(event: "finish", listener: () => void): this;
            prependOnceListener(event: "pipe", listener: (src: Readable) => void): this;
            prependOnceListener(event: "unpipe", listener: (src: Readable) => void): this;
            prependOnceListener(event: string | symbol, listener: (...args: any[]) => void): this;

            removeListener(event: "close", listener: () => void): this;
            removeListener(event: "drain", listener: () => void): this;
            removeListener(event: "error", listener: (err: Error) => void): this;
            removeListener(event: "finish", listener: () => void): this;
            removeListener(event: "pipe", listener: (src: Readable) => void): this;
            removeListener(event: "unpipe", listener: (src: Readable) => void): this;
            removeListener(event: string | symbol, listener: (...args: any[]) => void): this;
        }

        interface DuplexOptions extends ReadableOptions, WritableOptions {
            allowHalfOpen?: boolean;
            readableObjectMode?: boolean;
            writableObjectMode?: boolean;
            readableHighWaterMark?: number;
            writableHighWaterMark?: number;
            writableCorked?: number;
            read?(this: Duplex, size: number): void;
            write?(this: Duplex, chunk: any, encoding: string, callback: (error?: Error | null) => void): void;
            writev?(this: Duplex, chunks: Array<{ chunk: any, encoding: string }>, callback: (error?: Error | null) => void): void;
            final?(this: Duplex, callback: (error?: Error | null) => void): void;
            destroy?(this: Duplex, error: Error | null, callback: (error: Error | null) => void): void;
        }

        // Note: Duplex extends both Readable and Writable.
        class Duplex extends Readable implements Writable {
            readonly writable: boolean;
            readonly writableEnded: boolean;
            readonly writableFinished: boolean;
            readonly writableHighWaterMark: number;
            readonly writableLength: number;
            readonly writableObjectMode: boolean;
            readonly writableCorked: number;
            constructor(opts?: DuplexOptions);
            _write(chunk: any, encoding: string, callback: (error?: Error | null) => void): void;
            _writev?(chunks: Array<{ chunk: any, encoding: string }>, callback: (error?: Error | null) => void): void;
            _destroy(error: Error | null, callback: (error: Error | null) => void): void;
            _final(callback: (error?: Error | null) => void): void;
            write(chunk: any, encoding?: string, cb?: (error: Error | null | undefined) => void): boolean;
            write(chunk: any, cb?: (error: Error | null | undefined) => void): boolean;
            setDefaultEncoding(encoding: string): this;
            end(cb?: () => void): void;
            end(chunk: any, cb?: () => void): void;
            end(chunk: any, encoding?: string, cb?: () => void): void;
            cork(): void;
            uncork(): void;
        }

        type TransformCallback = (error?: Error | null, data?: any) => void;

        interface TransformOptions extends DuplexOptions {
            read?(this: Transform, size: number): void;
            write?(this: Transform, chunk: any, encoding: string, callback: (error?: Error | null) => void): void;
            writev?(this: Transform, chunks: Array<{ chunk: any, encoding: string }>, callback: (error?: Error | null) => void): void;
            final?(this: Transform, callback: (error?: Error | null) => void): void;
            destroy?(this: Transform, error: Error | null, callback: (error: Error | null) => void): void;
            transform?(this: Transform, chunk: any, encoding: string, callback: TransformCallback): void;
            flush?(this: Transform, callback: TransformCallback): void;
        }

        class Transform extends Duplex {
            constructor(opts?: TransformOptions);
            _transform(chunk: any, encoding: string, callback: TransformCallback): void;
            _flush(callback: TransformCallback): void;
        }

        class PassThrough extends Transform { }

        interface FinishedOptions {
            error?: boolean;
            readable?: boolean;
            writable?: boolean;
        }
        function finished(stream: NodeJS.ReadableStream | NodeJS.WritableStream | NodeJS.ReadWriteStream, options: FinishedOptions, callback: (err?: NodeJS.ErrnoException | null) => void): () => void;
        function finished(stream: NodeJS.ReadableStream | NodeJS.WritableStream | NodeJS.ReadWriteStream, callback: (err?: NodeJS.ErrnoException | null) => void): () => void;
        namespace finished {
            function __promisify__(stream: NodeJS.ReadableStream | NodeJS.WritableStream | NodeJS.ReadWriteStream, options?: FinishedOptions): Promise<void>;
        }

        function pipeline<T extends NodeJS.WritableStream>(stream1: NodeJS.ReadableStream, stream2: T, callback?: (err: NodeJS.ErrnoException | null) => void): T;
        function pipeline<T extends NodeJS.WritableStream>(stream1: NodeJS.ReadableStream, stream2: NodeJS.ReadWriteStream, stream3: T, callback?: (err: NodeJS.ErrnoException | null) => void): T;
        function pipeline<T extends NodeJS.WritableStream>(
            stream1: NodeJS.ReadableStream,
            stream2: NodeJS.ReadWriteStream,
            stream3: NodeJS.ReadWriteStream,
            stream4: T,
            callback?: (err: NodeJS.ErrnoException | null) => void,
        ): T;
        function pipeline<T extends NodeJS.WritableStream>(
            stream1: NodeJS.ReadableStream,
            stream2: NodeJS.ReadWriteStream,
            stream3: NodeJS.ReadWriteStream,
            stream4: NodeJS.ReadWriteStream,
            stream5: T,
            callback?: (err: NodeJS.ErrnoException | null) => void,
        ): T;
        function pipeline(
            streams: ReadonlyArray<NodeJS.ReadableStream | NodeJS.WritableStream | NodeJS.ReadWriteStream>,
            callback?: (err: NodeJS.ErrnoException | null) => void,
        ): NodeJS.WritableStream;
        function pipeline(
            stream1: NodeJS.ReadableStream,
            stream2: NodeJS.ReadWriteStream | NodeJS.WritableStream,
            ...streams: Array<NodeJS.ReadWriteStream | NodeJS.WritableStream | ((err: NodeJS.ErrnoException | null) => void)>,
        ): NodeJS.WritableStream;
        namespace pipeline {
            function __promisify__(stream1: NodeJS.ReadableStream, stream2: NodeJS.WritableStream): Promise<void>;
            function __promisify__(stream1: NodeJS.ReadableStream, stream2: NodeJS.ReadWriteStream, stream3: NodeJS.WritableStream): Promise<void>;
            function __promisify__(stream1: NodeJS.ReadableStream, stream2: NodeJS.ReadWriteStream, stream3: NodeJS.ReadWriteStream, stream4: NodeJS.WritableStream): Promise<void>;
            function __promisify__(
                stream1: NodeJS.ReadableStream,
                stream2: NodeJS.ReadWriteStream,
                stream3: NodeJS.ReadWriteStream,
                stream4: NodeJS.ReadWriteStream,
                stream5: NodeJS.WritableStream,
            ): Promise<void>;
            function __promisify__(streams: ReadonlyArray<NodeJS.ReadableStream | NodeJS.WritableStream | NodeJS.ReadWriteStream>): Promise<void>;
            function __promisify__(
                stream1: NodeJS.ReadableStream,
                stream2: NodeJS.ReadWriteStream | NodeJS.WritableStream,
                ...streams: Array<NodeJS.ReadWriteStream | NodeJS.WritableStream>,
            ): Promise<void>;
        }

        interface Pipe {
            close(): void;
            hasRef(): boolean;
            ref(): void;
            unref(): void;
        }
    }

    export = internal;
}`,"node:axios":`declare module 'node:axios' {
    import axios from 'axios';
    export default axios;
}

declare module 'axios' {
    import { AxiosRequestConfig, AxiosResponse } from 'axios';
    export default axios;
}`,"node-require.d.ts":`
    declare function require(moduleName: string): any;
  `};let nr=["language"];function no(e){let t=function(t){let{language:n}=t,i=(0,t2.A)(t,nr),r=(0,l.useRef)([]);return(0,l.useEffect)(()=>{if(["typescript"].includes(n)){let e=r.current;Object.keys(ni).forEach(t=>{let n=ni[t];e.push(d.languages.typescript.typescriptDefaults.addExtraLib(n,t))})}return()=>{r.current.forEach(e=>e.dispose()),r.current=[]}},[n]),l.createElement(e,(0,t0.A)({},i,{language:n}))};return t.displayName=`withExtraLibs(${(0,nn.M)(e)})`,t}var na=n(190128),ns=n.n(na),nl=n(123393);function nd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,i)}return n}function nc(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?nd(Object(n),!0).forEach(function(t){(0,s.A)(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):nd(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}let nu=e=>{let t=nc(nc({},e.innerProps),{},{role:"option","aria-disabled":e.isDisabled});return l.createElement(nl.y.Option,(0,t0.A)({},e,{innerProps:t}))},np=e=>{let t=nc(nc({},e.innerProps),{},{id:e.selectProps.menuId,role:"listbox","aria-expanded":!0});return l.createElement("div",t,l.createElement(nl.y.MenuList,e))},nf=e=>{let t=nc(nc({},e),{},{role:e.selectProps.isSearchable?"combobox":"listbox","aria-owns":e.selectProps.menuId,"aria-autocomplete":"list","aria-expanded":e.selectProps.menuIsOpen?"true":"false"});return l.createElement(nl.y.Input,t)};var nm=function(e){return l.createElement(t9.l6,(0,t0.A)({components:{Option:nu,MenuList:np,Input:nf}},e))};let nh={ada:{Language:"Ada",Version:"GNU Ada compiler 4.9",Time_Standard:3,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},bash:{Language:"Bash",Version:"Version 5.2.32",Time_Standard:1,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},brainfuck:{Language:"Brainf**k",Version:"brainfuck",Time_Standard:"",MEMORY_LIMIT_Standard:"",Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},c:{Language:"C",Version:"GCC 8.3.0, C11 standard",Time_Standard:2,MEMORY_LIMIT_Standard:512,Libraries:"Newtonsoft json library",Time_ML:2,MEMORY_LIMIT_ML:512,Libraries_ML:"liblinear@2.21, libsvm@3.23",Comments:"N/A"},csharp:{Language:"C#",Version:".NET 6.0.2, C# 10.0",Time_Standard:3,MEMORY_LIMIT_Standard:512,Libraries:"Newtonsoft.Json@13.0.1, System.Reactive@5.0.0",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},cpp:{Language:"C++",Version:"G++ 8.3.0, C++11 standard",Time_Standard:2,MEMORY_LIMIT_Standard:512,Libraries:"Math library-lm json library libcurl",Time_ML:2,MEMORY_LIMIT_ML:512,Libraries_ML:"liblinear@2.21, libsvm@3.23, Boost C++ Libraries",Comments:"N/A"},cpp14:{Language:"C++14",Version:"G++ 8.3.0, C++14 standard",Time_Standard:2,MEMORY_LIMIT_Standard:512,Libraries:"Math library-lm json library libcurl",Time_ML:2,MEMORY_LIMIT_ML:512,Libraries_ML:"liblinear@2.21, libsvm@3.23, Boost C++ Libraries",Comments:"N/A"},cpp20:{Language:"C++20",Version:"G++ 8.3.0, C++20 standard",Time_Standard:2,MEMORY_LIMIT_Standard:512,Libraries:"Math library-lm json library libcurl",Time_ML:2,MEMORY_LIMIT_ML:512,Libraries_ML:"liblinear@2.21, libsvm@3.23, Boost C++ Libraries",Comments:"N/A"},cpp23:{Language:"C++23",Version:"G++ 14.2.0, C++23 standard",Time_Standard:2,MEMORY_LIMIT_Standard:512,Libraries:"Math library-lm json library libcurl",Time_ML:2,MEMORY_LIMIT_ML:512,Libraries_ML:"liblinear@2.21, libsvm@3.23, Boost C++ Libraries",Comments:"N/A"},clojure:{Language:"Clojure",Version:"clojure 1.9.0",Time_Standard:8,MEMORY_LIMIT_Standard:512,Libraries:"algo.generic@0.1.3, alog.monads@0.1.6, core.logic@0.8.11, core.specs.alpha@0.1.10, tools.macro@0.1.2, data.avl@0.1.0, data.int-map@0.2.4, data.json@0.2.6, data.priority-map@0.0.10, data.xml@0.0.8, spec.alpha@0.2.176",Time_ML:8,MEMORY_LIMIT_ML:512,Libraries_ML:"stanford-nlp@3.2.0, weka@3-6-10, java-ml@0.1.7, Jama@1.0.3",Comments:"N/A"},cobol:{Language:"Cobol",Version:"(OpenCOBOL) 2.2.0",Time_Standard:3,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},coffeescript:{Language:"CoffeeScript",Version:"Node.js v14.15.4",Time_Standard:10,MEMORY_LIMIT_Standard:1024,Libraries:"axios@0.21.1, babel-cli@6.26.0, babel-preset-latest@6.24.1, bignumber.js@9.0.1, jquery@3.5.1, loadash@4.17.20, request@2.88.2, typescript@4.1.3, underscore@1.12.0",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},sbcl:{Language:"Common Lisp (SBCL)",Version:"SBCL 1.4.2",Time_Standard:12,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},d:{Language:"D",Version:"Version 2.084.0",Time_Standard:3,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},dart:{Language:"Dart",Version:"Dart SDK version: 2.18.7",Time_Standard:12,MEMORY_LIMIT_Standard:768,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},db2:{Language:"DB2",Version:"DB2 v10.5.0.1",Time_Standard:60,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},elixir:{Language:"Elixir",Version:"Version 1.8.2 (compiled with Erlang/OTP 21)",Time_Standard:12,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},erlang:{Language:"Erlang",Version:"Erlang/OTP 21 [erts-10.4.4]",Time_Standard:12,MEMORY_LIMIT_Standard:1024,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"Have your main function in module solution"},fsharp:{Language:"F#",Version:"F# Compiler for F# 4.1, Mono compiler v5.2",Time_Standard:4,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},fortran:{Language:"Fortran",Version:"GNU Fortran 5.5",Time_Standard:5,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},octave:{Language:"GNU Octave",Version:"Version 8.3.0",Time_Standard:5,MEMORY_LIMIT_Standard:512,Libraries:"control, dataframe, linear-algebra, optim, signal, statistics, struct",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},go:{Language:"Go",Version:"1.22.5",Time_Standard:4,MEMORY_LIMIT_Standard:1024,Libraries:"encoding/json, encoding/csv, encoding/xml, strings, math, container/heap, container/list, net/http",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},groovy:{Language:"Groovy",Version:"v2.5.5",Time_Standard:5,MEMORY_LIMIT_Standard:512,Libraries:"JVM: 1.8.0_121\n",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"Have your entry point inside an object named solution"},hack:{Language:"Hack",Version:"HipHop VM 6.33.0-dev",Time_Standard:9,MEMORY_LIMIT_Standard:2048,Libraries:""},haskell:{Language:"Haskell",Version:"ghc 8.6.5, lts-14.7",Time_Standard:5,MEMORY_LIMIT_Standard:512,Libraries:"base-prelude@1.3, logict@0.7.0.2, pipes@4.3.13, hashtables@1.2.3.4, random@1.1, text@1.2.3.1, vector@0.12.0.3, aeson@1.4.6.0, lens@4.17.1, lens-aeson@1.0.2, split@0.2.3.3, bytestring@0.10.8.2, array@0.5.3.0, arrow-list, regex-applicative@0.3.3.1, regex-base@0.93.2, regex-compat@0.95.1, regex-pcre-builtin@0.94.5.8.8.35, regex-posix@0.95.2, regex-tdfa@1.2.3.2, parsec@3.1.14.0, unordered-containers@0.2.10.0, attoparsec@0.13.2.3, comonad@5.0.6, deepseq@1.4.4.0, dlist@0.8.0.7, either@5.0.1.1, matrix@0.3.6.1, MemoTrie@0.6.10, threads@0.5.1.6, monad-memo@0.5.1, io-memoize@1.1.1.0, array-memoize@0.6.0, base-unicode-symbols@0.2.3, basic-prelude@0.7.0, bifunctors@5.5.6",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},java:{Language:"Java",Version:"Sun Java 1.7.0_80",Time_Standard:4,MEMORY_LIMIT_Standard:512,Libraries:"TestNG@6.14.3, JSON Simple@1.1.1, Tagsoup@1.2.1, Google/Gson@2.8.5, HTTPCore@4.4.12, HTTPCore5@5.0-beta8, HTTPAsyncClient@4.1.4, HTTPClient@4.5.10, HTTPClient5@5.0-beta5, XMLResolver@1.2, Jing@20091111, JUnit@4.13-beta-1, Hamcrest@2.1-rc3, Commons Lang3@3.9, Commons Logging@1.2",Time_ML:50,MEMORY_LIMIT_ML:2048,Libraries_ML:"stanford-nlp@3.2.0, weka@3-6-10, java-ml@0.1.7, Jama@1.0.3, ajt@2.11",Comments:"N/A"},java15:{Language:"Java 15",Version:"OpenJDK 15.0.2",Time_Standard:4,MEMORY_LIMIT_Standard:512,Libraries:"TestNG@6.14.3, JSON Simple@1.1.1, Tagsoup@1.2.1, Google/Gson@2.8.5, HTTPCore@4.4.12, HTTPCore5@5.0-beta8, HTTPAsyncClient@4.1.4, HTTPClient@4.5.10, HTTPClient5@5.0-beta5, XMLResolver@1.2, Jing@20091111, JUnit@4.13-beta-1, Hamcrest@2.1-rc3, Commons Lang3@3.9, Commons Logging@1.2, JavaFX Base@15-linux",Time_ML:50,MEMORY_LIMIT_ML:2048,Libraries_ML:"stanford-nlp@3.2.0, weka@3-6-10, java-ml@0.1.7, Jama@1.0.3, ajt@2.11",Comments:"N/A"},java17:{Language:"Java 17",Version:"OpenJDK 17.0.2",Time_Standard:4,MEMORY_LIMIT_Standard:512,Libraries:"TestNG@7.4.0, JSON Simple@1.1.1, Tagsoup@1.2.1, Google/Gson@2.8.8, HTTPCore@4.4.15, HTTPCore5@5.0-beta8, HTTPAsyncClient@4.1.4, HTTPClient@4.5.13, HTTPClient5@5.0-beta5, XMLResolver@1.2, Jing@20091111, JUnit@4.13-beta-1, Hamcrest@2.2, Commons Lang3@3.9, Commons Logging@1.2, JavaFX Base@17-linux",Time_ML:50,MEMORY_LIMIT_ML:2048,Libraries_ML:"stanford-corenlp-full@2013-06-20, stanford-classifier@2013-06-20, weka@3-6-10, java-ml@0.1.7, Jama@1.0.3, weka-packages@LibSVM1.0.5",Comments:"N/A"},java21:{Language:"Java 21",Version:"OpenJDK 21.0.4",Time_Standard:4,MEMORY_LIMIT_Standard:512,Libraries:"TestNG@7.4.0, JSON Simple@1.1.1, Tagsoup@1.2.1, Google/Gson@2.8.8, HTTPCore@4.4.15, HTTPCore5@5.0-beta8, HTTPAsyncClient@4.1.4, HTTPClient@4.5.13, HTTPClient5@5.0-beta5, XMLResolver@1.2, Jing@20091111, JUnit@4.13-beta-1, Hamcrest@2.2, Commons Lang3@3.9, Commons Logging@1.2, JavaFX Base@17-linux",Time_ML:50,MEMORY_LIMIT_ML:2048,Libraries_ML:"stanford-corenlp-full@2013-06-20, stanford-classifier@2013-06-20, weka@3-6-10, java-ml@0.1.7, Jama@1.0.3, weka-packages@LibSVM1.0.5",Comments:"N/A"},java8:{Language:"Java 8",Version:"OpenJDK 1.8.0_342",Time_Standard:4,MEMORY_LIMIT_Standard:512,Libraries:"TestNG@7.9.0, JSON Simple@1.1.1, Tagsoup@1.2.1, Google/Gson@2.8.5, HTTPCore@4.4.16, HTTPCore5@5.2.5, HTTPAsyncClient@4.1.5, HTTPClient@4.5.14, HTTPClient5@5.3.1, XMLResolver@1.2, Jing@20091111, JUnit@4.13.2, Hamcrest@3.0, Commons Lang3@3.9, Commons Logging@1.3.4",Time_ML:50,MEMORY_LIMIT_ML:2048,Libraries_ML:"stanford-nlp@3.2.0, weka@3-6-10, java-ml@0.1.7, Jama@1.0.3, ajt@2.11",Comments:"N/A"},javascript:{Language:"Javascript",Version:"node.js v20.15.1",Time_Standard:10,MEMORY_LIMIT_Standard:512,Libraries:"axios@0.27.2, babel-cli@6.26.0, babel-preset-latest@6.24.1, bignumber.js@9.1.0, coffeescript@2.7.0, jquery@3.6.0, loadash@4.17.21, node-fetch@2.6.11, request@2.88.2, typescript@4.7.4, underscore@1.13.4",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},julia:{Language:"Julia",Version:"Version 1.2.0",Time_Standard:10,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},kotlin:{Language:"Kotlin",Version:"Kotlin 1.9.0",Time_Standard:4,MEMORY_LIMIT_Standard:512,Libraries:"Google Gson",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},lolcode:{Language:"LOLCode",Version:"Version 1.2 with lci v0.10.5",Time_Standard:5,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},lua:{Language:"Lua",Version:"Lua 5.3.3",Time_Standard:12,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},tsql:{Language:"Microsoft SQL",Version:"Microsoft SQL Server 2022 - 16.0.4025.1 (X64)",Time_Standard:60,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},mysql:{Language:"MySQL",Version:"Version 8.0.33",Time_Standard:60,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},nim:{Language:"Nim",Version:"Version 0.20.2",Time_Standard:5,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},objectivec:{Language:"Objective-C",Version:"Apple LLVM version 9.1.0, Target SDK: MacOSX10.13",Time_Standard:2,MEMORY_LIMIT_Standard:512,Libraries:"Foundation Framework",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},ocaml:{Language:"OCaml",Version:"ocamlopt, version 4.09",Time_Standard:3,MEMORY_LIMIT_Standard:512,Libraries:"Jane Street OCaml core libraries\n async@0.11.0, cohttp@2.4.0, cohttp-async@2.4.0, core@0.11.3, core_extended@0.11.0, xmlm@1.3.0, yojson@1.7.0",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},oracle:{Language:"Oracle \n (PL/SQL supported)",Version:"11g Express, Release 11.2.0.2.0 - 64bit",Time_Standard:60,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},pascal:{Language:"Pascal",Version:"Version 3.0.4",Time_Standard:2,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},perl:{Language:"Perl",Version:"Perl (v5.26.3)",Time_Standard:9,MEMORY_LIMIT_Standard:512,Libraries:"JSON::XS@4.02, XML::Parser@2.44, Set::Scalar@1.29, Math::SparseVector@0.03 & Math::SparseMatrix@0.03",Time_ML:10,MEMORY_LIMIT_ML:512,Libraries_ML:"PDL & Text::NSP",Comments:"N/A"},php:{Language:"PHP",Version:"PHP 8.2",Time_Standard:9,MEMORY_LIMIT_Standard:512,Libraries:"rmccue/requests@v2.0.6",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},postgresql:{Language:"PostgreSQL",Version:"Version 14.3",Time_Standard:60,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},pypy:{Language:"PyPy",Version:"PyPy2.7 v6.0.0",Time_Standard:3,MEMORY_LIMIT_Standard:512,Libraries:"requests[security]@2.22.0, beautifulsoup4@4.8.1, pycryptodome@3.9.4, cryptography@2.8, pyyaml@5.2",Time_ML:4,MEMORY_LIMIT_ML:1024,Libraries_ML:"numpy@1.16.5, sympy@1.4, nltk@3.4.5",Comments:"N/A"},pypy3:{Language:"PyPy 3",Version:"PyPy3.6 v6.0.0",Time_Standard:4,MEMORY_LIMIT_Standard:512,Libraries:"requests[security]@2.22.0, beautifulsoup4@4.8.1, pycryptodome@3.9.4, cryptography@2.8, pyyaml@5.2",Time_ML:4,MEMORY_LIMIT_ML:1024,Libraries_ML:"numpy@1.17.4, sympy@1.4, nltk@3.4.5",Comments:"N/A"},python:{Language:"Python",Version:"Python 2.7.15",Time_Standard:10,MEMORY_LIMIT_Standard:512,Libraries:"requests[security]@2.22.0, beautifulsoup4@4.8.1, pycrypto@2.6.1, cryptography@2.8, python-dateutil@2.8.1, urllib3@1.25.7, pyyaml@5.2",Time_ML:10,MEMORY_LIMIT_ML:1024,Libraries_ML:"requests[security]@2.22.0, beautifulsoup4@4.8.1, pycrypto@2.6.1, cryptography@2.8, python-dateutil@2.8.1, urllib3@1.25.7, pyyaml@5.2, numpy@1.16.5, scipy@1.2.2, sympy@1.4, scikit-learn@0.20.4, nltk@3.4.5, pandas@0.24.2, statsmodels@0.10.2",Comments:"N/A"},python3:{Language:"Python 3",Version:"Python 3.12.4",Time_Standard:10,MEMORY_LIMIT_Standard:512,Libraries:"requests[security]@2.25.1, beautifulsoup4@4.9.3, pycrypto@2.6.1, cryptography@3.4.7, python-dateutil@2.8.1, urllib3@1.26.4, pyyaml@5.4.1",Time_ML:10,MEMORY_LIMIT_ML:1024,Libraries_ML:"requests[security]@2.31.0, beautifulsoup4@4.12.2, pycrypto@2.6.1, cryptography@40.0.2, python-dateutil@2.8.2, urllib3@2.0.2, pyyaml@6.0, numpy@1.26.0, scipy@1.14.0, sympy@1.13.1, scikit-learn@1.5.1, nltk@3.8.1, pandas@2.2.2, statsmodels@0.14.1, pyspark@3.4.0, matplotlib@3.9.1",Comments:"N/A"},r:{Language:"R",Version:"Version 4.4.1",Time_Standard:10,MEMORY_LIMIT_Standard:512,Libraries:"base64enc@0.1-3, bit64@4.0.5, caret@6.0-94, class@7.3-22, cluster@2.1.6, codetools@0.2-20, data.table@1.16.0, deepnet@0.2.1, digest@0.6.37, dplyr@1.1.4, e1071@1.7-14, evaluate@0.24.0, fBasics@4041.97, fastcluster@1.2.6, foreach@1.5.2, Formula@1.2-5, glmnet@4.1-8, iterators@1.0.14, lattice@0.22-6, latticeExtra@0.6-30, lubridate@1.9.3, Matrix@1.7-0, neuralnet@1.44.2, numDeriv@2016.8-1.1, plyr@1.8.9, psy@1.2, pwt@7.1-1, randomForest@4.7-1.1, readr@2.1.5, reshape2@1.4.4, rjson@0.2.22, scales@1.3.0, spatial@7.3-17, sqldf@0.4-11, statmod@1.5.0, stringr@1.5.1, survival@3.7-0, timeDate@4032.109, xgboost@1.7.8.1, xts@0.14.0, zoo@1.8-12",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},racket:{Language:"Racket",Version:"Version 7.2",Time_Standard:10,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},ruby:{Language:"Ruby",Version:"Ruby 3.2.2",Time_Standard:10,MEMORY_LIMIT_Standard:512,Libraries:"xml-simple@1.1.5, http@4.2.0, faraday@0.17.1, rest-client@2.1.0, httpclient@2.8.3, httparty@0.17.1",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},rust:{Language:"Rust",Version:"Version 1.59.0",Time_Standard:5,MEMORY_LIMIT_Standard:512,Libraries:"num@0.2.1, serde@1.0.104, serde_json@1.0.40, serde_derive, rustc-serialize@0.3.24, regex@1.3.4, time@0.3.9, text_io@0.1.8, rand@0.7.3",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},scala:{Language:"Scala",Version:"scala 2.13.11",Time_Standard:7,MEMORY_LIMIT_Standard:512,Libraries:"Have your entry point inside an object named Solution json-simple example\n \n Same as java8 packages\n \n scalaz-core_2.12@7.3.0-M27, cats-macros_2.12@2.0.0, cats-kernel_2.12@2.0.0, cats-core_2.12@2.0.0, cats-free_2.12@2.0.0, ajt@2.11, jama@1.0.3",Time_ML:7,MEMORY_LIMIT_ML:512,Libraries_ML:"stanford-nlp@3.2.0, weka@3-6-10, java-ml@0.1.7, Jama@1.0.3",Comments:"N/A"},smalltalk:{Language:"Smalltalk",Version:"GNU Smalltalk 3.2.5",Time_Standard:5,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},swift:{Language:"Swift",Version:"Swift v5.10.1",Time_Standard:2,MEMORY_LIMIT_Standard:512,Libraries:"Foundation Framework",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},tcl:{Language:"Tcl",Version:"Version 8.6 with tclsh",Time_Standard:5,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},text:{Language:"Text",Version:"",Time_Standard:"",MEMORY_LIMIT_Standard:"",Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},typescript:{Language:"TypeScript",Version:"Node.js v20.15.1, Target: ES2020, Module: CommonJS",Time_Standard:10,MEMORY_LIMIT_Standard:1536,Libraries:"axios@1.7.7, babel-cli@6.26.0, babel-preset-latest@6.24.1, bignumber.js@9.1.2, coffeescript@2.7.0, jquery@3.7.1, lodash@4.17.21,node-fetch@2.6.11, readline@1.3.0, request@2.88.2, typescript@5.6.2, underscore@1.13.6, @babel/preset-typescript@7.24.7, @types/jquery@3.5.30, @types/lodash@4.17.7, @types/node-fetch@2.6.11, @types/node@20.14.1, @types/request@2.48.12, @types/underscore@1.11.15",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},verilog:{Language:"Verilog",Version:"Icarus Verilog 11.0",Time_Standard:4,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},visualbasic:{Language:"Visual Basic (VB.NET)",Version:"Mono compiler v6.4.0.198, .NET Framework 4.7.2",Time_Standard:5,MEMORY_LIMIT_Standard:512,Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"},whitespace:{Language:"Whitespace",Version:"",Time_Standard:"",MEMORY_LIMIT_Standard:"",Libraries:"",Time_ML:"",MEMORY_LIMIT_ML:"",Libraries_ML:"",Comments:"N/A"}},ng=({language:e,display:t,closeModal:n,t:i})=>{if(!nh[e.value])return null;let{Language:r="",Version:o="",Time_Standard:a="",MEMORY_LIMIT_Standard:s="",Libraries:d="",Time_ML:c="",MEMORY_LIMIT_ML:u="",Libraries_ML:p="",Comments:f=""}=nh[e.value],m=d.split(",").map(e=>e.trim()),h=m.length-7,g=m.slice(0,7).join(", "),b=m.slice(7).join(", "),v=p.split(",").map(e=>e.trim()),y=v.length-7,x=v.slice(0,7).join(", "),_=v.slice(7).join(", "),k=e=>{if("string"==typeof e){var t;if(!e||(null==e||null==(t=e.trim())?void 0:t.length)===0)return!1}return!0};return l.createElement(t9.lG,{open:t,onClose:n,title:(0,eQ.IV)("execution_env",i),className:"execution-env-modal"},l.createElement("table",{className:"execution-env-table",role:"presentation"},l.createElement("tbody",null,l.createElement("tr",null,l.createElement("th",null,(0,eQ.IV)("language",i)),l.createElement("td",null,r)),k(o)&&l.createElement("tr",null,l.createElement("th",null,(0,eQ.IV)("version",i)),l.createElement("td",null,o)),k(a)&&l.createElement("tr",null,l.createElement("th",null,(0,eQ.IV)("time_limit_standard",i)),l.createElement("td",null,`${a} secs`)),k(s)&&l.createElement("tr",null,l.createElement("th",null,(0,eQ.IV)("memory_limit_standard",i)),l.createElement("td",null,`${s} MB`)),k(g)&&l.createElement("tr",null,l.createElement("th",null,(0,eQ.IV)("libraries_standard",i)),l.createElement("td",null,g," ",h>0&&l.createElement(t9.m_,{content:b,align:"bottom-right",style:{width:"325px"}},l.createElement("span",{className:"extra-lib-display"},`+${h}`)))),k(c)&&l.createElement("tr",null,l.createElement("th",null,(0,eQ.IV)("time_limit_ml",i)),l.createElement("td",null,`${c} secs`)),k(u)&&l.createElement("tr",null,l.createElement("th",null,(0,eQ.IV)("memory_limit_ml",i)),l.createElement("td",null,`${u} MB`)),k(x)&&l.createElement("tr",null,l.createElement("th",null,(0,eQ.IV)("libraries_ml",i)),l.createElement("td",null,x," ",y>0&&l.createElement(t9.m_,{content:_,align:"bottom-right",style:{width:"200px"}},l.createElement("span",{className:"extra-lib-display"},`+${y}`)))),l.createElement("tr",null,l.createElement("th",null,(0,eQ.IV)("comments",i)),l.createElement("td",null,f)))))},nb=["hideEditor","defaultLanguage","languageOptions","customToolBar","toolbarLeftItems","itemsBeforeLanguageSelector","toolbarStatus","languageSelectClassName","renderSettings","renderBeforeEditor","renderAfterEditor","loaderComponent","loaderProps","showPane","languageSelectStyles","languageOnLeft","autoCompleteClassName","showAutocompleteStatus","dbSchema","t","placeholderText"];function nv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,i)}return n}function ny(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?nv(Object(n),!0).forEach(function(t){(0,s.A)(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):nv(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}let nx=(0,eQ.Zz)(t6)(tQ);function n_(e=null,t,n=!1){var i;let r=(0,eQ.P_)(ny(ny({},t),{},{isReadonlyEditable:n})),o=function(e=null,t=null){let n=e||tP.Ay;return(t&&t.length?t:Object.keys(n)).map(e=>({label:n[e].label,value:e}))}(r,t?t.languages:null);return{language:null!=(i=o.find(t=>t.value===e))?i:null==o?void 0:o[0],languages:o,languageOptions:r}}class nk extends l.Component{constructor(...e){super(...e),(0,s.A)(this,"state",{}),(0,s.A)(this,"editor",void 0),(0,s.A)(this,"setLanguage",e=>{if(!e||Array.isArray(e))return;let{language:t}=this.state,{onLanguageChange:n}=this.props,{value:i}=e;t&&t.value===i||n(i,t.value)}),(0,s.A)(this,"editorDidMount",e=>{this.editor=e;let{editorDidMount:t}=this.props;t&&t(e)}),(0,s.A)(this,"onCodeFold",()=>{this.setState({renderLoading:!1})}),(0,s.A)(this,"onLspWebsocketChange",e=>{let{lspState:t}=this.state,{enableAutoComplete:n,onLspWebsocketChange:i}=this.props;if(!n)return void i(e);let r=(0,eQ.Tu)(t,e);r&&r!==t&&this.setState({lspState:r}),i(e)}),(0,s.A)(this,"closeModal",()=>{this.setState({showExecutionEnvModal:!1})}),(0,s.A)(this,"executionEnvironmentInfoButton",()=>{let{language:e,showExecutionEnvModal:t}=this.state,{t:n}=this.props,i=(0,eQ.IV)("tooltip_env_not_available",n),r=!0;return nh[e.value]&&(i=(0,eQ.IV)("tooltip_env_available",n),r=!1),l.createElement("div",{className:"execution-env"},l.createElement(t9.m_,{content:i,align:"bottom"},l.createElement("button",{className:"info-icon-text",onClick:()=>this.setState({showExecutionEnvModal:!0}),"aria-label":i,disabled:r},l.createElement("span",null,l.createElement(t7.InfoIcon,(0,t0.A)({},{height:"1em",width:"1em"},{"aria-hidden":"true",focusable:"false"}))," ",(0,eQ.IV)("environment",n)))),l.createElement(ng,{display:t,language:e,closeModal:this.closeModal,t:n}))})}static getDerivedStateFromProps(e,t){if(!t||!t.language){let t=n_(e.defaultLanguage,e.languageOptions,e.isReadonlyEditable);return t.lspState=(0,eQ.NW)(t.language,e.enableAutoComplete,e.lspDisabledLanguages),t.prevAutoComplete=e.enableAutoComplete,t.originalLangOptions=e.languageOptions,t.renderLoading=!0,t.showExecutionEnvModal=e.showExecutionEnvModal,t.previousLangFromProps=e.defaultLanguage,t}if(e.defaultLanguage!==t.previousLangFromProps||e.languageOptions!==t.originalLangOptions){let n=n_(e.defaultLanguage,e.languageOptions,e.isReadonlyEditable);return e.defaultLanguage!==t.previousLangFromProps&&(n.lspState=(0,eQ.NW)(n.language,e.enableAutoComplete,e.lspDisabledLanguages)),n.showExecutionEnvModal=e.showExecutionEnvModal,n.prevAutoComplete=e.enableAutoComplete,n.originalLangOptions=e.languageOptions,n.previousLangFromProps=e.defaultLanguage,n.renderLoading=e.defaultLanguage!==t.previousLangFromProps,n}return e.enableAutoComplete!==t.prevAutoComplete&&(t.lspState=(0,eQ.NW)(t.language,e.enableAutoComplete,e.lspDisabledLanguages),t.prevAutoComplete=e.enableAutoComplete),t}componentDidUpdate(e){!this.props.hideEditor&&e.hideEditor&&this.editor&&this.editor.layout()}componentWillUnmount(){this.closeModal()}renderToolbarItems(e){let t=this.props[e];return t&&t.length?l.createElement("div",{className:"toolbar-custom-items"},t.map(e=>{if("string"!=typeof e.type)return e.type;let t=e.attrs||{};return l.createElement(t9.tA,(0,t0.A)({key:e.label},t,{className:e.classList,tabIndex:"0",onClick:e.callback,ariaRole:e.type}),e.label||e.text)})):null}renderEditor(){let{language:e,languageOptions:t,renderLoading:n}=this.state,i=this.props,{hideEditor:r,defaultLanguage:o,languageOptions:a,customToolBar:s,toolbarLeftItems:d,itemsBeforeLanguageSelector:c,toolbarStatus:u,languageSelectClassName:p,renderSettings:f,renderBeforeEditor:m,renderAfterEditor:h,loaderComponent:g,loaderProps:b,showPane:v,languageSelectStyles:y,languageOnLeft:x,autoCompleteClassName:_,showAutocompleteStatus:k,dbSchema:S,t:E,placeholderText:T}=i,L=(0,t2.A)(i,nb),w=t[e.value],I=`hr-monaco-editor-parent${r||n?" hr-monaco-editor-hide":""}`;return"mysql"!==e.value||S||(w.lsp="sql"),l.createElement("div",{className:I},l.createElement(nx,(0,t0.A)({},L,{language:e.value,syntax:w.syntax||"",code:w,lspEndpoint:w.lsp,fileExtension:w.extension,editorDidMount:this.editorDidMount,onCodeFold:this.onCodeFold,onLspWebsocketChange:this.onLspWebsocketChange,dbSchema:S,placeholderText:T})))}renderLoadingDiv(){let{loaderComponent:e,loaderProps:t}=this.props;return l.createElement("div",{className:"hr-monaco-loading-language",style:{height:this.props.height,width:this.props.width}},e?l.createElement(e,t):l.createElement("p",null,l.createElement("span",{className:"hr-monaco-loading-text"}," Loading Code ")))}renderLanguageSelector(){let{language:e,languages:t}=this.state,{languageSelectClassName:n,languageSelectStyles:i,t:r,customSelect:o=null}=this.props,a=`${n} select-language`;return e&&1===t.length?l.createElement("span",{className:a},l.createElement("span",{className:"select-language__label"},r("language"),": "),e.label):l.createElement(l.Fragment,null,l.createElement("label",{className:"select-language__label",id:"select-language-label",htmlFor:"select-language-input","aria-label":r("select_your_coding_language")},r("language")),o?o({value:e,options:t,onChange:this.setLanguage}):l.createElement(nm,{className:a,value:e,options:t,onChange:this.setLanguage,isClearable:!1,styles:i,isDisabled:!e||t.length<=1,inputId:"select-language-input","aria-labelledby":"select-language-label",menuId:"select-language-menu"}))}renderAutoCompleteStatus(){let{language:e,lspState:t}=this.state,{autoCompleteClassName:n,loaderComponent:i,t:r,showAutocompleteStatus:o}=this.props;return l.createElement(l.Fragment,null,l.createElement(nt,{status:t,language:e.label,className:n,loaderComponent:i,showAutocompleteStatus:o,t:r}),l.createElement("span",{className:"divider"}))}render(){let{renderLoading:e}=this.state,{renderSettings:t,renderBeforeEditor:n,renderAfterEditor:i,toolbarStatus:r,languageOnLeft:o,showAutocompleteStatus:a,showExecutionEnvInfoIcon:s}=this.props,d=this.renderLanguageSelector();return l.createElement("div",{className:"hr-monaco-editor"},l.createElement("div",{className:"editor-toolbar"},l.createElement("div",{className:"toolbar-left"},o&&d,r&&l.createElement("div",null,r),this.renderToolbarItems("toolbarLeftItems"),s&&this.executionEnvironmentInfoButton()),l.createElement("div",{className:"toolbar-right"},a&&this.renderAutoCompleteStatus(),this.renderToolbarItems("itemsBeforeLanguageSelector"),!o&&d,this.renderToolbarItems("customToolBar"),t&&t())),n&&n(),this.renderEditor(),e&&this.renderLoadingDiv(),i&&i())}}(0,s.A)(nk,"defaultProps",{showPane:!1,languageOptions:null,customToolBar:[],toolbarLeftItems:[],itemsBeforeLanguageSelector:[],toolbarStatus:"",hideEditor:!1,height:500,languageSelectClassName:"",renderSettings:eX(),editorDidMount:eX(),onLanguageChange:eX(),renderBeforeEditor:eX(),renderAfterEditor:eX(),loaderComponent:null,loaderProps:{},languageSelectStyles:{},languageOnLeft:!1,showAutocompleteStatus:!1,lspDisabledLanguages:[],onLspWebsocketChange:eX(),showExecutionEnvModal:!1,showExecutionEnvInfoIcon:!1,renderLineHighlight:"",t:ns(),disableExternalCopyPaste:!1});var nS=nk,nE=n(32485),nT=n.n(nE),nL=n(853582);class nw extends l.PureComponent{constructor(...e){super(...e),(0,s.A)(this,"onClick",()=>{let{setting:e,item:t,onSelect:n}=this.props;n(e.id,t.value)})}render(){let{value:e,item:t,setting:n}=this.props,i=e===t.value,r=nT()("settings-button",{"ui-btn-primary ":i,"ui-btn-default":!i});return l.createElement(t9.$n,{key:t.label,ariaRole:"radio","aria-checked":i,tabIndex:i?"0":"-1",className:r,onClick:this.onClick,"aria-label":`${t.label} ${n.label}`},t.label)}}let nI=["text","label","type","classList","callback"],nA=["mode","showModes","showIntellisense","theme","showTheme","customSetting","onChangeSettings","onToggleSettingsPane","tabSize","defaultLanguage","lspDisabledLanguages","enableAutoComplete"];var nR=e=>{var t;return t=class extends l.PureComponent{constructor(e){super(e),(0,s.A)(this,"id",void 0),(0,s.A)(this,"deprecationWarned",!1),(0,s.A)(this,"editor",void 0),(0,s.A)(this,"container",void 0),(0,s.A)(this,"containerRefCb",void 0),(0,s.A)(this,"preferencePane",void 0),(0,s.A)(this,"editorDidMount",e=>{this.editor=e,this.props.editorDidMount(e)}),(0,s.A)(this,"containerRefCb",e=>{this.container=e}),(0,s.A)(this,"onSelectSetting",(e,t)=>{let n=this.state[e];n!==t&&this.setState({[e]:t},()=>{this.props.onChangeSettings(e,t,n)})}),(0,s.A)(this,"toggleSettingsPane",()=>{this.setState({showPane:!this.state.showPane},()=>{let{onToggleSettingsPane:e}=this.props,{showPane:t}=this.state;e(t),t?this.addListeners():(this.removeListeners(),this.container.querySelector(".settings-toggle").focus())})}),(0,s.A)(this,"handleKeyNav",e=>{let t=this.preferencePane.current;if(this.state.showPane&&t)if(e.which===t1.Lb.ESC)return void this.toggleSettingsPane();else e.which===t1.Lb.TAB?(0,nL.Ay)(t,"[tabindex='0']")(e):e.which===t1.Lb.UP||e.which===t1.Lb.LEFT?this.moveButtonFocus(e,-1):(e.which===t1.Lb.DOWN||e.which===t1.Lb.RIGHT)&&this.moveButtonFocus(e,1)}),(0,s.A)(this,"handleClickOutSide",e=>{let t=this.container;t&&!t.contains(e.target)&&this.toggleSettingsPane()}),(0,s.A)(this,"renderSettings",()=>{let{showPane:e}=this.state,t=nT()("settings-toggle",{"settings-toggle--active":e});return l.createElement("div",{ref:this.containerRefCb,className:"hr-monaco-settings-editor"},l.createElement(t9.K0,{Icon:t7.MenuMoreIcon,btnText:"More",tabIndex:"0",className:t,onClick:this.toggleSettingsPane,"aria-haspopup":"true","aria-expanded":e,"aria-label":"Editor Settings",title:"Editor Settings",tooltip:!1}),this.renderPane())});const{theme:t,tabSize:n,mode:i,enableAutoComplete:r,defaultLanguage:o,useRandomId:a}=e;this.id=`kj-editor-${a?Math.floor(0x1000000*Math.random()).toString(32):""}`,this.state={theme:t,prevTheme:t,tabSize:n,intellisense:r,mode:i,showPane:!1,currentLanguage:o},this.preferencePane=l.createRef()}static getDerivedStateFromProps(e,t){return e.theme===t.prevTheme?null:{theme:e.theme,prevTheme:e.theme}}componentWillUnmount(){this.removeListeners()}getIntellisenseTooltipText(){let{lspDisabledLanguages:e,t}=this.props,n=tP.oN.filter(t=>0>e.indexOf(t)).map(e=>tP.Ay[e].label).join(", "),i=(0,eQ.IV)("autocompleteAvailableText",t);return`${i} ${n}`}focus(){this.editor&&this.editor.focus()}moveButtonFocus(e,t){let n,i=e.target.parentElement.children;(n=1===t?e.target===i[i.length-1]?i[0]:e.target.nextSibling:e.target===i[0]?i[i.length-1]:e.target.previousSibling)&&(e.preventDefault(),n.focus())}removeListeners(){window.removeEventListener("click",this.handleClickOutSide),document.removeEventListener("keydown",this.handleKeyNav)}addListeners(){window.addEventListener("click",this.handleClickOutSide),document.addEventListener("keydown",this.handleKeyNav)}renderCustomSettings(){let{renderCustomSettings:e}=this.props;return"function"!=typeof e?null:l.createElement("div",{className:"formgroup horizontal"},e())}getCustomSettingsContent(){this.deprecationWarned||(console.warn("Deprecation Warning: customSetting prop is deprecated, use renderCustomSetting prop"),this.deprecationWarned=!0);let{customSetting:e}=this.props;return e.length?l.createElement("div",null,e.map((e,t)=>{let{text:n,label:i,type:r,classList:o,callback:a}=e,s=(0,t2.A)(e,nI);return l.createElement("div",{key:t,className:"formgroup horizontal"},i&&l.createElement("label",{className:"hr-monaco-formgroup-label"},i),l.createElement("link"===r?"a":r,(0,t0.A)({tabIndex:"0",className:o,onClick:a},s),n))})):null}renderSetting(e){let{showTheme:t,showModes:n,showIntellisense:i,lspDisabledLanguages:r,defaultLanguage:o}=this.props;if(t1.Tn.THEME===e.id&&!t||t1.Tn.EDITOR_MODE===e.id&&!n||t1.Tn.AUTOCOMPLETE===e.id&&(!i||!tP.oN.includes(o)||r.includes(o)))return null;let a=`${this.id}-${e.id}`,s=this.state[e.id],d=t1.Tn.AUTOCOMPLETE===e.id,c=d?this.getIntellisenseTooltipText():"";return l.createElement("div",{key:e.id,"data-automation":`krakjack-${e.id}-setting`,className:"formgroup horizontal",role:"radiogroup","aria-labelledby":a},l.createElement("label",{className:"hr-monaco-formgroup-label ",id:a},e.label,d&&l.createElement(t9.m_,{content:c,align:"bottom","data-automation":"autocomplete-tooltip"},l.createElement("span",{tabIndex:0,"aria-label":"Info icon",role:"button"},l.createElement(t7.InfoIcon,null)))),l.createElement("div",{className:"inline"},l.createElement("div",{className:"ui-btn-group"},e.items.map(t=>l.createElement(nw,{setting:e,value:s,key:t.value,item:t,role:"radio",onSelect:this.onSelectSetting})))))}renderPane(){let{showPane:e}=this.state,{renderCustomSettings:t,t:n}=this.props,i=(0,eQ.bm)(n);return e?l.createElement("div",{className:"hr-monaco-pref-pane",role:"region",ref:this.preferencePane},l.createElement("div",{className:"pref-pane-arrow"}),i.map(e=>this.renderSetting(e)),t?this.renderCustomSettings():this.getCustomSettingsContent()):null}render(){let t=this.props,{mode:n,showModes:i,showIntellisense:r,theme:o,showTheme:a,customSetting:s,onChangeSettings:d,onToggleSettingsPane:c,tabSize:u,defaultLanguage:p,lspDisabledLanguages:f,enableAutoComplete:m}=t,h=(0,t2.A)(t,nA),{theme:g,tabSize:b,intellisense:v,mode:y,showPane:x}=this.state,_=!1;return(v!==m||v)&&!f.includes(p)&&tP.oN.includes(p)&&(_=v),l.createElement(e,(0,t0.A)({},h,{defaultLanguage:p,theme:g,tabSize:b,mode:y,enableAutoComplete:_,lspDisabledLanguages:f,showPane:x,renderSettings:this.renderSettings,editorDidMount:this.editorDidMount,intellisense:v}))}},(0,s.A)(t,"displayName",`withSettings(${(0,eQ.Mn)(e)})`),(0,s.A)(t,"defaultProps",{mode:"normal",showModes:!0,showIntellisense:!0,theme:"light",tabSize:4,enableAutoComplete:!1,showTheme:!0,customSetting:[],editorDidMount:eX(),onChangeSettings:eX(),onToggleSettingsPane:eX(),lspDisabledLanguages:[],useRandomId:!0,SettingsIcon:t7.MenuMoreIcon}),t};let nO=["enablePositionInfo","initialStatusMessage","statusBarChildren"];var nC=e=>{var t;return t=class extends l.Component{constructor(e){super(e),(0,s.A)(this,"disposable",void 0),(0,s.A)(this,"input",void 0),(0,s.A)(this,"cmdInputOptions",void 0),(0,s.A)(this,"onCmdKeyDown",e=>{let{cmdInputOptions:t,cmdInputOnclose:n}=this;!(t&&t.onKeyDown&&t.onKeyDown(e,e.target.value,()=>{e.preventDefault(),e.stopPropagation(),this.toggleCommandInput(!1),this.editor.focus()}))&&((e.keyCode===t1.Lb.ESC||t&&!1!==t.closeOnEnter&&e.keyCode===t1.Lb.ENTER)&&(this.input.blur(),e.preventDefault(),e.stopPropagation(),this.toggleCommandInput(!1),this.editor.focus()),e.keyCode===t1.Lb.ENTER&&n&&n(e.target.value,e))}),(0,s.A)(this,"onCmdKeyUp",e=>{this.cmdInputOptions&&this.cmdInputOptions.onKeyUp&&this.cmdInputOptions.onKeyUp(e,e.target.value,()=>{this.toggleCommandInput(!1)})}),(0,s.A)(this,"setStatusMessage",e=>{e!==this.state.statusMessage&&this.setState({statusMessage:e})}),(0,s.A)(this,"commandInputRef",e=>{this.input=e}),(0,s.A)(this,"toggleCommandInput",(e,t,n)=>{this.setState({enableCommandInput:e}),this.cmdInputOnclose=t,this.cmdInputOptions=n}),(0,s.A)(this,"editorDidMount",e=>{let{editorDidMount:t}=this.props;this.editor=e,t(e),this.setState({position:e.getPosition()}),this.disposable=e.onDidChangeCursorPosition(({position:e})=>{this.setState({position:e})})}),this.state={position:null,statusMessage:e.initialStatusMessage,enableCommandInput:!1}}componentDidUpdate(e,t){let{enableCommandInput:n}=this.state;t.enableCommandInput!==n&&n&&this.input&&(this.input.focus(),this.cmdInputOptions&&this.cmdInputOptions.selectValueOnOpen&&this.input.select())}componentWillUnmount(){this.disposable&&this.disposable.dispose()}render(){let t=this.props,{enablePositionInfo:n,initialStatusMessage:i,statusBarChildren:r}=t,o=(0,t2.A)(t,nO),{position:a,statusMessage:s,enableCommandInput:d}=this.state;return l.createElement("div",{className:"hr-monaco-editor-with-statusbar"},l.createElement(e,(0,t0.A)({},o,{editorDidMount:this.editorDidMount,setStatusMessage:this.setStatusMessage,toggleCommandInput:this.toggleCommandInput})),l.createElement("div",{className:"hr-monaco-editor-statusbar"},l.createElement("div",{style:{display:"flex"}},(s||d)&&l.createElement("div",{className:"statusbar-message-container"},l.createElement("div",{className:"statusbar-message"},s),d&&l.createElement("input",{ref:this.commandInputRef,className:"statusbar-command-input",type:"text",onKeyDown:this.onCmdKeyDown,onKeyUp:this.onCmdKeyUp,defaultValue:""})),r&&l.createElement("div",{className:"statusbar-children"},r)),n&&a&&l.createElement("div",{className:"statusbar-position"},"Line: ",a.lineNumber," Col: ",a.column)))}},(0,s.A)(t,"displayName",`withStatusBar(${(0,eQ.Mn)(e)})`),(0,s.A)(t,"defaultProps",{enablePositionInfo:!0,initialStatusMessage:"",editorDidMount:eX(),statusBarChildren:void 0}),t};let nM=["showSubmit","showCompileTest","compileButtonText","submitButtonText","onCompileTest","onSubmitCode","compileTestBlocked","submitBlocked","submitButtonSubText"];function nP(e){class t extends l.Component{constructor(e){super(e),(0,s.A)(this,"currentLanguage",void 0),(0,s.A)(this,"editor",void 0),(0,s.A)(this,"onCompileTest",e=>{e.persist();let{onCompileTest:t}=this.props;t({language:this.currentLanguage,code:this.editor.getValue()},e)}),(0,s.A)(this,"onSubmitCode",e=>{e.persist();let{onSubmitCode:t}=this.props;t({language:this.currentLanguage,code:this.editor.getValue()},e)}),(0,s.A)(this,"onLanguageChange",(e,t)=>{this.currentLanguage=e,this.props.onLanguageChange(e,t)}),(0,s.A)(this,"editorDidMount",e=>{this.editor=e,this.props.editorDidMount(e)}),this.currentLanguage=e.defaultLanguage}renderButtons(){let{submitButtonProps:e,compileButtonProps:t,compileButtonText:n,submitButtonText:i,showSubmit:r,showCompileTest:o,compileTestBlocked:a,submitBlocked:s}=this.props;return l.createElement("div",{className:"pmR pmL pmB plT run-code-wrapper"},r&&l.createElement(t9.jn,(0,t0.A)({},e,{onClick:this.onSubmitCode,disabled:!!s||void 0,className:"pull-right hr-monaco-submit"}),i),o&&l.createElement(t9.tA,(0,t0.A)({},t,{onClick:this.onCompileTest,disabled:!!a||void 0,className:"pull-right msR hr-monaco-compile hr-monaco__run-code"}),n))}render(){let t=this.props,{showSubmit:n,showCompileTest:i,compileButtonText:r,submitButtonText:o,onCompileTest:a,onSubmitCode:s,compileTestBlocked:d,submitBlocked:c,submitButtonSubText:u}=t,p=(0,t2.A)(t,nM);return l.createElement("div",null,l.createElement(e,(0,t0.A)({},p,{editorDidMount:this.editorDidMount,onLanguageChange:this.onLanguageChange})),u?l.createElement("div",{className:"hr-monaco-btn-wrapper"},this.renderButtons(),l.createElement("span",{className:"hr-monaco-sub-text"},u)):this.renderButtons())}}return(0,s.A)(t,"displayName",`withRunCode(${(0,eQ.Mn)(e)})`),(0,s.A)(t,"defaultProps",{showSubmit:!0,showCompileTest:!0,submitButtonProps:{},compileButtonProps:{},compileButtonText:"Run Code",submitButtonText:"Submit Code",submitButtonSubText:"",onLanguageChange:eX(),editorDidMount:eX(),compileTestBlocked:!1,submitBlocked:!1}),t}class nN extends l.Component{constructor(e){super(e),(0,s.A)(this,"input",void 0),(0,s.A)(this,"inputRefCb",e=>{this.input=e}),(0,s.A)(this,"onChange",e=>{let{onChange:t}=this.props,{value:n}=e.target;t(n);let i="",r=/^(\s)+/.test(n),o=/(\s)+$/.test(n);r&&o?i="* Leading and trailing spaces detected in custom input":r?i="* Leading spaces detected in custom input":o&&(i="* Trailing spaces detected in custom input"),this.setState({value:n,warningText:i})}),this.state={value:e.defaultValue||"",warningText:""}}componentDidMount(){this.input&&this.input.focus()}getValue(){return this.state.value}render(){let{value:e,warningText:t}=this.state,{className:n,showWarning:i}=this.props;return l.createElement("div",null,l.createElement(t9.pd,{type:"textarea",inputRef:this.inputRefCb,className:n,rows:"5",value:e,onChange:this.onChange,autoComplete:"off",autoCorrect:"off",autoCapitalize:"off",spellCheck:"false"}),i&&t&&l.createElement("span",{className:"block hr-monaco-input-warning"},t))}}(0,s.A)(nN,"defaultProps",{defaultValue:"",className:"",showWarning:!1,onChange:eX()});let nD=["onCheckboxToggle","CheckBoxComponent","InputComponent","inputProps","customInputWrapperClass","showStraySpaceWarning","onUploadClick","showCustomInput","showUploadCode"];function nj(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,i)}return n}function nU(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?nj(Object(n),!0).forEach(function(t){(0,s.A)(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):nj(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function nF(e){class t extends l.Component{constructor(e){super(e),(0,s.A)(this,"onCompileTest",void 0),(0,s.A)(this,"onSubmitCode",void 0),(0,s.A)(this,"inputRef",void 0),(0,s.A)(this,"inputRefCb",e=>{this.inputRef=e}),(0,s.A)(this,"onInputChange",e=>{this.setState({input:e});let{inputProps:t}=this.props;t.onChange&&t.onChange(e)}),(0,s.A)(this,"toggleInput",e=>{this.setState({showInput:e.target.checked}),this.props.onCheckboxToggle(e)}),this.state={input:"",showInput:!1},this.onCompileTest=this.addInputToCallback.bind(this,"onCompileTest"),this.onSubmitCode=this.addInputToCallback.bind(this,"onSubmitCode")}addInputToCallback(e,t,n){let i=this.props[e],{showInput:r}=this.state,o=t;r&&(o=nU(nU({},o),{},{custominput:this.inputRef.getValue()})),i(o,n)}render(){let{showInput:t}=this.state,n=this.props,{onCheckboxToggle:i,CheckBoxComponent:r,InputComponent:o,inputProps:a,customInputWrapperClass:s,showStraySpaceWarning:d,onUploadClick:c,showCustomInput:u,showUploadCode:p}=n,f=(0,t2.A)(n,nD),m=u||p;return l.createElement("div",{className:"hr-monaco-editor-with-input"},l.createElement(e,(0,t0.A)({},f,{onCompileTest:this.onCompileTest,onSubmitCode:this.onSubmitCode})),m&&l.createElement("div",{className:`pmR pmL pmB hr-monaco-custom-input-wrapper ${s}`},p&&l.createElement("div",null,l.createElement(t9.tA,{className:"upload-file mlR","data-analytics":"Upload File",type:"button",onClick:c},l.createElement("i",{className:"icon-upload ui-icon-upload"}),"Upload Code as File")),u&&l.createElement("div",{className:"checkBoxWrapper"},l.createElement(t9.Sc,{label:"Test against custom input",checked:t,onChange:this.toggleInput}),t&&l.createElement(o,(0,t0.A)({ref:this.inputRefCb},a,{onChange:this.onInputChange,showWarning:d,className:"custominput auto-width"})))))}}return(0,s.A)(t,"displayName",`withInput(${(0,eQ.Mn)(e)})`),(0,s.A)(t,"defaultProps",{inputProps:{defaultValue:""},onUploadClick:eX(),onCheckboxToggle:eX(),onCompileTest:eX(),onSubmitCode:eX(),CheckBoxComponent:t9.Sc,InputComponent:nN,showCustomInput:!0,showUploadCode:!0,customInputWrapperClass:"flex",showStraySpaceWarning:!0}),t}let nB=["mode","toggleCommandInput"];var nq=e=>{var t;return t=class extends l.PureComponent{constructor(...e){super(...e),(0,s.A)(this,"editor",void 0),(0,s.A)(this,"keyBuffer",void 0),(0,s.A)(this,"currentMacro",void 0),(0,s.A)(this,"currentMode",void 0),(0,s.A)(this,"vimMode",void 0),(0,s.A)(this,"emacsMode",void 0),(0,s.A)(this,"isRecording",void 0),(0,s.A)(this,"disposable",void 0),(0,s.A)(this,"editorDidMount",e=>{this.editor=e,this.setMode(this.props.mode),this.props.editorDidMount(e)})}componentDidUpdate(e){e.mode!==this.props.mode&&this.setMode(this.props.mode)}componentWillUnmount(){this.unbindModes()}unbindModes(){this.vimMode&&(this.vimMode.dispose(),this.vimMode=null,this.keyBuffer="",this.currentMacro="",this.currentMode="",this.props.setStatusMessage(""),this.props.toggleCommandInput(!1)),this.emacsMode&&(this.emacsMode.dispose(),this.emacsMode=null,this.props.setStatusMessage(""))}setMode(e){this.unbindModes(),this.keyBuffer="",this.currentMacro="",this.currentMode="","vim"===e?n.e(4527).then(n.bind(n,239395)).then(t=>{let{VimMode:n}=t;this.addExtension(n),this.vimMode=new n(this.editor),this.addListeners(this.vimMode),this.vimMode&&(this.vimMode.attach(),this.props.onMountMode(e,this.vimMode,t))}):"emacs"===e?n.e(2832).then(n.bind(n,463612)).then(t=>{let{EmacsExtension:n}=t,i=new n(this.editor);i.onDidMarkChange(e=>{this.props.setStatusMessage(e?"Mark Set!":"Mark Unset")}),i.onDidChangeKey(e=>{this.props.setStatusMessage(e||"EMACS")}),this.props.setStatusMessage("EMACS"),i.start(),this.emacsMode=i,this.props.onMountMode(e,i,t)}):this.props.onMountMode(e)}addExtension(e){e.defineExtension("openDialog",(e,t,n)=>{if(e.includes("recording")){let t=e.search(/\[([a-zA-Z0-9])\]/);if(t>-1)this.currentMacro=e[t+1],this.isRecording=!0;else{this.currentMacro="";return}this.updateStatusBar()}else e.includes("<input")&&(this.props.setStatusMessage(e.includes("regex")?"/":":"),this.props.toggleCommandInput(!0,t,n))}),e.defineExtension("closeDialog",()=>{this.keyBuffer=""})}updateStatusBar(){let{setStatusMessage:e}=this.props,t=`--${this.currentMode}--`;this.keyBuffer&&(t+=` , ${this.keyBuffer}`),this.currentMacro&&(t+=` , [recording](${this.currentMacro})`),e(t)}addAction(){this.editor&&(this.disposable=this.editor.addAction({id:"extension.vim",label:"Toggle VIM Mode",run:()=>{this.vimMode?(this.vimMode.dispose(),this.props.setStatusMessage(""),this.props.toggleCommandInput(!1)):this.setMode(this.props.mode)}}))}removeAction(){this.disposable&&this.disposable.dispose()}addListeners(e){this.currentMode="",e.on("vim-mode-change",e=>{if("object"==typeof e&&e.mode){let{mode:t,subMode:n}=e;"visual"===t?this.currentMode=(0,e2.sV)(n):this.currentMode=t.toUpperCase(),this.updateStatusBar()}}),e.on("vim-keypress",e=>{"string"==typeof e&&(this.keyBuffer+=e,"q"===e&&this.isRecording&&(this.currentMacro="",this.keyBuffer="",this.isRecording=!1),this.updateStatusBar())}),e.on("vim-command-done",()=>{this.keyBuffer="",this.updateStatusBar()})}render(){let t=this.props,{mode:n,toggleCommandInput:i}=t,r=(0,t2.A)(t,nB);return l.createElement(e,(0,t0.A)({},r,{editorDidMount:this.editorDidMount}))}},(0,s.A)(t,"displayName",`withModes(${(0,eQ.Mn)(e)})`),(0,s.A)(t,"defaultProps",{mode:"normal",editorDidMount:eX(),setStatusMessage:eX(),toggleCommandInput:eX(),onMountMode:eX()}),t},nz=n(407350),nH=n.n(nz);let nJ=["completionFuncInterval","onAnalytics"];var nV=e=>{var t;return t=class extends l.PureComponent{constructor(e){super(e),(0,s.A)(this,"callBacks",void 0),(0,s.A)(this,"currentLanguage",void 0),(0,s.A)(this,"totalCharsTyped",void 0),(0,s.A)(this,"editor",void 0),(0,s.A)(this,"focusLogged",void 0),(0,s.A)(this,"suggestionEnabled",void 0),(0,s.A)(this,"disposables",void 0),(0,s.A)(this,"throttledCompletion",void 0),(0,s.A)(this,"throttledCodeAction",void 0),(0,s.A)(this,"popupOpened",void 0),(0,s.A)(this,"completionEvents",void 0),(0,s.A)(this,"codeActionEvents",void 0),(0,s.A)(this,"editorDidMount",e=>{this.props.editorDidMount(e),this.editor=e,this.attachEditorEvents()}),(0,s.A)(this,"onAnalytics",(e,t,n,i=null,r=null,o=null)=>{let a={event_type:e,event_name:t};void 0!==n&&(a.event_value=n),void 0!==i&&(a.integer_event_value=i),r&&(a.metadata=r),this.props.onAnalytics(a,o)}),(0,s.A)(this,"onCompletionReceive",(e,t,n)=>{n===t1.NT.TEXT_DOCUMENT_COMPLETION&&(this.completionEvents.push(e),this.throttledCompletion(t,n)),n===t1.NT.TEXT_DOCUMENT_CODE_ACTION&&(this.codeActionEvents.push(e),this.throttledCodeAction(t,n)),this.props.onCompletionReceive(e)}),(0,s.A)(this,"reduceCompletionEvents",(e,t)=>{let n=t===t1.NT.TEXT_DOCUMENT_COMPLETION?this.completionEvents:this.codeActionEvents;if(!n.length)return;let i=n.reduce((e,t)=>(e.timeTaken+=t.timeTaken,e.totalItems+=t.totalItems,e),{timeTaken:0,totalItems:0}),r=n.map(e=>({startTime:e.startTime,timeTaken:e.timeTaken}));this.onAnalytics(e,t,void 0,void 0,{averageTimeTaken:i.timeTaken/n.length,averageItems:i.totalItems/n.length,currentTime:Date.now(),eventCount:n.length},{eventTimes:r}),t===t1.NT.TEXT_DOCUMENT_COMPLETION&&(this.completionEvents=[]),t===t1.NT.TEXT_DOCUMENT_CODE_ACTION&&(this.codeActionEvents=[])}),(0,s.A)(this,"onLanguageChange",(e,t)=>{let{onLanguageChange:n,languageOptions:i}=this.props;this.currentLanguage=e,this.completionEvents=[],this.codeActionEvents=[],n(e,t),i.languages.includes(e)?this.onAnalytics("change","KrackJackChangeLanguage",this.currentLanguage):this.onAnalytics("change","KrackJackChangeLanguageError",this.currentLanguage,void 0,{availableLangugages:i.languages,oldLanguage:t}),this.setInitialData()}),(0,s.A)(this,"onKeyDown",e=>{if(this.totalCharsTyped+=1,!this.suggestionEnabled)return void this.attachSuggestionEvents();if(e.keyCode!==d.KeyCode.Enter)return;let t=this.editor.getContribution("editor.contrib.suggestController").widget._value;if(!t||!t._ctxSuggestWidgetVisible.get())return;let n=t._ctxSuggestWidgetVisible._service._domNode,i=n.querySelectorAll(".monaco-list-row").length,r=n.querySelector(".monaco-list-row.focused");r&&this.onAnalytics("change","KrackJackAutoCompleteSelect",void 0,void 0,{currentTotal:i,index:parseInt(r.dataset.index,10)})}),(0,s.A)(this,"onFocus",()=>{this.focusLogged||(this.focusLogged=!0,this.onAnalytics("focus","KrackJackUserIsInsideTheEditor"))}),(0,s.A)(this,"onSubmitCode",(e,t)=>{let{onSubmitCode:n}=this.props;n(e,t),this.onAnalytics("change","KrackJackTotalCharactersTypedBeforeSubmit",this.totalCharsTyped)}),(0,s.A)(this,"onToggleSettingsPane",e=>{let{onToggleSettingsPane:t}=this.props;t(e),this.onAnalytics("Click","KrackJackShowPreferences",e?"Opened":"Closed")}),(0,s.A)(this,"onShowSuggestion",()=>{this.popupOpened||(this.popupOpened=!0,this.onAnalytics("change","KrackJackAutoCompletePopUp","shown"))}),(0,s.A)(this,"onHideSuggestion",()=>{this.popupOpened&&(this.popupOpened=!1,this.onAnalytics("change","KrackJackAutoCompletePopUp","closed"))}),(0,s.A)(this,"onSelectSuggestion",e=>{this.onAnalytics("change","KrackJackAutoCompleteSelect",void 0,void 0,{currentTotal:e.model.items.length,index:e.index})}),(0,s.A)(this,"onChangeSettings",(e,t,n)=>{let{onChangeSettings:i}=this.props;i(e,t,n);let r=e,o=t;switch(e){case"theme":r="EditorTheme";break;case"tabSize":r="EditorSpace",o=`${t}`;break;case"mode":r="EditorMode",o=t[0].toUpperCase()+t.substring(1);break;case"intellisense":r="AutoComplete",o=t?"on":"off"}this.onAnalytics("Click",`KrackJack${r}`,o)}),(0,s.A)(this,"onPaste",(e,t)=>{this.props.onPaste(e,t),this.onAnalytics("Change","KrackJackPaste",t.length)}),(0,s.A)(this,"onReadonlyType",()=>{this.onAnalytics("Change","KrackJackReadonlyType")}),(0,s.A)(this,"onLspWebsocketChange",e=>{let{event:t,eventData:n}=e,i={[t1.tO.CONNECT]:["Connect","LspWebsocketConnect"],[t1.tO.RECONNECT]:["Reconnect","LspWebsocketReconnect",void 0,n.retryCount],[t1.tO.ERROR]:["Error","LspWebsocketConnectError"],[t1.tO.CLOSE]:["Close","LspWebsocketClose"],[t1.g5.CONNECT]:["Connect","LspClientConnect"],[t1.g5.DISCONNECT]:["Disconnect","LspClientDisconnect"],[t1.g5.ERROR]:["Error","LspClientError",void 0,void 0,n],[t1.g5.CLOSE]:["Close","LspClientClose"],[t1.g5.READY]:["Initialize","LspClientInitialize",void 0,void 0,n]};if(Array.isArray(i[t])){let e=i[t];this.onAnalytics(...e)}this.props.onLspWebsocketChange(e)}),this.currentLanguage=e.defaultLanguage||"",this.setInitialData(),this.disposables=[],this.completionEvents=[],this.codeActionEvents=[],this.throttledCompletion=nH()((...e)=>this.reduceCompletionEvents(...e),e.completionFuncInterval,{leading:!1,trailing:!0}),this.throttledCodeAction=nH()((...e)=>this.reduceCompletionEvents(...e),e.completionFuncInterval,{leading:!1,trailing:!0}),this.popupOpened=!1}setInitialData(){this.totalCharsTyped=0,this.focusLogged=!1,this.suggestionEnabled=!1}componentWillUnmount(){this.throttledCompletion.flush(),this.throttledCodeAction.flush(),this.disposables.forEach(e=>e.dispose())}attachEditorEvents(){this.disposables.push(this.editor.onKeyDown(this.onKeyDown)),this.disposables.push(this.editor.onDidFocusEditorText(this.onFocus))}attachSuggestionEvents(){let e=this.editor.getContribution("editor.contrib.suggestController").widget._value;if(!e)return;this.suggestionEnabled=!0;let{disposables:t}=this;t.push(e.onDidShow(this.onShowSuggestion)),t.push(e.onDidHide(this.onHideSuggestion)),t.push(e.onDidSelect(this.onSelectSuggestion))}render(){let t=this.props,{completionFuncInterval:n,onAnalytics:i}=t,r=(0,t2.A)(t,nJ);return l.createElement(e,(0,t0.A)({},r,{editorDidMount:this.editorDidMount,onSubmitCode:this.onSubmitCode,onLanguageChange:this.onLanguageChange,onChangeSettings:this.onChangeSettings,onToggleSettingsPane:this.onToggleSettingsPane,onCompletionReceive:this.onCompletionReceive,onPaste:this.onPaste,onLspWebsocketChange:this.onLspWebsocketChange,onReadonlyType:this.onReadonlyType}))}},(0,s.A)(t,"displayName",`withMetrics(${(0,eQ.Mn)(e)})`),(0,s.A)(t,"defaultProps",{completionFuncInterval:5e3,editorDidMount:eX(),onAnalytics:eX(),onLanguageChange:eX(),onSubmitCode:eX(),onChangeSettings:eX(),onToggleSettingsPane:eX(),onCompletionReceive:eX(),onPaste:eX(),onLspWebsocketChange:eX()}),t};let n$=(0,eQ.Zz)(nV,nF,nP,nR,nC,nq)(nS);var nW=n$},493209(e,t,n){"use strict";let i={c:{mime:"text/x-csrc",label:"C",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"#include <stdio.h>\n#include <string.h>\n#include <math.h>\n#include <stdlib.h>\n\nint main() {\n\n    /* Enter your code here. Read input from STDIN. Print output to STDOUT */    \n    return 0;\n}\n",suffix:"clang",langId:1,lsp:"c",extension:"c"},cpp:{mime:"text/x-c++src",label:"C++11",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"#include <cmath>\n#include <cstdio>\n#include <vector>\n#include <iostream>\n#include <algorithm>\nusing namespace std;\n\n\nint main() {\n    /* Enter your code here. Read input from STDIN. Print output to STDOUT */   \n    return 0;\n}\n",suffix:"clang",langId:2,lsp:"cpp",extension:"cpp"},java:{mime:"text/x-java",label:"Java 7",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.math.*;\nimport java.util.regex.*;\n\npublic class Solution {\n\n    public static void main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution. */\n    }\n}",suffix:"java",langId:3,lsp:"java",extension:"java"},csharp:{mime:"text/x-csharp",label:"C#",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"using System;\nusing System.Collections.Generic;\nusing System.IO;\nclass Solution {\n    static void Main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution */\n    }\n}",suffix:"csharp",langId:9,lsp:"csharp",extension:"cs"},hack:{mime:"text/x-hhvm",label:"Hack",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",defaultText:'use namespace HH\\Lib\\IO;\n\n<<__EntryPoint>>\nasync function main(): Awaitable<void> {\n await IO\request_output()->writeAllAsync("Hello World!\n");\n',fold:"brace",langId:82,extension:"hack"},haskell:{mime:"text/x-haskell",label:"Haskell",headEnd:"-- Head ends here",tailStart:"-- Tail starts here",fold:"indent",defaultText:"-- Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:12,extension:"hs"},php:{mime:"text/x-php",label:"PHP",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:'<?php\n$_fp = fopen("php://stdin", "r");\n/* Enter your code here. Read input from STDIN. Print output to STDOUT */\n\n?>',suffix:"php",langId:7,lsp:"php",extension:"php"},python:{mime:"text/x-python",label:"Python 2",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"python",langId:5,lsp:"python",extension:"py"},perl:{mime:"text/x-perl",label:"Perl",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"brace",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:6,extension:"pl"},ruby:{mime:"text/x-ruby",label:"Ruby",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"ruby",langId:8,extension:"rb",lsp:"ruby"},bash:{mime:"text/x-sh",label:"BASH",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"brace",defaultText:"",suffix:"",langId:14,extension:"sh",syntax:"shell",lsp:"bash"},oracle:{mime:"text/x-plsql",label:"Oracle (PL/SQL enabled)",fold:"indent",defaultText:"",suffix:"",langId:11,extension:"sql",syntax:"sql",lsp:"sql",headEnd:"",tailStart:""},mysql:{mime:"text/x-plsql",label:"MySQL",fold:"indent",defaultText:"",suffix:"",langId:10,extension:"sql",lsp:"mysql",headEnd:"",tailStart:""},sql:{mime:"text/x-plsql",label:"SQL",fold:"indent",defaultText:"",suffix:"",syntax:"mysql",extension:"sql",lsp:"sql",headEnd:"",tailStart:""},postgresql:{mime:"text/x-plsql",label:"PostgreSQL",fold:"indent",defaultText:"",suffix:"",langId:78,extension:"sql",lsp:"sql",headEnd:"",tailStart:""},clojure:{mime:"text/x-scheme",label:"Clojure",headEnd:"; Head ends here",tailStart:"; Tail starts here",fold:"indent",defaultText:"; Enter your code here. Read input from STDIN. Print output to STDOUT\n;",suffix:"",langId:13,extension:"clj"},scala:{mime:"text/x-scala",label:"Scala",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"object Solution {\n\n    def main(args: Array[String]) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution\n*/\n    }\n}",suffix:"",langId:15,lsp:"scala",extension:"scala"},code:{mime:"text/plain",label:"Generic",fold:"brace",suffix:"",extension:"txt",defaultText:"",headEnd:"",tailStart:""},text:{mime:"text/plain",label:"Plain Text",fold:"indent",defaultText:"",suffix:"",langId:28,extension:"txt",headEnd:"",tailStart:""},markdown:{mime:"text/markdown",label:"Markdown",fold:"indent",defaultText:"",suffix:"",langId:80,extension:"md",headEnd:"",tailStart:""},brainfuck:{mime:"text/plain",label:"Brainf**k",fold:"indent",suffix:"",langId:19,extension:"bf",defaultText:"",headEnd:"",tailStart:""},javascript:{mime:"text/javascript",label:"JavaScript (Node.js)",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:'function processData(input) {\n    //Enter your code here\n} \n\nprocess.stdin.resume();\nprocess.stdin.setEncoding("ascii");\n_input = "";\nprocess.stdin.on("data", function (input) {\n    _input += input;\n});\n\nprocess.stdin.on("end", function () {\n   processData(_input);\n});\n',suffix:"tern",langId:20,lsp:"javascript",extension:"js"},typescript:{mime:"text/typescript",label:"TypeScript",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"'use strict';\n\nprocess.stdin.resume();\nprocess.stdin.setEncoding('utf-8');\nlet inputString: string = '';\nlet inputLines: string[] = [];\nlet currentLine: number = 0;\nprocess.stdin.on('data', function(inputStdin: string): void {\n    inputString += inputStdin;\n});\n\nprocess.stdin.on('end', function(): void {\n    inputLines = inputString.split('\\n');\n    inputString = '';\n    main();\n});\n\nfunction readLine(): string {\n    return inputLines[currentLine++];\n}\n\nfunction main() {\n    // Enter your code here\n}",suffix:"",langId:66,lsp:"typescript",extension:"ts"},d:{mime:"text/x-d",label:"D",fold:"brace",defaultText:"/* Enter your code here. Read input from STDIN. Print output to STDOUT */",suffix:"",langId:22,extension:"d",headEnd:"",tailStart:""},go:{mime:"text/x-go",label:"Go",fold:"brace",defaultText:'package main\nimport "fmt"\n\nfunc main() {\n //Enter your code here. Read input from STDIN. Print output to STDOUT\n}',suffix:"go",langId:21,lsp:"go",extension:"go",headEnd:"",tailStart:""},lua:{mime:"text/x-lua",label:"Lua",headEnd:"-- Head ends here",tailStart:"-- Tail starts here",fold:"indent",defaultText:"-- Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:18,extension:"lua"},erlang:{mime:"text/x-erlang",label:"Erlang",fold:"indent",defaultText:"% Enter your code here. Read input from STDIN. Print output to STDOUT\n% Your class should be named solution\n\n-module(solution).\n-export([main/0]).\n\nmain() ->\n	.\n",suffix:"",langId:16,extension:"erl",headEnd:"",tailStart:""},sbcl:{mime:"text/x-common-lisp",label:"Common Lisp (SBCL)",headEnd:"; Head ends here",tailStart:"; Tail starts here",fold:"indent",defaultText:";; Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:26,extension:"sbcl"},ocaml:{mime:"text/x-ocaml",label:"OCaml",fold:"indent",defaultText:"(* Enter your code here. Read input from STDIN. Print output to STDOUT *)",suffix:"",langId:23,extension:"ml",headEnd:"",tailStart:""},pascal:{mime:"text/x-pascal",label:"Pascal",headEnd:"{ Head ends here }",tailStart:"{ Tail starts here }",fold:"indent",defaultText:"(* Enter your code here. Read input from STDIN. Print output to STDOUT *)",suffix:"",langId:25,extension:"pas"},python3:{mime:"text/x-python",label:"Python 3",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"python3",langId:30,lsp:"python3",extension:"py",syntax:"python"},groovy:{mime:"text/x-groovy",label:"Groovy",headEnd:"// Head ends here",tailStart:"// Tail starts here",fold:"brace",defaultText:"//Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:31,extension:"groovy"},text_pseudo:{mime:"text/plain",label:"Plain Text",fold:"indent",suffix:"",langId:7,extension:"txt",defaultText:"",headEnd:"",tailStart:""},objectivec:{mime:"text/x-csrc",label:"Objective-C",headEnd:"// Head ends here",tailStart:"// Tail starts here",fold:"brace",defaultText:"//Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"clang",langId:32,extension:"m",syntax:"objective-c"},fsharp:{mime:"text/x-fsharp",label:"F#",headEnd:"// Head ends here",tailStart:"// Tail starts here",fold:"indent",defaultText:"//Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:33,extension:"fs"},visualbasic:{mime:"text/x-vb",label:"VB.NET",headEnd:"' Head ends here",tailStart:"' Tail starts here",fold:"indent",defaultText:"'Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:37,extension:"vb",syntax:"vb"},cobol:{mime:"text/x-cobol",label:"COBOL",headEnd:"* Head ends here",tailStart:"* Tail starts here",fold:"indent",defaultText:"*Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:36,extension:"cobol"},tsql:{mime:"text/x-plsql",label:"MS SQL Server",suffix:"",langId:42,extension:"tsql",syntax:"sql",defaultText:"",lsp:"sql",headEnd:"",tailStart:""},lolcode:{label:"LOLCODE",headEnd:"BTW Head ends here",tailStart:"BTW Tail starts here",fold:"indent",defaultText:"BTW Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:38,extension:"lolcode"},smalltalk:{mime:"text/x-stsrc",label:"Smalltalk",headEnd:'" Head ends here"',tailStart:'" Tail starts here"',fold:"indent",defaultText:'"Enter your code here. Read input from STDIN. Print output to STDOUT"',suffix:"",langId:39,extension:"st",syntax:"st"},tcl:{mime:"text/x-tcl",label:"Tcl",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"brace",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:40,extension:"tcl"},html:{mime:"text/html",label:"HTML",headEnd:"\x3c!-- Head ends here --\x3e",tailStart:"\x3c!-- Tail starts here --\x3e",fold:"tag",defaultText:"\x3c!-- Enter your code here --\x3e",suffix:"",extension:"html"},css:{mime:"text/css",label:"CSS",headEnd:"/* Head ends here */",tailStart:"/* Tails starts here */",fold:"brace",defaultText:"/* Enter your code here*/",suffix:"",extension:"css"},java8:{mime:"text/x-java",label:"Java 8",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*;\nimport java.util.*;\n\npublic class Solution {\n\n    public static void main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution. */\n    }\n}",suffix:"java",langId:43,lsp:"java",extension:"java",syntax:"java"},db2:{mime:"text/x-plsql",label:"DB2",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"indent",suffix:"",langId:44,extension:"db2",syntax:"sql",lsp:"sql",defaultText:""},octave:{mime:"text/x-octave",label:"Octave",headEnd:"# Head ends here",tailStart:"# Tail starts here ",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:46,extension:"octave"},r:{mime:"text/x-rsrc",label:"R",headEnd:"# Head ends here",tailStart:"# Tail starts here ",fold:"brace",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:24,extension:"r"},xquery:{mime:"application/xquery",label:"XQuery",headEnd:"(: Head ends here :)",tailStart:"(: Tail starts here :)",fold:"indent",defaultText:"(: Enter your code here. Read input from STDIN. Print output to STDOUT :)",suffix:"",langId:48,extension:"xquery"},racket:{mime:"text/x-scheme",label:"Racket",headEnd:"; Head ends here",tailStart:"; Tail starts here",fold:"brace",defaultText:"#lang racket\n; Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:49,extension:"rkt"},xml:{mime:"text/xml",label:"XML",headEnd:"\x3c!-- Head ends here --\x3e",tailStart:"\x3c!-- Tail starts here --\x3e",fold:"tag",defaultText:"\x3c!-- Enter your code here --\x3e",suffix:"",extension:"xml"},rust:{mime:"text/x-rustsrc",label:"Rust",headEnd:"// Head ends here",tailStart:"// Tail starts here",fold:"brace",defaultText:"// Enter your code here ",suffix:"",langId:50,extension:"rs"},swift:{mime:"text/x-swift",label:"Swift",tailStart:"// Tail starts here",fold:"brace",defaultText:"import Foundation\n\n// Enter your code here ",suffix:"swift",langId:51,extension:"swift",lsp:"swift",headEnd:""},fortran:{mime:"text/x-fortran",label:"Fortran",headEnd:"! Head ends here",tailStart:"! Tail starts here",fold:"indent",defaultText:"! Enter your code here ",suffix:"",langId:54,extension:"fortran"},elixir:{mime:"text/elixir",label:"Elixir",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"defmodule Solution do\n#Enter your code here. Read input from STDIN. Print output to STDOUT\nend",suffix:"",langId:52,extension:"ex"},ada:{mime:"text/x-adasrc",label:"Ada",headEnd:"-- Head ends here",tailStart:"-- Tail starts here",fold:"indent",defaultText:"with Ada.Text_IO, Ada.Integer_Text_IO;\nuse Ada;\n\nprocedure Solution is\n-- Enter your code here. Read input from STDIN. Print output to STDOUT\n\n\nend Solution",suffix:"",langId:53,extension:"ada"},nim:{mime:"text/nim",label:"Nim",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here ",suffix:"",extension:"nim"},julia:{mime:"text/x-julia",label:"Julia",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here ",suffix:"",langId:57,extension:"julia"},pypy:{mime:"text/x-python",label:"Pypy 2",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:61,extension:"py",syntax:"python"},pypy3:{mime:"text/x-python",label:"Pypy 3",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",langId:62,extension:"py",syntax:"python"},cpp14:{mime:"text/x-c++src",label:"C++14",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"#include <cmath>\n#include <cstdio>\n#include <vector>\n#include <iostream>\n#include <algorithm>\nusing namespace std;\n\n\nint main() {\n    /* Enter your code here. Read input from STDIN. Print output to STDOUT */   \n    return 0;\n}\n",suffix:"clang",langId:58,lsp:"cpp",extension:"cpp",syntax:"cpp"},coffeescript:{mime:"text/x-coffeescript",label:"CoffeeScript",headEnd:"# Head ends here",tailStart:"# Tail starts here",fold:"indent",defaultText:"# Enter your code here",suffix:"",langId:59,extension:"coffeescript"},kotlin:{mime:"text/x-kotlin",label:"Kotlin",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*\nimport java.util.*\n\nfun main(args: Array<String>) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. */\n}",suffix:"",lsp:"kotlin",langId:71,extension:"kt"},dart:{mime:"text/x-dart",label:"Dart",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"// Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",lsp:"dart",langId:27,extension:"dart"},whitespace:{label:"Whitespace",headEnd:"Head ends here",tailStart:"Tail starts here",fold:"indent",defaultText:"Enter your code here. Read input from STDIN. Print output to STDOUT",suffix:"",extension:"ws"},java15:{mime:"text/x-java",label:"Java 15",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*;\nimport java.util.*;\n\npublic class Solution {\n\n    public static void main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution. */\n    }\n}",suffix:"java",langId:75,lsp:"java15",extension:"java",syntax:"java"},java17:{mime:"text/x-java",label:"Java 17",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*;\nimport java.util.*;\n\npublic class Solution {\n\n    public static void main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution. */\n    }\n}",suffix:"java",langId:79,lsp:"java17",extension:"java",syntax:"java"},java21:{mime:"text/x-java",label:"Java 21",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"import java.io.*;\nimport java.util.*;\n\npublic class Solution {\n\n    public static void main(String[] args) {\n        /* Enter your code here. Read input from STDIN. Print output to STDOUT. Your class should be named Solution. */\n    }\n}",suffix:"java",langId:81,lsp:"java21",extension:"java",syntax:"java"},cpp20:{mime:"text/x-c++src",label:"C++20",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"#include <cmath>\n#include <cstdio>\n#include <vector>\n#include <iostream>\n#include <algorithm>\nusing namespace std;\n\n\nint main() {\n    /* Enter your code here. Read input from STDIN. Print output to STDOUT */   \n    return 0;\n}\n",suffix:"clang",langId:76,lsp:"cpp",extension:"cpp",syntax:"cpp"},cpp23:{mime:"text/x-c++src",label:"C++23",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"brace",defaultText:"#include <cmath>\n#include <cstdio>\n#include <vector>\n#include <iostream>\n#include <algorithm>\nusing namespace std;\n\n\nint main() {\n    /* Enter your code here. Read input from STDIN. Print output to STDOUT */   \n    return 0;\n}\n",suffix:"clang",langId:80,lsp:"cpp23",extension:"cpp",syntax:"cpp"},verilog:{mime:"text/x-verilog",label:"Verilog",headEnd:"/* Head ends here */",tailStart:"/* Tail starts here */",fold:"indent",defaultText:"module main;\n  initial\n    begin\n      /* Enter your code here. Read input from STDIN. Print output to STDOUT */\n      \n      $finish;\n    end\nendmodule",suffix:"",langId:77,extension:"v"}},r=Object.keys(i).filter(e=>void 0!==i[e].lsp);t.Ay=i,n.d(t,{},{mN:i,oN:r,x8:"file:///workspace"})},806723(e,t,n){"use strict";var i=n(926240),r=n(493209),o=n(947321);function a(e,t,n,r){let o=[];if(r.head){let e=t.endsWith("\n")?t:`${t}
`;o.push({range:new i.Range(1,1,1,1),text:e})}if(r.tail){let r=t.startsWith("\n")?n:`
${n}`,a=e.getModel().getLineCount()+1;o.push({range:new i.Range(a,1,a,1),text:r})}0!==o.length&&e.executeEdits("krackjack",o)}function s(e,t){e.applyEdits([{range:e.getFullModelRange(),text:t,forceMoveMarkers:!0}])}function l(e){return({[o.xx.LINEWISE]:o.xx.VISUAL_LINE,[o.xx.BLOCKWISE]:o.xx.VISUAL_BLOCK})[e]||o.xx.VISUAL}n.d(t,{gl:()=>s,rZ:()=>a,sV:()=>l},{WP:(e,t)=>{let n=r.Ay[t].extension;return`${e||"file"}.${n}`}})}}]);