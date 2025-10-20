import React, { useEffect, useState } from 'react'
import { useAuth, useUser } from '@clerk/clerk-react'
import { Heart } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Community = () => {
  const [creations, setCreations] = useState([])
  const { user } = useUser()
  const [loading, setLoading] = useState(true);
  const { getToken } = useAuth()

  // Fetch all published creations
  const fetchCreations = async () => {
    try {
      const { data } = await axios.get('/api/user/get-published-creations', {
        headers: { Authorization: `Bearer ${await getToken()}` }
      })
      if (data.success) {
        // Ensure likes is always an array
        const creationsWithParsedLikes = data.creations.map(c => ({
          ...c,
          likes: Array.isArray(c.likes) ? c.likes : JSON.parse(c.likes || '[]')
        }))
        setCreations(creationsWithParsedLikes)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)
  }

  // Toggle like/unlike for a creation
  const imageLikeToggle = async (id) => {
    try {
      const { data } = await axios.post('/api/user/toggle-like-creation', { id }, {
        headers: { Authorization: `Bearer ${await getToken()}` }
      })

      if (data.success) {
        toast.success(data.message)
        await fetchCreations() // Refresh creations after like toggle
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (user) {
      fetchCreations()
    }
  }, [user])

  if (loading) {
    return <p className="p-6 text-center">Loading creations...</p>
  }

  return (
    <div className='flex-1 h-full flex flex-col gap-4 p-6'>
      <h2 className="text-lg font-semibold">Creations</h2>
      <div className='bg-white h-full w-full rounded-xl overflow-y-scroll p-3 flex flex-wrap gap-4'>
        {creations.length === 0 ? (
          <p className="text-gray-500">No creations yet.</p>
        ) : (
          creations.map((creation) => (
            <div key={creation.id} className='relative group w-full sm:w-[48%] lg:w-[30%]'>
              <img
                src={creation.content}
                alt={creation.prompt}
                className='w-full h-64 object-cover rounded-lg'
              />
              <div className='absolute bottom-0 top-0 right-0 left-0 flex flex-col justify-between p-2 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg'>
                <p className='text-sm text-white font-medium'>{creation.prompt}</p>
                <div className='flex gap-2 items-center justify-end'>
                  <p className='text-white'>{creation.likes.length}</p>
                  <Heart
                    onClick={() => imageLikeToggle(creation.id)}
                    className={`w-5 h-5 cursor-pointer hover:scale-110 transition-transform ${
                      creation.likes.includes(user.id)
                        ? 'fill-red-500 text-red-600'
                        : 'text-white'
                    }`}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Community
