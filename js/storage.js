// js/storage.js
// Crash recovery, session factory, and formatting utilities

const STORAGE_PREFIX = "info8019_sim_v2";

export function buildStorageKey(scenarioId, studentId, mode) {
  const cleanId = (studentId || "ANON").trim().toUpperCase();
  return `${STORAGE_PREFIX}:${scenarioId}:${cleanId}:${mode}`;
}

export function createEmptyDossier() {
  return {
    quantifiedPain: "",
    constraintsSummary: "",
    bant: {
      B: { status: "UNEXPLORED", evidence: "" },
      A: { status: "UNEXPLORED", evidence: "" },
      N: { status: "UNEXPLORED", evidence: "" },
      T: { status: "UNEXPLORED", evidence: "" },
    },
    verdict: "",
    verdictRationale: "",
  };
}

export function createInitialSession({
  scenario,
  studentId,
  studentName,
  mode,
  examCode = "",
}) {
  return {
    schemaVersion: "2.0",
    scenarioId: scenario.id,
    studentId: studentId.trim().toUpperCase(),
    studentName: studentName.trim(),
    mode,
    examCode: examCode.trim(),
    phase: "discovery",
    startedAtIso: new Date().toISOString(),
    writeupStartedAtIso: null,
    submittedAtIso: null,
    activeStakeholderId: scenario.stakeholders[0]?.id ?? "",
    turns: [],
    pins: [],
    dossier: createEmptyDossier(),
    auditReceipt: null,
  };
}

export function saveSession(session) {
  try {
    const key = buildStorageKey(session.scenarioId, session.studentId, session.mode);
    localStorage.setItem(key, JSON.stringify(session));
  } catch {
    // Fail silently in private/restricted browsers
  }
}

export function loadSession(scenarioId, studentId, mode) {
  try {
    const key = buildStorageKey(scenarioId, studentId, mode);
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.schemaVersion === "2.0" ? parsed : null;
  } catch {
    return null;
  }
}

export function clearSession(scenarioId, studentId, mode) {
  try {
    const key = buildStorageKey(scenarioId, studentId, mode);
    localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

export function countWords(text) {
  const trimmed = (text || "").trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatDuration(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
