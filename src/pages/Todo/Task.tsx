import type { I_Task } from './Todo';
import style from './task.module.scss';
import { Draggable } from '@hello-pangea/dnd';
import{E_progress, type E_category} from './Todo';
import { useEffect, useRef, useState } from 'react';


interface IProps {
  task: I_Task
  index: number
}



function TriggerBtn( {func, children}: { func: (...args: any[]) => void, children: React.ReactNode } ){
  return (
    <button 
      type='button'
      className='btn_triger_style'
      onClick= {()=> func()}
    >
      { children }
    </button>
  )
}


function Progress({progress}:{progress: E_progress}){
  return(
    <h5 className={`${progress == E_progress.INPORGRESS? style.progressInProc : style.progressToDo}` }>{progress}</h5>
  )
}



export function Task({task, index}:IProps){
  function isShortText(
    text: string,
    lengthWords: number,
    limitLetters: number = 70
  ): boolean {
      const words = text.split(' ')
      const truncatedText = words.slice(0, lengthWords).join(' ')
      return truncatedText.length > limitLetters || text.length <= truncatedText.length
  }
  function getShortText(
    text: string,
    lengthWords: number,
    limitLetters: number = 70
  ): string {
    const words = text.split(' ')
    let result = words.slice(0, lengthWords).join(' ')    
    if (!isShortText(text, lengthWords, limitLetters)) {
        result = result + '...'
    } else if (result.length > limitLetters) {
        result = result.slice(0, limitLetters) + '...'
    }    
    return result
  }

  const [isWrapText, setWrapText] = useState<boolean>(true);
  const [contentText, setContentText] = useState<string>(getShortText(task.content, 8));

  useEffect(()=>{
    if(isWrapText){
      const wrapTest = getShortText(task.content, 8);
      setContentText(wrapTest)
    }else{
      setContentText(task.content)
    }
  },[isWrapText]);


  return (
    <Draggable 
      draggableId={task.id}
      index={index}
    >
      {
        (provided, snapshot) => {
            return (
              <div 
                 className={`${style.container} ${snapshot.isDragging ? style.dragging : ''}`}
                {...provided.draggableProps}
                
                ref={provided.innerRef} 
              >

                <h5 className={style.titleTask}>Task</h5>

                <div className={style.textContainer}>
                    <div className={style.contentText}>{ contentText }</div>
                    <div className={style.showTextBtnContainer}>
                      {
                        isShortText(task.content, 8) 
                          ?
                          null
                          :
                          <TriggerBtn func={() =>{setWrapText(prew => !prew)}} >
                            {
                              isWrapText? 
                              'show all'
                              :
                              'hide'
                            }
                          </TriggerBtn>
                      }
                    </div>
                </div>
                
                <div className={style.grapPlace}
                  {...provided.dragHandleProps}
                >
                      
                </div>

                <div className={style.orderContainer}>
                  <div className={style.order}>{index + 1}</div>
                </div>

                <div className={style.progressContainer}>
                  <Progress progress={task.progress}/>
                </div>
                
                <div className={style.manageIconContainer}>
                  <div className='iconFormMini'>
                    <button onClick={()=>{}}> w </button>
                  </div>
                  <div className='iconFormMini'></div>
                  <div className='iconFormMini'></div>
                </div>
              </div>
            )
        }
      }
    </Draggable>
  )
}