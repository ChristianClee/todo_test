import React, { memo } from 'react';
interface IProp {
  func: (...args: any[]) => void
  globalStyle:string
  isStopPropagation?: boolean
  size?: 'small' | 'middle' 
  children: React.ReactNode
}


export const  CommonBtn = memo(
  ( {func, globalStyle, isStopPropagation = false, size = 'middle', children}: IProp ) => {
    return (
      <button 
        type='button'
        className={ globalStyle}
        style={size == 'small'? { minWidth: '1.6rem'} : {} }
        onClick= {(e)=> {
          if(isStopPropagation){
            e.stopPropagation();
          }
         func()}}
      >
        { children }
      </button>
    )
  }
) 