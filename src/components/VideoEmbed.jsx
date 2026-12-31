import React from 'react';
import { mediaUrl } from '../lib/content';

function embedUrl(url) {
  const yt = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/i);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}${vimeo[2] ? `?h=${vimeo[2]}` : ''}`;
  return null;
}

export default function VideoEmbed({ url, title = 'Video' }) {
  if (!url) return null;
  const embed = embedUrl(url);
  if (embed) {
    return (
      <div className="video_frame">
        <iframe
          src={embed}
          title={title}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }
  if (/\.(mp4|webm)(\?|$)/i.test(url)) {
    return <video className="video_file" src={mediaUrl(url)} controls playsInline preload="metadata" aria-label={title} />;
  }
  return (
    <a className="button" href={url} target="_blank" rel="noopener noreferrer">
      Watch the video
    </a>
  );
}
