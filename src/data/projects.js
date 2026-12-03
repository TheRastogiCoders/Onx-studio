function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export const projects = [
  { id: 1, title: 'Reel 01', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5959.MP4' },
  { id: 2, title: 'Reel 02', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5960.MP4' },
  { id: 3, title: 'Reel 03', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5961.MP4' },
  { id: 4, title: 'Reel 04', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5962.MP4' },
  { id: 5, title: 'Reel 05', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5963.MP4' },
  { id: 6, title: 'Reel 06', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5964.MP4' },
  { id: 7, title: 'Reel 07', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5965.MP4' },
  { id: 8, title: 'Reel 08', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5966.MP4' },
  { id: 9, title: 'Reel 09', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5970.MP4' },
  { id: 10, title: 'Reel 10', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5971.MP4' },
  { id: 11, title: 'Reel 11', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5972.MP4' },
  { id: 12, title: 'Reel 12', category: 'Edit', tag: 'Color • Edit', videoUrl: '/IMG_5974.mp4' },
].map((project) => ({
  ...project,
  slug: slugify(`${project.id}-${project.title}`),
}));
