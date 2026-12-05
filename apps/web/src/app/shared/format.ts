import type { Job } from '../content/types';

export const workload = (job: Pick<Job, 'workloadMin' | 'workloadMax'>): string | null => {
  const { workloadMin: min, workloadMax: max } = job;
  if (!min && !max) return null;
  return !min || !max || min === max ? `${min || max} %` : `${min}–${max} %`;
};
