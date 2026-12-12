export interface LaunchScreenProps {
  ready: boolean;
  onFinish: () => void;
}

export const launchMotion = {
  entrance: 560,
  pulseHalf: 1350,
  pulseScale: 1.035,
  exit: 340,
} as const;
