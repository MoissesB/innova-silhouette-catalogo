const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const code=fs.readFileSync('language-copy.js','utf8');const context={window:{}};vm.runInNewContext(code,context);const copy=context.window.INNOVA_SILHOUETTE_TEXT;
test('complete card descriptions cover sun/optical frames, combined finishes/shapes and translated materials',()=>{
 const text="Lignes d'Or L024 es una montura óptica Silhouette en Titanio chapado en oro de 23 quilates, disponible en 3 acabados y 3 formas verificados para la selección profesional de Innova Eyewear.";
 const en=copy.description(text,'en');assert.match(en,/23-carat gold-plated titanium/);assert.match(en,/3 verified finishes and 3 lens shapes/);assert.doesNotMatch(en,/montura|disponible|quilates/);
 const sun='Fusion L800 es una gafa de sol Silhouette en Oro macizo de 18 quilates Titanio chapado en oro de 23 quilates, disponible en 1 acabados verificados para la selección profesional de Innova Eyewear.';
 assert.match(copy.description(sun,'en'),/sunglass frame made from 18-carat solid gold 23-carat gold-plated titanium, available in 1 verified finish /);
 assert.match(copy.description(sun,'fr'),/monture solaire Silhouette en Or massif 18 carats Titane plaqué or 23 carats, proposée en 1 finition vérifiée /);
});
test('missing official material does not become an invented material or a null label',()=>{
 const text='Momentum Aurum es una montura óptica Silhouette en null, disponible en 4 acabados verificados para la selección profesional de Innova Eyewear.';
 assert.doesNotMatch(copy.description(text,'en'),/null|undefined|titanium/);
 assert.equal(copy.description(text,'es'),null);
});
test('dynamic product image labels and footer copy are translated without changing model names',()=>{
 assert.equal(copy.finish('ELISE, forma NG, color Blue, vista 1 de 21','en'),'ELISE, shape NG, colour Blue, view 1 of 21');
 assert.equal(copy.finish('© 2026 Todos los derechos reservados.','fr'),'© 2026 Tous droits réservés.');
});
