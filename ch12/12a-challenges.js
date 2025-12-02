//12a Create a variable called 'add' and save a function inside. This function will print 2+3. Run the function twice
/*
const add = function() {
    console.log(2+3);
}

add();
add(); */

//12b Create a function runTwice(fun) that takes. afunction ( as a parameter) and runs it twice.
/*
const runTwice = function(fun){
    fun();
    fun();
}; 


runTwice(function() {
    console.log('12b');
})

runTwice(add);*/

//12c create a button (html) that once it's clicked it changes from start to finished! after 1 second.
//We've added line 29 for the exercise 12d: modify the button so that when we click it, the text immediately changes to 'Loading...', and then after 1 second, it changes to 'Finished!'
const startButton = document.querySelector(".start");
startButton.addEventListener("click", function (e) {
  startButton.innerHTML = "Loading...";
  setTimeout(() => (startButton.innerHTML = "Finished!"), 1000);
});

//12e create a button add to cart that once we click it, it displays 'Added' but, after 2 seconds, this text is removed.
// improvement: wait 1 to 1.5 seconds, anda then click the button again, notice that the second time, the message disappears very quickly (because the first setTimeout is still running and will make the message disappear very soon)
// * Modify the code so when we click the button, it "refreshes" the 2 second wait time (waits for 2 seconds again and removes message)
// * Hint: You can cancel the previous setTimeOut using clearTimeout()
const add2cart = document.querySelector(".tocart");
let timeOut;
add2cart.addEventListener("click", function (e) {
  // Clear existent timeout in case it exists.
  if (timeOut) {
    clearTimeout(timeOut);
  }

  document.querySelector(".textcart").innerHTML = "Added";
  timeOut = setTimeout(() => {
    document.querySelector(".textcart").innerHTML = "";
  }, 2000);
});

//12g. Imagine we're creating a messagin app. Use setInterval() and document.title to create the feature on the right (the title changes every 1 second).
//12h. instead of displaying "(2) New messages"every time, save the number of messages in a variable: let messages = 2;
// - Use the number in the variable to determine what title to display.
// - Create 2 buttons 'add'/ 'remove' that increase / decrease the 'messages'variable by 1.
const title = document.querySelector("title");
const originalTitle = title.innerHTML;
let showingNotification = false;
let messages = 0;
let mesInterval = setInterval(() => {
  if (showingNotification) {
    title.innerHTML = originalTitle;
  } else {
    title.innerHTML = `(${messages}) New Messages`;
  }

  if (messages === 0) {
    showingNotification = false;
  } else {
  }
  showingNotification = !showingNotification;
}, 1000);

const add = document.querySelector(".mes-add");
const remove = document.querySelector(".mes-rem");

// add.addEventListener("click", function (e){
//     messages += 1;
// });

// remove.addEventListener("click", function (e){
//     messages -= 1;
// });

// I'm in love with this way of coding. I'll take in consideration for further developments.
// ['.mes-add', '.mes-rem'].forEach((sel, i) =>
//     document.querySelector(sel).addEventListener('click', () => messages += i ? -1 : 1)
// );

[".mes-add", ".mes-rem"].forEach((sel, i) =>
  document.querySelector(sel).addEventListener("click", () => {
    // i === 1 means remove button
    if (i === 1 && messages > 0) messages--;
    else if (i === 0) messages++;
  })
);
