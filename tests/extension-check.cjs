const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../extension');const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json')));
assert.equal(manifest.manifest_version,3);assert.deepEqual(manifest.permissions,['storage','offscreen']);assert.deepEqual(manifest.content_scripts[0].matches,['https://chatgpt.com/*','https://gemini.google.com/*','https://claude.ai/*','https://chat.ilmu.ai/*','https://kimi.ai/*','https://www.kimi.ai/*','https://chat.deepseek.com/*','https://chat.mistral.ai/*','https://www.perplexity.ai/*','https://grok.com/*','https://copilot.com/*','https://copilot.microsoft.com/*']);assert(!manifest.externally_connectable);assert(!manifest.web_accessible_resources);assert(!manifest.host_permissions);
const paths=[manifest.background.service_worker,manifest.action.default_popup,manifest.options_ui.page,...Object.values(manifest.icons),...manifest.content_scripts.flatMap(c=>c.js)];
assert.equal(manifest.content_scripts[0].run_at,'document_start','Keyboard protection must register before host-page shortcuts');
for(const file of paths)assert(fs.existsSync(path.join(root,file)),file+' missing');
for(const file of fs.readdirSync(root).filter(name=>name.endsWith('.html'))){const html=fs.readFileSync(path.join(root,file),'utf8');assert(!/<script(?![^>]*\bsrc=)[^>]*>\s*\S/i.test(html),'inline script in '+file);for(const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)){if(['https://chromewebstore.google.com/detail/niigfilohahibifkbgoeojdkbidcapge/reviews','https://buymeacoffee.com/cikguik'].includes(match[1]) && match[0].startsWith('href='))continue;assert(!/^https?:/.test(match[1]),'remote dependency '+match[1]);assert(fs.existsSync(path.join(root,match[1])),match[1]+' missing');}}
console.log('Manifest, permissions, packaged references and inline-script checks passed.');

assert(manifest.content_security_policy.extension_pages.includes("connect-src 'self'"));
const bytes=fs.readdirSync(root,{recursive:true,withFileTypes:true}).filter(x=>x.isFile()).reduce((n,x)=>n+fs.statSync(path.join(x.parentPath,x.name)).size,0);assert(bytes<=90000000,'Package exceeds 90 MB');console.log('Package bytes:',bytes);

