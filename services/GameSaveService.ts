
import { GameState } from '../types';

const SAVE_KEY = 'BMS_TG_SaveData';

function validateAndHydrateGameState(parsedState: any): GameState | null {
  // Basic validation
  if (parsedState && parsedState.history && parsedState.playerStats && parsedState.worldContext) {
    // Ensure npcs array exists for backward compatibility
    if (!Array.isArray(parsedState.npcs)) {
      parsedState.npcs = [];
    }
    return parsedState as GameState;
  }
  return null;
}


// --- LocalStorage ---

export function saveToLocalStorage(gameState: GameState): void {
  try {
    const serializedState = JSON.stringify(gameState);
    localStorage.setItem(SAVE_KEY, serializedState);
  } catch (error) {
    console.error("Failed to save game to localStorage:", error);
  }
}

export function loadFromLocalStorage(): GameState | null {
  try {
    const serializedState = localStorage.getItem(SAVE_KEY);
    if (serializedState === null) {
      return null;
    }
    const parsed = JSON.parse(serializedState);
    return validateAndHydrateGameState(parsed);
  } catch (error) {
    console.error("Failed to load game from localStorage:", error);
    return null;
  }
}

export function hasLocalSave(): boolean {
  return localStorage.getItem(SAVE_KEY) !== null;
}

export function deleteLocalSave(): void {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch (error) {
    console.error("Failed to delete save from localStorage:", error);
  }
}


// --- File System ---

export function saveToFile(gameState: GameState): void {
  try {
    const serializedState = JSON.stringify(gameState, null, 2); // Pretty print JSON
    const blob = new Blob([serializedState], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `BMS-TG-save-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Failed to save game to file:", error);
    alert("Không thể tải file lưu.");
  }
}

export function loadFromFile(file: File): Promise<GameState> {
  return new Promise((resolve, reject) => {
    if (!file || file.type !== 'application/json') {
      return reject(new Error("Vui lòng chọn một file save (.json) hợp lệ."));
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const parsedState = JSON.parse(text);
        const validatedState = validateAndHydrateGameState(parsedState);
        if (validatedState) {
          resolve(validatedState);
        } else {
          reject(new Error("File save không hợp lệ hoặc bị hỏng."));
        }
      } catch (e) {
        reject(new Error("Không thể đọc file save. File có thể bị hỏng."));
      }
    };
    reader.onerror = () => {
      reject(new Error("Đã xảy ra lỗi khi đọc file."));
    };
    reader.readAsText(file);
  });
}