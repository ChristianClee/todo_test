import style from './style.module.scss';
import React, { useState } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';

import { Column } from '../children/Column'
import type{ DropResult } from '@hello-pangea/dnd';
import type{I_Data, I_Task} from '@/types/types'

import type { DraggableStateSnapshot, DraggableProvided } from '@hello-pangea/dnd';

interface IProp {
  initData: I_Data
  // children: (task: I_Task, index: number, provided: DraggableProvided, snapshot: DraggableStateSnapshot) => React.ReactNode
  children: (...arg: any[]) => any
}

export function GrappingList({ initData, children }: IProp) {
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
        return (
          <Column key={column.id} column={column} tasks={tasks}>
            { children }
          </Column>
        )
      })
    }
  </DragDropContext>
  );
}

