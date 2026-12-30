import{readFileSync as r}from'fs'
let a=r(process.argv[2],'utf8').split('\n');a.at(-1)==''&&a.pop();console.log(a.map(l=>l.replace(/(.)(.)/gu,'$2$1')).join('\n'))
