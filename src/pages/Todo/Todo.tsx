import style from './style.module.scss';
import React, { useState } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import { Column } from './Column'
import type{ DropResult } from '@hello-pangea/dnd';



// export type T_category = 'work' | 'home' | 'education' | 'fun';
// export type T_progress = 'to do' | 'in progress';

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
interface I_Data {
  tasks: {[key: string]: I_Task} ;
  columns: {[key: string]: I_Column};
  columnOrder: string[];
}




const initData: I_Data = {
  tasks:{
    'task-1': {id: 'task-1', progress: E_progress.INPORGRESS, content: 'take out the garbage, then bring it to home. Open a doure and come in. Take out the shoose and dress. Then bring package whith garbage in to kitchen room. Take knive an cut carbage bu it.', category: E_category.WORK },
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

export function Todo() {
  const [initialData, setInitialData] = useState<I_Data>(initData)
  function onDragStart_style(){
    document.body.style.color = 'orange'
  }
  function onDragEnd_style(){
    document.body.style.color = 'inherit'
  }

  function onDragEnd(result:DropResult<string>){

    const {destination, source, draggableId} = result;
    if(!destination) return;
    const isSameDrop = destination.droppableId === source.droppableId 
      && destination.index === source.index;
    if(isSameDrop) return;

    const column = initialData.columns[source.droppableId];
    const newTaskIds = Array.from(column.taskIds);
    newTaskIds.splice(source.index, 1)
    newTaskIds.splice(destination.index, 0, draggableId);
    const newColumn = {
      ...column,
      taskIds: newTaskIds,
    };
    const newState = {
      ...initialData,
      columns: {
        ...initialData.columns,
        [newColumn.id]: newColumn,
      }
    }
    setInitialData(newState)
  }
  return (
  <DragDropContext
    onDragStart={() => onDragStart_style()}
    onDragEnd={(result:DropResult) => { onDragEnd(result), onDragEnd_style() }}
  >
    {
      initialData.columnOrder.map(columnId => {
        const column = initialData.columns[columnId];
        const tasks = column.taskIds.map(taskId => initialData.tasks[taskId])
        // if(!column) return
        return <Column key={column.id} column={column} tasks={tasks}/>
      })
    }
  </DragDropContext>
  );
}

