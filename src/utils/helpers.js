export function sanitizeText(value = '') {
  return String(value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

export function isSafeUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return ['http:', 'https:', 'mailto:', 'tel:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}

export function validateEmail(email) {
  const clean = sanitizeText(email);
  return clean.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
}

export function validatePhone(phone) {
  const value = sanitizeText(phone);
  const digits = value.replace(/\D/g, '');
  return (
    value.length <= 20 &&
    /^\+?[\d\s\-()]+$/.test(value) &&
    digits.length >= 7 &&
    digits.length <= 15
  );
}

export function validateContactForm(data) {
  const errors = {};
  const name = sanitizeText(data.name);
  const message = sanitizeText(data.message);

  if (!name || name.length < 2 || name.length > 80) {
    errors.name = 'Please enter between 2 and 80 characters.';
  }
  if (!validatePhone(data.phone)) {
    errors.phone = 'Please enter a valid mobile number.';
  }
  if (!data.email || !validateEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!message || message.length < 10 || message.length > 2000) {
    errors.message = 'Please write between 10 and 2000 characters.';
  }

  return errors;
}

export function scrollToSection(href) {
  const id = href.replace('#', '');
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function filterProjects(projects, search, techFilter) {
  const query = sanitizeText(search).toLowerCase();

  return projects.filter((project) => {
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.tech.some((t) => t.toLowerCase().includes(query));

    const matchesFilter = techFilter === 'all' || project.tech.includes(techFilter);

    return matchesSearch && matchesFilter;
  });
}

export function collectTechFilters(projects) {
  const techs = new Set();
  projects.forEach((project) => project.tech.forEach((t) => techs.add(t)));
  return ['all', ...Array.from(techs).sort()];
}
