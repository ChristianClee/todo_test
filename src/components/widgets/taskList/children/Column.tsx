import React from 'react';
import type { I_Column, I_Task } from '@/types/types';
import style from './style.module.scss';
import { Task } from '@/components/entities/task/Task';
import { Row } from './child/Row'
import { Droppable } from '@hello-pangea/dnd';
import type { DraggableStateSnapshot, DraggableProvided } from '@hello-pangea/dnd';

interface IProps {
  column: I_Column
  tasks: I_Task[]
  // children: (task: I_Task, index: number, provided: DraggableProvided, snapshot: DraggableStateSnapshot) => React.ReactNode
  children: ( ...arg:any[])=> any
}

export function Column({column, tasks, children}:IProps){
  return (
    <div className={style.container}>
      <h2 className={style.title}>{column.title}</h2>
      <Droppable
        droppableId={column.id}
      >
        {(provided, snapshot) => {
          return (
            <div 
              className={`${style.taskList} ${snapshot.isDraggingOver? style.dragginOver: ''}`}
              ref={provided.innerRef} 
              {...provided.droppableProps}
            >
              {tasks.map((task, index) => (
                <Row task={task} index={index} key={task.id}>
                  { children }
                </Row>
              )) }
              {provided.placeholder}
            </div>
          )
        }}
      </Droppable>
    </div>
  )
}