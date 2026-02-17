import style from './style.module.scss';

export function Todo() {
  // const [count, setCount] = useState(0)

  return (
    <div className={style.container}>
      <div className={style.element} draggable="true">
        hello
      </div>
      <div className={style.element} draggable="true">
        world
      </div>
      <div className={style.element} draggable="true">
        from
      </div>
    </div>
  )
}
