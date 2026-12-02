export type { Project } from "./projects-data";

export type ID = string | number;

export interface IOurProcess {
  step: number;
  title: string;
  description: string;
  options: string[];
}

export interface TimelineCardProps {
  process: IOurProcess;
  isEven: boolean;
}
