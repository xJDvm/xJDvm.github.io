import type { CloudIconName } from './cloud-icons';

/* Recorrido animado de cada proyecto en la portada (Chain.astro): las piezas principales, en el orden en que
   viaja un dato. Solo piezas que ya aparecen en el stack del proyecto. Clave: Project.id de src/i18n. */
export const chains: Record<string, CloudIconName[]> = {
  messaging: ['webhook', 'apigw', 'sns', 'sqs', 'lambda', 'aurora'],
  dispatch: ['nextjs', 'react', 'lambda', 'dynamodb'],
  sportapp: ['expo', 'react', 'express', 'postgresql'],
  money: ['phone', 'key', 'workers', 'sqlite'],
  couple: ['react', 'phone', 'workers', 'sqlite'],
  show3d: ['phone', 'workers', 'typescript'],
  clinic: ['instagram', 'sqs', 'lambda', 'aurora', 'bedrock'],
  b2b: ['typescript', 'lambda', 'cloudformation', 'postgresql', 'dynamodb'],
  assistants: ['whatsapp', 'sqs', 'lambda', 'agentcore', 'claude'],
};

/* Arquitecturas reales que rota el hero, una por proyecto en producción (mismo orden que sysItems en src/i18n).
   Muestran que la pieza se elige según el caso, no una sola receta. */
export const heroChains: CloudIconName[][] = [
  ['apigw', 'sns', 'sqs', 'lambda', 'aurora'],
  ['amplify', 'apigw', 'lambda', 'aurora', 'bedrock'],
  ['nextjs', 'lambda', 'dynamodb'],
  ['react', 'workers', 'd1', 'r2'],
  ['expo', 'express', 'postgresql'],
];

/* Franja de herramientas de la portada: dos filas que se desplazan en sentidos opuestos. */
export const toolRows: CloudIconName[][] = [
  ['react', 'nextjs', 'typescript', 'node', 'nestjs', 'express', 'python', 'fastapi', 'postgresql', 'expo', 'n8n', 'claude'],
  ['lambda', 'apigw', 'sqs', 'sns', 'dynamodb', 'aurora', 'eventbridge', 's3', 'amplify', 'cloudformation', 'bedrock', 'ecs', 'cloudflare', 'workers'],
];
