import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type{ I_Task, I_Data, I_Column } from '@/types/types'
import { E_progress } from '@/types/types'
import { E_localStorage } from '@/types/types'
// import type{ E_localStorage } from '@/types/types'


interface IInitialState {
  [E_localStorage.TASKSSTORE]: null | I_Data
}

const initialState: IInitialState = {
  [E_localStorage.TASKSSTORE]: null
}

export const pageTodoSlice = createSlice({
  name: 'pageTodoSlice',
  initialState,
  reducers: {
    fetchAllTask(state){
      const tasks = localStorage.getItem(E_localStorage.TASKSSTORE) as string | null;
      if(!tasks) return
      state[E_localStorage.TASKSSTORE] = JSON.parse(tasks) as I_Data

    },
    updateTask(state, action:PayloadAction<I_Task>){
      if(!state[E_localStorage.TASKSSTORE]) return;
      const newTaskId = action.payload.id;
      const storeTask = state[E_localStorage.TASKSSTORE].tasks
      const tasks = JSON.parse(JSON.stringify(storeTask))
     
      for(let key in tasks){
        if(tasks[key].id == newTaskId){
          tasks[key] = action.payload
          break
        }
      }
      const newData = { ... state[E_localStorage.TASKSSTORE], tasks }
      localStorage.setItem(E_localStorage.TASKSSTORE, JSON.stringify(newData))
    },
    deleteTask(state, action:PayloadAction<{id:string}>){
      if(!state[E_localStorage.TASKSSTORE]) return;
      const storeTask = state[E_localStorage.TASKSSTORE].tasks
      const storeColumns = state[E_localStorage.TASKSSTORE].columns
      const tasks = JSON.parse(JSON.stringify(storeTask));
      const columns:{['column-1']: {taskIds: string[]}} = JSON.parse(JSON.stringify(storeColumns));

      for(let key in tasks){
        if(tasks[key].id == action.payload.id){
          delete tasks[key];
          break;
        }
      }
      columns['column-1'].taskIds = columns['column-1'].taskIds.filter(i => i !== action.payload.id)
      const newData = { ... state[E_localStorage.TASKSSTORE], tasks, columns }

      console.log('newData', newData);
      
      localStorage.setItem(E_localStorage.TASKSSTORE, JSON.stringify(newData))
    },
    sortTasks(state, action:PayloadAction<I_Data>){
      localStorage.setItem(E_localStorage.TASKSSTORE, JSON.stringify(action.payload))
    },

    createTask(state, action:PayloadAction<string>){
      if(!state[E_localStorage.TASKSSTORE]) return; 
      const storeTask = state[E_localStorage.TASKSSTORE].tasks
      const storeColumn = state[E_localStorage.TASKSSTORE].columns
      const id = Date.now().toString()

      const tasks: {[key:string]:I_Task} = JSON.parse(JSON.stringify(storeTask));
      const columns: {['column-1']: I_Column} = JSON.parse(JSON.stringify(storeColumn));
      tasks[id] = {
        id,
        progress: E_progress.INPORGRESS,
        content: action.payload
      }
      columns['column-1'].taskIds.push(id)

      localStorage.setItem(
        E_localStorage.TASKSSTORE,
        JSON.stringify({...state[E_localStorage.TASKSSTORE],tasks, columns} )
      )
    }
  },
})
