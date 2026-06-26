import axios from 'axios'
import { useEffect, useState } from 'react'
import Card from './components/Card'

const App = () => {

  const [userData, setuserData] = useState([])
  const [index, setindex] = useState(3)

  const getData = async () => {
    const data = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=50`)
    setuserData(data.data)
  }


  useEffect(function () {
    getData()
  }, [index])

  let printUserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading.....</h3>

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return <div key={idx}>
        <Card elem={elem}/>
      </div>
    })
  }


  return (
    <div className='bg-black text-white h-screen flex flex-col overflow-hidden'>
      <div className='flex-1 overflow-y-auto p-4 pb-24 scroll-smooth'>
        <div className='flex flex-wrap gap-5 p-2'>
          {printUserData}
        </div>
      </div>


      <div className='flex justify-center items-center gap-5 p-4 bg-black border-t border-gray-800 fixed bottom-0 left-0 right-0'>
        <button onClick={() => {
          if (index > 1) {
            setindex(index - 1)
            setuserData([])
          }
        }}
          className='bg-amber-400 text-black rounded px-4 py-2 font-semibold text-sm cursor-pointer active:scale-95'>
          Prev
        </button>

        <h3>Page {index}</h3>

        <button onClick={() => {
          setindex(index + 1)
          setuserData([])
        }}
          className='bg-amber-400 text-black rounded px-4 py-2 font-semibold text-sm cursor-pointer active:scale-95'>
          Next
        </button>
      </div>
    </div>


  )
}

export default App