#!/usr/bin/env bash
# Asks for the sending Gmail address and its App Password, sends a test email, and saves it only if that worked.
# Usage on the server: sudo bash /opt/website-cms/server/set-email.sh
set -euo pipefail
cd "$(dirname "$0")"

current=$(sed -n 's/^SMTP_USER=//p' .env)
read -rp "Gmail address to send from [$current]: " SMTP_USER
export SMTP_USER="${SMTP_USER:-$current}"
if [[ ! "$SMTP_USER" =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+$ ]]; then
  echo "That isn't a valid email address. Nothing was changed."; exit 1
fi

read -rsp "App Password for $SMTP_USER (hidden while you type or paste): " SMTP_PASS; echo
export SMTP_PASS="${SMTP_PASS//[[:space:]]/}"
if [[ ! "$SMTP_PASS" =~ ^[a-zA-Z]{16}$ ]]; then
  echo "That isn't an App Password: it should be 16 letters. Nothing was changed."; exit 1
fi

echo "Sending a test email..."
if ! runuser -u cms -- ../bin/node --env-file=.env --input-type=module -e '
  import { createMailer } from "./mailer.js";
  const send = createMailer(process.env);
  if (!send) { console.error("CONTACT_TO or SMTP_USER is missing in .env"); process.exit(1); }
  try {
    await send({ name: "Test", email: process.env.SMTP_USER, message: "Enquiry emails are working." });
  } catch (e) { console.error(e.message); process.exit(1); }'; then
  echo "The test email failed, so nothing was changed."; exit 1
fi

updated=$(awk '/^SMTP_USER=/ { print "SMTP_USER=" ENVIRON["SMTP_USER"]; next }
  /^SMTP_PASS=/ { print "SMTP_PASS=" ENVIRON["SMTP_PASS"]; next } 1' .env)
printf '%s\n' "$updated" > .env
systemctl restart website-cms
echo "Done. Enquiries will now be emailed. Check the CONTACT_TO inbox for the test email."
