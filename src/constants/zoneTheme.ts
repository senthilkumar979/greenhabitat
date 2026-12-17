import type { ZoneId } from '../domain/types'

/** Shared zone colours for explorer panel, 2D plan, and related UI. */
export const ZONE_COLORS: Record<ZoneId, string> = {
  campus: '#d8cdb5',
  villa: '#c5ad8a',
  pond: '#5babb2',
  poultry: '#c7a46d',
  livestock: '#9aaf83',
  cultivation: '#7e9f63',
  utilities: '#7895a0',
  mobility: '#b4a991',
  buffer: '#6f9567',
}

/** Slightly lighter fills used on the 2D SVG plan. */
export const ZONE_PLAN_COLORS: Record<string, string> = {
  campus: '#d8cdb5',
  villa: '#c9b18f',
  pond: '#78b9c3',
  poultry: '#d8c18f',
  livestock: '#b6c69d',
  cultivation: '#a9bd82',
  utilities: '#9eafb0',
}
