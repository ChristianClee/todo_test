import style from './style.module.scss';
import React, { useState, memo } from 'react';


interface IProps {
  word: string | number
}
export const Hightlight_2 = memo(
  ({ word }:IProps) => {

    return(
      <h5 className={ style.one }>
        {word}
      </h5>
    )
  }
) 