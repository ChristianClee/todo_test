import { useState } from "react"
import style from './style.module.scss';

interface IProp {
  value: boolean
}

export function Filger({value}: IProp){
  return(
    <div className={style.container}>
    </div>
  )
}