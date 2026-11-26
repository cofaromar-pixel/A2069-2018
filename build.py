# Une src/ en un único HTML. Uso: python -I build.py
import os, sys
base = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(base, 'src')
read = lambda f: open(os.path.join(src, f), encoding='utf-8').read()
shell = read('shell.html')
data = '\n'.join(read(f) for f in ['data-norma.js', 'data-guia-a.js', 'data-guia-b.js', 'data-guia-c.js', 'data-extra.js'])
page = shell.replace('/*STYLES*/', read('styles.css')).replace('/*DATA*/', data).replace('/*APP*/', read('app.js'))
# Versión para publicar como artifact (sin esqueleto: lo agrega la plataforma)
open(os.path.join(base, 'artifact.html'), 'w', encoding='utf-8').write(page)
# Versión local para abrir con doble clic en el navegador
full = ('<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        + page.split('<header', 1)[0] + '</head>\n<body>\n<header' + page.split('<header', 1)[1] + '\n</body>\n</html>\n')
open(os.path.join(base, 'Guia_BPD_2069.html'), 'w', encoding='utf-8').write(full)
print('ok', len(page))
