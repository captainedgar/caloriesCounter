
import { PencilSquareIcon, XCircleIcon } from "@heroicons/react/16/solid"
import type { Activity } from "../types"
import type { ActivityActions } from "../reducers/activity-reducer"
import { useMemo } from "react"


type activityProps = {
activities : Activity[],
dispatch : React.Dispatch< ActivityActions>
}

const ActivitiesList = ({activities, dispatch} : activityProps) => {
   const isEmptyActivities = useMemo(()=> activities.length === 0 , [activities])
  return (
    <div>
      {isEmptyActivities? (
      <div>
      

          <p className="text-center font-bold ">No hay actvidades aún... </p>
      </div>
       ) : (
        <>

    <h2 className="text-center mt-5 text-3xl font-bold text-gray-600">Comida y Actividades</h2>

      {activities.map(item => (
        <div key={item.id} className="flex justify-between items-center w-full shadow p-2"> {/* Contenedor principal horizontal */}
    
  {/* Bloque de la izquierda: Textos */}
  <div  className="space-y-2 relative mt-8">
    <p className={`font-bold text-2xl text-white w-26 text-center p-1 ${item.categories === 1 ? 'bg-lime-500' : 'bg-orange-500'}`}> 
      {item.categories === 1 ? 'Comida' : 'Ejercicio'}
    </p>
    <p className="text-2xl font-bold pt-5">
      {item.name} 
    </p>
    <p className="text-3xl font-bold text-lime-500">
      {item.calories} <span>Calorias</span>
    </p>
  </div>

  {/* Bloque de la derecha: Botón alineado al centro verticalmente */}
  <div className="flex gap-5 items-center">
    <button
    onClick={()=> dispatch({type: 'set-activeId', payload: {id: item.id}})}
    >
      <PencilSquareIcon 
      className="w-8 h-8 text-gray-800"
       />
    </button>
        <button
    onClick={()=> dispatch({type: 'delete-activity', payload: {id: item.id}})}
    >
      <XCircleIcon 
      className="w-8 h-8 text-red-500"
       />
    </button>
  </div>

</div>
        
    ))}
    </>
   
  )}
  </div>
  )
}

export default ActivitiesList
