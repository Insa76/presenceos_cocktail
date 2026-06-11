// src/demo/demo.state.ts

export type DemoState = {
  sessionId: string | null;
  step: number;
};

export const demoState: DemoState = {
  sessionId: null,
  step: 0,
};
