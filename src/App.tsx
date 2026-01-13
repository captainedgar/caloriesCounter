
import {  useEffect, useReducer } from "react"
import Form from "./components/Form"
import ActivitiesList from "./components/ActivitiesList"
import { ActivityReducer, initialState } from "./reducers/activity-reducer"
import CaloriesTracker from "./components/CaloriesTracker";

function App() {

const [state, dispatch] = useReducer(ActivityReducer, initialState);

useEffect(()=>{   
    localStorage.setItem('activities' , JSON.stringify(state.activities))

},[state.activities]);


  return (
    <>
    <header className="bg-lime-600 py-3">
      <div className="max-w-4xl mx-auto flex justify-between" >
          <h1 className=" text-center text-lg font-bold text-white uppercase">
            Contador de Calorias
          </h1>
          <button 
          className="text-white text-bold cursor-pointer   bg-gray-800 p-2 hover:bg-black"
          onClick={()=> dispatch({ type:'restar-App'})}
          >
            Restar App
          </button>
      </div>
      
     </header>

     <section className="bg-lime-500 py-20 px-5 ">
        <div className="max-w-4xl mx-auto">
           <Form
           dispatch={dispatch}
           state={state}
           
           />
        </div>
       
     </section>
     <section className="bg-gray-600 p-10">
      <div className="max-w-4xl mx-auto">
      <CaloriesTracker
              activities = {state.activities} 
            /> 
    
    
      </div>
     </section>
            <div className="max-w-4xl mx-auto">
         < ActivitiesList
       activities = {state.activities}
       dispatch={dispatch}
         />
        </div>
    </>
  )
}

export default App
