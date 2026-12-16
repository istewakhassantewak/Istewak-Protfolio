const MICROLINK_DOMAINS = ['royalrana.com'];

export function getMicrolinkScreenshot(url) {
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;
}

export function getThumScreenshot(url) {
  return `https://image.thum.io/get/width/800/crop/600/wait/3/noanimate/${url}`;
}

export function getProjectThumbnail(liveUrl) {
  const live = liveUrl?.replace(/\/$/, '');
  if (live && live.startsWith('http') && !live.includes('github.com')) {
    const usesMicrolinkPrimary = MICROLINK_DOMAINS.some((domain) => live.includes(domain));
    return usesMicrolinkPrimary ? getMicrolinkScreenshot(live) : getThumScreenshot(live);
  }
  return null;
}

export function getProjectFallbackThumbnail(liveUrl, currentSrc) {
  const live = liveUrl?.replace(/\/$/, '');
  if (!live || !live.startsWith('http') || live.includes('github.com')) {
    return null;
  }
  if (currentSrc?.includes('image.thum.io')) {
    return getMicrolinkScreenshot(live);
  }
  if (currentSrc?.includes('api.microlink.io')) {
    return getThumScreenshot(live);
  }
  return null;
}
