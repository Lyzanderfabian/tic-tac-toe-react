import { useEffect, useState, useRef } from "react"

const App = () => {
    const [resetKey, setResetKey] = useState(0);

    const handleReset = () => {
        setResetKey(resetKey + 1)
    }

    return (
        <div className="bg-bg-dark flex flex-col items-center h-full w-full justify-between">
            <Header />
            <Game key={resetKey} handleReset={handleReset}/>
        </div>
    )
}


const Header = () => {
    return (
        <div className= "flex justify-center p-4 items-center w-full bg-bg" >
            <h1 className="text-2xl font-bold font-sans">TIK TAK TOE</h1>
        </div>
    )
}



const Game = ({handleReset}) => {
    const [turn, setTurn] = useState(0);
    const [isGameOver, setisGameOver] = useState(0);

    

    const check = (endGame) => {
        setisGameOver(endGame)
    }

    if (isGameOver > 0) {
        return <Resolve isGameOver={isGameOver} handleReset={handleReset}/>
    }

    const turnIncrement = () => {
        setTurn(()=>turn+1)
    }
    return(
    <div className="flex flex-col justify-between items-center h-full w-full gap-8">
        <Board  turnIncrement={turnIncrement} check={check}/>
        <TurnCounter turn={turn} />
    </div>
    )
}


const Resolve = ({isGameOver, handleReset}) => {
    return (<div className="bg-bg-darker w-full h-full flex justify-center items-center">
            <div className="bg-bg rounded-xl w-1/5 h-1/2 flex flex-col justify-around items-center">

                    <div>{isGameOver < 3 ? isGameOver === 1 ? "Player 1 Wins": "Player 2 Wins" : "Its a draw"}</div>
                    <button onClick={handleReset} className="bg-bg-light px-4 py-2 rounded-lg">Retry</button>

            </div>
        </div>
        )
}



const Board = ({turnIncrement, check}) => {
    
    const [squares, setSquares] = useState(Array(9).fill(null))
    const [xIsNext, setXIsNext] = useState(true)



    
    function handleClick(i) {
        
        if (squares[i]) return

        const nextSquares = squares.slice() 
        const row1 = [0, 1, 2];
        const row2 = [3, 4, 5];
        const row3 = [6, 7, 8];
        const col1 = [0, 3, 6];
        const col2 = [1, 4, 7];
        const col3 = [2, 5, 8];
        const dia1 = [0, 4, 8];
        const dia2 = [2, 4, 6];
        let cheackRadius = [];



        nextSquares[i] = xIsNext ? 1 : 2

        setSquares(nextSquares);
        
        if(i % 3 === 0){
            cheackRadius.push(col1)
        } else if (i % 3 === 1){
            cheackRadius.push(col2);
        } else if (i % 3 === 2){
            cheackRadius.push(col3)
        }
        if(i < 3){
            cheackRadius.push(row1)
        } else if (i < 6 && i > 2){
            cheackRadius.push(row2);
        } else if (i < 9 && i > 5){
            cheackRadius.push(row3)
        }
        if(i % 4 === 0){
            cheackRadius.push(dia1)
        }
        if(i === 2 || i === 4 ||  i === 6){
            cheackRadius.push(dia2)
        }


        let arrayReference = [];
        let pushedArray = [];
        
        for(let i = 0; i < cheackRadius.length; i++){
            for(let j = 0; j < cheackRadius[i].length; j++){
                let index = cheackRadius[i][j];
                pushedArray[j] = nextSquares[index];
            }
            arrayReference.push(pushedArray);            
            pushedArray = [];
        }
        let boardFull = nextSquares.filter((cell) => {
            return cell === null;
        })

        console.log(arrayReference)
        

        const answer = arrayReference.map((search) => {
            const notNull = search.every(element => element !== null) ? true : false;
            if (notNull){
                const look = search.reduce((sum, item) => {return sum + item}, 0)

                
                if (look === 3){
                    check(1);
                }
                if (look === 6){
                    check(2)
                } 
            } 
        })

        if (boardFull.length === 0){
            check(3);
            console.log("hi");
            
        }

        setXIsNext(!xIsNext)
    }

    return (
        <div className="mt-8 mb-4 bg-bg rounded-3xl p-2">
            <div className="grid grid-cols-3 gap-4 justify-center p-4">
                {squares.map((value, i) => (
                    <Cell key={i} value={value} onClick={() => {turnIncrement();handleClick(i);}} />
                ))}
            </div>
        </div>
    )
}




const Cell = ({ value, onClick }) => {
    let backgroundColor = "bg-blue-600"
    let player = <div></div>

    if (value === 1) {
        backgroundColor = "bg-blue-tile"
        player = (<svg xmlns="http://www.w3.org/2000/svg" fill="#000000" width="100%"  viewBox="0 0 1024 1024">
            <path d="M512.481 421.906L850.682 84.621c25.023-24.964 65.545-24.917 90.51.105s24.917 65.545-.105 90.51L603.03 512.377 940.94 850c25.003 24.984 25.017 65.507.033 90.51s-65.507 25.017-90.51.033L512.397 602.764 174.215 940.03c-25.023 24.964-65.545 24.917-90.51-.105s-24.917-65.545.105-90.51l338.038-337.122L84.14 174.872c-25.003-24.984-25.017-65.507-.033-90.51s65.507-25.017 90.51-.033L512.48 421.906z"/>
            </svg>)
    } else if (value === 2) {
        backgroundColor = "bg-red-tile"
        player = (<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none">
        <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>)
    }

    return (
        <div className={`w-40 h-40 rounded-lg ${backgroundColor}`} onClick={onClick}>
            {player}
        </div>
    )
}




const TurnCounter = ({turn}) => {
    const [isPlayer1, setIsPlayer1] = useState(false);

    useEffect(() => {
        setIsPlayer1(!isPlayer1);
    }, [turn])

    return (
        <div className="bg-bg-dark h-full w-full flex justify-center items-start">
            <div className="bg-bg px-4 py-2 rounded-2xl">
                Player {isPlayer1 ? 1 : 2} turn
            </div>
        </div>
    )
}




export default App; 