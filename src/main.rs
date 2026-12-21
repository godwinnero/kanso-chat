use std::fs;
use std::io::{Read, Write};
use std::net::TcpListener;
use std::path::{Component, Path, PathBuf};

fn content_type(path: &Path) -> &'static str {
    match path.extension().and_then(|extension| extension.to_str()) {
        Some("html") => "text/html; charset=utf-8",
        Some("css") => "text/css; charset=utf-8",
        Some("js") | Some("mjs") => "text/javascript; charset=utf-8",
        Some("svg") => "image/svg+xml",
        Some("png") => "image/png",
        Some("jpg") | Some("jpeg") => "image/jpeg",
        Some("ico") => "image/x-icon",
        Some("woff2") => "font/woff2",
        _ => "application/octet-stream",
    }
}

fn requested_file(request_path: &str) -> Option<PathBuf> {
    let route = match request_path {
        "/" | "/about" | "/how-it-works" | "/what-we-leave-out" => "index.html",
        path => path.strip_prefix('/')?,
    };

    let relative_path = Path::new(route);
    if relative_path
        .components()
        .any(|component| !matches!(component, Component::Normal(_)))
    {
        return None;
    }

    Some(Path::new("dist").join(relative_path))
}

fn main() -> std::io::Result<()> {
    let address = std::env::var("BIND_ADDR").unwrap_or_else(|_| "127.0.0.1:3000".into());
    let listener = TcpListener::bind(&address)?;
    println!("Kanso is listening on http://{address}");

    for stream in listener.incoming() {
        let Ok(mut stream) = stream else { continue };
        let mut request = [0; 2048];
        let _ = stream.read(&mut request);
        let request = String::from_utf8_lossy(&request);
        let request_path = request
            .lines()
            .next()
            .and_then(|line| line.split_whitespace().nth(1))
            .unwrap_or("/")
            .split('?')
            .next()
            .unwrap_or("/");

        let file = requested_file(request_path)
            .and_then(|path| fs::read(path.clone()).ok().map(|body| (path, body)));

        let (status, mime, body) = match file {
            Some((path, body)) => ("200 OK", content_type(&path), body),
            None => (
                "404 Not Found",
                "text/plain; charset=utf-8",
                b"Page not found".to_vec(),
            ),
        };
        let headers = format!(
            "HTTP/1.1 {status}\r\nContent-Type: {mime}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n",
            body.len()
        );
        let _ = stream.write_all(headers.as_bytes());
        let _ = stream.write_all(&body);
    }
    Ok(())
}
