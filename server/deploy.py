#!/usr/bin/env python3
"""Заливка сервера каталога ВЫБОРА на clearinfinance.ru/choice7 (наш reg.ru u3622302).

  python3 -I server/deploy.py              — только код (api.php, data.php, .htaccess, config.php)
  python3 -I server/deploy.py --with-data  — плюс data.js из server/choice7/ (ПЕРЕЗАПИШЕТ каталог,
                                             который клиент сохранил из админки!)

Доступы FTP — в ~/.nominal-ftp (FTP_HOST/FTP_USER/FTP_PASS/FTP_DIR).
"""
import ftplib, io, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'choice7')
cfg = {}
for line in open(os.path.expanduser('~/.nominal-ftp'), encoding='utf-8'):
    if '=' in line and not line.lstrip().startswith('#'):
        k, v = line.strip().split('=', 1)
        cfg[k] = v
remote = cfg['FTP_DIR'].rstrip('/') + '/choice7'
files = ['api.php', 'data.php', '.htaccess', 'config.php']
if '--with-data' in sys.argv:
    files.append('data.js')

ftp = ftplib.FTP(cfg['FTP_HOST'], timeout=60)
ftp.login(cfg['FTP_USER'], cfg['FTP_PASS'])
try:
    ftp.mkd(remote)
except ftplib.error_perm:
    pass
ftp.cwd(remote)
for name in files:
    with open(os.path.join(SRC, name), 'rb') as fh:
        ftp.storbinary('STOR ' + name + '.upload', fh)
    ftp.rename(name + '.upload', name)
    print('ok', name, ftp.size(name))
print('remote:', ftp.nlst())
ftp.quit()
