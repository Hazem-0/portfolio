// Sound utility disabled per user preference (silent no-op)
export function isSoundEnabled(): boolean {
  return false;
}

export function toggleSound(): boolean {
  return false;
}

export function playTapSound(_freq = 600, _duration = 0.04): void {
  // No-op
}

export function playHoverSound(): void {
  // No-op
}

export function playSuccessSound(): void {
  // No-op
}

export function playTerminalBeep(): void {
  // No-op
}
