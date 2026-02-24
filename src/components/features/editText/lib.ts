import { useCallback, useEffect, useRef, useState } from 'react';


  interface ITextActions {
    originalText: string
    contentText: string
    setContentText: React.Dispatch<React.SetStateAction<string>>
    setWriteText: React.Dispatch<React.SetStateAction<boolean>>
    textAriaRef: React.RefObject<HTMLTextAreaElement | null>
  }

  export function useTextActions({originalText, contentText, setContentText, setWriteText, textAriaRef}: ITextActions){
    function setFocus(){
      if(!textAriaRef.current) return;
      const textAria = textAriaRef.current;
      textAria.focus();
      const length = textAria.value.length;
      textAria.setSelectionRange(length, length);
    }
    function openWrite(){
      if(!textAriaRef.current) return;
      setWriteText(true)
      const textAria = textAriaRef.current;
      textAria.style.background = 'gold';
      setFocus()
    }
    function closeWrite(){
      setWriteText(false)
      setContentText(originalText)
       if(!textAriaRef.current) return;
      const textAria = textAriaRef.current;
      textAria.style.background = '';
    }
    function changeText(value:string){
      setContentText(value)
    }
    function restartTextAria(){
      setContentText(originalText)
      setFocus()
    }
    function cleanTextAria(){
      setContentText('')
      setFocus()
    }

    const isShowRestart = originalText != contentText
    const isShowClean = contentText.length > 0
    const isShowSave = contentText.length > 0 && contentText != originalText

    return {
      restartTextAria,
      cleanTextAria,
      closeWrite,
      openWrite,
      changeText,
      isShowRestart,
      isShowClean,
      isShowSave
    }
  }