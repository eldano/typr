const code = 'defmodule MyModule do\n  def my_func(); do: 23\nend' // Try edit me

// Update header text
var section = document.querySelector('code')

const arr = code.split("");

console.log(arr)

let word = ""
let idx = 0
const charInterval = 50
const spaceInterval = 220

function printNextChar() {
  const char = code[idx]
  word += char
  idx++
  section.innerHTML = word
  hljs.highlightAll()
  if (idx !== code.length) {
    const interval = [" ", "\n"].includes(char) ? spaceInterval : charInterval
    setTimeout(() => printNextChar(), interval)
  }
}

printNextChar()
