const fs=require("fs");
const [,,inp,outp]=process.argv;
let s=fs.readFileSync(inp,"utf8");
const STYLE="<style>body,input,button,select,textarea,optgroup,option{text-transform:uppercase}input[type=password],input[type=email],input[type=url]{text-transform:none}</style>";
const before=(s.match(/<\/head>/g)||[]).length;
if(!s.includes("text-transform:uppercase")) s=s.split("</head>").join(STYLE+"</head>");
const after=(s.match(/text-transform:uppercase/g)||[]).length;
fs.writeFileSync(outp,s);
console.log("heads="+before+" styleInjected="+after+" bytes="+Buffer.byteLength(s));
