/**
 * optimizationService.js
 * 
 * Mock Optimization Service simulating the railway decision evaluation engine.
 * Future backend integration can replace this mock with real REST/WebSocket API endpoints.
 */

import { EXISTING_APPROACH, PROPOSED_APPROACH } from '../data/mockRailwayData';

/**
 * Simulates evaluating dispatch scenarios
 * @param {Object} params
 * @param {'proposed'|'existing'} params.approach
 * @param {string} [params.scenarioId='incident-train-e']
 * @returns {Promise<Object>}
 */
export async function simulateDecision({ approach, scenarioId = 'incident-train-e' }) {
  // Simulate lightweight network/calculation delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  if (approach === 'existing') {
    return {
      status: 'success',
      approach: 'existing',
      scenarioId,
      result: EXISTING_APPROACH,
      selectedOption: 'halt-e',
      cascadeDetected: true,
      timestamp: new Date().toISOString(),
    };
  }

  return {
    status: 'success',
    approach: 'proposed',
    scenarioId,
    result: PROPOSED_APPROACH,
    selectedOption: 'opt-B',
    cascadeDetected: false,
    timestamp: new Date().toISOString(),
  };
}
