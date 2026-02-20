export enum E_category  {
  WORK = 'work',
  HOME = 'home',
  EDUCATION = 'education',
  FUN = 'fun'
}
export enum E_progress  {
  TODO = 'to do',
  INPORGRESS = 'in progress',
}

export interface I_Task {
  id: string;
  content: string;
  category: E_category;
  progress: E_progress;
}
export interface I_Column {
  id: string;
  title: string;
  taskIds: string[];
}
export interface I_Data {
  tasks: {[key: string]: I_Task} ;
  columns: {[key: string]: I_Column};
  columnOrder: string[];
}