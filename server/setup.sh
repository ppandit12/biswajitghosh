#!/usr/bin/env bash
# Installs, or updates, the CMS backend on an Ubuntu server that already runs nginx.
# It only adds its own folder, user, service and nginx file, so other sites are untouched.
# Usage, from the project folder on the server: sudo bash server/setup.sh api.example.com /path/to/node
set -euo pipefail

DOMAIN="${1:?Usage: sudo bash server/setup.sh api.example.com /path/to/node}"
NODE_BIN="${2:-$(command -v node)}"
SRC="$(cd "$(dirname "$0")/.." && pwd)"
APP=/opt/website-cms
DATA=/var/lib/website-cms
PORT=4010
SITE="/etc/nginx/sites-available/$DOMAIN"
ACME=/var/www/website-cms-acme

id cms >/dev/null 2>&1 || useradd --system --home "$DATA" --shell /usr/sbin/nologin cms
install -d -o cms -g cms -m 750 "$DATA"
install -d "$APP/bin" "$ACME"
# Its own copy of Node, so updating Node for other projects cannot break this one.
install -m 755 "$NODE_BIN" "$APP/bin/node.new" && mv "$APP/bin/node.new" "$APP/bin/node"
rsync -a --delete --exclude data --exclude .env --exclude test "$SRC/server" "$SRC/shared" "$APP/"
chown -R root:root "$APP/server" "$APP/shared"

if [ ! -f "$APP/server/.env" ]; then
  { sed "s/^PORT=.*/PORT=$PORT/" "$APP/server/.env.example"; echo "DATA_DIR=$DATA"; } > "$APP/server/.env"
fi
chown root:cms "$APP/server/.env"
chmod 640 "$APP/server/.env"

cat > /etc/systemd/system/website-cms.service <<UNIT
[Unit]
Description=Website CMS ($DOMAIN)
After=network-online.target
Wants=network-online.target

[Service]
User=cms
WorkingDirectory=$APP/server
ExecStart=$APP/bin/node --max-old-space-size=128 --env-file=.env index.js
Restart=always
RestartSec=3
MemoryMax=250M
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
ReadWritePaths=$DATA

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable --quiet website-cms
systemctl restart website-cms

reload_nginx() {
  # Never leave a broken file behind: the other sites share this nginx.
  if ! nginx -t 2>/tmp/website-cms-nginx.log; then
    cat /tmp/website-cms-nginx.log
    rm -f "/etc/nginx/sites-enabled/$DOMAIN"
    exit 1
  fi
  systemctl reload nginx
}

HTTP_BLOCK="server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN;
    location /.well-known/acme-challenge/ { root $ACME; }
    location / { return 301 https://\$host\$request_uri; }
}"

if [ ! -f "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" ]; then
  echo "$HTTP_BLOCK" > "$SITE"
  ln -sfn "$SITE" "/etc/nginx/sites-enabled/$DOMAIN"
  reload_nginx
  if ! certbot certonly --webroot -w "$ACME" -d "$DOMAIN" --non-interactive --deploy-hook "systemctl reload nginx"; then
    echo "The app is installed, but there is no HTTPS certificate yet. Point $DOMAIN at this server, then run this again."
    exit 2
  fi
fi

cat > "$SITE" <<NGINX
$HTTP_BLOCK
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name $DOMAIN;
    ssl_certificate /etc/letsencrypt/live/$DOMAIN/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/$DOMAIN/privkey.pem;
    client_max_body_size 210m;
    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_request_buffering off;
        proxy_read_timeout 300s;
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
NGINX
ln -sfn "$SITE" "/etc/nginx/sites-enabled/$DOMAIN"
reload_nginx
echo "Done: https://$DOMAIN/admin/"
