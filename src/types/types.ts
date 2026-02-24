export enum E_data_user {
  DRAGELEM = 'dragelem'
}

export enum E_localStorage {
  TASKSSTORE = 'tasksstore'
}

export enum E_progress  {
  TODO = 'to do',
  INPORGRESS = 'progress',
}

export interface I_Task {
  id: string;
  content: string;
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