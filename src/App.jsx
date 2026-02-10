import { useState } from "react"

function App() {
  const [team, setTeam] = useState([])
  const [money, setMoney] = useState(100)
  const [zombieFighters, setZombieFighters] =useState([
  {
    id: 1,
    name: 'Survivor',
    price: 12,
    strength: 6,
    agility: 4,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
  },
  {
    id: 2,
    name: 'Scavenger',
    price: 10,
    strength: 5,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
  },
  {
    id: 3,
    name: 'Shadow',
    price: 18,
    strength: 7,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
  },
  {
    id: 4,
    name: 'Tracker',
    price: 14,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
  },
  {
    id: 5,
    name: 'Sharpshooter',
    price: 20,
    strength: 6,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
  },
  {
    id: 6,
    name: 'Medic',
    price: 15,
    strength: 5,
    agility: 7,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
  },
  {
    id: 7,
    name: 'Engineer',
    price: 16,
    strength: 6,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
  },
  {
    id: 8,
    name: 'Brawler',
    price: 11,
    strength: 8,
    agility: 3,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
  },
  {
    id: 9,
    name: 'Infiltrator',
    price: 17,
    strength: 5,
    agility: 9,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
  },
  {
    id: 10,
    name: 'Leader',
    price: 22,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
  },
]
)

function handleAddFighter(addedZombie){

    if (money < addedZombie.price){
      console.log("Not enough money")
    }
    else{
      const newTeam = [...team, addedZombie]
        setTeam(newTeam)
        setMoney(money - addedZombie.price) 
      const filteredZombies = zombieFighters.filter((oneZombie)=>oneZombie.id !== addedZombie.id)
        setZombieFighters(filteredZombies)  
    }
  }

  let totalStrength = 0
   team.forEach((oneZombie) => {
    totalStrength = totalStrength + oneZombie.strength
  })

  let totalAgility = 0
   team.forEach((oneZombie) => {
    totalAgility = totalAgility + oneZombie.agility
  })

  function handleRemoveFighter(removedFighter){
    const newList = [...zombieFighters, removedFighter]
    setZombieFighters(newList)

    const filteredTeam = team.filter((oneZombie)=>oneZombie.id !== removedFighter.id)
        setTeam(filteredTeam)
      setMoney(money + removedFighter.price) 
  }

  return (

    <>
    <h1>Zombie Fighters</h1>
    <h2>Money: {money}</h2>
    <h2>Team Strength: {totalStrength}</h2>
    <h2>Team Agility: {totalAgility}</h2>
    {zombieFighters.map((oneZombie)=>
      <ul key={oneZombie.id}>
        <img src={oneZombie.img}/>
        <li>Name: {oneZombie.name}</li>
        <li>Price: {oneZombie.price}</li>
        <li>Strength: {oneZombie.strength}</li>
        <li>Agility: {oneZombie.agility}</li>
        <button onClick={()=>{handleAddFighter(oneZombie)}}>ADD</button>
      </ul>
      )}

      <h2>Your Team</h2>
      {team.length === 0?
        (<p>Pick some team members!</p>) : (
          team.map((oneZombie)=>
          <ul key={oneZombie.id}>
            <img src={oneZombie.img}/>
          <li>Name: {oneZombie.name}</li>
          <li>Price: {oneZombie.price}</li>
          <li>Strength: {oneZombie.strength}</li>
          <li>Agility: {oneZombie.agility}</li>
          <button onClick={()=>{handleRemoveFighter(oneZombie)}}>REMOVE</button>
        </ul>)

      )}

    </>
  )
    }

export default App