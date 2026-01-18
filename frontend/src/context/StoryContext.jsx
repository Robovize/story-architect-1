import React, { createContext, useContext, useReducer, useCallback } from 'react';

// ============================================
// EXPANDED DATA MODEL FOR WRITER-GRADE TOOL
// ============================================

const initialStoryState = {
  currentPhase: 1,
  currentStep: 0,
  isGenerating: false,
  generatedStory: null,
  
  // ======= PHASE 1: STRUCTURAL ASSEMBLY =======
  
  // A) SETTINGS / WORLD (Expanded)
  settings: [],
  worldRules: [],
  worldAesthetics: [],
  eraLevel: 'timeless',
  
  // B) CHARACTERS (Major upgrade - Character Cards)
  humanCharacters: [],
  
  // C) SUPERNATURAL BEINGS (Expanded with rules/prices)
  supernaturalBeings: [],
  
  // D) OTHER BEINGS / NONHUMAN ASSETS
  otherBeings: [],
  
  // E) CONFLICT ENGINE (NEW)
  conflict: {
    type: '',
    stakes: [],
    timePressure: '',
  },
  
  // F) THEME BUILDER (NEW)
  theme: {
    seed: '',
    statement: '',
    customStatement: '',
  },
  
  // G) CURSE (Upgraded - Structured)
  curse: {
    target: '',
    form: '',
    trigger: '',
    escalation: '',
    description: '',
  },
  
  // H) VICTORY MECHANISM (Upgraded from Rescue)
  victory: {
    pathType: '',
    requiredCosts: [],
    description: '',
  },
  
  // I) INCITING AGENT
  incitingAgent: { type: '', customName: '' },
  
  // J) EVIL FORCE
  evilForce: { 
    archetype: '', 
    customName: '', 
    isMisunderstood: false,
    goal: '',
    weakness: '',
  },
  
  // K) DEFEATER
  defeater: { type: '', customName: '' },
  
  // L) WEDDING/UNION
  wedding: { enabled: false, partnerA: '', partnerB: '', relationshipType: '' },
  
  // M) RESOLUTION
  resolution: { description: '', powerGained: '', powerLost: '', worldState: '' },
  
  // N) STYLE CONTROL SLIDERS (NEW)
  styleControls: {
    darkness: 50,
    complexity: 50,
    magicIntensity: 50,
    romanceFocus: 25,
    violenceLevel: 25,
    comedy: 25,
  },
  
  // ======= PHASE 2-4: GENERATION & OUTPUT =======
  
  // Beat map (12 beats instead of 5)
  beatMap: null,
  
  // Scenes (expanded from beats)
  scenes: {},
  
  // Consistency warnings
  consistencyWarnings: [],
  
  // Legacy skeleton (5 sections)
  skeleton: null,
  assumptionFlags: [],
  
  // Deepening edits
  deepeningEdits: {},
  
  // Locked items (for regeneration)
  lockedBeats: [],
  lockedCharacterTraits: [],
  lockedTheme: false,
  
  // Story Library Snapshots (NEW)
  snapshots: [],
  activeSnapshotId: null,
  
  // Iteration tracking
  iterationCount: 0,
};

// Action types
const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  SET_STEP: 'SET_STEP',
  
  // Settings/World
  UPDATE_SETTINGS: 'UPDATE_SETTINGS',
  UPDATE_WORLD_RULES: 'UPDATE_WORLD_RULES',
  UPDATE_WORLD_AESTHETICS: 'UPDATE_WORLD_AESTHETICS',
  UPDATE_ERA_LEVEL: 'UPDATE_ERA_LEVEL',
  
  // Characters
  UPDATE_HUMAN_CHARACTERS: 'UPDATE_HUMAN_CHARACTERS',
  UPDATE_SUPERNATURAL_BEINGS: 'UPDATE_SUPERNATURAL_BEINGS',
  UPDATE_OTHER_BEINGS: 'UPDATE_OTHER_BEINGS',
  
  // Conflict & Theme
  UPDATE_CONFLICT: 'UPDATE_CONFLICT',
  UPDATE_THEME: 'UPDATE_THEME',
  
  // Curse & Victory
  UPDATE_CURSE: 'UPDATE_CURSE',
  UPDATE_VICTORY: 'UPDATE_VICTORY',
  
  // Other story elements
  UPDATE_INCITING_AGENT: 'UPDATE_INCITING_AGENT',
  UPDATE_EVIL_FORCE: 'UPDATE_EVIL_FORCE',
  UPDATE_DEFEATER: 'UPDATE_DEFEATER',
  UPDATE_WEDDING: 'UPDATE_WEDDING',
  UPDATE_RESOLUTION: 'UPDATE_RESOLUTION',
  
  // Style controls
  UPDATE_STYLE_CONTROLS: 'UPDATE_STYLE_CONTROLS',
  
  // Generation
  SET_GENERATING: 'SET_GENERATING',
  SET_GENERATED_STORY: 'SET_GENERATED_STORY',
  SET_SKELETON: 'SET_SKELETON',
  SET_BEAT_MAP: 'SET_BEAT_MAP',
  SET_ASSUMPTION_FLAGS: 'SET_ASSUMPTION_FLAGS',
  SET_CONSISTENCY_WARNINGS: 'SET_CONSISTENCY_WARNINGS',
  
  // Scenes
  UPDATE_SCENE: 'UPDATE_SCENE',
  
  // Deepening
  ADD_DEEPENING_EDIT: 'ADD_DEEPENING_EDIT',
  
  // Locking
  TOGGLE_BEAT_LOCK: 'TOGGLE_BEAT_LOCK',
  TOGGLE_CHARACTER_LOCK: 'TOGGLE_CHARACTER_LOCK',
  TOGGLE_THEME_LOCK: 'TOGGLE_THEME_LOCK',
  
  // Snapshots
  SAVE_SNAPSHOT: 'SAVE_SNAPSHOT',
  LOAD_SNAPSHOT: 'LOAD_SNAPSHOT',
  DELETE_SNAPSHOT: 'DELETE_SNAPSHOT',
  
  // Iteration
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
    
    // Settings/World
    case ACTIONS.UPDATE_SETTINGS:
      return { ...state, settings: action.payload };
    case ACTIONS.UPDATE_WORLD_RULES:
      return { ...state, worldRules: action.payload };
    case ACTIONS.UPDATE_WORLD_AESTHETICS:
      return { ...state, worldAesthetics: action.payload };
    case ACTIONS.UPDATE_ERA_LEVEL:
      return { ...state, eraLevel: action.payload };
    
    // Characters
    case ACTIONS.UPDATE_HUMAN_CHARACTERS:
      return { ...state, humanCharacters: action.payload };
    case ACTIONS.UPDATE_SUPERNATURAL_BEINGS:
      return { ...state, supernaturalBeings: action.payload };
    case ACTIONS.UPDATE_OTHER_BEINGS:
      return { ...state, otherBeings: action.payload };
    
    // Conflict & Theme
    case ACTIONS.UPDATE_CONFLICT:
      return { ...state, conflict: { ...state.conflict, ...action.payload } };
    case ACTIONS.UPDATE_THEME:
      return { ...state, theme: { ...state.theme, ...action.payload } };
    
    // Curse & Victory
    case ACTIONS.UPDATE_CURSE:
      return { ...state, curse: { ...state.curse, ...action.payload } };
    case ACTIONS.UPDATE_VICTORY:
      return { ...state, victory: { ...state.victory, ...action.payload } };
    
    // Other story elements
    case ACTIONS.UPDATE_INCITING_AGENT:
      return { ...state, incitingAgent: { ...state.incitingAgent, ...action.payload } };
    case ACTIONS.UPDATE_EVIL_FORCE:
      return { ...state, evilForce: { ...state.evilForce, ...action.payload } };
    case ACTIONS.UPDATE_DEFEATER:
      return { ...state, defeater: { ...state.defeater, ...action.payload } };
    case ACTIONS.UPDATE_WEDDING:
      return { ...state, wedding: { ...state.wedding, ...action.payload } };
    case ACTIONS.UPDATE_RESOLUTION:
      return { ...state, resolution: { ...state.resolution, ...action.payload } };
    
    // Style controls
    case ACTIONS.UPDATE_STYLE_CONTROLS:
      return { ...state, styleControls: { ...state.styleControls, ...action.payload } };
    
    // Generation
    case ACTIONS.SET_GENERATING:
      return { ...state, isGenerating: action.payload };
    case ACTIONS.SET_GENERATED_STORY:
      return { ...state, generatedStory: action.payload };
    case ACTIONS.SET_SKELETON:
      return { ...state, skeleton: action.payload };
    case ACTIONS.SET_BEAT_MAP:
      return { ...state, beatMap: action.payload };
    case ACTIONS.SET_ASSUMPTION_FLAGS:
      return { ...state, assumptionFlags: action.payload };
    case ACTIONS.SET_CONSISTENCY_WARNINGS:
      return { ...state, consistencyWarnings: action.payload };
    
    // Scenes
    case ACTIONS.UPDATE_SCENE:
      return { 
        ...state, 
        scenes: { ...state.scenes, [action.payload.beatId]: action.payload.scene } 
      };
    
    // Deepening
    case ACTIONS.ADD_DEEPENING_EDIT:
      return { 
        ...state, 
        deepeningEdits: { 
          ...state.deepeningEdits, 
          [action.payload.section]: action.payload.edits 
        } 
      };
    
    // Locking
    case ACTIONS.TOGGLE_BEAT_LOCK:
      return {
        ...state,
        lockedBeats: state.lockedBeats.includes(action.payload)
          ? state.lockedBeats.filter(b => b !== action.payload)
          : [...state.lockedBeats, action.payload]
      };
    case ACTIONS.TOGGLE_CHARACTER_LOCK:
      return {
        ...state,
        lockedCharacterTraits: state.lockedCharacterTraits.includes(action.payload)
          ? state.lockedCharacterTraits.filter(c => c !== action.payload)
          : [...state.lockedCharacterTraits, action.payload]
      };
    case ACTIONS.TOGGLE_THEME_LOCK:
      return { ...state, lockedTheme: !state.lockedTheme };
    
    // Snapshots
    case ACTIONS.SAVE_SNAPSHOT:
      return {
        ...state,
        snapshots: [...state.snapshots, {
          id: Date.now(),
          name: action.payload.name,
          timestamp: new Date().toISOString(),
          data: action.payload.data,
        }]
      };
    case ACTIONS.LOAD_SNAPSHOT:
      const snapshot = state.snapshots.find(s => s.id === action.payload);
      if (snapshot) {
        return { ...state, ...snapshot.data, activeSnapshotId: snapshot.id };
      }
      return state;
    case ACTIONS.DELETE_SNAPSHOT:
      return {
        ...state,
        snapshots: state.snapshots.filter(s => s.id !== action.payload)
      };
    
    // Iteration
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

  // Settings/World
  const updateSettings = useCallback((settings) => {
    dispatch({ type: ACTIONS.UPDATE_SETTINGS, payload: settings });
  }, []);
  
  const updateWorldRules = useCallback((rules) => {
    dispatch({ type: ACTIONS.UPDATE_WORLD_RULES, payload: rules });
  }, []);
  
  const updateWorldAesthetics = useCallback((aesthetics) => {
    dispatch({ type: ACTIONS.UPDATE_WORLD_AESTHETICS, payload: aesthetics });
  }, []);
  
  const updateEraLevel = useCallback((era) => {
    dispatch({ type: ACTIONS.UPDATE_ERA_LEVEL, payload: era });
  }, []);

  // Characters
  const updateHumanCharacters = useCallback((characters) => {
    dispatch({ type: ACTIONS.UPDATE_HUMAN_CHARACTERS, payload: characters });
  }, []);

  const updateSupernaturalBeings = useCallback((beings) => {
    dispatch({ type: ACTIONS.UPDATE_SUPERNATURAL_BEINGS, payload: beings });
  }, []);

  const updateOtherBeings = useCallback((beings) => {
    dispatch({ type: ACTIONS.UPDATE_OTHER_BEINGS, payload: beings });
  }, []);

  // Conflict & Theme
  const updateConflict = useCallback((conflict) => {
    dispatch({ type: ACTIONS.UPDATE_CONFLICT, payload: conflict });
  }, []);
  
  const updateTheme = useCallback((theme) => {
    dispatch({ type: ACTIONS.UPDATE_THEME, payload: theme });
  }, []);

  // Curse & Victory
  const updateCurse = useCallback((curse) => {
    dispatch({ type: ACTIONS.UPDATE_CURSE, payload: curse });
  }, []);
  
  const updateVictory = useCallback((victory) => {
    dispatch({ type: ACTIONS.UPDATE_VICTORY, payload: victory });
  }, []);

  // Other story elements
  const updateIncitingAgent = useCallback((agent) => {
    dispatch({ type: ACTIONS.UPDATE_INCITING_AGENT, payload: agent });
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

  // Style controls
  const updateStyleControls = useCallback((controls) => {
    dispatch({ type: ACTIONS.UPDATE_STYLE_CONTROLS, payload: controls });
  }, []);

  // Generation
  const setGenerating = useCallback((isGenerating) => {
    dispatch({ type: ACTIONS.SET_GENERATING, payload: isGenerating });
  }, []);

  const setGeneratedStory = useCallback((story) => {
    dispatch({ type: ACTIONS.SET_GENERATED_STORY, payload: story });
  }, []);

  const setSkeleton = useCallback((skeleton) => {
    dispatch({ type: ACTIONS.SET_SKELETON, payload: skeleton });
  }, []);
  
  const setBeatMap = useCallback((beatMap) => {
    dispatch({ type: ACTIONS.SET_BEAT_MAP, payload: beatMap });
  }, []);

  const setAssumptionFlags = useCallback((flags) => {
    dispatch({ type: ACTIONS.SET_ASSUMPTION_FLAGS, payload: flags });
  }, []);
  
  const setConsistencyWarnings = useCallback((warnings) => {
    dispatch({ type: ACTIONS.SET_CONSISTENCY_WARNINGS, payload: warnings });
  }, []);

  // Scenes
  const updateScene = useCallback((beatId, scene) => {
    dispatch({ type: ACTIONS.UPDATE_SCENE, payload: { beatId, scene } });
  }, []);

  // Deepening
  const addDeepeningEdit = useCallback((section, edits) => {
    dispatch({ type: ACTIONS.ADD_DEEPENING_EDIT, payload: { section, edits } });
  }, []);

  // Locking
  const toggleBeatLock = useCallback((beatId) => {
    dispatch({ type: ACTIONS.TOGGLE_BEAT_LOCK, payload: beatId });
  }, []);
  
  const toggleCharacterLock = useCallback((characterId) => {
    dispatch({ type: ACTIONS.TOGGLE_CHARACTER_LOCK, payload: characterId });
  }, []);
  
  const toggleThemeLock = useCallback(() => {
    dispatch({ type: ACTIONS.TOGGLE_THEME_LOCK });
  }, []);

  // Snapshots
  const saveSnapshot = useCallback((name) => {
    const data = {
      settings: state.settings,
      worldRules: state.worldRules,
      worldAesthetics: state.worldAesthetics,
      eraLevel: state.eraLevel,
      humanCharacters: state.humanCharacters,
      supernaturalBeings: state.supernaturalBeings,
      otherBeings: state.otherBeings,
      conflict: state.conflict,
      theme: state.theme,
      curse: state.curse,
      victory: state.victory,
      incitingAgent: state.incitingAgent,
      evilForce: state.evilForce,
      defeater: state.defeater,
      wedding: state.wedding,
      resolution: state.resolution,
      styleControls: state.styleControls,
      beatMap: state.beatMap,
      scenes: state.scenes,
      skeleton: state.skeleton,
      iterationCount: state.iterationCount,
    };
    dispatch({ type: ACTIONS.SAVE_SNAPSHOT, payload: { name, data } });
  }, [state]);
  
  const loadSnapshot = useCallback((snapshotId) => {
    dispatch({ type: ACTIONS.LOAD_SNAPSHOT, payload: snapshotId });
  }, []);
  
  const deleteSnapshot = useCallback((snapshotId) => {
    dispatch({ type: ACTIONS.DELETE_SNAPSHOT, payload: snapshotId });
  }, []);

  // Iteration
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
    updateWorldRules,
    updateWorldAesthetics,
    updateEraLevel,
    updateHumanCharacters,
    updateSupernaturalBeings,
    updateOtherBeings,
    updateConflict,
    updateTheme,
    updateCurse,
    updateVictory,
    updateIncitingAgent,
    updateEvilForce,
    updateDefeater,
    updateWedding,
    updateResolution,
    updateStyleControls,
    setGenerating,
    setGeneratedStory,
    setSkeleton,
    setBeatMap,
    setAssumptionFlags,
    setConsistencyWarnings,
    updateScene,
    addDeepeningEdit,
    toggleBeatLock,
    toggleCharacterLock,
    toggleThemeLock,
    saveSnapshot,
    loadSnapshot,
    deleteSnapshot,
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
