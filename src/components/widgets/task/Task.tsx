import type { I_Task } from '@/types/types';
import style from './task.module.scss';
import type { DraggableStateSnapshot, DraggableProvided } from '@hello-pangea/dnd';
import { E_progress, E_data_user } from '@/types/types';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Hightlight_1 } from '@/components/shared/hightlightWords/one/Hightlight_one';
import { Hightlight_2 } from '@/components/shared/hightlightWords/two/Highlight_two';
import { TextAriaWrite } from '@/components/features/editText/EditText'
import { useTaskStore } from '@/app/store/pageTodo/hooks'
import { CommonBtn } from '@/components/shared/button/CommonBtn'

interface IProps {
  task: I_Task
  index: number
  snapshot: DraggableStateSnapshot
  provided: DraggableProvided
}

export function Task({task, index, snapshot, provided}:IProps){
  const taskContainerRef = useRef<HTMLDivElement>(null);
  const { updateTask, fetchAllTask, deleteTask, } =  useTaskStore()

  function saveTextAria(arg: string ){
    const newTask:I_Task = {content: arg, id: task.id, progress: task.progress  }
    updateTask(newTask)
    fetchAllTask()
  }
  function deleteTaskAria(){
    if(!taskContainerRef.current) return;
    taskContainerRef.current.style.transitionDuration = '500ms'
    taskContainerRef.current.style.transitionProperty = 'opacity'
    taskContainerRef.current.style.opacity = '0'
    setTimeout(()=> {
      deleteTask({id: task.id})
      fetchAllTask()
    },500)
  }
  function changeProgress(){
    const progress = task.progress == E_progress.INPORGRESS? E_progress.TODO: E_progress.INPORGRESS
    const newTask:I_Task = {content:task.content, id: task.id, progress  }
    updateTask(newTask)
    fetchAllTask()
  }

  function getTypeProgress(): '1'|'2'|'0' {
    switch(task.progress){
      case E_progress.INPORGRESS:
        return '1'
      case E_progress.TODO:
        return  '2'
      default:
        return  '0'
    }
  }

  return (
    <div
      className={`${style.innerContainer} ${snapshot.isDragging ? style.dragging : ''}`}
      ref={taskContainerRef} >
      <h5 className={style.titleTask}>Task</h5>

      <div className={style.textContainer}>
        <TextAriaWrite
          text={task.content}
          text_id={task.id}
          saveTextAria={saveTextAria}
          outerElem={taskContainerRef}
        />
      </div>
      
      <div className={style.grapPlace}
        onClick={(e)=>{e.stopPropagation()}}
        {...provided.dragHandleProps}
      >
      </div>

      <div className={style.orderContainer}>
        <Hightlight_2 word={index + 1}/>
      </div>

      <div className={style.progressContainer}>
        <Hightlight_1 word={task.progress} type={getTypeProgress()}/>
      </div>
      
      <div className={style.manageIconContainer}>
        <CommonBtn func={changeProgress} size='small' globalStyle='btn_save_style' >
          ch
        </CommonBtn>
        <CommonBtn func={deleteTaskAria} size='small' globalStyle='btn_delete_style' >
          d
        </CommonBtn>
      </div>
    </div>
  )
}