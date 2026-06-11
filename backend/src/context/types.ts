export type ContextInput = {
  sessionId: string;
  isReturning: boolean;
  zoneName: string;
  startedAt: Date;
  minutesSinceStart: number;
  interactions: string[];
};

export type ShowMessageAction = {
  type: "SHOW_MESSAGE";
  priority: number;
  payload: {
    title: string;
    message: string;
  };
};

export type SuggestAction = {
  type: "SUGGEST_ACTION";
  priority: number;
  payload: {
    title: string;
    action: string; // 👈 OBLIGATORIO
  };
};

export type ContextAction =
  | ShowMessageAction
  | SuggestAction;