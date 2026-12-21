use std::io::{Read, Write};
use std::net::TcpListener;

const PAGE: &str = include_str!("../index.html");
const FRIENDS: &str = include_str!("../public/images/open-peeps-friends.svg");
const PEEP_1: &str = include_str!("../public/images/openpeeps-mix-1.svg");
const PEEP_2: &str = include_str!("../public/images/openpeeps-mix-2.svg");
const PEEP_3: &str = include_str!("../public/images/openpeeps-mix-3.svg");
const PEEP_4: &str = include_str!("../public/images/openpeeps-mix-4.svg");
const PEEP_5: &str = include_str!("../public/images/openpeeps-mix-5.svg");
const PEEP_6: &str = include_str!("../public/images/openpeeps-mix-6.svg");
const PEEP_7: &str = include_str!("../public/images/openpeeps-mix-7.svg");
const ABOUT_PAGE: &str = include_str!("../pages/about.html");
const HOW_PAGE: &str = include_str!("../pages/how-it-works.html");
const PROMISE_PAGE: &str = include_str!("../pages/what-we-leave-out.html");
const PAGES_CSS: &str = include_str!("../public/assets/pages.css");
const SITE_NAV: &str = include_str!("../public/assets/site-nav.js");

fn main() -> std::io::Result<()> {
    let address = std::env::var("BIND_ADDR").unwrap_or_else(|_| "127.0.0.1:3000".into());
    let listener = TcpListener::bind(&address)?;
    println!("Kanso is listening on http://{address}");

    for stream in listener.incoming() {
        let Ok(mut stream) = stream else { continue };
        let mut request = [0; 2048];
        let _ = stream.read(&mut request);
        let request = String::from_utf8_lossy(&request);
        let path = request.lines().next().and_then(|line| line.split_whitespace().nth(1)).unwrap_or("/");
        let path = path.split('?').next().unwrap_or("/");
        let (status, content_type, body) = match path {
            "/" | "/index.html" => ("200 OK", "text/html; charset=utf-8", PAGE),
            "/about.html" | "/about" | "/pages/about.html" => ("200 OK", "text/html; charset=utf-8", ABOUT_PAGE),
            "/how-it-works.html" | "/how-it-works" | "/pages/how-it-works.html" => ("200 OK", "text/html; charset=utf-8", HOW_PAGE),
            "/what-we-leave-out.html" | "/what-we-leave-out" | "/pages/what-we-leave-out.html" => ("200 OK", "text/html; charset=utf-8", PROMISE_PAGE),
            "/pages.css" | "/assets/pages.css" => ("200 OK", "text/css; charset=utf-8", PAGES_CSS),
            "/site-nav.js" | "/assets/site-nav.js" => ("200 OK", "application/javascript; charset=utf-8", SITE_NAV),
            "/images/open-peeps-friends.svg" => ("200 OK", "image/svg+xml", FRIENDS),
            "/images/openpeeps-mix-1.svg" => ("200 OK", "image/svg+xml", PEEP_1),
            "/images/openpeeps-mix-2.svg" => ("200 OK", "image/svg+xml", PEEP_2),
            "/images/openpeeps-mix-3.svg" => ("200 OK", "image/svg+xml", PEEP_3),
            "/images/openpeeps-mix-4.svg" => ("200 OK", "image/svg+xml", PEEP_4),
            "/images/openpeeps-mix-5.svg" => ("200 OK", "image/svg+xml", PEEP_5),
            "/images/openpeeps-mix-6.svg" => ("200 OK", "image/svg+xml", PEEP_6),
            "/images/openpeeps-mix-7.svg" => ("200 OK", "image/svg+xml", PEEP_7),
            _ => ("404 Not Found", "text/plain; charset=utf-8", "Page not found"),
        };
        let response = format!(
            "HTTP/1.1 {status}\r\nContent-Type: {content_type}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
            body.len()
        );
        let _ = stream.write_all(response.as_bytes());
    }
    Ok(())
}
