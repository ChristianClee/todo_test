import { Draggable } from '@hello-pangea/dnd';
import style from './style.module.scss'
import { Task } from '@/components/entities/task/Task';
import type { I_Task } from '@/types/types';
import type { DraggableStateSnapshot, DraggableProvided } from '@hello-pangea/dnd';

interface IProps {
  task: I_Task
  index: number
  children: (task: I_Task, index: number, provided: DraggableProvided, snapshot: DraggableStateSnapshot) => React.ReactNode
}

export function Row({task, index, children }:IProps){
  return (
    <Draggable
      draggableId={task.id}
      index={index}
      
    >
      {
        (provided, snapshot) => {
          return(
            <div
              className={style.container }
              {...provided.draggableProps}
              ref={provided.innerRef} 
            >
              {
                children(task, index, provided, snapshot)
              }
            </div>
          )
        }
      }
    </Draggable>
  )
}