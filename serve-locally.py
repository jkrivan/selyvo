#!/usr/bin/env python3
"""Serves selyvo-site/ (the folder next to this file) on http://localhost:8080, to try the SELYVO homepage on a computer.
It answers byte ranges, which the films need for jumping to a part. For trying only: on the web, use a real server.
Usage: python3 serve-locally.py [PORT]        (Python 3.7 or newer, nothing to install)"""
import http.server, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'selyvo-site')
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = dict(http.server.SimpleHTTPRequestHandler.extensions_map,
                          **{'.mp4': 'video/mp4', '.woff2': 'font/woff2', '.js': 'text/javascript', '.json': 'application/json'})

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def send_head(self):
        self._left = None
        path = self.translate_path(self.path)
        m = re.fullmatch(r'bytes=(\d*)-(\d*)', (self.headers.get('Range') or '').strip())
        if not m or not os.path.isfile(path) or m.groups() == ('', ''):
            return super().send_head()
        size = os.path.getsize(path)
        a, b = m.groups()
        start, end = (max(0, size - int(b)), size - 1) if a == '' else (int(a), min(int(b), size - 1) if b else size - 1)
        if start >= size or start > end:
            self.send_response(416)
            self.send_header('Content-Range', f'bytes */{size}')
            self.end_headers()
            return None
        f = open(path, 'rb')
        f.seek(start)
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(end - start + 1))
        self.end_headers()
        self._left = end - start + 1
        return f

    def copyfile(self, source, outputfile):
        try:
            if self._left is None:
                return super().copyfile(source, outputfile)
            while self._left > 0:
                buf = source.read(min(1 << 16, self._left))
                if not buf:
                    break
                outputfile.write(buf)
                self._left -= len(buf)
        except (BrokenPipeError, ConnectionResetError):
            pass                                   # the browser stopped reading (it often does with films)

    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def log_message(self, *args):
        pass


if __name__ == '__main__':
    if not os.path.isfile(os.path.join(ROOT, 'index.html')):
        sys.exit(f'No selyvo-site/index.html next to this file ({ROOT}). Unpack the zips here first.')
    server = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), Handler)
    print(f'SELYVO homepage: http://localhost:{PORT}/   (Ctrl+C stops it)', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
