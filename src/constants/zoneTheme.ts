import type { ZoneId } from '../domain/types'

/** Shared zone colours for explorer panel, 2D plan, and related UI — cooler modern. */
export const ZONE_COLORS: Record<ZoneId, string> = {
  campus: '#c5d0cc',
  villa: '#c4b8a8',
  pond: '#4a9aa3',
  poultry: '#c4b89a',
  livestock: '#8aa68a',
  cultivation: '#6f9a6a',
  utilities: '#6a8a96',
  mobility: '#9aa4a0',
  buffer: '#5f8a6a',
}

/** Slightly lighter fills used on the 2D SVG plan. */
export const ZONE_PLAN_COLORS: Record<string, string> = {
  campus: '#d2dcd8',
  villa: '#d0c4b4',
  pond: '#6ab0b8',
  poultry: '#d4c8ae',
  livestock: '#a8c0a4',
  cultivation: '#8fb888',
  utilities: '#8aa8b0',
}
