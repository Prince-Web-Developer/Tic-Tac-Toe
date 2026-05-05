const GameState = function () {
    const gameBoard = GameBoard();
    const player1 = Player("Player1", "X");
    const player2 = Player("Player2", "O");
    let draw = false
    let turn = player1.mark;
    let lastPosition = null

    function placeMarker(row,column) {
        const postion = {row:row,column:column}
        const isMarkedPlaced = gameBoard.updateBoard(postion, turn)
        if (isMarkedPlaced) {
            lastPosition = postion
            if(checkIfGameEnds()){
                return true
            }
            changeTurn()
            return false
        }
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
        if (turn == player1.mark) {
            return "Player 1 Turn"
        }
        return "Player 2 Turn"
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
        const firstDiagonalCheck = board.every((e, index) => {
            return board[index][index] == turn
        })
        const secondDiagonalCheck = board.every((e, index) => {
            return board[index][length - index] == turn
        })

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
            return 0
        }
        return turn == "X" ? 1 : 2
    }


    return {
        getTurn,
        placeMarker,
        reset,
        getWinner
    }
}()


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

    function getGameBoard() {
        return gameBoard
    }

    return {
        updateBoard,
        resetBoard,
        getGameBoard
    }
}

function Player(name, mark) {
    return { name, mark }
}
