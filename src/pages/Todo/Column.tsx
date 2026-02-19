import React from 'react';
import type{I_Column, I_Task} from './Todo';
import style from './column.module.scss';
import { Task } from './Task';
import { Droppable } from '@hello-pangea/dnd';

interface IProps {
  column: I_Column
  tasks: I_Task[]
}

export function Column({column, tasks}:IProps){
  return (
    <div className={style.container}>
      <h2 className={style.title}>{column.title}</h2>
      <Droppable
        droppableId={column.id}
      >
        {(provided, snapshot) => {
          console.log('snapshot.isDraggingOver',snapshot.isDraggingOver)
          return (
            <div 
              className={`${style.taskList} ${snapshot.isDraggingOver? style.dragginOver: ''}`}
              ref={provided.innerRef} 
              {...provided.droppableProps}
            >
              {tasks.map((task, index) => (
                <Task key={task.id} task={task} index={index}></Task>
              )) }
              {provided.placeholder}
            </div>
          )
        }}
      </Droppable>
    </div>
  )
}