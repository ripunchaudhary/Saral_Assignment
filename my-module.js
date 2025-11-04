/**
 * Merge overlapping or close time ranges.
 * 
 * @param {Array<[number, number]>} ranges - [start, end) ranges
 * @param {number} threshold - Max gap to merge
 * @returns {Array<[number, number]>} - Merged ranges
 */


const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // Sort by start time
  const sorted = ranges
    .filter(r => Array.isArray(r) && r.length === 2)
    .sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [currentStart, currentEnd] = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];

    // Merge if overlapping or gap <= threshold
    if (nextStart <= currentEnd + threshold) {
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
      merged.push([currentStart, currentEnd]);
      currentStart = nextStart;
      currentEnd = nextEnd;
    }
  }

  merged.push([currentStart, currentEnd]);
  return merged;
};

module.exports = { mergeTimeRanges };
