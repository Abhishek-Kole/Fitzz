import React, { useEffect, useState } from 'react'
import style from '../styles/Main.module.css'

function Main() {

  const [exercises, setExercises] = useState([])
  const [gif, setGif] = useState('')

  const fetchData = async () => {
    try {
      const response = await fetch('https://exercisedb.p.rapidapi.com/exercises?limit=10&offset=0', {
        method: 'GET',
        headers: {
          'x-rapidapi-key': '3ced1efb45mshdc95e165ff8cc37p1aeca3jsnc1116513813c',
          'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
        }
      });

      const data = await response.json()
      setExercises(data)
      console.log(data)
    }
    catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchData()
  }, []);

  return (
    <>
      <div className={style.container}>
        <div className={style.header}>
          <h1>Get in shape</h1>
          <img className={style.image} src="../assets/gym.jpg" alt="gym"></img>
        </div>


        <h2 className='p-4'>Workouts</h2>

        <div className={style.grid}>
          {exercises.length>0? (
            exercises.map((item, index)=>(
              <div key={index} className={style.card}>
                  <img src={item.gifUrl} alt="Exercise" />
                  <h3>{item.name}</h3>
                  <p>Target: {item.target}</p>
                  <p>Equipment: {item.equipment}</p>
               </div>
               ))
            ):(
                <p>Loading the data</p>
            )}
        </div>
      </div>

    </>
  )
}

export default Main
