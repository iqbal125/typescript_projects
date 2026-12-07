/**
 * Question: Bus Routes
 *
 * Explanation:
 * Map stops to buses and BFS by stops. Each level represents taking one more bus route.
 *
 * Time: O(total stops across routes)
 * Space: O(total stops across routes)
 */
function numBusesToDestination(routes, source, target) {
  if (source === target) return 0;
  const stopToBuses = new Map();
  for (let b = 0; b < routes.length; b++)
    for (const stop of routes[b]) {
      if (!stopToBuses.has(stop)) stopToBuses.set(stop, []);
      stopToBuses.get(stop).push(b);
    }
  const q = [source],
    seenStops = new Set([source]),
    seenBuses = new Set();
  let buses = 0;
  for (let head = 0; head < q.length; ) {
    const size = q.length - head;
    buses++;
    for (let i = 0; i < size; i++) {
      const stop = q[head++];
      for (const bus of stopToBuses.get(stop) || []) {
        if (seenBuses.has(bus)) continue;
        seenBuses.add(bus);
        for (const next of routes[bus]) {
          if (next === target) return buses;
          if (!seenStops.has(next)) {
            seenStops.add(next);
            q.push(next);
          }
        }
      }
    }
  }
  return -1;
}

module.exports = numBusesToDestination;
