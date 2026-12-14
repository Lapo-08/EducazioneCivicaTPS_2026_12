import type { Era } from "../types";
import origini from "./origini";
import nascitaAi from "./nascita-ai";
import sistemiEsperti from "./sistemi-esperti";
import machineLearning from "./machine-learning";
import deepLearning from "./deep-learning";
import transformerLlm from "./transformer-llm";
import aiGenerativa from "./ai-generativa";
import aiModerna from "./ai-moderna";
import futuro from "./futuro";
// Filled in by the content files: one module per era, default export.
export const ERA_CONTENT: Record<string, Era> = {
  origini,
  "nascita-ai": nascitaAi,
  "sistemi-esperti": sistemiEsperti,
  "machine-learning": machineLearning,
  "deep-learning": deepLearning,
  "transformer-llm": transformerLlm,
  "ai-generativa": aiGenerativa,
  "ai-moderna": aiModerna,
  futuro,
};
