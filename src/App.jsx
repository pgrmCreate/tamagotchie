import { useState } from 'react'
import './App.css'
import { TamagotchieContext } from './utils/TamagotchieContext'
import { TamagotchieStats } from './components/TamagotchieStats'
import { TamagotchieActions } from './components/TamagotchieActions';

function App() {
	const tamagotchieState = useState({ satiety : 100, fun : 100, health : 100, money : 100})
	
	return <div className="container-fluid²">
		<TamagotchieContext value={tamagotchieState}>
			<TamagotchieActions/>
			<TamagotchieStats/>
		</TamagotchieContext>
	</div>
}

export default App
