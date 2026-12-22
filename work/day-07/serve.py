"""Serve the vision workshop over the loopback interface."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class WorkshopHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".mjs": "text/javascript",
        ".wasm": "application/wasm",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(Path(__file__).resolve().parent), **kwargs)


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8000), WorkshopHandler) as server:
        print("Open http://127.0.0.1:8000/my/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
