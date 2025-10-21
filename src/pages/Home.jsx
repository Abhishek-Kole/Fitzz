import React, { useState } from 'react'
import style from '../styles/Home.module.css'
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import SignUp from './SignUp';

const Home = () => {

    const [weight, setWeight] = useState(50)
    const [feet, setFeet] = useState(5)
    const [inch, setInch] = useState(5)
    const [bmi, setBmi] = useState(18.343231952736094)
    const [bmiResult, setBmiResult] = useState('You are Under Weight')
    const navigate = useNavigate()

    const goToNext = () => {
        navigate("/SignUp")
    }

    const calcBMI = () => {
        let f = parseInt(feet)
        let inches = parseInt(inch)
        let w = parseInt(weight)
        let height = (feet * 12 + inches) * 0.0254
        let result = w / (height * height)
        setBmi(result)

        if (result < 18.9) {
            setBmiResult("You are Under Weight")
        }
        else if (result >= 18.9 && result <= 24.9) {
            setBmiResult("You are FIT")
        }
        else {
            setBmiResult("You are Over Weight")
        }

    }


    return (
        <>
            <div className={style.container}>
                <div className={style.first}>
                    <h1>BMI Calculator</h1>
                    <div className={style.bmi_first}>
                        <h2 className={style.text}>Height {feet} ft</h2>
                        <input value={feet} onChange={(e) => setFeet(e.target.value)} id={style.inp} type="range" min='2' max='7' />

                        <h2 className={style.text}>Height {inch} in</h2>
                        <input value={inch} onChange={(e) => setInch(e.target.value)} id={style.inp} type="range" min='0' max='11' />

                        <h2 className={style.text}>Weight {weight} kg</h2>
                        <input value={weight} onChange={(e) => setWeight(e.target.value)} id={style.inp} type="range" min='0' max='120' step='0.1' />
                    </div>
                    <Button onClick={calcBMI} variant='contained'>Check BMI</Button>
                    <h2 className={style.text}>Bmi: {bmi}</h2>
                    <p>{bmiResult}</p>

                </div>


                <div className={style.second}>
                    <h1>Continue to Application</h1>
                    <Button onClick={goToNext} variant='contained'>Continue</Button>
                </div>
            </div >
        </>
    )
}

export default Home
