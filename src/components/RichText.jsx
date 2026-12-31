import React from 'react';
import { Link } from 'react-router-dom';

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|\n)/;

export function SmartLink({ to, children, ...props }) {
  if (/^\/(?!\/)/.test(to)) return <Link to={to} {...props}>{children}</Link>;
  if (/^(https?:\/\/|mailto:|tel:)/i.test(to)) {
    const external = /^http/i.test(to);
    return (
      <a href={to} {...props} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    );
  }
  return <>{children}</>;
}

// CMS text: **highlight**, [words](/link) and line breaks.
export default function RichText({ text, linkProps = { className: 'inline-link' } }) {
  return text.split(TOKEN).map((part, i) => {
    if (part === '\n') return <br key={i} />;
    if (/^\*\*[^*]+\*\*$/.test(part)) return <span key={i} className="accent">{part.slice(2, -2)}</span>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) return <SmartLink key={i} to={link[2]} {...linkProps}>{link[1]}</SmartLink>;
    return part;
  });
}
