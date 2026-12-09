const fs=require("fs");const s=fs.readFileSync(process.argv[2],"utf8");
const start=process.argv[3];const len=Number(process.argv[4]||900);
const i=s.indexOf(start);console.log(i<0?"NAO ACHOU":JSON.stringify(s.slice(i,i+len)));
