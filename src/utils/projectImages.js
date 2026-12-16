const MICROLINK_DOMAINS = ['royalrana.com'];

function parseSafeHttpUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const cleaned = url.trim().replace(/\/$/, '');
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (parsed.hostname.includes('github.com')) return null;
    return parsed.toString().replace(/\/$/, '');
  } catch {
    return null;
  }
}

export function getMicrolinkScreenshot(url) {
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;
}

export function getThumScreenshot(url) {
  return `https://image.thum.io/get/width/800/crop/600/wait/3/noanimate/${url}`;
}

export function getProjectThumbnail(liveUrl) {
  const live = parseSafeHttpUrl(liveUrl);
  if (live) {
    const usesMicrolinkPrimary = MICROLINK_DOMAINS.some((domain) => live.includes(domain));
    return usesMicrolinkPrimary ? getMicrolinkScreenshot(live) : getThumScreenshot(live);
  }
  return null;
}

export function getProjectFallbackThumbnail(liveUrl, currentSrc) {
  const live = parseSafeHttpUrl(liveUrl);
  if (!live) return null;
  if (currentSrc?.includes('image.thum.io')) {
    return getMicrolinkScreenshot(live);
  }
  if (currentSrc?.includes('api.microlink.io')) {
    return getThumScreenshot(live);
  }
  return null;
}
