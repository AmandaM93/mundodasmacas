import './App.css'
import Comp1 from './assets/components/Comp1'
import Comp2 from './assets/components/Comp2'
import Comp3 from './assets/components/Comp3'
import Comp4 from './assets/components/Comp4'
import Comp5 from './assets/components/Comp5'
import Comp6 from './assets/components/Comp6'
import Comp7 from './assets/components/Comp7'
function App() {
  const nome = "Bem vindos a pagina das maças"

  return(
    <div className="App">
      <h1> \°/ {nome}</h1>
      <Comp1/>
      <Comp2/>
      <Comp3/>
      <Comp4/>
      <Comp5/>
      <Comp6/>
      <Comp7/>

    </div>

  )
}

export default App