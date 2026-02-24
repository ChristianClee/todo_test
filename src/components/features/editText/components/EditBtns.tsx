import { CommonBtn } from '@/components/shared/button/CommonBtn';

interface IProp {
  isShowBtn: boolean
  isShowRestart: boolean
  isShowClean: boolean
  isShowSave: boolean
  funcRestart: ()=>void
  funcClean: ()=>void
  funcSave: ()=>void
  children: React.ReactNode

}
export function EditBtns({isShowBtn, isShowRestart, isShowClean, isShowSave, funcRestart, funcClean, funcSave }: IProp){
  return(
    <div>
        {
          isShowBtn?
          <>
            {
              isShowRestart &&
              <CommonBtn func={()=> funcRestart()} isStopPropagation={true} globalStyle='btn_restart_style'>
                  restart
              </CommonBtn>
            }
            {
              isShowClean &&
              <CommonBtn func={()=> funcClean()} isStopPropagation={true} globalStyle='btn_delete_style'>
                  'clean'
              </CommonBtn>
            }
            {
              isShowSave &&
                <CommonBtn func={()=> funcSave()} isStopPropagation={true} globalStyle='btn_save_style'>
                    'save'
                </CommonBtn>
            }
          </>
          :
          null
        }
    </div>
  )
}