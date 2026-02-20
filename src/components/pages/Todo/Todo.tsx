 import { GrappingList } from '@/components/widgets/taskList';
 import type {  I_Column, I_Task, I_Data } from '@/types/types'
 import { E_category, E_progress } from '@/types/types'
 import { Task } from '@/components/entities/task/Task'

import type { DraggableStateSnapshot, DraggableProvided } from '@hello-pangea/dnd';

const initData: I_Data = {
  tasks:{
    'task-1': {id: 'task-1', progress: E_progress.INPORGRESS, content: 'take out the garbage, then bring it to home. Open a doure and come in. Take out the shoose and dress. Then bring package whith garbage in to kitchen room. Take knive an cut carbage bu it. then bring it to home. Open a doure and come in. Take out the shoose and dress. Then bring package whith garbage in to kitchen room. then bring it to home. Open a doure and come in. Take out the shoose and dress. Then bring package whith garbage in to kitchen room. ', category: E_category.WORK },
    'task-2': {id: 'task-2', progress: E_progress.TODO, content: 'watch my favorite show', category: E_category.HOME},
    'task-3': {id: 'task-3', progress: E_progress.TODO, content: 'charge my phone', category: E_category.EDUCATION },
    'task-4': {id: 'task-4', progress: E_progress.INPORGRESS, content: 'cook dinner', category: E_category.FUN},
  },
  columns: {
    'column-1': {
      id: 'column-1',
      title: 'To do',
      taskIds: ['task-1', 'task-2', 'task-3', 'task-4'],
    }
  },
  columnOrder: ['column-1',]
}

export function Todo(){
  return(
    <GrappingList initData={ initData }>
      {
        function(task: I_Task, index:number, provided:DraggableProvided, snapshot: DraggableStateSnapshot ){
          return(
            <Task index={index} provided={provided} snapshot={snapshot} task={task}></Task>
          )
        }
      }
    </GrappingList>
  )
}
