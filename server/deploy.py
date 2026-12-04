#!/usr/bin/env python3
"""Заливка choice7.ru на наш хостинг reg.ru (u3622302, сайт /www/choice7.ru).

  python3 -I server/deploy.py            — сайт, админка (panel.html) и сервер сохранения.
                                           Каталог data.js НЕ трогает: его правит клиент из админки.
  python3 -I server/deploy.py --migrate  — один раз при переезде: перенести каталог со старого
                                           адреса clearinfinance.ru/choice7 и поставить там
                                           переходники на /www/choice7.ru.
  python3 -I server/deploy.py --dry      — собрать и проверить замены, ничего не заливая.

Что меняется в заливаемых копиях (исходники в репо не трогаем — та же папка живёт и на GitHub):
  admin.html/.css/.js → panel.html/.css/.js (reg.ru заворачивает пути со словом «admin» в антибот);
  каталог и сохранение — свои, на этом же домене: data.php и api.php вместо clearinfinance.ru/choice7.

Доступы FTP — ~/.nominal-ftp (FTP_HOST/FTP_USER/FTP_PASS).
"""
import ftplib, io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SERVER = os.path.join(ROOT, 'server')
SITE_DIR = '/www/choice7.ru'
LEGACY_DIR = '/www/clearinfinance.ru/choice7'
OLD_DATA = '<script src="https://clearinfinance.ru/choice7/data.php"></script>'
OLD_API = "api: 'https://clearinfinance.ru/choice7/api.php',"
PRECONNECT = '<link rel="preconnect" href="https://clearinfinance.ru">\n'


def read(rel):
    with open(os.path.join(ROOT, rel), 'rb') as fh:
        return fh.read()


def swap(text, old, new, name, need=1):
    n = text.count(old)
    if n < need:
        sys.exit(f'СТОП: в {name} не нашлось «{old}» — исходник поменялся, поправь deploy.py')
    return text.replace(old, new)


def build():
    """Список (путь на сервере, байты)."""
    out = []
    idx = read('index.html').decode('utf-8')
    idx = swap(idx, OLD_DATA, '<script src="data.php"></script>', 'index.html')
    idx = swap(idx, PRECONNECT, '', 'index.html')
    out.append(('index.html', idx.encode('utf-8')))

    pan = read('admin.html').decode('utf-8')
    pan = swap(pan, OLD_DATA, '<script src="data.php"></script>', 'admin.html')
    pan = swap(pan, PRECONNECT, '', 'admin.html')
    pan = swap(pan, OLD_API, "api: 'api.php',", 'admin.html')
    pan = swap(pan, 'href="admin.css?', 'href="panel.css?', 'admin.html')
    pan = swap(pan, 'src="admin.js?', 'src="panel.js?', 'admin.html')
    pan = pan.replace('choice7.ru/admin.html', 'choice7.ru/panel.html')
    out.append(('panel.html', pan.encode('utf-8')))
    out.append(('panel.css', read('admin.css')))
    out.append(('panel.js', read('admin.js').decode('utf-8').replace('(admin.html)', '(panel.html)').encode('utf-8')))

    for name in ['publish.js', 'script.js', 'styles.css', 'favicon.svg']:
        out.append((name, read(name)))
    for folder in ['fonts', 'logos']:
        for name in sorted(os.listdir(os.path.join(ROOT, folder))):
            if not name.startswith('.'):
                out.append((folder + '/' + name, read(folder + '/' + name)))

    for name in ['api.php', 'data.php', 'config.php']:
        out.append((name, read('server/choice7/' + name)))
    out.append(('.htaccess', read('server/site/.htaccess')))
    for path, body in out:
        if path.endswith(('.html', '.js', '.css')) and b'https://clearinfinance' in body:
            sys.exit(f'СТОП: в {path} остался адрес clearinfinance — каталог разъедется')
    return out


def connect():
    cfg = {}
    for line in open(os.path.expanduser('~/.nominal-ftp'), encoding='utf-8'):
        if '=' in line and not line.lstrip().startswith('#'):
            k, v = line.strip().split('=', 1)
            cfg[k] = v
    ftp = ftplib.FTP(cfg['FTP_HOST'], timeout=60)
    ftp.login(cfg['FTP_USER'], cfg['FTP_PASS'])
    return ftp


def exists(ftp, path):
    try:
        ftp.size(path)
        return True
    except ftplib.error_perm:
        return False


def put(ftp, path, body):
    """Атомарно: сначала .upload, потом переименование — посетитель не увидит полфайла."""
    ftp.storbinary('STOR ' + path + '.upload', io.BytesIO(body))
    ftp.rename(path + '.upload', path)


def get(ftp, path):
    buf = io.BytesIO()
    ftp.retrbinary('RETR ' + path, buf.write)
    return buf.getvalue()


def main():
    files = build()
    print('собрано файлов:', len(files))
    if '--dry' in sys.argv:
        for path, body in files:
            print(f'  {path}  {len(body)}')
        return

    ftp = connect()
    for d in [SITE_DIR, SITE_DIR + '/fonts', SITE_DIR + '/logos', SITE_DIR + '/history']:
        try:
            ftp.mkd(d)
        except ftplib.error_perm:
            pass

    if '--migrate' in sys.argv and not exists(ftp, SITE_DIR + '/data.js'):
        data = get(ftp, LEGACY_DIR + '/data.js')
        with open(os.path.join(SERVER, 'choice7', 'data.js'), 'wb') as fh:
            fh.write(data)  # локальная копия на всякий случай (в git не лежит)
        put(ftp, SITE_DIR + '/data.js', data)
        print('каталог перенесён:', len(data), 'байт')
        if exists(ftp, LEGACY_DIR + '/published.json'):
            put(ftp, SITE_DIR + '/published.json', get(ftp, LEGACY_DIR + '/published.json'))

    if not exists(ftp, SITE_DIR + '/data.js'):
        sys.exit('СТОП: на сервере нет каталога data.js. Первый раз запускай с --migrate.')

    for path, body in files:
        put(ftp, SITE_DIR + '/' + path, body)
    print('сайт залит:', len(files), 'файлов в', SITE_DIR)

    if '--migrate' in sys.argv:
        for name in ['api.php', 'data.php', '.htaccess']:
            put(ftp, LEGACY_DIR + '/' + name, read('server/legacy/' + name))
        for name in ['data.js', 'published.json', '.login-tries', 'config.php']:
            if exists(ftp, LEGACY_DIR + '/' + name):
                ftp.delete(LEGACY_DIR + '/' + name)
        print('старый адрес', LEGACY_DIR, '→ переходники:', ftp.nlst(LEGACY_DIR))
    ftp.quit()


main()
