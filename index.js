function GameState(player1Name, player2Name) {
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
        if (checkIfGameEnds()) return true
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
        return turn == player1.mark ? player1.name : player2.name
    }

    function checkIfGameEnds() {

        if (lastPosition == null) {
            return false
        }

        const row = lastPosition.row
        const column = lastPosition.column

        const board = gameBoard.getGameBoard()
        const length = board[row].length - 1



        const rowcheck = board.every((e) => e[column] == turn)
        const columncheck = board[row].every((e) => e == turn)
        const firstDiagonalCheck = board.every((e, index) => board[index][index] == turn)
        const secondDiagonalCheck = board.every((e, index) => board[index][length - index] == turn)

        if (rowcheck || columncheck || firstDiagonalCheck || secondDiagonalCheck) {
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
        return turn == player1.mark ? player1.name : player2.name
    }


    return {
        getTurn,
        placeMarker,
        reset,
        getWinner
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



function UiManager() {

    function runClouds() {
        // setting clouds speed to 50 px per sec so speed will be consist on all devices

        const cloudContainer = document.querySelector(".clouds")
        const widthOfContainer = cloudContainer.offsetWidth 

        const clouds = document.querySelectorAll("img")

        clouds.forEach((e) => {
            e.style.animationDuration = `${widthOfContainer / 50}s`
        })

    }

    function changeDisplayOfScreens(e){

        const gameManager = null

        const screens = document.querySelectorAll("body > div")

        const screenToKeepVisible = e.target.dataset.activateScreen


        screens.forEach((e) => {
            if (e.id == screenToKeepVisible){
                e.style.display = "block"
            }
            else{
                e.style.display = "none"
            }
        })
    }


    document.querySelectorAll(".screenChanger").forEach((e) => {
        e.addEventListener("click",changeDisplayOfScreens)
    })
    runClouds()

    document.querySelector("#menuForm").addEventListener("submit",(e) => {
        e.preventDefault()

        const data = new FormData(e.target);

        const gameMode = data.get("gameMode")

        console.log(gameMode);
    })

    const labels = document.querySelectorAll(".label")
    labels.forEach((label) => {
        label.addEventListener("click",changeFocusLabelColor)
    })

    function changeFocusLabelColor(e){
        const labelDataSetValue = e.target.dataset.label
        labels.forEach((label) => {
            if (labelDataSetValue == label.dataset.label){
                label.style.backgroundColor = "#b1e7f9"
            }
            else{
                label.style.backgroundColor = "#00000000"
            }
        })
    }
}


UiManager()