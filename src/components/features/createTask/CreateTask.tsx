import { useState } from 'react';
import style from './style.module.scss'
import { CommonBtn } from '@/components/shared/button/CommonBtn';

interface IProps{
  // outerElem: React.RefObject<HTMLDivElement | null>;
  createTaskFunc: (arg: string) => void
} 

export function CreateTask({ createTaskFunc }:IProps){
  const [ value, setValue ] = useState<string>('');
  function createTaskFuncHandle(arg: string){
    createTaskFunc(arg)
    setValue('')
  }
  return(
    <div className={style.container}>
      <textarea
        className={`${style.contentText} scrollBar` } id=""
        onChange={(e)=>{setValue(e.target.value) }}
        value={value}
      >
        
      </textarea>
      <div
        className={`${style.containerBtn} ${value ? style.show: ''}`}
      >
        <CommonBtn 
          func={()=>createTaskFuncHandle(value)}
          globalStyle='btn_save_style'
        >
          create

        </CommonBtn>
      </div>
    </div>
  )
}
