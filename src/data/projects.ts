export const topics = { code: 'code', leather: 'leather', wood: 'wood', film: 'animation' } as const;
export type Topic = keyof typeof topics;

export const month = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
