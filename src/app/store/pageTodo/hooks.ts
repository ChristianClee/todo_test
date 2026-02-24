import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '@/app/store/store'
import { pageTodoSlice } from './pageTodoSlice'
import type { I_Data, I_Task, E_progress } from '@/types/types'
import  { E_localStorage } from '@/types/types'
// import {} from ''

const { 
  deleteTask,
  fetchAllTask,
  sortTasks,
  updateTask,
  createTask
} = pageTodoSlice.actions

// Хук для получения всех действий счетчика
export const useTaskStore = () => {
  const dispatch = useDispatch()
  const selector = useSelector((state: RootState) => state.pageTodoSlice)
  return {
    fetchAllTask: () => dispatch(fetchAllTask()),
    deleteTask: (arg:{id:string}) => dispatch(deleteTask(arg)),
    sortTasks: (arg: I_Data) => dispatch(sortTasks(arg)),
    updateTask: (arg: I_Task) => dispatch(updateTask(arg)),
    createTask: (arg: string) => dispatch(createTask(arg)),
    [E_localStorage.TASKSSTORE]:  selector[E_localStorage.TASKSSTORE]
  }
}