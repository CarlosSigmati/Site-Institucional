import { mkdir, copyFile } from 'node:fs/promises';
const files = ['index.html', 'curriculo.html', 'projeto-site.html', 'Controle/curriculo.js', 'css/portfolio.css', 'Img/eu.jpg'];
for (const file of files) {
    const destination = new URL('../dist/' + file, import.meta.url);
    await mkdir(new URL('.', destination), { recursive: true });
    await copyFile(new URL('../' + file, import.meta.url), destination);
}
console.log('Portfólio gerado em dist.');
