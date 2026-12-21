// Build an offline edition with no external assets.
const fs=require('node:fs');
const read=f=>fs.readFileSync('docs/'+f,'utf8');
const uri=(file,mime)=>'data:'+mime+';base64,'+fs.readFileSync('docs/'+file).toString('base64');
const css=read('style.css').replace(/url\((fonts\/[^)]+)\)/g,(_,font)=>'url('+uri(font,'font/ttf')+')');
const page=read('index.html').replaceAll('mark.svg',uri('mark.svg','image/svg+xml'))
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
 .replace(/<script src="([^"]+)"><\/script>/g,(_,file)=>'<script>'+read(file).replace(/<\/script/gi,'<\\/script')+'</script>')
 .replace('</body>',()=>'<template id="corner-license">'+read('github-corners-LICENSE.txt')+'</template><template id="font-licenses">'+['nunito','fraunces'].map(f=>read('fonts/'+f+'-OFL.txt').replaceAll('<','&lt;')).join('\n')+'</template></body>');
fs.writeFileSync('Rattle-Academy.html',page);
