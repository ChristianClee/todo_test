import { useCallback, useEffect, useState } from 'react';
import type { I_Data } from '@/types/types'


export function useFilterItem(taskStore: I_Data | null){
  const [filterItem, setFilterItem] = useState<string>('')
  const [ filteredTask, setFilteredItem ] = useState<I_Data | null>(null)

  useEffect(() => {
    if(taskStore === null){
      setFilteredItem(null)
      return
    };
    if (filterItem == '') {
      setFilteredItem(taskStore as I_Data)
      return
    }
    const idFiltered:string[] = [];
    
    const cloneTaskStore = JSON.parse(JSON.stringify(taskStore)) as I_Data;
    for(let key in cloneTaskStore.tasks){
      const isSameProgres = cloneTaskStore.tasks[key].progress === filterItem;
      if(!isSameProgres){
        delete cloneTaskStore.tasks[key]
        idFiltered.push(key)
      }
    }
    let taskIds = cloneTaskStore.columns['column-1'].taskIds
      .filter( item => !idFiltered.includes(item)) 
    
    const filteredList = {...cloneTaskStore, columns:{'column-1': {...cloneTaskStore.columns['column-1'],taskIds }}}
    setFilteredItem(filteredList)
  },[taskStore, filterItem])

  return {filteredTask, setFilterItem}
}