import { useCallback, useEffect, useRef, useState } from 'react';
import style from './style.module.scss'
import { CommonBtn } from '@/components/shared/button/CommonBtn';
import { useTextActions } from './lib'
import type { I_Task } from '@/types/types';
// import { E_data_user } from '@/types/types'

interface IProps{
  text?: string;
  text_id?: string;
  outerElem: React.RefObject<HTMLDivElement | null>;
  saveTextAria: (arg: string) => void
} 

export function TextAriaWrite({ text='', text_id = '', outerElem, saveTextAria }:IProps){

  
  const maxLenString = 10
  const maxLettersString = 80
  const textAriaRef = useRef<HTMLTextAreaElement>(null);
  const [isWrapText, setWrapText] = useState<boolean>(true);
  const [contentText, setContentText] = useState<string>(text);
  const [isWriteText, setWriteText] = useState<boolean>(false);


  const {
    restartTextAria,
    cleanTextAria,
    closeWrite,
    openWrite,
    changeText,
    isShowRestart,
    isShowClean,
    isShowSave,
  } = useTextActions({originalText: text, contentText, setContentText, setWriteText, textAriaRef} )

  useEffect(()=>{
    setContentText(text)
  },[text])

  function isShortText(
    text: string,
    lengthWords: number,
    limitLetters: number,
  ): boolean {
      const words = text.split(' ')
      const truncatedText = words.slice(0, lengthWords).join(' ')
      return (truncatedText.length > limitLetters || text.length <= truncatedText.length)
  }

  const filterText = useCallback( (
    text: string,
    lengthWords: number,
    limitLetters: number,
  ) => {
    if(!isWrapText) return contentText
    if(isWriteText) return contentText

    return getShortText();

    function getShortText(){
      const words = text.split(' ')
      let result = words.slice(0, lengthWords).join(' ')    
      if (!isShortText(text, lengthWords, limitLetters)) {
          result = result + ' ...'
      } else if (result.length > limitLetters) {
          result = result.slice(0, limitLetters) + ' ...'
      }    
      return result
    }
    
    },[isWriteText, isWrapText, contentText]
  )

  useEffect(() => {
    // !!! this effect attach click event
    if(!outerElem.current)return;
    if(!isWriteText) return;

    function mouseClick(e:MouseEvent){
      const isContain = (outerElem.current as HTMLDivElement).contains(e.target as HTMLElement)
      if(!isContain){
        closeWrite()
      }
    }

    document.addEventListener('click', mouseClick)
    return ()=>{
      if(!outerElem.current)return;
      document.removeEventListener('click', mouseClick)
    }
  },[isWriteText])


  return(
    <div className={style.container}>
      <div className={style.ariaContainer}>

        <textarea
          ref={textAriaRef}
          className={style.contentText}
          onChange={(e) => changeText(e.currentTarget.value)}
          value={ filterText(contentText, maxLenString, maxLettersString) }
          id={text_id}
        />
        {
          isWriteText ?
          null
          :
          <div
            onClick={()=> setWrapText(prew => !prew) } 
            className={style.ariaBlocking}
          >
          </div>
        }
      </div>
      <div className={style.buttons}>
        <div className={style.editClose}>
          {
            isWriteText?
            <CommonBtn func={() => closeWrite()} isStopPropagation={true} globalStyle='btn_close_style'>
              close
            </CommonBtn>
            :
            <CommonBtn func={() => openWrite()} globalStyle='btn_triger_style'>
              edit
            </CommonBtn>
          }
        </div>
        <div className={style.editBtns}>
          {
            isWriteText?
            <>
              {
                isShowRestart &&
                <CommonBtn func={()=> restartTextAria()} isStopPropagation={true} globalStyle='btn_triger_style'>
                  restart
                </CommonBtn>
              }
              {
                isShowClean &&
                <CommonBtn func={()=> cleanTextAria()} isStopPropagation={true} globalStyle='btn_delete_style'>
                  clean
                </CommonBtn>
              }
              {
                isShowSave &&
                <CommonBtn func={()=>{closeWrite(); saveTextAria(contentText)}} isStopPropagation={true} globalStyle='btn_save_style'>
                  save
                </CommonBtn>
              }
            </>
            :
            null
          }
        </div>
      </div>
    </div>
  )
}