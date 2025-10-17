import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {useDispatch, useSelector} from "react-redux"
import { addToPastes, updateToPastes } from '../redux/PasteSlice'
import { useEffect } from 'react'

const Home = () => {
  const [title, setTitle] = useState('')
  const [value, setValue] = useState('')
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pastId")
  const dispatch = useDispatch();
  const allPaste = useSelector((state) => state.paste.pastes)

    useEffect(() => {
    if(pasteId){
      const paste = allPaste.find((p) => p._id === pasteId)
    setTitle(paste.title)
    setValue(paste.content)
    }

  }, [pasteId])
  

  function createPaste(){
    const paste={
      title: title,
      content: value,
      _id: pasteId ||
      Date.now().toString(26),
      createdAt: new Date().toISOString(),
  }

   if(pasteId){
     dispatch(updateToPastes(paste))
    }
    else{
     dispatch(addToPastes(paste))
   }

   setTitle('');
   setValue('');
   setSearchParams({});

}

  return (
    <div className='rounded-2xl'>
    <div className='flex flex-row gap-7 place-content-between'>
      <input 
      className='p-2 rounded-2xl place-content-evenly mt-3 w-[62%] bg-black'
      type="text" 
      placeholder='enter title here'
      value={title}
      onChange={(e) => setTitle(e.target.value) }
      />
      <button  
      onClick={createPaste}
      className='p-2 rounded-2xl place-content-evenly mt-3 bg-black'>
        {
           pasteId ? "Update My Paste" : "Create My Paste"
        }
      </button>
    </div>
    <div className='mt-4'>
      <textarea 
      className='rounded-2xl mt-4 min-w-[500px] p-4 bg-black'
      value={value}
      placeholder='enter content'
      onChange={(e) => setValue(e.target.value)} rows={15}
      />
    </div>
     </div>
  )
}

export default Home
