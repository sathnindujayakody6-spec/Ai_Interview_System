module.exports = [
  // Set 3 (21-30)
  {
    topic: 'Networking',
    question: 'Which OSI layer is responsible for end-to-end process delivery, port addressing, and segmentation (e.g. TCP and UDP)?',
    options: ['Layer 4 (Transport)', 'Layer 3 (Network)', 'Layer 2 (Data Link)', 'Layer 7 (Application)'],
    correctAnswer: 'Layer 4 (Transport)',
    explanation: 'The Transport layer provides host-to-host process multiplexing via ports and optional reliability.'
  },
  {
    topic: 'Networking',
    question: 'What is the main improvement of HTTP/3 over HTTP/2 regarding packet loss?',
    options: [
      'HTTP/3 runs over QUIC (UDP), multiplexing independent streams so losing one packet does not stall all other streams (eliminating TCP head-of-line blocking)',
      'HTTP/3 disables encryption for faster handshakes',
      'HTTP/3 forces every asset onto a separate TCP port',
      'HTTP/3 replaces DNS with ARP lookups'
    ],
    correctAnswer: 'HTTP/3 runs over QUIC (UDP), multiplexing independent streams so losing one packet does not stall all other streams (eliminating TCP head-of-line blocking)',
    explanation: 'QUIC handles independent stream reliability over UDP with built-in TLS 1.3 and 0-RTT/1-RTT handshakes.'
  },
  {
    topic: 'Networking',
    question: 'Which DNS record type maps a domain name (e.g. `example.com`) to an IPv4 address versus an IPv6 address?',
    options: [
      'A record maps to IPv4; AAAA record maps to IPv6',
      'CNAME maps to IPv4; MX maps to IPv6',
      'PTR maps to IPv4; TXT maps to IPv6',
      'NS maps to IPv4; SRV maps to IPv6'
    ],
    correctAnswer: 'A record maps to IPv4; AAAA record maps to IPv6',
    explanation: 'A records hold 32-bit IPv4 addresses, while AAAA ("quad-A") records hold 128-bit IPv6 addresses.'
  },
  {
    topic: 'Networking',
    question: 'What is the purpose of a DNS `CNAME` record?',
    options: [
      'Aliases one domain name (such as `www.example.com`) to another canonical domain name',
      'Specifies mail servers responsible for receiving email',
      'Maps an IP address back to a hostname',
      'Verifies TLS certificate private keys'
    ],
    correctAnswer: 'Aliases one domain name (such as `www.example.com`) to another canonical domain name',
    explanation: 'CNAME delegates resolution to another hostname target; MX routes email and PTR performs reverse DNS.'
  },
  {
    topic: 'Networking',
    question: 'How many usable host IPv4 addresses are available inside a `/24` subnet (`255.255.255.0`)?',
    options: ['254', '256', '126', '510'],
    correctAnswer: '254',
    explanation: 'A /24 has 2^8 = 256 total addresses, minus 1 network address and 1 broadcast address = 254 usable hosts.'
  },
  {
    topic: 'Networking',
    question: 'What is the loopback IPv4 address reserved for testing networking on the local machine (`localhost`)?',
    options: ['127.0.0.1', '192.168.0.1', '10.0.0.1', '0.0.0.0'],
    correctAnswer: '127.0.0.1',
    explanation: 'Traffic sent to 127.0.0.0/8 (typically 127.0.0.1, or ::1 in IPv6) loops back inside the host OS network stack.'
  },
  {
    topic: 'Networking',
    question: 'What does binding a backend server to `0.0.0.0:5000` mean compared to `127.0.0.1:5000`?',
    options: [
      '0.0.0.0 listens on all available network interfaces (LAN, Docker, localhost), whereas 127.0.0.1 accepts only local loopback connections',
      '0.0.0.0 disables TCP ports completely',
      '127.0.0.1 exposes the server publicly to the entire internet',
      '0.0.0.0 forces UDP instead of TCP'
    ],
    correctAnswer: '0.0.0.0 listens on all available network interfaces (LAN, Docker, localhost), whereas 127.0.0.1 accepts only local loopback connections',
    explanation: 'Containers and cloud services bind 0.0.0.0 so external network bridges can reach the listening socket.'
  },
  {
    topic: 'Networking',
    question: 'What is the difference between a Private IP range (RFC 1918 like `192.168.x.x` or `10.x.x.x`) and a Public IP?',
    options: [
      'Private IPs are non-routable on the public internet and reused across local LANs behind NAT, whereas Public IPs are globally unique on the internet',
      'Private IPs are faster and skip routers completely',
      'Public IPs only work for IPv6',
      'Private IPs cannot use TCP ports 80 or 443'
    ],
    correctAnswer: 'Private IPs are non-routable on the public internet and reused across local LANs behind NAT, whereas Public IPs are globally unique on the internet',
    explanation: 'RFC 1918 private blocks (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) require NAT to reach public internet hosts.'
  },
  {
    topic: 'Networking',
    question: 'Which standard well-known TCP port is used by SSH (Secure Shell) for encrypted remote server administration?',
    options: ['22', '21', '25', '53'],
    correctAnswer: '22',
    explanation: 'SSH uses port 22, FTP control uses 21, SMTP uses 25, and DNS uses 53.'
  },
  {
    topic: 'Networking',
    question: 'How does TCP "Flow Control" (Receive Window / rwnd) differ from TCP "Congestion Control" (cwnd)?',
    options: [
      'Flow control prevents a fast sender from overwhelming the receiver buffer, whereas congestion control prevents senders from overwhelming intermediate network routers',
      'Flow control drops packets intentionally inside switches',
      'Congestion control only runs on UDP sockets',
      'Both terms refer to DNS caching TTL'
    ],
    correctAnswer: 'Flow control prevents a fast sender from overwhelming the receiver buffer, whereas congestion control prevents senders from overwhelming intermediate network routers',
    explanation: 'TCP limits in-flight bytes to min(rwnd, cwnd) to protect both the receiver and the network path.'
  },

  // Set 4 (31-40)
  {
    topic: 'Networking',
    question: 'What happens during the TCP 4-way connection termination handshake (`FIN` / `ACK`)?',
    options: [
      'Each direction closes independently: one side sends FIN and receives ACK, and the peer sends its own FIN and receives ACK (entering TIME_WAIT)',
      'Both sides unplug Ethernet cables without sending packets',
      'A single RST packet always closes graceful HTTP Keep-Alive sockets',
      'DNS deletes the hostname entry immediately'
    ],
    correctAnswer: 'Each direction closes independently: one side sends FIN and receives ACK, and the peer sends its own FIN and receives ACK (entering TIME_WAIT)',
    explanation: 'TCP is full-duplex, so closing both directions takes independent FIN/ACK pairs; TIME_WAIT absorbs delayed packets.'
  },
  {
    topic: 'Networking',
    question: 'Why does TCP `TIME_WAIT` state exist after closing a connection?',
    options: [
      'Allows delayed in-flight packets from the old connection to expire and ensures the final ACK reached the peer before reusing the 4-tuple port pair',
      'Slows down web browsers intentionally',
      'Stores TLS certificates in router RAM',
      'Waits for DNS TTL expiration'
    ],
    correctAnswer: 'Allows delayed in-flight packets from the old connection to expire and ensures the final ACK reached the peer before reusing the 4-tuple port pair',
    explanation: 'TIME_WAIT (typically 2×MSL) prevents stray old segments from corrupting a new socket on the same port.'
  },
  {
    topic: 'Networking',
    question: 'What is `MTU` (Maximum Transmission Unit), typically 1500 bytes on standard Ethernet?',
    options: [
      'The largest layer-3 packet size (including IP + TCP/UDP headers + payload) that can be transmitted in a single link-layer frame without fragmentation',
      'The maximum Wi-Fi antenna range in meters',
      'The maximum number of simultaneous browser tabs',
      'The total monthly bandwidth cap from an ISP'
    ],
    correctAnswer: 'The largest layer-3 packet size (including IP + TCP/UDP headers + payload) that can be transmitted in a single link-layer frame without fragmentation',
    explanation: 'Exceeding path MTU triggers fragmentation or drops when DF (Don\'t Fragment) is set, resolved via PMTUD/MSS clamping.'
  },
  {
    topic: 'Networking',
    question: 'What is "Bandwidth" versus "Latency" versus "Jitter" in network performance?',
    options: [
      'Bandwidth is maximum bit capacity per second; latency is round-trip travel delay; jitter is variation in packet arrival delay over time',
      'Latency is always measured in Mbps',
      'Bandwidth is the physical distance between servers in miles',
      'Jitter means total bytes transferred per month'
    ],
    correctAnswer: 'Bandwidth is maximum bit capacity per second; latency is round-trip travel delay; jitter is variation in packet arrival delay over time',
    explanation: 'High jitter degrades real-time VoIP audio/video even when average bandwidth is high.'
  },
  {
    topic: 'Networking',
    question: 'What is the purpose of `BGP` (Border Gateway Protocol) on the global internet?',
    options: [
      'Exchanges network reachability and AS-path routing policies between Autonomous Systems (ISPs, cloud providers, CDNs)',
      'Assigns local Wi-Fi IP addresses inside a home router',
      'Encrypts browser HTTP payloads',
      'Resolves domain names into IP addresses'
    ],
    correctAnswer: 'Exchanges network reachability and AS-path routing policies between Autonomous Systems (ISPs, cloud providers, CDNs)',
    explanation: 'BGP is the inter-domain exterior routing protocol stitching the internet backbone together.'
  },
  {
    topic: 'Networking',
    question: 'What does `Anycast` routing allow CDNs and DNS root servers (like `1.1.1.1` or `8.8.8.8`) to do?',
    options: [
      'Announce the exact same IP prefix from multiple global PoPs via BGP so users automatically route to the topologically closest healthy location',
      'Broadcast every packet to all devices on the internet simultaneously',
      'Assign a unique random IP per packet',
      'Disable TLS handshake checks globally'
    ],
    correctAnswer: 'Announce the exact same IP prefix from multiple global PoPs via BGP so users automatically route to the topologically closest healthy location',
    explanation: 'Anycast achieves low latency and automatic DDoS/failover resilience at the routing layer.'
  },
  {
    topic: 'Networking',
    question: 'What is a `VLAN` (Virtual Local Area Network, IEEE 802.1Q)?',
    options: [
      'Logically segments a single physical Layer 2 switch infrastructure into isolated broadcast domains using VLAN tags',
      'An encrypted VPN tunnel over the public internet',
      'A wireless Bluetooth mesh protocol',
      'A DNS load-balancing record'
    ],
    correctAnswer: 'Logically segments a single physical Layer 2 switch infrastructure into isolated broadcast domains using VLAN tags',
    explanation: 'VLANs isolate departments (e.g., Guest Wi-Fi vs Corp vs Servers) without buying separate switches.'
  },
  {
    topic: 'Networking',
    question: 'How does a `Forward Proxy` differ from a `Reverse Proxy`?',
    options: [
      'A forward proxy sits in front of clients (controlling/anonymizing outbound access), whereas a reverse proxy sits in front of origin servers (load balancing, TLS, caching)',
      'A reverse proxy runs inside the user browser extension only',
      'A forward proxy can only route UDP packets',
      'Both terms are exact synonyms'
    ],
    correctAnswer: 'A forward proxy sits in front of clients (controlling/anonymizing outbound access), whereas a reverse proxy sits in front of origin servers (load balancing, TLS, caching)',
    explanation: 'Forward proxies represent clients; reverse proxies (Nginx, Envoy, Cloudflare) represent servers.'
  },
  {
    topic: 'Networking',
    question: 'What is the difference between Layer 4 Load Balancing and Layer 7 Load Balancing?',
    options: [
      'Layer 4 routes based on IP/TCP/UDP headers quickly without inspecting HTTP, whereas Layer 7 inspects HTTP paths, headers, and cookies for smart routing',
      'Layer 4 modifies HTML templates before sending them',
      'Layer 7 cannot terminate TLS connections',
      'Layer 4 only balances static CSS files'
    ],
    correctAnswer: 'Layer 4 routes based on IP/TCP/UDP headers quickly without inspecting HTTP, whereas Layer 7 inspects HTTP paths, headers, and cookies for smart routing',
    explanation: 'L4 gives ultra-fast packet forwarding; L7 enables path-based microservice routing (`/api` vs `/static`).'
  },
  {
    topic: 'Networking',
    question: 'What does the `HSTS` (`Strict-Transport-Security`) HTTP response header enforce?',
    options: [
      'Instructs browsers to automatically upgrade and connect ONLY via HTTPS for that domain, blocking insecure HTTP downgrade attacks',
      'Disables TLS certificate expiration checks',
      'Forces HTTP/1.0 plain-text connections',
      'Allows cross-origin cookies on HTTP websites'
    ],
    correctAnswer: 'Instructs browsers to automatically upgrade and connect ONLY via HTTPS for that domain, blocking insecure HTTP downgrade attacks',
    explanation: 'HSTS prevents SSL-stripping MitM attacks on subsequent visits.'
  },

  // Set 5 (41-50)
  {
    topic: 'Networking',
    question: 'What is `TLS 1.3` "1-RTT" handshake improvement over `TLS 1.2`?',
    options: [
      'Reduces handshake round trips from 2-RTT to 1-RTT by sending key-share parameters immediately in ClientHello and removes obsolete weak ciphers',
      'Removes public-key cryptography completely',
      'Requires 4 TCP handshakes before data flows',
      'Sends private keys inside plain HTTP headers'
    ],
    correctAnswer: 'Reduces handshake round trips from 2-RTT to 1-RTT by sending key-share parameters immediately in ClientHello and removes obsolete weak ciphers',
    explanation: 'TLS 1.3 cuts connection setup latency and mandates Perfect Forward Secrecy (ECDHE).'
  },
  {
    topic: 'Networking',
    question: 'What is "Perfect Forward Secrecy" (PFS) in TLS?',
    options: [
      'Uses ephemeral per-session Diffie-Hellman keys so even if a server long-term private key is later compromised, past recorded traffic cannot be decrypted',
      'Never rotates session keys for 10 years',
      'Stores plaintext passwords on CDN edge nodes',
      'Skips certificate chain validation'
    ],
    correctAnswer: 'Uses ephemeral per-session Diffie-Hellman keys so even if a server long-term private key is later compromised, past recorded traffic cannot be decrypted',
    explanation: 'Ephemeral key exchange (ECDHE) isolates each session encryption key.'
  },
  {
    topic: 'Networking',
    question: 'What does `OAuth 2.0` vs `mTLS (Mutual TLS)` verify?',
    options: [
      'In standard TLS only the server presents a certificate; in mTLS BOTH client and server present and verify X.509 certificates',
      'mTLS disables encryption between microservices',
      'Standard TLS verifies browser user passwords automatically',
      'mTLS only works over ICMP ping'
    ],
    correctAnswer: 'In standard TLS only the server presents a certificate; in mTLS BOTH client and server present and verify X.509 certificates',
    explanation: 'Zero-trust service meshes frequently use mTLS for strong cryptographic service-to-service identity.'
  },
  {
    topic: 'Networking',
    question: 'What is `WebSocket` (`ws://` / `wss://`) and how does a connection start?',
    options: [
      'Begins with an HTTP/1.1 Upgrade handshake and transitions into a persistent full-duplex bidirectional framing channel over TCP',
      'Opens a brand new HTTP request for every 100 bytes sent',
      'Runs exclusively over raw ICMP packets',
      'Bypasses TLS encryption even on wss://'
    ],
    correctAnswer: 'Begins with an HTTP/1.1 Upgrade handshake and transitions into a persistent full-duplex bidirectional framing channel over TCP',
    explanation: 'WebSockets avoid HTTP polling header overhead for chat, live dashboards, and multiplayer apps.'
  },
  {
    topic: 'Networking',
    question: 'How do `Server-Sent Events (SSE)` differ from `WebSockets`?',
    options: [
      'SSE is unidirectional (server-to-client) over standard HTTP with built-in browser EventSource auto-reconnect, whereas WebSockets are full-duplex bidirectional',
      'SSE only supports binary video streams',
      'WebSockets cannot send messages from client to server',
      'SSE requires a custom non-HTTP binary protocol'
    ],
    correctAnswer: 'SSE is unidirectional (server-to-client) over standard HTTP with built-in browser EventSource auto-reconnect, whereas WebSockets are full-duplex bidirectional',
    explanation: 'SSE is lightweight and ideal for streaming AI LLM tokens, stock tickers, or live notifications.'
  },
  {
    topic: 'Networking',
    question: 'What does the `ICMP` protocol do (`ping`)?',
    options: [
      'Transmits network diagnostic and error-reporting control messages (such as Echo Request/Reply and Destination Unreachable) at the Network layer',
      'Guarantees ordered delivery of web pages like TCP',
      'Assigns DHCP leases to Wi-Fi laptops',
      'Compresses HTTP JSON payloads'
    ],
    correctAnswer: 'Transmits network diagnostic and error-reporting control messages (such as Echo Request/Reply and Destination Unreachable) at the Network layer',
    explanation: 'ICMP carries control feedback for IP routing and tools like ping/traceroute.'
  },
  {
    topic: 'Networking',
    question: 'What is the difference between `HTTP 401 Unauthorized` and `HTTP 403 Forbidden`?',
    options: [
      '401 means the client is unauthenticated (missing/invalid credentials), whereas 403 means the client is authenticated but lacks permission for that resource',
      '403 means the server crashed with a null pointer',
      '401 means the URL route does not exist',
      'Both status codes mean identical permission denial'
    ],
    correctAnswer: '401 means the client is unauthenticated (missing/invalid credentials), whereas 403 means the client is authenticated but lacks permission for that resource',
    explanation: '401 = Who are you? (AuthN); 403 = I know who you are, but you are not allowed (AuthZ).'
  },
  {
    topic: 'Networking',
    question: 'Which HTTP status code indicates a client exceeded allowed request limits (`Rate Limiting`)?',
    options: ['429 Too Many Requests', '409 Conflict', '502 Bad Gateway', '304 Not Modified'],
    correctAnswer: '429 Too Many Requests',
    explanation: '429 is typically paired with a `Retry-After` header telling clients when to retry.'
  },
  {
    topic: 'Networking',
    question: 'What does `HTTP 304 Not Modified` tell a browser when sent in response to a conditional `If-None-Match` (ETag) request?',
    options: [
      'The cached copy in the browser is still fresh and valid, so the server omits the response body to save bandwidth',
      'The requested file was permanently deleted',
      'The browser must clear all localStorage keys',
      'The server encountered an internal gateway timeout'
    ],
    correctAnswer: 'The cached copy in the browser is still fresh and valid, so the server omits the response body to save bandwidth',
    explanation: 'ETag/If-None-Match revalidation avoids re-downloading unchanged files.'
  },
  {
    topic: 'Networking',
    question: 'What does `502 Bad Gateway` vs `504 Gateway Timeout` mean behind a Reverse Proxy like Nginx?',
    options: [
      '502 means the upstream backend returned an invalid/refused response, whereas 504 means the upstream backend took too long to respond before the proxy timeout',
      'Both mean the user typed a wrong URL path',
      '502 means client browser JavaScript threw a syntax error',
      '504 means the client has no Wi-Fi connection'
    ],
    correctAnswer: '502 means the upstream backend returned an invalid/refused response, whereas 504 means the upstream backend took too long to respond before the proxy timeout',
    explanation: '502 often signals a crashed/unhealthy backend process; 504 indicates slow upstream execution.'
  },

  // Set 6 (51-60)
  {
    topic: 'Networking',
    question: 'What is `DNS Caching` and what does the `TTL` value on a DNS record control?',
    options: [
      'Controls how many seconds recursive resolvers and clients may cache a DNS answer before re-querying authoritative servers',
      'Limits the maximum number of router hops in IPv4',
      'Sets the timeout of a TLS certificate in years',
      'Determines the TCP window size in kilobytes'
    ],
    correctAnswer: 'Controls how many seconds recursive resolvers and clients may cache a DNS answer before re-querying authoritative servers',
    explanation: 'Lower DNS TTLs speed up IP cutovers during migrations at the cost of slightly higher DNS query volume.'
  },
  {
    topic: 'Networking',
    question: 'What is `DoH` (DNS over HTTPS)?',
    options: [
      'Encrypts DNS lookup queries and responses inside HTTPS (port 443) to protect user privacy from local network eavesdropping or spoofing',
      'Replaces HTTP with raw UDP DNS packets',
      'Stores website HTML inside DNS TXT records',
      'Disables TLS certificates for DNS servers'
    ],
    correctAnswer: 'Encrypts DNS lookup queries and responses inside HTTPS (port 443) to protect user privacy from local network eavesdropping or spoofing',
    explanation: 'Traditional DNS over port 53 is plaintext; DoH and DoT encrypt DNS queries in transit.'
  },
  {
    topic: 'Networking',
    question: 'What is `Split-Horizon DNS`?',
    options: [
      'Returning internal private IP addresses for a hostname when queried inside a corporate/VPC network, and public IPs when queried from the internet',
      'Splitting a domain name across two registrars',
      'Running IPv4 and IPv6 on separate Ethernet cables',
      'Using two browsers simultaneously'
    ],
    correctAnswer: 'Returning internal private IP addresses for a hostname when queried inside a corporate/VPC network, and public IPs when queried from the internet',
    explanation: 'Split-horizon DNS keeps internal microservices routing privately over VPC networks.'
  },
  {
    topic: 'Networking',
    question: 'What does `CIDR` notation `10.0.0.0/16` specify?',
    options: [
      'The first 16 bits are the network prefix (`10.0.*.*`), leaving 16 bits (65,536 addresses) for subnets and hosts',
      'Only 16 total devices can connect to the network',
      'The network runs at 16 Gbps speed',
      'Packets expire after 16 hops'
    ],
    correctAnswer: 'The first 16 bits are the network prefix (`10.0.*.*`), leaving 16 bits (65,536 addresses) for subnets and hosts',
    explanation: 'Classless Inter-Domain Routing (CIDR) uses `/prefixLength` to allocate variable-length IP blocks flexibly.'
  },
  {
    topic: 'Networking',
    question: 'What is a `Default Gateway` on a host network configuration?',
    options: [
      'The Layer 3 router IP address on the local subnet where packets destined for external non-local IP subnets are forwarded',
      'The MAC address of the host own Wi-Fi card',
      'The primary authoritative DNS server for .com',
      'The browser default homepage URL'
    ],
    correctAnswer: 'The Layer 3 router IP address on the local subnet where packets destined for external non-local IP subnets are forwarded',
    explanation: 'When a destination IP falls outside the local subnet mask, the OS sends the frame to the default gateway MAC.'
  },
  {
    topic: 'Networking',
    question: 'What is `Ephemeral Port` allocation on a client OS?',
    options: [
      'A temporary high-numbered source port (e.g. 49152–65535) automatically assigned by the OS for an outbound client connection',
      'A permanent port reserved exclusively for HTTPS servers',
      'A physical USB port on a network switch',
      'Port 0 used to disable firewalls'
    ],
    correctAnswer: 'A temporary high-numbered source port (e.g. 49152–65535) automatically assigned by the OS for an outbound client connection',
    explanation: 'Ephemeral source ports let one client open thousands of concurrent sockets to the same server port 443.'
  },
  {
    topic: 'Networking',
    question: 'What is a `VPN` (Virtual Private Network) tunnel conceptually doing?',
    options: [
      'Encapsulates and encrypts network packets inside an authenticated tunnel over an untrusted public network to link remote clients or sites securely',
      'Increases physical fiber-optic cable speed past hardware limits',
      'Bypasses DNS resolution completely',
      'Replaces HTTP status codes with UDP checksums'
    ],
    correctAnswer: 'Encapsulates and encrypts network packets inside an authenticated tunnel over an untrusted public network to link remote clients or sites securely',
    explanation: 'Protocols like WireGuard and IPsec create encrypted virtual point-to-point network interfaces.'
  },
  {
    topic: 'Networking',
    question: 'What is the difference between a `Stateful Firewall` and a `Stateless Packet Filter`?',
    options: [
      'A stateful firewall tracks active connection state (allowing return traffic for established outbound flows), whereas stateless filters evaluate every packet in isolation',
      'Stateless firewalls inspect application SQL queries deeply',
      'Stateful firewalls cannot filter by IP address or port',
      'Stateless firewalls block all TCP traffic automatically'
    ],
    correctAnswer: 'A stateful firewall tracks active connection state (allowing return traffic for established outbound flows), whereas stateless filters evaluate every packet in isolation',
    explanation: 'Cloud Security Groups are typically stateful, while Network ACLs are stateless.'
  },
  {
    topic: 'Networking',
    question: 'Why does an HTTP `OPTIONS` preflight request happen before certain `fetch()` API calls in browsers?',
    options: [
      'CORS requires browsers to verify server `Access-Control-Allow-*` permissions before sending cross-origin requests with custom headers, JSON bodies, or PUT/DELETE methods',
      'Every GET request always triggers two OPTIONS requests',
      'OPTIONS encrypts the JSON body before POST',
      'Servers use OPTIONS to assign cookies'
    ],
    correctAnswer: 'CORS requires browsers to verify server `Access-Control-Allow-*` permissions before sending cross-origin requests with custom headers, JSON bodies, or PUT/DELETE methods',
    explanation: 'Caching preflight responses via `Access-Control-Max-Age` cuts redundant OPTIONS round-trips.'
  },
  {
    topic: 'Networking',
    question: 'What does `TCP Slow Start` do at the beginning of a new TCP connection?',
    options: [
      'Starts with a small congestion window (cwnd) and doubles it each RTT until packet loss or threshold occurs, probing safe network capacity',
      'Waits 5 seconds before sending the SYN packet',
      'Limits download speed to 56 kbps permanently',
      'Forces every packet to travel via ICMP first'
    ],
    correctAnswer: 'Starts with a small congestion window (cwnd) and doubles it each RTT until packet loss or threshold occurs, probing safe network capacity',
    explanation: 'Slow Start explains why brand-new TCP connections take several RTTs to reach peak throughput (and why Keep-Alive helps).'
  },

  // Set 7 (61-70)
  {
    topic: 'Networking',
    question: 'What is "Nagle algorithm" in TCP and why is `TCP_NODELAY` often enabled for real-time apps or SSH/games?',
    options: [
      'Nagle buffers small packets waiting for prior ACKs to reduce overhead; TCP_NODELAY disables this buffering to eliminate micro-delays on small interactive writes',
      'TCP_NODELAY disables TCP checksums completely',
      'Nagle encrypts small packets with AES',
      'TCP_NODELAY forces UDP sockets to behave like TCP'
    ],
    correctAnswer: 'Nagle buffers small packets waiting for prior ACKs to reduce overhead; TCP_NODELAY disables this buffering to eliminate micro-delays on small interactive writes',
    explanation: 'Nagle + Delayed ACK can cause 40–200ms stalls on small streaming writes unless TCP_NODELAY is enabled.'
  },
  {
    topic: 'Networking',
    question: 'What is a `DMZ` (Demilitarized Zone) in enterprise network architecture?',
    options: [
      'An isolated perimeter subnet hosting public-facing servers (web/mail proxies) separated by firewalls from the sensitive internal LAN and databases',
      'An unencrypted open Wi-Fi hotspot for employees',
      'A DNS record pointing to localhost',
      'A high-speed fiber backbone between two switches'
    ],
    correctAnswer: 'An isolated perimeter subnet hosting public-facing servers (web/mail proxies) separated by firewalls from the sensitive internal LAN and databases',
    explanation: 'If a public server in the DMZ is compromised, attackers cannot directly reach internal databases.'
  },
  {
    topic: 'Networking',
    question: 'What does `netstat` or `ss` (`ss -tulnp`) allow a Linux engineer to inspect?',
    options: [
      'Active network sockets, listening TCP/UDP ports, connection states (ESTABLISHED, TIME_WAIT), and owning processes',
      'Physical fiber-optic signal strength',
      'Browser cookie expiration dates',
      'SQL database index fragmentation'
    ],
    correctAnswer: 'Active network sockets, listening TCP/UDP ports, connection states (ESTABLISHED, TIME_WAIT), and owning processes',
    explanation: '`ss` (Socket Statistics) is the fast modern replacement for netstat on Linux.'
  },
  {
    topic: 'Networking',
    question: 'What does `dig example.com` or `nslookup example.com` diagnose?',
    options: [
      'DNS resolution records (A, AAAA, MX, TXT, CNAME) and authoritative/recursive nameserver responses',
      'TCP 3-way handshake packet loss',
      'Local disk read/write latency',
      'HTTP response body gzip compression'
    ],
    correctAnswer: 'DNS resolution records (A, AAAA, MX, TXT, CNAME) and authoritative/recursive nameserver responses',
    explanation: 'dig provides detailed DNS query flags, TTLs, and answer sections for troubleshooting domain issues.'
  },
  {
    topic: 'Networking',
    question: 'What is `IPv6` address length compared to `IPv4`, and why was IPv6 created?',
    options: [
      'IPv6 uses 128-bit addresses (vs 32-bit in IPv4) to solve IPv4 public address exhaustion and simplify routing',
      'IPv6 uses 16-bit addresses for IoT devices only',
      'IPv6 encrypts all application payloads by default without TLS',
      'IPv6 removes ports from TCP and UDP'
    ],
    correctAnswer: 'IPv6 uses 128-bit addresses (vs 32-bit in IPv4) to solve IPv4 public address exhaustion and simplify routing',
    explanation: '128 bits provide ~3.4 × 10^38 addresses, eliminating the global IPv4 address shortage.'
  },
  {
    topic: 'Networking',
    question: 'What is a `MAC Address` (Media Access Control) and at which OSI layer does it operate?',
    options: [
      'A 48-bit hardware interface identifier used for frame delivery on a local Layer 2 Data Link segment',
      'A global Layer 3 internet routing address assigned by ICANN',
      'An Apple-exclusive Wi-Fi password protocol',
      'A Layer 7 cryptographic hash of an HTTP request'
    ],
    correctAnswer: 'A 48-bit hardware interface identifier used for frame delivery on a local Layer 2 Data Link segment',
    explanation: 'Switches forward Ethernet frames using MAC address tables within the local broadcast domain.'
  },
  {
    topic: 'Networking',
    question: 'What is `ARP Spoofing` (ARP Cache Poisoning) on a local LAN?',
    options: [
      'An attacker sends forged ARP replies linking their MAC address to the gateway IP so local LAN traffic routes through the attacker machine (MitM)',
      'Overloading a DNS root server with AAAA queries',
      'Sending malformed HTML tags inside POST bodies',
      'Exhausting server RAM with open WebSockets'
    ],
    correctAnswer: 'An attacker sends forged ARP replies linking their MAC address to the gateway IP so local LAN traffic routes through the attacker machine (MitM)',
    explanation: 'Dynamic ARP Inspection (DAI) on managed switches and TLS encryption protect against LAN MitM.'
  },
  {
    topic: 'Networking',
    question: 'What is "Zero-Copy Networking" (e.g. Linux `sendfile()`) when serving static files?',
    options: [
      'Transfers file bytes directly from kernel page cache to the network socket buffer without copying into user-space application memory',
      'Compresses PNG images to 0 bytes',
      'Skips TCP acknowledgment packets',
      'Caches static files only inside DNS resolvers'
    ],
    correctAnswer: 'Transfers file bytes directly from kernel page cache to the network socket buffer without copying into user-space application memory',
    explanation: 'Web servers like Nginx use sendfile() to achieve massive static file throughput with minimal CPU overhead.'
  },
  {
    topic: 'Networking',
    question: 'What is `gRPC` and what underlying transport/serialization technologies does it use?',
    options: [
      'A high-performance RPC framework running over HTTP/2 with binary Protocol Buffers (Protobuf) serialization and bidirectional streaming',
      'A browser-only REST wrapper using XML over HTTP/1.0',
      'A DNS zone transfer daemon',
      'A Layer 2 switch spanning-tree protocol'
    ],
    correctAnswer: 'A high-performance RPC framework running over HTTP/2 with binary Protocol Buffers (Protobuf) serialization and bidirectional streaming',
    explanation: 'gRPC strongly typed contracts and compact binary framing excel for internal microservice communication.'
  },
  {
    topic: 'Networking',
    question: 'What is the purpose of `TCP Keepalive` versus `HTTP Keep-Alive`?',
    options: [
      'HTTP Keep-Alive reuses one TCP connection across multiple HTTP requests; TCP Keepalive sends periodic idle probes to detect dead/dropped peers or NAT timeouts',
      'TCP Keepalive closes connections after 1 HTTP request',
      'HTTP Keep-Alive runs over UDP port 53',
      'Both terms mean identical browser localStorage persistence'
    ],
    correctAnswer: 'HTTP Keep-Alive reuses one TCP connection across multiple HTTP requests; TCP Keepalive sends periodic idle probes to detect dead/dropped peers or NAT timeouts',
    explanation: 'Keep-Alive avoids repeated handshakes, while TCP keepalive probes clean up half-open zombie connections.'
  },

  // Set 8 (71-80)
  {
    topic: 'Networking',
    question: 'What happens when a router receives an IPv4 packet whose `DF` (Don\'t Fragment) flag is set and the packet exceeds the next hop MTU?',
    options: [
      'The router drops the packet and sends back an ICMP "Fragmentation Needed" message so the sender can lower its packet size (PMTUD)',
      'The router splits the packet silently into 10 fragments anyway',
      'The router converts the packet into UDP',
      'The router doubles its own physical link MTU'
    ],
    correctAnswer: 'The router drops the packet and sends back an ICMP "Fragmentation Needed" message so the sender can lower its packet size (PMTUD)',
    explanation: 'Blocking all ICMP blindly on firewalls breaks Path MTU Discovery (PMTUD) and causes mysterious connection hangs.'
  },
  {
    topic: 'Networking',
    question: 'What is `SNI` (Server Name Indication) in TLS handshakes?',
    options: [
      'An unencrypted TLS ClientHello extension telling the server which hostname the client wants so one IP address can host multiple HTTPS domains/certificates',
      'A private encryption key shared across all websites',
      'A DNS record mapping MX mail priorities',
      'A browser cookie flag'
    ],
    correctAnswer: 'An unencrypted TLS ClientHello extension telling the server which hostname the client wants so one IP address can host multiple HTTPS domains/certificates',
    explanation: 'Without SNI, a reverse proxy sharing one IP would not know which domain TLS certificate to present.'
  },
  {
    topic: 'Networking',
    question: 'What does `Certificate Pinning` or `Certificate Transparency (CT)` help detect?',
    options: [
      'Unauthorized or rogue TLS certificates issued for a domain by compromised Certificate Authorities',
      'Slow Wi-Fi router antennas',
      'Expired browser cookies',
      'SQL injection vulnerabilities in backend APIs'
    ],
    correctAnswer: 'Unauthorized or rogue TLS certificates issued for a domain by compromised Certificate Authorities',
    explanation: 'CT logs publicly record every issued public TLS certificate so domain owners can spot misissuance immediately.'
  },
  {
    topic: 'Networking',
    question: 'What is a `Broadcast Storm` on a Layer 2 switched Ethernet network, and which protocol prevents switching loops?',
    options: [
      'Looping broadcast frames flood all switch ports endlessly; Spanning Tree Protocol (STP, IEEE 802.1D/w) blocks redundant loop links',
      'BGP prevents Layer 2 Ethernet broadcast loops',
      'DHCP automatically shuts down looping switches',
      'ARP TTL drops broadcast Ethernet frames after 3 hops'
    ],
    correctAnswer: 'Looping broadcast frames flood all switch ports endlessly; Spanning Tree Protocol (STP, IEEE 802.1D/w) blocks redundant loop links',
    explanation: 'Layer 2 Ethernet headers have no TTL field, so STP is vital to keep redundant switch topologies loop-free.'
  },
  {
    topic: 'Networking',
    question: 'What is `SD-WAN` (Software-Defined Wide Area Network) primarily used for in multi-branch enterprises?',
    options: [
      'Centrally orchestrating encrypted overlays and intelligent application-aware path steering across broadband, MPLS, and LTE/5G links',
      'Replacing browser JavaScript engines',
      'Managing CPU thread scheduling inside Linux kernels',
      'Running SQL migrations across branch printers'
    ],
    correctAnswer: 'Centrally orchestrating encrypted overlays and intelligent application-aware path steering across broadband, MPLS, and LTE/5G links',
    explanation: 'SD-WAN lowers MPLS costs and improves SaaS/cloud reliability by steering traffic dynamically based on link quality.'
  },
  {
    topic: 'Networking',
    question: 'What does `HTTP Compression` (`Accept-Encoding: gzip, br` / `Content-Encoding: br`) optimize?',
    options: [
      'Compresses text payloads (HTML, CSS, JS, JSON) over the wire using Brotli or Gzip to reduce transfer size and speed up page loads',
      'Re-compresses already-compressed JPEG/PNG images to save 90% size',
      'Encrypts traffic without needing TLS',
      'Reduces DNS lookup latency to 0ms'
    ],
    correctAnswer: 'Compresses text payloads (HTML, CSS, JS, JSON) over the wire using Brotli or Gzip to reduce transfer size and speed up page loads',
    explanation: 'Brotli (`br`) typically achieves better compression ratios than gzip for static web text assets.'
  },
  {
    topic: 'Networking',
    question: 'What is the difference between `Symmetric` and `Asymmetric` routing on the internet?',
    options: [
      'In asymmetric routing, outbound packets from A to B take a different network path than return packets from B to A (very common with BGP policies)',
      'Asymmetric routing means TCP cannot complete a handshake',
      'Symmetric routing uses AES encryption while asymmetric uses RSA',
      'Asymmetric routing only occurs inside localhost 127.0.0.1'
    ],
    correctAnswer: 'In asymmetric routing, outbound packets from A to B take a different network path than return packets from B to A (very common with BGP policies)',
    explanation: 'Stateful firewalls placed on asymmetric paths can drop return packets if they never saw the outbound SYN.'
  },
  {
    topic: 'Networking',
    question: 'What does `NAT Loopback` (Hairpin NAT) allow on a home or office router?',
    options: [
      'Allows internal LAN devices to access an internal port-forwarded server using the router public IP or domain name',
      'Drops all outbound traffic from localhost',
      'Disables Wi-Fi encryption on guest networks',
      'Forwards DNS queries directly to MAC addresses'
    ],
    correctAnswer: 'Allows internal LAN devices to access an internal port-forwarded server using the router public IP or domain name',
    explanation: 'Hairpin NAT translates both source and destination addresses cleanly when internal traffic hits the WAN IP.'
  },
  {
    topic: 'Networking',
    question: 'What is `Packet Sniffing` with tools like `Wireshark` or `tcpdump`, and what limits what it can read on HTTPS traffic?',
    options: [
      'Captures network frames/packets for protocol debugging; TLS encryption hides HTTP headers and payload contents unless session keys (SSLKEYLOGFILE) are available',
      'Wireshark automatically decrypts every TLS 1.3 connection on the internet',
      'tcpdump only works on UDP packets',
      'Packet capture modifies server SQL databases directly'
    ],
    correctAnswer: 'Captures network frames/packets for protocol debugging; TLS encryption hides HTTP headers and payload contents unless session keys (SSLKEYLOGFILE) are available',
    explanation: 'Wireshark shows TCP/TLS metadata and handshake SNI, while encrypted application data stays confidential.'
  },
  {
    topic: 'Networking',
    question: 'What is `Connection Draining` (Graceful Shutdown) during zero-downtime backend deployments behind a load balancer?',
    options: [
      'Stops routing new requests to an instance while letting in-flight active requests finish cleanly before terminating the server process',
      'Immediately kills all TCP sockets with SIGKILL',
      'Flushes all Redis caches on every deploy',
      'Redirects all users to HTTP 404 temporarily'
    ],
    correctAnswer: 'Stops routing new requests to an instance while letting in-flight active requests finish cleanly before terminating the server process',
    explanation: 'Draining health checks + graceful server shutdown prevents dropped user requests during rolling updates.'
  },

  // Set 9 (81-90)
  {
    topic: 'Networking',
    question: 'Which HTTP method is defined as BOTH `Safe` (no server state modification) AND `Idempotent`?',
    options: ['GET (and HEAD)', 'POST', 'PATCH', 'CONNECT'],
    correctAnswer: 'GET (and HEAD)',
    explanation: 'GET/HEAD are safe and idempotent; PUT and DELETE are idempotent (not safe); POST is neither by default.'
  },
  {
    topic: 'Networking',
    question: 'What does an `Idempotency-Key` header accomplish on payment `POST /charges` endpoints?',
    options: [
      'Allows clients to safely retry timed-out POST requests with the same key so the server executes the charge at most once and returns the stored outcome',
      'Encrypts the credit card number inside the URL',
      'Skips CORS preflight checks',
      'Forces the server to process the payment twice for verification'
    ],
    correctAnswer: 'Allows clients to safely retry timed-out POST requests with the same key so the server executes the charge at most once and returns the stored outcome',
    explanation: 'Idempotency keys prevent double-charging users when flaky mobile networks drop responses.'
  },
  {
    topic: 'Networking',
    question: 'What is `TCP Congestion Collapse` and how do backoff + jitter on client retries prevent retry storms?',
    options: [
      'Immediate synchronized retries amplify overload on a struggling service; exponential backoff with random jitter spreads retries safely',
      'Retrying 100 times per millisecond speeds up recovery',
      'Turning off TCP checksums fixes congestion collapse',
      'Using HTTP 200 for all errors prevents retries'
    ],
    correctAnswer: 'Immediate synchronized retries amplify overload on a struggling service; exponential backoff with random jitter spreads retries safely',
    explanation: 'Exponential backoff + jitter (plus circuit breakers) stops thundering-herd retry storms.'
  },
  {
    topic: 'Networking',
    question: 'What is `DNS Round-Robin` load balancing and its main limitation?',
    options: [
      'Returns multiple A/AAAA IPs in rotated order, but DNS lacks real-time backend health checks and clients cache stale IPs up to TTL',
      'Automatically routes based on server CPU load every millisecond',
      'Encrypts traffic between origin servers',
      'Only works for SMTP email servers'
    ],
    correctAnswer: 'Returns multiple A/AAAA IPs in rotated order, but DNS lacks real-time backend health checks and clients cache stale IPs up to TTL',
    explanation: 'Dedicated health-checked load balancers or Anycast pair much better for instant failover.'
  },
  {
    topic: 'Networking',
    question: 'What is `QUIC` Connection Migration (used by HTTP/3)?',
    options: [
      'Identifies connections via a Connection ID instead of only the 4-tuple (IP+port), letting mobile devices switch from Wi-Fi to 5G without dropping active streams',
      'Migrates SQL tables across TCP sockets',
      'Switches DNS registrars automatically',
      'Converts IPv6 packets into IPv4 ARP frames'
    ],
    correctAnswer: 'Identifies connections via a Connection ID instead of only the 4-tuple (IP+port), letting mobile devices switch from Wi-Fi to 5G without dropping active streams',
    explanation: 'Traditional TCP breaks whenever a client IP changes between Wi-Fi and cellular; QUIC survives seamlessly.'
  },
  {
    topic: 'Networking',
    question: 'What does `traceroute` show when a hop prints `* * *`?',
    options: [
      'That intermediate router dropped or rate-limited ICMP Time Exceeded replies (not necessarily that packets failed to pass beyond it)',
      'The destination server is permanently offline',
      'The local Ethernet cable is unplugged',
      'DNS failed to resolve the domain name'
    ],
    correctAnswer: 'That intermediate router dropped or rate-limited ICMP Time Exceeded replies (not necessarily that packets failed to pass beyond it)',
    explanation: 'Many core routers deprioritize or filter ICMP replies; check if subsequent hops still respond.'
  },
  {
    topic: 'Networking',
    question: 'What is `Loopback Interface` vs `Bridge Network` in Docker container networking?',
    options: [
      'Bridge mode gives each container its own virtual Ethernet pair and private IP behind a virtual switch, whereas host/loopback shares the host network stack',
      'Bridge mode exposes all container ports to the public internet automatically without `-p`',
      'Docker containers cannot communicate over HTTP in bridge mode',
      'Loopback inside a container always points to the host machine localhost'
    ],
    correctAnswer: 'Bridge mode gives each container its own virtual Ethernet pair and private IP behind a virtual switch, whereas host/loopback shares the host network stack',
    explanation: 'Inside a container, `127.0.0.1` refers to that container itself, not the host OS.'
  },
  {
    topic: 'Networking',
    question: 'What is `Link Aggregation` (LACP / IEEE 802.3ad)?',
    options: [
      'Bonds multiple physical network interfaces into one logical link for higher aggregate throughput and physical link redundancy',
      'Combines HTTP and DNS onto port 80',
      'Compresses Ethernet frames with gzip',
      'Splits one IPv4 address across 4 routers'
    ],
    correctAnswer: 'Bonds multiple physical network interfaces into one logical link for higher aggregate throughput and physical link redundancy',
    explanation: 'LACP protects servers and switches against single-cable or single-port hardware failures.'
  },
  {
    topic: 'Networking',
    question: 'Which HTTP header informs upstream backend servers of the originating client IP address when traffic passes through a CDN or load balancer?',
    options: ['X-Forwarded-For', 'Content-Disposition', 'Cache-Control', 'ETag'],
    correctAnswer: 'X-Forwarded-For',
    explanation: 'Only trust X-Forwarded-For when sent by your known trusted proxy (`app.set("trust proxy", 1)` in Express) to prevent IP spoofing.'
  },
  {
    topic: 'Networking',
    question: 'What is `BGP Hijacking` and what standard cryptographic defense helps prevent it?',
    options: [
      'Malicious or accidental announcement of someone else IP prefixes over BGP; RPKI (Resource Public Key Infrastructure) cryptographically validates route origin authorizations',
      'Stealing browser cookies via XSS; CSP prevents it',
      'Flooding UDP port 53; DHCP snooping prevents it',
      'Spoofing MAC addresses; HSTS prevents it'
    ],
    correctAnswer: 'Malicious or accidental announcement of someone else IP prefixes over BGP; RPKI (Resource Public Key Infrastructure) cryptographically validates route origin authorizations',
    explanation: 'RPKI Route Origin Validation lets transit networks drop invalid unauthorized BGP prefix announcements.'
  },

  // Set 10 (91-100)
  {
    topic: 'Networking',
    question: 'What is `DHCP DORA` process in order when a device joins a LAN?',
    options: [
      'Discover (client broadcast) -> Offer (server IP lease offer) -> Request (client accepts) -> Acknowledge (server confirms)',
      'Acknowledge -> Request -> Offer -> Discover',
      'SYN -> SYN-ACK -> ACK -> FIN',
      'ARP -> DNS -> TLS -> HTTP'
    ],
    correctAnswer: 'Discover (client broadcast) -> Offer (server IP lease offer) -> Request (client accepts) -> Acknowledge (server confirms)',
    explanation: 'The 4-step DORA exchange dynamically leases an IPv4 address, subnet mask, gateway, and DNS servers.'
  },
  {
    topic: 'Networking',
    question: 'What is the `Link-Local` IPv4 range (`169.254.0.0/16`, APIPA) you see when a machine fails to reach a DHCP server?',
    options: [
      'Self-assigned link-local address used when DHCP times out, allowing local subnet communication without internet routing',
      'The fastest fiber-optic public cloud IP block',
      'A dedicated VPN tunnel endpoint',
      'The loopback address block for Docker'
    ],
    correctAnswer: 'Self-assigned link-local address used when DHCP times out, allowing local subnet communication without internet routing',
    explanation: 'Seeing 169.254.x.x on a laptop is a classic sign that DHCP discovery failed.'
  },
  {
    topic: 'Networking',
    question: 'What is `Half-Duplex` vs `Full-Duplex` Ethernet communication?',
    options: [
      'Full-duplex sends and receives simultaneously over separate pairs without collisions, whereas half-duplex only transmits in one direction at a time (CSMA/CD)',
      'Half-duplex runs at double the bandwidth of full-duplex',
      'Full-duplex is only possible over Wi-Fi',
      'Half-duplex requires IPv6'
    ],
    correctAnswer: 'Full-duplex sends and receives simultaneously over separate pairs without collisions, whereas half-duplex only transmits in one direction at a time (CSMA/CD)',
    explanation: 'Modern switched Ethernet runs full-duplex, eliminating Ethernet frame collisions.'
  },
  {
    topic: 'Networking',
    question: 'Why does `WebRTC` often require `STUN` and `TURN` servers for peer-to-peer video calls?',
    options: [
      'STUN discovers public NAT-mapped IP/ports for direct hole punching, and TURN relays traffic when symmetric NATs or strict firewalls block direct P2P',
      'STUN renders HTML video elements in React',
      'TURN compresses audio codecs into MP3',
      'Both replace DNS completely for web pages'
    ],
    correctAnswer: 'STUN discovers public NAT-mapped IP/ports for direct hole punching, and TURN relays traffic when symmetric NATs or strict firewalls block direct P2P',
    explanation: 'ICE coordinates STUN and TURN candidates to traverse real-world home/corporate NATs.'
  },
  {
    topic: 'Networking',
    question: 'What is the purpose of `TCP BBR` congestion control compared to classic loss-based `CUBIC`?',
    options: [
      'BBR models bottleneck bandwidth and round-trip propagation time continuously instead of waiting for packet loss, avoiding bufferbloat',
      'BBR disables packet acknowledgments completely',
      'CUBIC runs over UDP while BBR runs over ICMP',
      'BBR removes TLS encryption overhead'
    ],
    correctAnswer: 'BBR models bottleneck bandwidth and round-trip propagation time continuously instead of waiting for packet loss, avoiding bufferbloat',
    explanation: 'Loss-based algorithms fill router buffers until drops occur; BBR maintains high throughput with low queueing delay.'
  },
  {
    topic: 'Networking',
    question: 'What is "Bufferbloat" in home routers and broadband links?',
    options: [
      'Excessively large unmanaged packet queues in routers/modems causing massive latency spikes under heavy downloads/uploads',
      'Running out of RAM in browser tabs',
      'Too many DNS TXT records on a domain',
      'Using TCP ports above 50000'
    ],
    correctAnswer: 'Excessively large unmanaged packet queues in routers/modems causing massive latency spikes under heavy downloads/uploads',
    explanation: 'Active Queue Management (fq_codel / CAKE) keeps latency low even while saturating upload/download bandwidth.'
  },
  {
    topic: 'Networking',
    question: 'What does `OCSP Stapling` improve during TLS HTTPS connections?',
    options: [
      'The web server attaches a freshly signed CA certificate-revocation proof inside the TLS handshake, saving the client an extra external OCSP lookup',
      'It permanently disables certificate expiration',
      'It staples CSS and JS into one HTTP response',
      'It converts HTTP/1.1 into HTTP/3'
    ],
    correctAnswer: 'The web server attaches a freshly signed CA certificate-revocation proof inside the TLS handshake, saving the client an extra external OCSP lookup',
    explanation: 'OCSP stapling reduces TLS handshake latency and improves user browsing privacy.'
  },
  {
    topic: 'Networking',
    question: 'What is a `Circuit Breaker` pattern in distributed backend API networking?',
    options: [
      'Trips open after repeated downstream failures to fail fast immediately without waiting on timeouts, giving the degraded service time to recover',
      'Physically cuts power to overloaded server racks',
      'Retries failed requests infinitely in a tight loop',
      'Blocks all user logins during weekends'
    ],
    correctAnswer: 'Trips open after repeated downstream failures to fail fast immediately without waiting on timeouts, giving the degraded service time to recover',
    explanation: 'Circuit breakers prevent cascading thread/connection-pool exhaustion across microservices.'
  },
  {
    topic: 'Networking',
    question: 'What is `TLS Termination` at an edge load balancer?',
    options: [
      'The load balancer decrypts incoming HTTPS client traffic at the edge and forwards plain or re-encrypted traffic internally to backend app servers',
      'Forcibly rejecting all HTTPS connections on port 443',
      'Deleting expired SSL certificates from browsers',
      'Converting TCP sockets into ICMP pings'
    ],
    correctAnswer: 'The load balancer decrypts incoming HTTPS client traffic at the edge and forwards plain or re-encrypted traffic internally to backend app servers',
    explanation: 'Centralizing TLS termination simplifies certificate rotation and offloads crypto CPU from app instances.'
  },
  {
    topic: 'Networking',
    question: 'What happens if an API server sets `Access-Control-Allow-Origin: *` together with `Access-Control-Allow-Credentials: true`?',
    options: [
      'Browsers reject the CORS response per specification; credentialed cross-origin requests require an explicit single origin match instead of wildcard `*`',
      'Browsers automatically share all user cookies with every website on the internet',
      'Nginx converts `*` into localhost automatically',
      'The request upgrades from HTTP to WebSocket'
    ],
    correctAnswer: 'Browsers reject the CORS response per specification; credentialed cross-origin requests require an explicit single origin match instead of wildcard `*`',
    explanation: 'Never reflect arbitrary `Origin` headers blindly with Allow-Credentials: true; validate against a strict allowlist.'
  }
];
