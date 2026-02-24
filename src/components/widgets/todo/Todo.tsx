import { GrappingList } from '@/components/widgets/taskList';
import style from './style.module.scss';
import type {  I_Task, I_Data } from '@/types/types'
import {  E_localStorage, E_progress } from '@/types/types'
import { Task } from '@/components/widgets/task/Task'
import { Filger } from '@/components/features/filter/Filter' 

// import  { E_localStorage } from '@/types/types'

import type { DraggableStateSnapshot, DraggableProvided } from '@hello-pangea/dnd';
import { CreateTask } from '@/components/features/createTask/CreateTask'
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTaskStore } from '@/app/store/pageTodo/hooks'
import { initLocalStorage } from '@/app/localStoreage/initStorage';
import { useFilterItem } from './lib'

export function Todo(){
  const { [E_localStorage.TASKSSTORE] : taskStore ,sortTasks, fetchAllTask, createTask} = useTaskStore();
  function setNewOrder(arg:I_Data){
    sortTasks(arg)
    fetchAllTask()
  }
  function addNewTask(arg: string){
    createTask(arg)
    fetchAllTask()
  }
  const { filteredTask, setFilterItem } = useFilterItem(taskStore)




  useEffect(()=>{
    initLocalStorage()
    fetchAllTask()
  },[])
  return(
    <>
      {
        filteredTask &&
        <div className={[style.container].join(' ') }>
          <div className='blockStyle'>
            <h5>create task</h5>
            <CreateTask createTaskFunc={addNewTask}>

            </CreateTask>
          </div>
          <div className={[style.filterAria, 'blockStyle'].join(' ')}>
            <h5>filter task</h5>
            <Filger selects={[E_progress.INPORGRESS,E_progress.TODO ]} count={Object.keys(filteredTask.tasks).length } fulterFunc={ setFilterItem }/>
          </div>
          <div className='blockStyle'>
            <div className={style.taskBlock}>
              <h5 className={style.title}>{filteredTask.columns['column-1'].title}</h5>
              {
                Object.keys(filteredTask.tasks).length?
                <>
                  <div className={[style.taskAria, 'scrollBar'].join(' ')}>
                    <GrappingList initData={ filteredTask } setNewOrder={setNewOrder}>
                      {
                        function(task: I_Task, index:number, provided:DraggableProvided, snapshot: DraggableStateSnapshot ){
                          return(
                            <Task index={index} provided={provided} snapshot={snapshot} task={task}></Task>
                          )
                        }
                      }
                    </GrappingList>
                  </div>
                </>
                :
                <div className={style.emptyList}>empty list</div>
              }
            </div>
          </div>
        </div>
      }
    </>
  )
}
