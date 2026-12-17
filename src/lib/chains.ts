import type { CloudIconName } from './cloud-icons';

/* Recorrido animado de cada proyecto en la portada (Chain.astro): las piezas principales, en el orden en que
   viaja un dato. Solo piezas que ya aparecen en el stack del proyecto. Clave: Project.id de src/i18n. */
export const chains: Record<string, CloudIconName[]> = {
  messaging: ['webhook', 'apigw', 'sns', 'sqs', 'lambda', 'aurora'],
  dispatch: ['nextjs', 'react', 'lambda', 'dynamodb'],
  sportapp: ['expo', 'react', 'express', 'postgresql'],
  money: ['phone', 'key', 'workers', 'sqlite'],
  couple: ['react', 'phone', 'workers', 'sqlite'],
  clinic: ['instagram', 'sqs', 'lambda', 'aurora', 'bedrock'],
  b2b: ['typescript', 'lambda', 'cloudformation', 'postgresql', 'dynamodb'],
  assistants: ['whatsapp', 'sqs', 'lambda', 'agentcore', 'claude'],
};

/* Arquitectura típica que muestra el hero (de la interfaz a los datos). */
export const heroChain: CloudIconName[] = ['nextjs', 'apigw', 'lambda', 'sqs', 'aurora'];

/* Franja de herramientas de la portada: dos filas que se desplazan en sentidos opuestos. */
export const toolRows: CloudIconName[][] = [
  ['react', 'nextjs', 'typescript', 'node', 'nestjs', 'express', 'python', 'fastapi', 'postgresql', 'expo', 'n8n', 'claude'],
  ['lambda', 'apigw', 'sqs', 'sns', 'dynamodb', 'aurora', 'eventbridge', 's3', 'cloudformation', 'bedrock', 'ecs', 'cloudflare'],
];
