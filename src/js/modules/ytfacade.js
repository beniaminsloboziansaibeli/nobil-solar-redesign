// YouTube click-to-load facade (DSGVO): each a[data-yt] is a plain link to YouTube without JS.
// On click it is replaced by a youtube-nocookie.com iframe (autoplay). Only one video plays at a time;
// any [data-switch] / [data-step] / tab control inside the root puts playing videos back to their poster.
export default function init(root) {
  const playing = new Map(); // iframe → original link

  const stopAll = () => {
    for (const [frame, link] of playing) frame.replaceWith(link);
    playing.clear();
  };

  root.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-yt]');
    if (!link) {
      if (event.target.closest('[data-switch], [data-step], [role="tab"]')) stopAll();
      return;
    }
    event.preventDefault();
    stopAll();
    const frame = document.createElement('iframe');
    frame.className = 'yt yt--playing';
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.yt}?autoplay=1&rel=0&playsinline=1`;
    frame.title = link.dataset.title;
    if (link.dataset.ratio) frame.dataset.ratio = link.dataset.ratio;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    playing.set(frame, link);
    link.replaceWith(frame);
    frame.focus();
  });
}
