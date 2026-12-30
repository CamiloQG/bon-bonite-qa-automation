export type RegistrationData = {
  cedula: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  acceptPersonalDataTreatment: boolean;
};

function createExecutionId(): string {
  const configuredRunId = process.env.TEST_RUN_ID;
  const generatedRunId = `${Date.now()}${Math.floor(Math.random() * 10_000)
    .toString()
    .padStart(4, '0')}`;

  return (configuredRunId ?? generatedRunId)
    .replace(/[^a-zA-Z0-9]/g, '')
    .toLowerCase();
}

function createNumericId(value: string): string {
  let hash = 0;

  for (const character of value) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }

  return String(hash % 100_000_000).padStart(8, '0');
}

export function createRegistrationData(): RegistrationData {
  const executionId = createExecutionId();
  const numericId = createNumericId(executionId);

  return {
    cedula: `11${numericId}`,
    firstName: 'Camilo',
    lastName: 'Quintero',
    email: `barrancabermeja.qa.${executionId}@yopmail.com`,
    password: process.env.TEST_PASSWORD ?? 'Bonite2026!',
    acceptPersonalDataTreatment: true,
  };
}
