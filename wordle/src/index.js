const dictionary = ['earth', 'plane', 'crane', 'audio', 'house']

const state = {
    secret: dictionary[Math.floor(Math.random() * dictionary.length)],
    grid: Array(6)
        .fill()
        .map(() => Array(5).fill('')),
    currentRow: 0,
    currentCol: 0,
};

function updateGrid(){
    for (let i = 0; i < state.grid.length; i++){
        for (let j = 0; j < state.grid[i].length; j++){
            const box = document.getElementById(`box${i}${j}`);
            box.textContent = state.grid[i][j];
        }
    }
}


function drawBox(container, row, col, letter = '') {

    const box = document.createElement('div');

    box.className = 'box';
    box.id = `box${row}${col}`;
    box.textContent = letter;

    container.appendChild(box);
    return box;
}

function drawGrid(container){

    const grid = document.createElement('div');
    grid.className = 'grid';

    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 5; j++){
            drawBox(grid, i, j);
        }
    }

    container.appendChild(grid);
}

function registerKeyEvent(){
    document.body.onkeydown = (e) => {
        
        const key = e.key;

        //if the key pressed is the enter key...
        if (key === 'Enter'){

            //check if there 5 letter inputed
            if (state.currentCol === 5){

                const word = getCurrentWord();

                //check if the word is valid
                if (isWordValid(word)){

                    //if it is - show the correct and incorrect letters
                    revealWord(word);
                    state.currentRow++;
                    state.currentCol = 0;

                } else { alert('Not a valid word.') };
            }
        }

        //if backspace is pressed, remove the letter 
        if (key === 'Backspace'){
            removeLetter();
        }

        //if any letter key is pressed, add the letter
        if (isLetter(key)){
            addLetter(key);
        }

        updateGrid();
    };
}

function getCurrentWord(){
    return state.grid[state.currentRow].reduce((prev,curr) => prev + curr);
}

function isWordValid(word){
    //this function require the use of the dictionary 
    return dictionary.includes(word);
}

function revealWord(guess){
    const row = state.currentRow;

    for (let i = 0; i < 5; i++){
        const box = document.getElementById(`box${row}${i}`);
        const letter = box.textContent;

        if (letter === state.secret[i]){
            box.classList.add('right');
        } else if (state.secret.includes(letter)) {
            box.classList.add('wrong');
        } else {
            box.classList.add('empty');
        }
    }

    const isWinner = state.secret === guess;
    const isLoser = state.currentRow === 5;

    if (isWinner) {
        alert('Correct!')
    } else if (isLoser){
        alert(`Nice Try... The word was: ${state.secret}`)
    }

}

function isLetter(key){
    //check that its one charac and matches an a-z key
    return key.length === 1 && key.match(/[a-z]/i);
}

function addLetter(letter){
    if (state.currentCol === 5) return;

    state.grid[state.currentRow][state.currentCol] = letter;
    state.currentCol++;
}

function removeLetter(){

    if (state.currentCol === 0) return;
    state.grid[state.currentRow][state.currentCol - 1] = '';
    state.currentCol--;

}

function startup() {

    const game = document.getElementById('game');
    drawGrid(game);

    registerKeyEvent();

    console.log(state.secret);
}

startup();