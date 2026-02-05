import http.server
import socketserver
import socket
import os

PORT = 8000

class MyHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        return super().end_headers()

# Get the hostname
hostname = socket.gethostname()

# Change to the script directory
script_dir = os.path.dirname(os.path.abspath(__file__))
os.chdir(script_dir)

Handler = MyHandler

# Allow reuse of the socket address
socketserver.TCPServer.allow_reuse_address = True

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"\n{'='*60}")
    print(f"Server running at:")
    print(f"  http://{hostname}:{PORT}/")
    print(f"  http://{hostname}:{PORT}/index.html")
    print(f"{'='*60}\n")
    httpd.serve_forever()
