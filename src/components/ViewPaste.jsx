import React from 'react'
import { useParams } from 'react-router-dom'
import { useSelector} from "react-redux"


const ViewPaste = () => {
   const {id} = useParams();

   const allPaste = useSelector((state) => state.paste.pastes);

   const paste = allPaste.filter((p) => p._id === id)[0];




  return (
   <div className='rounded-2xl'>
    <div className='flex flex-row gap-7 place-content-between'>
      <input 
      className='p-2 rounded-2xl place-content-evenly mt-3 w-[62%] bg-black'
      type="text" 
      placeholder='enter title here'
      value={paste.title}
      disabled
      onChange={(e) => setTitle(e.target.value) }
      />

      {/* <button  
      onClick={createPaste}
      className='p-2 rounded-2xl place-content-evenly mt-3 bg-black'>
        {
           pasteId ? "Update My Paste" : "Create My Paste"
        }
      </button> */}

    </div>
    <div className='mt-4'>
      <textarea 
      className='rounded-2xl mt-4 min-w-[500px] p-4 bg-black'
      value={paste.content}
      disabled
      placeholder='enter content'
      onChange={(e) => setValue(e.target.value)} rows={15}
      />
    </div>
     </div>
  )
}

export default ViewPaste
