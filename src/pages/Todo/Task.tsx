import type { I_Task } from './Todo';
import style from './task.module.scss';
import { Draggable } from '@hello-pangea/dnd';
import{E_progress, type E_category} from './Todo';
import { useCallback, useEffect, useRef, useState } from 'react';


interface IProps {
  task: I_Task
  index: number
}



function CommonBtn( {func, globalStyle, children}: { func: (...args: any[]) => void, globalStyle:string, children: React.ReactNode } ){
  return (
    <button 
      type='button'
      className={globalStyle}
      onClick= {(e)=> { e.stopPropagation(); func()}}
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
  const maxLenString = 10
  const maxLettersString = 80
  const textAriaRef = useRef<HTMLTextAreaElement>(null);
  const taskContainerRef = useRef<HTMLDivElement>(null);
  
  const [isWrapText, setWrapText] = useState<boolean>(true);
  const [contentText, setContentText] = useState<string>(task.content);

  const [isWriteText, setWriteText] = useState<boolean>(false);
  const [isHideTextBtn, setShowHideTextBtn] = useState<boolean>(isShortText(task.content, maxLenString, maxLettersString))


  function isShortText(
    text: string,
    lengthWords: number,
    limitLetters: number,
  ): boolean {
      const words = text.split(' ')
      const truncatedText = words.slice(0, lengthWords).join(' ')
      return (truncatedText.length > limitLetters || text.length <= truncatedText.length)
  }
  const getShortText = useCallback( (
    text: string,
    lengthWords: number,
    limitLetters: number,
  ) => {
    if(!isWrapText) return contentText
    if(isWriteText){
      return contentText
    }else{
      const words = text.split(' ')
      let result = words.slice(0, lengthWords).join(' ')    
      if (!isShortText(text, lengthWords, limitLetters)) {
          result = result + '...'
      } else if (result.length > limitLetters) {
          result = result.slice(0, limitLetters) + '...'
      }    
      return result
    }
  },[isWriteText, isWrapText,contentText]
)



  useEffect(()=>{
    if(isWriteText){
      setShowHideTextBtn(true)
    }else{
      setWrapText(true)
      setShowHideTextBtn(isShortText(task.content, maxLenString, maxLettersString))
    }
  },[isWriteText]);


  useEffect(() => {
    if(!taskContainerRef.current)return;
    if(!isWriteText) return;

    function mouseClick(e:MouseEvent){
      const isContain = (taskContainerRef.current as HTMLDivElement).contains(e.target as HTMLElement)
      if(!isContain){
        closeWrite()
        
      }
    }
    document.addEventListener('click', mouseClick)
    return ()=>{
      if(!taskContainerRef.current)return;
      document.removeEventListener('click', mouseClick)
    }
  },[isWriteText])

  function closeWrite(){
    setWriteText(false)
    setContentText(task.content)
     if(!textAriaRef.current) return;
    const textAria = textAriaRef.current;
    textAria.style.background = '';
  }
  function changeText(value:string){
    setContentText(value)
  }
  function setFocus(){
    if(!textAriaRef.current) return;
    const textAria = textAriaRef.current;
    textAria.focus();
    const length = textAria.value.length;
    textAria.setSelectionRange(length, length);
  }
  function openWrite(){
    if(!textAriaRef.current) return;
    setFocus()
    setWriteText(true)
    const textAria = textAriaRef.current;
    textAria.style.background = 'gold';
  }
  function saveTextAria(){
    if(!contentText.length) return
  }
  function restartTextAria(){
    setContentText(task.content)
    setFocus()
  }

  function cleanTextAria(){
    setContentText('')
    setFocus()
  }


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
                <div  ref={taskContainerRef} style={{border: '1px solid green'}}>
                  <h5 className={style.titleTask}>Task</h5>

                  <div className={style.textContainer}>

                      <textarea 
                        ref={textAriaRef}
                        className={style.contentText}
                        onChange={(e) => changeText(e.currentTarget.value)}
                        value={ getShortText(contentText, maxLenString, maxLettersString) }
                        id={task.id}
                        disabled={!isWriteText}
                      >
                      </textarea>
                      <div className={style.showTextBtnContainer}>
                        {
                          isHideTextBtn
                            ?
                            null
                            :
                            <CommonBtn func={() =>{setWrapText(prew => !prew)}} globalStyle='btn_triger_style' >
                              {
                                isWrapText? 
                                'show all'
                                :
                                'hide'
                              }
                            </CommonBtn>      
                        }
                      </div>
                      {
                        isWriteText?
                        <>
                          {
                            contentText !== task.content?
                            <CommonBtn func={()=> restartTextAria()} globalStyle='btn_restart_style'>
                              {
                                'restart'
                              }
                            </CommonBtn>
                            :
                            null
                          }
                  
                          {
                            contentText.length?
                            <>
                              <CommonBtn func={()=> saveTextAria()} globalStyle='btn_save_style'>
                                {
                                  'save'
                                }
                              </CommonBtn>
                              <CommonBtn func={()=> cleanTextAria()} globalStyle='btn_delete_style'>
                                {
                                  'clean'
                                }
                              </CommonBtn>
                            
                            </>
                              :
                              null
                          }
                          <CommonBtn func={() => closeWrite()} globalStyle='btn_close_style'>
                            {
                              'close'
                            }
                          </CommonBtn>
                        </>
                      :
                      null

                      }

                      <div className={style.showTextBtnContainer}>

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
                      <button onClick={()=>openWrite()}> w </button>
                    </div>
                    <div className='iconFormMini'></div>
                    <div className='iconFormMini'></div>
                  </div>
                </div>
              </div>
            )
        }
      }
    </Draggable>
  )
}