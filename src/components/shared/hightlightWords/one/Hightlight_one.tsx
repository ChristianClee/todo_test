import React, { useState, memo } from 'react';
import style from './style.module.scss';

interface IProps {
  word: string
  type: '1'|'2'|'0'
}
export const Hightlight_1 = memo(
  ({ word, type }:IProps) => {
    let styleOwn
    switch(type){
      case '1':
        styleOwn = 'style_1'
        break;
      case '2':
        styleOwn = 'style_2'
        break
      default:
        styleOwn = ''
    }
    return(
      <h5 className={ style[styleOwn] }>
        {word}
      </h5>
    )
  }
) 