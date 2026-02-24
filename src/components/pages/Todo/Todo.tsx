import style from './style.module.scss';
import { Todo } from '@/components/widgets/todo/Todo';
// import { ReactComponent as MyIcon } from '@/assets/pictures/react.svg';
import MyIcon from '@/assets/pictures/react.svg';

export function TodoPage(){

  return(
    <div className={style.container}>
      <div className={style.containerToDo}>
        <Todo></Todo>
      </div>
      <div className={style.decore}>
        <MyIcon/>
      </div>
    </div>

  )
}
