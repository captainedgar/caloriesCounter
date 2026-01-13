import { categories } from "../data/categories"
import {v4 as uuidv4} from 'uuid'
import {  useEffect, useState} from "react"
import type {ChangeEvent, FormEvent} from 'react'
import type { Activity } from "../types"
import type {ActivityActions, ActivityState } from "../reducers/activity-reducer"
import type { Dispatch } from "react"


type FormProps = {
    dispatch: Dispatch<ActivityActions>,
    state : ActivityState
}

const initialState : Activity=   {
    id: uuidv4(),
    categories : 1,
    name : '',
    calories : 0}


const Form = ({dispatch, state} : FormProps) => {

    const [activity, setActivity] =  useState<Activity>(initialState)

useEffect(() => {
  if (state.activeId) {
    const selectedActivity = state.activities.find(
      activity => activity.id === state.activeId
    )

    if (selectedActivity) {
      setActivity(selectedActivity)
    }
  }
}, [state.activeId, state.activities])




   
const handleChange = (e : ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>)=>{ // para sacar el type (e ) debemos de poner e => en un onchange y luego pegar el type que genera
    const isNumberField = ['categories', 'calories'].includes(e.target.id)
    setActivity({
        ...activity,
        [e.target.id]:isNumberField ? +e.target.value : e.target.value
    })
}

const isValidActivy = ()=>{
   const {name, calories} = activity
    
   return name.trim() !== '' && calories > 0
}
const handleSubmit =(e : FormEvent<HTMLFormElement>)=>{
e.preventDefault()

dispatch({type: "save-activity", payload: {newActivity : activity}})

setActivity({
    ...initialState,
    id: uuidv4()
})
}

  return (
    <form className='space-y-5 bg-white shadow p-10 rounded-lg'
    onSubmit={handleSubmit }
    >
        <div className='grid grid-cols-1 gap-3'>
             <label htmlFor='categories'>
                <select className='border border-slate-300 p-2 rounded-lg w-full bg-white' id='categories' onChange={handleChange} value={activity.categories}>
                    {categories.map(category => (
                        <option key={category.id}
                                value={category.id}
                        >
                            {category.name}
                        </option>
                    ))}
                </select>
             </label>
        </div>
         <div className='grid grid-cols-1 gap-3'>
             <label htmlFor='name' id="name" className="font-bold"> Actividad:</label>
             <input
             type="text"
             className="border border-slate-300 p-2 rounded-lg"
             placeholder="Ej. Comida, Jugo de Cereza, Ensalada, Caminate, Pesas, Bicicleta"
             value={activity.name}
             onChange={handleChange}
             id="name"

             />
        </div>
         <div className='grid grid-cols-1 gap-3'>
             <label htmlFor='Calories' className="font-bold"  > Calorias:</label>
             <input
             type="number"
             className="border border-slate-300 p-2 rounded-lg"
             placeholder=" Calorias. ej. 300 o 500"
             value={activity.calories}
             onChange={handleChange}
             id="calories"
             />

             <input
             type="submit"
             className="bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase
              text-white cursor-pointer disabled:opacity-10"
             value={activity.categories === 1 ? 'Guardar Comida' : 'Guardar Ejercicio'}
             disabled={!isValidActivy()}


            
             />
        </div>
       
    </form>
  )
}

export default Form
