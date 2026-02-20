import React, { useState, memo } from 'react';
interface IProp {
  func: (...args: any[]) => void
  globalStyle:string
  children: React.ReactNode
}


export const  CommonBtn = memo(
  ( {func, globalStyle, children}: IProp ) => {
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
) 