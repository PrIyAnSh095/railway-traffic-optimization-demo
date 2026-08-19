import { useState, useEffect, useRef, useCallback } from 'react';
import { INITIAL_TRAINS, EXISTING_APPROACH, PROPOSED_APPROACH } from '../data/mockRailwayData';
import { simulateDecision } from '../services/optimizationService';

export function useSimulation() {
  const [approach, setApproach] = useState('proposed'); // 'proposed' | 'existing'
  const [simulationState, setSimulationState] = useState('idle'); // 'idle' | 'running' | 'complete'
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [trains, setTrains] = useState(INITIAL_TRAINS);
  const [selectedCandidate, setSelectedCandidate] = useState('opt-B');

  const timerRef = useRef(null);

  const activeApproachData = approach === 'proposed' ? PROPOSED_APPROACH : EXISTING_APPROACH;
  const totalSteps = activeApproachData.simulationSteps.length;

  // Calculate dynamic train visual states given approach, step, and state
  const computeTrainStates = useCallback((activeApproach, stepIdx, state) => {
    return INITIAL_TRAINS.map((train) => {
      // Background ambient trains
      if (train.role === 'background') {
        if (activeApproach === 'existing' && state === 'complete' && train.id === 'P12') {
          return { ...train, status: 'conflict', delay: '+4 min', speed: '15 km/h' };
        }
        return { ...train, status: 'normal' };
      }

      // Existing Approach Progression
      if (activeApproach === 'existing') {
        if (state === 'idle') {
          if (train.id === 'E') return { ...train, status: 'conflict', delay: '+2 min' };
          if (train.id === 'R') return { ...train, status: 'at-risk', delay: '+0 min' };
          return { ...train, status: 'normal' };
        }

        if (train.id === 'E') {
          return { ...train, status: 'conflict', delay: '+6 min', speed: '0 km/h (HALTED)' };
        }
        if (train.id === 'R') {
          if (stepIdx >= 2) {
            return { ...train, status: 'conflict', delay: '+5 min', speed: '0 km/h (EMERGENCY BRAKE)' };
          }
          return { ...train, status: 'at-risk', delay: '+0 min' };
        }
        if (train.id === 'T' || train.id === 'ST') {
          if (stepIdx >= 3) {
            return { ...train, status: 'conflict', delay: '+4 min', speed: '0 km/h (JUNCTION BLOCKED)' };
          }
          return { ...train, status: 'normal', delay: '+0 min' };
        }
      }

      // Proposed Approach Progression
      if (activeApproach === 'proposed') {
        if (state === 'idle') {
          if (train.id === 'E') return { ...train, status: 'conflict', delay: '+2 min' };
          if (train.id === 'R') return { ...train, status: 'at-risk', delay: '+0 min' };
          return { ...train, status: 'normal' };
        }

        if (state === 'running') {
          if (stepIdx === 0 || stepIdx === 1) {
            if (train.id === 'E') return { ...train, status: 'conflict', delay: '+2 min' };
            if (train.id === 'R') return { ...train, status: 'at-risk', delay: '+0 min' };
            return { ...train, status: 'normal' };
          }
          if (stepIdx === 2) {
            // Simulating Opt A
            if (train.id === 'E') return { ...train, status: 'conflict', delay: '+5 min' };
            if (train.id === 'R') return { ...train, status: 'conflict', delay: '+4 min' };
            return { ...train, status: 'conflict' };
          }
          if (stepIdx === 3 || stepIdx === 4) {
            // Simulating Opt B
            if (train.id === 'E') return { ...train, status: 'normal', delay: '+2 min (CLEAR)' };
            if (train.id === 'R') return { ...train, status: 'optimized', delay: '+1 min (REGULATED)', speed: '30 km/h (HELD)' };
            return { ...train, status: 'normal', delay: '+0 min' };
          }
        }

        if (state === 'complete') {
          if (train.id === 'E') return { ...train, status: 'normal', delay: '+2 min (CLEARED)' };
          if (train.id === 'R') return { ...train, status: 'optimized', delay: '+1 min (REGULATED)', speed: '30 km/h (HELD)' };
          if (train.id === 'T' || train.id === 'ST') return { ...train, status: 'normal', delay: '+0 min (ON-TIME)' };
        }
      }

      return { ...train, status: train.initialStatus };
    });
  }, []);

  // Update train states on step or state change
  useEffect(() => {
    setTrains(computeTrainStates(approach, currentStepIndex, simulationState));
  }, [approach, currentStepIndex, simulationState, computeTrainStates]);

  // Clean up timers
  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  // Handle approach switch
  const handleSetApproach = useCallback((newApproach) => {
    clearTimer();
    setApproach(newApproach);
    setSimulationState('idle');
    setCurrentStepIndex(0);
    if (newApproach === 'proposed') {
      setSelectedCandidate('opt-B');
    }
  }, [clearTimer]);

  // Run simulation sequence
  const runSimulation = useCallback(async () => {
    clearTimer();
    setSimulationState('running');
    setCurrentStepIndex(0);

    // Call mock async service to trigger evaluation
    await simulateDecision({ approach });

    let step = 0;
    const intervalMs = 3000;

    timerRef.current = setInterval(() => {
      step += 1;
      if (step >= totalSteps) {
        clearTimer();
        setSimulationState('complete');
        setCurrentStepIndex(totalSteps - 1);
      } else {
        setCurrentStepIndex(step);
      }
    }, intervalMs);
  }, [approach, clearTimer, totalSteps]);

  // Reset simulation back to initial conflict state
  const resetSimulation = useCallback(() => {
    clearTimer();
    setSimulationState('idle');
    setCurrentStepIndex(0);
    setTrains(computeTrainStates(approach, 0, 'idle'));
  }, [approach, clearTimer, computeTrainStates]);

  return {
    approach,
    setApproach: handleSetApproach,
    simulationState,
    currentStepIndex,
    totalSteps,
    activeApproachData,
    trains,
    selectedCandidate,
    setSelectedCandidate,
    runSimulation,
    resetSimulation,
  };
}
