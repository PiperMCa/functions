

// Basic funtion that gets text of p tag
function getText() {
    return document.querySelector("p").textContent
}

// "a" and "getText" are both functions
const a = getText
// invoke a and print to console
console.log(a())


// Function parameters (no const or let needed)
function print(message, element) {
    const e = element || document.querySelector("p")
    e.textContent = message || "Hello there!"
}

print()
print("Hello there!")
print("Cookies", document.querySelector("h1"))
// document.querySelector("p").textContent = "Hello there!"

//setTimeout(print, 3000)



function displaySum(n1, n2, callback) {
    const sum = n1 + n2
    if (callback) callback(sum)
}

displaySum(4, 5, (val) => {
    document.querySelector("h1").textContent = val
}) 

const button = document.querySelector("button")
//button.addEventListener("click", () => print("clicked!"))
//button.addEventListener("click", () => console.log("button clicked"))
button.addEventListener("click", (event) => {
    console.log(event)
})

const printName = (name) => console.log(`Your name is ${name}.`)

const addThreeNumbers = (n1, n2, n3) => n1 + n2 + n3

setTimeout( () => addThreeNumbers(1, 2, 3), 4000)


const alertName = event => alert(event.target.textContent)

const nameButtons = [...document.querySelectorAll('div > button') ]
nameButtons.forEach(b => b.addEventListener('click', alertName))

// Exercise
const changeButton = document.querySelector("section button")
const p = document.querySelector("section p")

changeButton.addEventListener("click", () => {
    if (p.textContent === "Hello")
    p.textContent = p.textContent === "Hello" ? "Piper" : "Hello"
})


