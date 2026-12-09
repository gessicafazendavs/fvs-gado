const fs=require("fs");const s=fs.readFileSync(process.argv[2],"utf8");
const p=process.argv[3];const i=s.indexOf(p);console.log(JSON.stringify(s.slice(i-460,i+120)));
