import './App.css'

let string = "React_js"
let num = 123
let boolean = true
let ud = undefined
let nl = null

let arr = ["Hello", 7,undefined,null,false]

let obj = {
  name : "Ms.Megha",
  role : "Trainer",
  tech : "React.Js",
  city : "Benguluru"
}

let cars = ["BMW", "Mustang", "Jaguar","Lamborghini","Tesla","Ferrari"];


function App() {



  return (
    <div className="main">
      <h1 className='h'>DataTypes in JS (JSX)</h1>
      <h4>String : {string}</h4>
      <h4>Number : {num}</h4>
      <h4>Boolean : {boolean}</h4>
      <h4>Undefined : {ud}</h4>
      <h4>Null : {nl}</h4>

      <h3> Object : </h3>
      <ul type = "disc">
        <li>Name  : <span className='span1'>{obj.name}</span></li>
        <li>Role : <span className='span1'>{obj.role}</span></li>
        <li>Tech : <span className='span1'>{obj.tech}</span></li>
        <li>City : <span className='span1'>{obj.city}</span></li>
      </ul>

      <h3>Array : {arr}</h3>

      <h1>rendering Array items in using js map() </h1>
      <ul>
{
  cars.map((car,index) => <li key = {index}>{car}</li>)
}

      </ul>


    </div>
  )
}

export default App
