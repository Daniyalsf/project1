import { describe, it, expect } from 'vitest';
import { formatTime, calculateAverageLoad, generateMockMetric, getContainerStatusClass } from '../app.js';

describe('formatTime', () => {
  it('should format a Date object to HH:MM:SS format', () => {
    // Force a specific local time
    const date = new Date(2026, 5, 27, 13, 45, 30);
    expect(formatTime(date)).toBe('13:45:30');
  });
});

describe('calculateAverageLoad', () => {
  it('should return 0 for empty or invalid metrics', () => {
    expect(calculateAverageLoad([])).toBe(0);
    expect(calculateAverageLoad(null)).toBe(0);
  });

  it('should return the correct rounded average of metric array', () => {
    expect(calculateAverageLoad([10, 20, 30])).toBe(20);
    expect(calculateAverageLoad([15, 25, 40])).toBe(27); // 80 / 3 = 26.666 -> rounds to 27
  });
});

describe('generateMockMetric', () => {
  it('should keep generated metrics within min and max boundaries', () => {
    const current = 50;
    const min = 10;
    const max = 90;
    for (let i = 0; i < 50; i++) {
      const next = generateMockMetric(current, min, max);
      expect(next).toBeGreaterThanOrEqual(min);
      expect(next).toBeLessThanOrEqual(max);
    }
  });
});

describe('getContainerStatusClass', () => {
  it('should return correct class string for each status', () => {
    expect(getContainerStatusClass('running')).toBe('status-running');
    expect(getContainerStatusClass('stopped')).toBe('status-stopped');
    expect(getContainerStatusClass('starting')).toBe('status-transitioning');
    expect(getContainerStatusClass('stopping')).toBe('status-transitioning');
    expect(getContainerStatusClass('restarting')).toBe('status-transitioning');
    expect(getContainerStatusClass('invalid')).toBe('');
  });
});
