# openssl s_client is a TLS client for debugging.
# It opens a real TLS connection to a server and prints what happened during the handshake: which certificates the server sent, which protocol version and cipher were picked, and whether verification passed.

openssl s_client -connect flaviocopes.com:443 -servername flaviocopes.com </dev/null
