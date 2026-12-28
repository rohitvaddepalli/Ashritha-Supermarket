import { describe, expect, it } from 'vitest';
import {
  ALL_AREAS_VALUE,
  filterStores,
  formatResultCount,
  getStoreAreas,
} from '@/lib/stores';
import { SAMPLE_STORES } from '@/data/stores';
import { DEPARTMENTS } from '@/data/departments';
import { SITE_CONFIG } from '@/data/site';
import { KITCHEN_STORIES } from '@/data/experience';

describe('store directory helpers', () => {
  it('returns sorted unique sample store areas', () => {
    expect(getStoreAreas(SAMPLE_STORES)).toEqual([
      'Central Neighbourhood',
      'Lakeside District',
    ]);
  });

  it('returns all sample stores when query is empty and area is all', () => {
    expect(filterStores(SAMPLE_STORES, '', ALL_AREAS_VALUE)).toHaveLength(2);
    expect(filterStores(SAMPLE_STORES, '   ', ALL_AREAS_VALUE)).toHaveLength(2);
  });

  it('filters stores by store name case-insensitively', () => {
    const result = filterStores(SAMPLE_STORES, 'demo market a', ALL_AREAS_VALUE);
    expect(result.map((s) => s.name)).toEqual(['Demo Market A']);
  });

  it('filters stores by area dropdown selection', () => {
    const result = filterStores(SAMPLE_STORES, '', 'Lakeside District');
    expect(result.map((s) => s.name)).toEqual(['Demo Market B']);
  });

  it('combines search query and area filter cleanly', () => {
    const match = filterStores(SAMPLE_STORES, 'lakeside', 'Lakeside District');
    const miss = filterStores(SAMPLE_STORES, 'market a', 'Lakeside District');
    expect(match).toHaveLength(1);
    expect(miss).toHaveLength(0);
  });

  it('returns empty array and helpful message for unmatched search', () => {
    const result = filterStores(SAMPLE_STORES, 'nonexistent-branch', ALL_AREAS_VALUE);
    expect(result).toHaveLength(0);
    expect(formatResultCount(result.length, SAMPLE_STORES.length)).toBe(
      'No sample stores match your search',
    );
  });

  it('formats partial and full counts accurately', () => {
    expect(formatResultCount(2, 2)).toBe('Showing all 2 sample stores');
    expect(formatResultCount(1, 2)).toBe('Showing 1 of 2 sample stores');
  });
});

describe('blueprint data integrity', () => {
  it('exposes exactly 6 primary and 6 footer navigation links', () => {
    expect(SITE_CONFIG.primaryNav.map((n) => n.label)).toEqual([
      'Home',
      'Departments',
      'Experience',
      'Stores',
      'About',
      'Contact',
    ]);
    expect(SITE_CONFIG.footerNav.map((n) => n.label)).toEqual([
      'About',
      'Departments',
      'Experience',
      'Stores',
      'Contact',
      'Privacy',
    ]);
  });

  it('includes exactly the six approved core departments', () => {
    expect(DEPARTMENTS.map((d) => d.name)).toEqual([
      'Produce',
      'Rice and pulses',
      'Dairy',
      'Cooking essentials',
      'Snacks',
      'Home care',
    ]);
  });

  it('labels both sample stores clearly as sample entries', () => {
    expect(SAMPLE_STORES).toHaveLength(2);
    for (const store of SAMPLE_STORES) {
      expect(store.isSample).toBe(true);
      expect(store.badge.toLowerCase()).toContain('sample');
    }
  });

  it('includes the three approved editorial kitchen stories', () => {
    expect(KITCHEN_STORIES.map((s) => s.title)).toEqual([
      'Tomato pappu',
      'Lemon rice',
      'Vegetable upma',
    ]);
  });
});
