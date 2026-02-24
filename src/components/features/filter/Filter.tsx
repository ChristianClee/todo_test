import { useState } from "react"
import { CommonBtn } from "@/components/shared/button/CommonBtn"
import style from './style.module.scss'

interface IProp {
  selects: string[]
  count: number;
  fulterFunc: (arg: string) => void
}

export function Filger({ selects, fulterFunc, count }: IProp){
  const allBtn = ''
  const [selectOwn, setSelectOwn] = useState<string>(allBtn)
  function clickChoise(item: string){
    setSelectOwn(item)
    fulterFunc(item)    
  }
  return(
    <div className={style.container}>
      {
        <CommonBtn key={allBtn} func={()=>clickChoise(allBtn)} globalStyle={`${selectOwn == allBtn ? "btn_filter_chois_style" : "btn_filter_style"} `}>
          all
        </CommonBtn>
      }
      {
        selects.map( (item) => (
          <CommonBtn key={item} func={()=>clickChoise(item)} globalStyle={`${selectOwn == item ? "btn_filter_chois_style" : "btn_filter_style"} `}>
            {item}
          </CommonBtn>
        ) )
      }
      <div className={style.count}>
        items: {count}
      </div>
    </div>
  )
}