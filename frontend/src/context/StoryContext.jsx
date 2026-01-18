import React, { createContext, useContext, useReducer, useCallback } from 'react';

// Initial story state structure
const initialStoryState = {
  currentPhase: 1,
  currentStep: 0,
  isGenerating: false,
  generatedStory: null,
  
  // Phase 1 - Structural Assembly data
  settings: [],
  humanCharacters: [],
  supernaturalBeings: [],
  otherBeings: [],
  incitingAgent: { type: '', customName: '' },
  curse: { description: '', affectedParty: '', isIntentional: null, isFair: null },
  rescue: { description: '', requirements: [] },
  evilForce: { archetype: '', customName: '', isMisunderstood: false },
  defeater: { type: '', customName: '' },
  wedding: { enabled: false, partnerA: '', partnerB: '', relationshipType: '' },
  resolution: { description: '', powerGained: '', powerLost: '', worldState: '' },
  
  // Phase 2-4 - Generated content and refinements
  skeleton: null,
  assumptionFlags: [],
  deepeningEdits: {},
  iterationCount: 0,
};

// Action types
const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  SET_STEP: 'SET_STEP',
  UPDATE_SETTINGS: 'UPDATE_SETTINGS',
  UPDATE_HUMAN_CHARACTERS: 'UPDATE_HUMAN_CHARACTERS',
  UPDATE_SUPERNATURAL_BEINGS: 'UPDATE_SUPERNATURAL_BEINGS',
  UPDATE_OTHER_BEINGS: 'UPDATE_OTHER_BEINGS',
  UPDATE_INCITING_AGENT: 'UPDATE_INCITING_AGENT',
  UPDATE_CURSE: 'UPDATE_CURSE',
  UPDATE_RESCUE: 'UPDATE_RESCUE',
  UPDATE_EVIL_FORCE: 'UPDATE_EVIL_FORCE',
  UPDATE_DEFEATER: 'UPDATE_DEFEATER',
  UPDATE_WEDDING: 'UPDATE_WEDDING',
  UPDATE_RESOLUTION: 'UPDATE_RESOLUTION',
  SET_GENERATING: 'SET_GENERATING',
  SET_GENERATED_STORY: 'SET_GENERATED_STORY',
  SET_SKELETON: 'SET_SKELETON',
  SET_ASSUMPTION_FLAGS: 'SET_ASSUMPTION_FLAGS',
  ADD_DEEPENING_EDIT: 'ADD_DEEPENING_EDIT',
  INCREMENT_ITERATION: 'INCREMENT_ITERATION',
  RESET_STORY: 'RESET_STORY',
};

// Reducer
function storyReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_PHASE:
      return { ...state, currentPhase: action.payload };
    case ACTIONS.SET_STEP:
      return { ...state, currentStep: action.payload };
    case ACTIONS.UPDATE_SETTINGS:
      return { ...state, settings: action.payload };
    case ACTIONS.UPDATE_HUMAN_CHARACTERS:
      return { ...state, humanCharacters: action.payload };
    case ACTIONS.UPDATE_SUPERNATURAL_BEINGS:
      return { ...state, supernaturalBeings: action.payload };
    case ACTIONS.UPDATE_OTHER_BEINGS:
      return { ...state, otherBeings: action.payload };
    case ACTIONS.UPDATE_INCITING_AGENT:
      return { ...state, incitingAgent: { ...state.incitingAgent, ...action.payload } };
    case ACTIONS.UPDATE_CURSE:
      return { ...state, curse: { ...state.curse, ...action.payload } };
    case ACTIONS.UPDATE_RESCUE:
      return { ...state, rescue: { ...state.rescue, ...action.payload } };
    case ACTIONS.UPDATE_EVIL_FORCE:
      return { ...state, evilForce: { ...state.evilForce, ...action.payload } };
    case ACTIONS.UPDATE_DEFEATER:
      return { ...state, defeater: { ...state.defeater, ...action.payload } };
    case ACTIONS.UPDATE_WEDDING:
      return { ...state, wedding: { ...state.wedding, ...action.payload } };
    case ACTIONS.UPDATE_RESOLUTION:
      return { ...state, resolution: { ...state.resolution, ...action.payload } };
    case ACTIONS.SET_GENERATING:
      return { ...state, isGenerating: action.payload };
    case ACTIONS.SET_GENERATED_STORY:
      return { ...state, generatedStory: action.payload };
    case ACTIONS.SET_SKELETON:
      return { ...state, skeleton: action.payload };
    case ACTIONS.SET_ASSUMPTION_FLAGS:
      return { ...state, assumptionFlags: action.payload };
    case ACTIONS.ADD_DEEPENING_EDIT:
      return { 
        ...state, 
        deepeningEdits: { 
          ...state.deepeningEdits, 
          [action.payload.section]: action.payload.edits 
        } 
      };
    case ACTIONS.INCREMENT_ITERATION:
      return { ...state, iterationCount: state.iterationCount + 1 };
    case ACTIONS.RESET_STORY:
      return initialStoryState;
    default:
      return state;
  }
}

// Context
const StoryContext = createContext(null);

// Provider
export function StoryProvider({ children }) {
  const [state, dispatch] = useReducer(storyReducer, initialStoryState);

  // Action creators
  const setPhase = useCallback((phase) => {
    dispatch({ type: ACTIONS.SET_PHASE, payload: phase });
  }, []);

  const setStep = useCallback((step) => {
    dispatch({ type: ACTIONS.SET_STEP, payload: step });
  }, []);

  const updateSettings = useCallback((settings) => {
    dispatch({ type: ACTIONS.UPDATE_SETTINGS, payload: settings });
  }, []);

  const updateHumanCharacters = useCallback((characters) => {
    dispatch({ type: ACTIONS.UPDATE_HUMAN_CHARACTERS, payload: characters });
  }, []);

  const updateSupernaturalBeings = useCallback((beings) => {
    dispatch({ type: ACTIONS.UPDATE_SUPERNATURAL_BEINGS, payload: beings });
  }, []);

  const updateOtherBeings = useCallback((beings) => {
    dispatch({ type: ACTIONS.UPDATE_OTHER_BEINGS, payload: beings });
  }, []);

  const updateIncitingAgent = useCallback((agent) => {
    dispatch({ type: ACTIONS.UPDATE_INCITING_AGENT, payload: agent });
  }, []);

  const updateCurse = useCallback((curse) => {
    dispatch({ type: ACTIONS.UPDATE_CURSE, payload: curse });
  }, []);

  const updateRescue = useCallback((rescue) => {
    dispatch({ type: ACTIONS.UPDATE_RESCUE, payload: rescue });
  }, []);

  const updateEvilForce = useCallback((force) => {
    dispatch({ type: ACTIONS.UPDATE_EVIL_FORCE, payload: force });
  }, []);

  const updateDefeater = useCallback((defeater) => {
    dispatch({ type: ACTIONS.UPDATE_DEFEATER, payload: defeater });
  }, []);

  const updateWedding = useCallback((wedding) => {
    dispatch({ type: ACTIONS.UPDATE_WEDDING, payload: wedding });
  }, []);

  const updateResolution = useCallback((resolution) => {
    dispatch({ type: ACTIONS.UPDATE_RESOLUTION, payload: resolution });
  }, []);

  const setGenerating = useCallback((isGenerating) => {
    dispatch({ type: ACTIONS.SET_GENERATING, payload: isGenerating });
  }, []);

  const setGeneratedStory = useCallback((story) => {
    dispatch({ type: ACTIONS.SET_GENERATED_STORY, payload: story });
  }, []);

  const setSkeleton = useCallback((skeleton) => {
    dispatch({ type: ACTIONS.SET_SKELETON, payload: skeleton });
  }, []);

  const setAssumptionFlags = useCallback((flags) => {
    dispatch({ type: ACTIONS.SET_ASSUMPTION_FLAGS, payload: flags });
  }, []);

  const addDeepeningEdit = useCallback((section, edits) => {
    dispatch({ type: ACTIONS.ADD_DEEPENING_EDIT, payload: { section, edits } });
  }, []);

  const incrementIteration = useCallback(() => {
    dispatch({ type: ACTIONS.INCREMENT_ITERATION });
  }, []);

  const resetStory = useCallback(() => {
    dispatch({ type: ACTIONS.RESET_STORY });
  }, []);

  const value = {
    state,
    setPhase,
    setStep,
    updateSettings,
    updateHumanCharacters,
    updateSupernaturalBeings,
    updateOtherBeings,
    updateIncitingAgent,
    updateCurse,
    updateRescue,
    updateEvilForce,
    updateDefeater,
    updateWedding,
    updateResolution,
    setGenerating,
    setGeneratedStory,
    setSkeleton,
    setAssumptionFlags,
    addDeepeningEdit,
    incrementIteration,
    resetStory,
  };

  return (
    <StoryContext.Provider value={value}>
      {children}
    </StoryContext.Provider>
  );
}

// Hook
export function useStory() {
  const context = useContext(StoryContext);
  if (!context) {
    throw new Error('useStory must be used within a StoryProvider');
  }
  return context;
}

export { ACTIONS };
