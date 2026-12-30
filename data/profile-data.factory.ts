export function createUpdatedPhone(): string {
  const suffix = `${Date.now()}${Math.floor(Math.random() * 10_000)
    .toString()
    .padStart(4, '0')}`.slice(-7);

  return `300${suffix}`;
}
