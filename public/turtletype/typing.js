const words = "the quick brown fox jumps over the lazy dog a i to of in is it on at we and the for not you are was but his her all one can out up so if do go me with have this that from they will what when where there their about which would could should people other first these because different important something everything another between without example language learning practice programming experience".split(' ');
const wordsCount = words.length;

const timeSelect = document.getElementById("timeSelect");
// Declare gameTime with 'let' so it can be reassigned
let gameTime = parseInt(timeSelect.value) *  1000; // 30s or 30000 ms
// Listen for when the user selects a different time
timeSelect.addEventListener('change', () => {
    // 1. Update the global gameTime variable
    gameTime = parseInt(timeSelect.value) * 1000;
    localStorage.setItem("time", timeSelect.value);
    // 2. Immediately start a new game with the new time
    newGame();
});

window.addEventListener("DOMContentLoaded", function(){
    const savedTime = localStorage.getItem("time");
    if(savedTime != null){
        timeSelect.value = savedTime;
        gameTime = parseInt(savedTime) *  1000;
        newGame();
    }
});
// window = global object, timer and gameStart = variable names
window.timer = null;
window.gameStart = null;

// Number(null) is 0, so check for "nothing saved yet" first
function savedNumber(key){
    const saved = localStorage.getItem(key);
    return saved === null ? null : Number(saved);
}

let bestWPM;
let worstWPM;
let prevWPM;

window.addEventListener("DOMContentLoaded", function(){
    bestWPM = savedNumber("savedBest");
    worstWPM = savedNumber("savedWorst");
    prevWPM = savedNumber("savedPrev");

    if(isNaN(bestWPM)) bestWPM = null;
    if(isNaN(worstWPM)) worstWPM = null;
    if(isNaN(prevWPM)) prevWPM = null;
});

//adds class (name) to element (el)
function addClass(el, name){
    // checks if element exists and is an HTML element
    if (el && el.classList) {
        // classList is like a "class" that provides methods to modify a elements class
        el.classList.add(name);
    }
}
function removeClass(el, name){
    // checks if element exists and is an HTML element
    if (el && el.classList) {
        // classList is like a "class" that provides methods to modify a elements class
        el.classList.remove(name);
    }
    
}

//returns a random word from the array of words
function randomWord(){
    const randomIndex = Math.ceil(Math.random() * wordsCount);
    return words[randomIndex - 1];
}

// returns a word split into letters in html format
function formatWord(word){
    // word.split('') - splits each word into letter ['c','a','t']
    //.join - c</span><span class="letter">a</span><span class="letter">t
    // all of it together <div class="word"><span class="letter">, c</span><span class="letter">a</span><span class="letter">t, </span></div>
    return `<div class="word"><span class="letter">${word.split('').join('</span><span class="letter">')}</span></div>`;
}

function accuracy(){
    const incorrectLetters = document.querySelectorAll('.letter.incorrect').length;
    const correctLetters = document.querySelectorAll('.letter.correct').length;

    const totalLetters = incorrectLetters + correctLetters;

    if(totalLetters === 0) return 0;

    return Math.round((correctLetters/(totalLetters)) * 100);
}

function getNetWPM(rawWPM, accuracy){
    return Math.max(0, Math.round(rawWPM * (accuracy / 100.0)));
}

// calculate the words per min
function getRawWPM(){
    // 1. Count every letter marked 'correct'
    const correctLetters = document.querySelectorAll('.letter.correct').length;

    // 2. Count spaces (Every word before the current one counts as a successful space)
    const allWords = [...document.querySelectorAll('.word')];
    const currWord = document.querySelector('.word.current');
    const spaceCount = allWords.indexOf(currWord);
    
    // 3. Standardize: (Correct Chars + Spaces) / 5
    const totalChars = correctLetters + spaceCount;
    
    // 4. Time Calculation
    // Ensure we don't divide by zero if gameTime is missing
    const timeInMinutes = (gameTime / 1000) / 60;
    
    // if time runs out go to zero not negative
    if (timeInMinutes <= 0) return 0;

    // 1 "Word" is standardized as 5 characters.
    const wpm = (totalChars / 5) / timeInMinutes;
    
    return Math.round(wpm);
}

// starts a new game
function newGame(){
    // stop the old timer, or it keeps running into the new game
    clearInterval(window.timer);

    // resets the words to be typed to none
    // resets the position of words
    const wordsElement = document.getElementById('words');
    wordsElement.style.marginTop = '0px';
    wordsElement.innerHTML = '';

    // loads in 200 random words to be typed
    const wordsContainer = document.getElementById('words');
    
    for(let i = 0; i < 200; i++){
        // pick again if this word is the same as the last one
        let word = randomWord();
        while (word === wordsContainer.lastElementChild?.textContent) word = randomWord();
        wordsContainer.insertAdjacentHTML('beforeend', formatWord(word));
    }

    // set first word and letter to current
    addClass(document.querySelector('.word'), 'current');
    addClass(document.querySelector('.letter'), 'current');

    // remove over class from gave
    removeClass(document.getElementById('game'), 'over');
    removeClass(document.getElementById('stats'), 'over');


    // reset timer
    document.getElementById('info').innerHTML = (gameTime / 1000) + '';
    window.timer = null;
    window.gameStart = null;

    // 2. WAIT for the browser to render the new HTML before moving the cursor
    window.requestAnimationFrame(() => {
        moveCursor();
    });

}

// moves cursor with each typed letter
function moveCursor(){
    // grabs info for the correct location the cursor should be at
    const nextWord = document.querySelector('.word.current');
    const nextLetter = document.querySelector('.letter.current');
    const cursor = document.getElementById('cursor');

    // sets the style based on the next avalible letter
    cursor.style.top = (nextLetter || nextWord).getBoundingClientRect().top + 2 +'px';
    // if there is a next letter move to the left of it, if not move to the right of the current word
    cursor.style.left = (nextLetter || nextWord).getBoundingClientRect()[nextLetter ? 'left' : 'right'] +'px';
}

// end the game
function gameOver(){
    // clear timer
    clearInterval(window.timer);
    // set the timer to the wpm by calling getWPM function
    const rawWPM = getRawWPM();
    const netWPM = getNetWPM(rawWPM, accuracy());
    const lastWPM = prevWPM; // remember it before storeWPM replaces it
    storeWPM(netWPM);
    displayStats(netWPM, accuracy(), lastWPM);

    document.getElementById('info').innerHTML = `Raw WPM: ${rawWPM}`;
    // add the class over to the game
    addClass(document.getElementById('stats'), 'over');
    addClass(document.getElementById('game'), 'over');
}

// registers each key pressed
document.getElementById('game').addEventListener('keydown', ev => {
    const key = ev.key;

    const currWord = document.querySelector('.word.current');
    const currLetter = document.querySelector('.letter.current');
    // if the next letter is a letter store that letter, if not it is a space
    const expected = currLetter?.innerHTML || ' ';

    const isLetter = key.length === 1 && key !== ' ';
    const isSpace = key === ' ';
    if(isSpace) ev.preventDefault(); // space would scroll the page
    const isBackspace = key === 'Backspace';
    const isFirstLetter = currLetter === currWord.firstChild;

    // if the game is over then leave and do not do anything further
    if(document.querySelector('#game.over')){
        return;
    }

    // If: the timer has not started and the key pressed is a letter or space
    if(!window.timer && (isLetter || isSpace)){
        // Define the update function
        const updateTimer = () => {
            // If: the game has yet to start, start it
            if(!window.gameStart){
                window.gameStart = Date.now();
            }
            const msPassed = Date.now() - window.gameStart;
            const sLeft = Math.round((gameTime - msPassed) / 1000);

            // If: there is no time left, run gameOver() and leave
            if(sLeft <= 0){
                gameOver();
                return;
            } else {
                // update the timer on the screen
                document.getElementById('info').innerHTML = sLeft + '';
            }
        };

        // Run once immediately so it doesn't feel laggy
        updateTimer();
        // Start the repeat
        window.timer = setInterval(updateTimer, 1000);
    }

    //If: the letter is a letter
    if(isLetter){
        // If: there is a next letter
        if(currLetter){
            // check if the user input matches the expected
            const isCorrect = key === expected;
            addClass(currLetter, isCorrect ? 'correct' : 'incorrect');

            // update what is the next letter
            removeClass(currLetter, 'current');
            if(currLetter.nextSibling){
                addClass(currLetter.nextSibling, 'current');
            }
        // the user typed extra letters after the word
        }else{
            // A <span> is a generic inline container for phrasing content
            const incorrectExtra = document.createElement('span');
            incorrectExtra.innerHTML = key;
            incorrectExtra.className = 'letter incorrect extra'; //add style
            currWord.appendChild(incorrectExtra);
        }
    }

    // If: the user typed a space
    if(isSpace){
        // If: the expected letter was not a space, must skip whole word
        if(expected !== ' '){
            // grab all the letters of the word that are not typed correct
            const lettersToInvalidate = [...document.querySelectorAll('.word.current .letter:not(.correct)')];

            // add the class incorrect to each of these letters
            lettersToInvalidate.forEach(letter =>{
                addClass(letter, 'incorrect');
            });
        }
        // change the current status
        removeClass(currWord, 'current');
        addClass(currWord.nextSibling, 'current');
        
        if(currLetter){
            removeClass(currLetter, 'current');
        }
        addClass(currWord.nextSibling.firstChild, 'current');
    }

    // If: the user clicks backspace
    if (isBackspace) {
        const extraLetter = currWord.querySelector('.letter.extra:last-child');

        // 1. If there is an extra letter, remove ONLY it and stop
        if (extraLetter) {
            extraLetter.remove();
            moveCursor();
            return; // Exit the function here
        }

        // 2. If no extra letter, handle standard backspace within a word
        if (currLetter && !isFirstLetter) {
            removeClass(currLetter, 'current');
            const prev = currLetter.previousSibling;
            addClass(prev, 'current');
            removeClass(prev, 'correct');
            removeClass(prev, 'incorrect');
            
        }
        
        // 3. Handle jumping back to the previous word
        else if (currLetter && isFirstLetter) {
            const prevWord = currWord.previousSibling;
            if (prevWord) {
                removeClass(currWord, 'current');
                addClass(prevWord, 'current');
                removeClass(currLetter, 'current');
                addClass(prevWord.lastChild, 'current');

                removeClass(prevWord.lastChild, 'correct');
                removeClass(prevWord.lastChild, 'incorrect');
                
            }
        }

        // 4. Handle backspace when the cursor is at the very end of a word
        else if (!currLetter) {
            addClass(currWord.lastChild, 'current');

            removeClass(currWord.lastChild, 'correct');
            removeClass(currWord.lastChild, 'incorrect');
        }

        moveCursor();
        return; // Exit backspace logic
    }

    //move lines once the current word reaches the third line of the game box
    const activeWord = document.querySelector('.word.current');
    const gameTop = document.getElementById('game').getBoundingClientRect().top;
    if(activeWord.getBoundingClientRect().top - gameTop > 60){
        const words = document.getElementById('words');
        const margin = parseInt(words.style.marginTop || '0px');

        words.style.marginTop = (margin - 35) + 'px';
    }

    //move cursor
    moveCursor();

});

// reset game when newGame button is clicked
document.getElementById('newGame').addEventListener('click', () => {
    clearInterval(window.timer);
    newGame();
});

newGame();

function storeWPM(currWPM){
    prevWPM = currWPM;
    localStorage.setItem("savedPrev", prevWPM);

    if( bestWPM === null || currWPM > bestWPM){
        bestWPM = currWPM;
        localStorage.setItem("savedBest", bestWPM);
    }

    if( worstWPM === null || (currWPM < worstWPM )){
        worstWPM = currWPM;
        localStorage.setItem("savedWorst", worstWPM);
    }
}

function displayStats(currWPM, accuracy, lastWPM){
    document.getElementById('currWPM').innerHTML = `Current WPM: ${currWPM}`;
    document.getElementById('prevWPM').innerHTML = `Previous WPM: ${lastWPM ?? "-"}`;
    document.getElementById('bestWPM').innerHTML = `Best WPM: ${bestWPM ?? "-"}`;
    document.getElementById('worstWPM').innerHTML = `Worst WPM: ${worstWPM ?? "-"}`;
    document.getElementById('accuracy').innerHTML = `Accuracy: ${accuracy} %`;
}

document.getElementById('reset').addEventListener('click', () => {
    localStorage.removeItem("savedPrev");
    localStorage.removeItem("savedBest");
    localStorage.removeItem("savedWorst");

    bestWPM = null;
    worstWPM = null;
    prevWPM = null;

    displayStats("-", "-");
});