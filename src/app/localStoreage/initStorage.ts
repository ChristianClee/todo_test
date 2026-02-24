import type { I_Column, I_Task, I_Data } from '@/types/types'
import { E_progress, E_localStorage } from '@/types/types'

const initData: I_Data = {
  tasks:{
    'task-1': {id: 'task-1', progress: E_progress.INPORGRESS, content: 'take out the garbage, then bring it to home. Open a doure and come in. Take out the shoose and dress. Then bring package whith garbage in to kitchen room. Take knive an cut carbage bu it. then bring it to home. Open a doure and come in. Take out the shoose and dress. Then bring package whith garbage in to kitchen room. then bring it to home. Open a doure and come in. Take out the shoose and dress. Then bring package whith garbage in to kitchen room. ', },
    'task-2': {id: 'task-2', progress: E_progress.TODO, content: 'watch my favorite show',},
    'task-3': {id: 'task-3', progress: E_progress.TODO, content: 'charge my phone',  },
    'task-4': {id: 'task-4', progress: E_progress.INPORGRESS, content: 'cook dinner',},
  },
  columns: {
    'column-1': {
      id: 'column-1',
      title: 'To do',
      taskIds: ['task-1', 'task-2', 'task-3', 'task-4'],
    }
  },
  columnOrder: ['column-1']
}

export function initLocalStorage(){
  const isInitial = localStorage.getItem(E_localStorage.TASKSSTORE);
  if(isInitial) return;
  
  localStorage.setItem(E_localStorage.TASKSSTORE, JSON.stringify(initData))
}