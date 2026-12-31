export const ANNOUNCEMENT_CATEGORY_COLORS: Record<string, string> = {
  Announcement: '#3B82F6',
  Offer: '#F59E0B',
  Brochure: '#8B5CF6',
  Packages: '#10B981',
  Recruitment: '#EF4444',
  Internship: '#06B6D4',
  Webinar: '#EC4899',
  Event: '#F97316',
  'Festival Offer': '#FBBF24',
  'Product Launch': '#6366F1',
  'Company Update': '#D6B16A',
  Marketing: '#84CC16',
  Others: '#6B7280',
}

export function getAnnouncementCategoryColor(category: string) {
  return ANNOUNCEMENT_CATEGORY_COLORS[category] || '#D6B16A'
}
