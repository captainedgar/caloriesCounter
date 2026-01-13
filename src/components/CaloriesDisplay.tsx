type CaloriesDisplayProps ={
    calories : number,
    text : string
}

const CaloriesDisplay = ({calories, text}: CaloriesDisplayProps) => {
  return (
    <div>
      <p className="text-white font-bold rounded-full grid grid-cols-1 gap-3 items-center text-center">
    <span className=" font-black text-6xl text-orange"> {calories}</span>
   {text}
   
 </p>
    </div>
  )
}

export default CaloriesDisplay
