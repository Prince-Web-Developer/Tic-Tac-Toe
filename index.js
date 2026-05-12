function isGameEnded(board,row,column,turn) {
    
    const rowcheck = board.every((e) => e[column] == turn)
    const columncheck = board[row].every((e) => e == turn)
    const firstDiagonalCheck = board.every((e, index) => board[index][index] == turn)
    const secondDiagonalCheck = board.every((e, index) => board[index][length - index] == turn)

    if (rowcheck || columncheck || firstDiagonalCheck || secondDiagonalCheck) {
        return true
    }
    return false
}







function GameState(player1Name, player2Name, isCompGame = false) {
    const gameBoard = GameBoard()
    const player1 = Player(player1Name, "X")
    const player2 = Player(player2Name, "O")
    let draw = false
    let turn = player1.mark
    let lastPosition = null


    function placeMarker(row, column) {
        const postion = { row: row, column: column }
        const isMarkedPlaced = gameBoard.updateBoard(postion, turn)
        if (!isMarkedPlaced) return false
        lastPosition = postion
        if (checkIfGameEnds(lastPosition.row,lastPosition.column)) return true
        changeTurn()
        return false
    }

    function reset() {
        gameBoard.resetBoard()
        draw = false
        turn = player1.mark
        lastPosition = null
    }

    function changeTurn() {
        turn = turn == "X" ? "O" : "X"
    }

    function getTurn() {
        return turn == player1.mark ? player1 : player2
    }

    function isComputerTurn() {
        if (isCompGame && turn == player2.mark) {
            return true
        }
        return false
    }

    function checkIfGameEnds(row,column) {

        const board = gameBoard.getGameBoard()
        const length = board[row].length - 1



        if (isGameEnded(board,row,column,turn)) {
            return true
        }
        else if (!board.flat().includes(null)) {
            draw = true
            return true
        }
        return false
    }

    function getWinner() {
        if (draw) {
            return "Draw"
        }
        return turn == player1.mark ? player1 : player2
    }

    function getPlayers() {
        return { player1: player1, player2: player2 }
    }


    return {
        getTurn,
        placeMarker,
        reset,
        getPlayers,
        isComputerTurn,
        getWinner,
        getBoard: gameBoard.getGameBoard
    }
}


function GameBoard() {

    let gameBoard = [
        [null, null, null],
        [null, null, null],
        [null, null, null]
    ]

    const length = gameBoard.length

    function updateBoard(postion, mark) {
        if (gameBoard[postion.row][postion.column] == null && postion.row < length && postion.column < length) {
            gameBoard[postion.row][postion.column] = mark
            return true
        }
        return false
    }

    function resetBoard() {
        for (let i = 0; i < length; i++) {
            gameBoard[i] = [null, null, null]
        }
    }

    const getGameBoard = () => gameBoard.map(row => [...row]);


    return {
        updateBoard,
        resetBoard,
        getGameBoard
    }
}

function Player(name, mark) {
    return { name, mark }
}

function Computer() {
    const computerMark = "O"
    function getRemaningSpaces(board) {
        let leftSpaces = []

        board.forEach((row, rowIndex) => {
            row.forEach((column, columnIndex) => {
                if (column == null) {
                    leftSpaces.push({ row: rowIndex, column: columnIndex })
                }
            })
        })

        return leftSpaces
    }

    function getBestChoice(board,turn) {
        const leftSpaces = getRemaningSpaces(board)
        const results = []
        let drawCod = null

        const leftSpacesNumber = leftSpaces.length

        if (leftSpacesNumber >= 8){
            const middleElementExits = leftSpaces.findIndex((e) => e.row == 1 && e.column == 1)
            return (middleElementExits != -1) ? {"result":0,"pos":leftSpaces[middleElementExits]} : {"result":0,"pos":leftSpaces[2]}
        }


        for (let i = 0; i < leftSpacesNumber; i++){
            const leftSpace = leftSpaces[i]
            const result = changeBoard(structuredClone(board),leftSpace,turn)
            results.push({"result":result,"pos":leftSpace})
        }

        results.forEach((e,index) => {
            const result = e["result"]
            if (typeof result != "number"){
                results[index]["result"] = getBestChoice(result,turn == "O" ? "X" : "O").result
            }
        })

        if (results.length == 1){
            return results[0]
        }
        results.sort((a,b) => a.result - b.result)

        return turn == "O" ? results[0] : results[results.length - 1]
    }

    function changeBoard(board,postion,turn){
        const {row,column} = postion
        board[row][column] = turn
        const result = isGameOver(board,row,column,turn)
        if (result != null) {
            return result
        }
        return board
    }

    
    function isGameOver(board,row,column,turn) {
        if (isGameEnded(board,row,column,"O")) return -1
        if (isGameEnded(board,row,column,"X")) return 1
        else if (!board.flat().includes(null)) return 0
        return null
    }

    return {
        getBestChoice
    }
}



function UiManager() {
    let gameState = null
    let computer = null

    // start screen clouds logic

    function runClouds() {
        // setting clouds speed to 50 px per sec so speed will be consist on all devices

        const cloudContainer = document.querySelector(".clouds")
        const widthOfContainer = cloudContainer.offsetWidth

        const clouds = document.querySelectorAll("img")

        clouds.forEach((e) => {
            e.style.animationDuration = `${widthOfContainer / 50}s`
        })

    }

    // here it cloud logic end

















    // changing screens logic

    function changeDisplayOfScreens(e) {

        const screens = document.querySelectorAll("body > div")

        const screenToKeepVisible = e.target.dataset.activateScreen


        screens.forEach((e) => {
            if (e.id == screenToKeepVisible) {
                e.style.display = "block"
            }
            else {
                e.style.display = "none"
            }
        })
    }


    document.querySelectorAll(".screenChanger").forEach((e) => {
        e.addEventListener("click", changeDisplayOfScreens)
    })


    // here screen changing logic ends













    // main game ui logic



    document.querySelector("#menuForm").addEventListener("submit", (e) => {
        computer = null
        e.preventDefault()

        const data = new FormData(e.target);

        const gameMode = data.get("gameMode")


        if (gameMode == "two") {
            gameState = GameState("Player's 1", "Player's 2")
        } else {
            gameState = GameState("Player's 1", "Player's 2", true)
            computer = Computer()
        }



        updateInfoBox(gameState.getPlayers())
        updateGameUi(null)
    })

    function updateInfoBox({ player1, player2 }) {


        const player1NameContainer = document.querySelector("#player1Name")
        const player2NameContainer = document.querySelector("#player2Name")

        const player1MarkContainer = document.querySelector("#player1Mark")
        const player2MarkContainer = document.querySelector("#player2Mark")


        player1NameContainer.textContent = player1.name
        player1MarkContainer.textContent = player1.mark

        player2NameContainer.textContent = player2.name
        player2MarkContainer.textContent = player2.mark
    }

    function updateGameUi(e) {
        if (e) {
            const ele = e.target
            const isGameOver = gameState.placeMarker(ele.dataset.row, ele.dataset.column)
            if (isGameOver) {
                displayWinner(gameState.getWinner())
            }


        }

        const board = gameState.getBoard()
        updateBoard(board)
        const turnInfoContainer = document.querySelector(".turn")
        turnInfoContainer.innerHTML = `${gameState.getTurn().name} Turn`

        if (computer != null && gameState.isComputerTurn()) {
            const result = computer.getBestChoice(board,"O")
            const {row,column} = result.pos
            const isGameOver = gameState.placeMarker(row, column)
            if (isGameOver) {
                displayWinner(gameState.getWinner())
            }
            updateGameUi(null)
        }
    }

    const cells = document.querySelectorAll(".cell")

    function updateBoard(board) {
        cells.forEach((e) => e.textContent = board[e.dataset.row][e.dataset.column])
    }

    cells.forEach((e) => e.addEventListener("click", updateGameUi))




    function displayWinner(winner) {
        const dialogH2 = document.querySelector(".winner")
        if (winner == "Draw") {
            dialogH2.textContent = "It was a draw"
        }
        else {
            dialogH2.textContent = `${winner.name} won`
        }
        showDialog()
    }

    function showDialog() {
        const dialog = document.querySelector("dialog")
        dialog.showModal()
    }

    document.querySelectorAll(".diagonalBtn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const dialog = document.querySelector("dialog")
            dialog.close()

            if (e.target.dataset.replay) {
                document.querySelector("#play").click();
            }
        })
    })




    // here game ui logic ends







    // changing color of radio buttons of menu form on click logic

    const radios = document.querySelectorAll(".radio")
    radios.forEach((e) => {
        e.addEventListener("change", changeFocusLabelColor)
    })

    function changeFocusLabelColor() {
        radios.forEach((e) => {
            if (e.checked) {
                e.parentElement.style.backgroundColor = "#b1e7f9"
            }
            else {
                e.parentElement.style.backgroundColor = "#00000000"
            }
        })
    }

    // here radio button logic ends


    runClouds()
    changeFocusLabelColor()
}


UiManager()