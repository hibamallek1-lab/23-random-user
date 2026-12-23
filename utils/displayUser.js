import getElement from './getElement.js'

const userImage = getElement('.user-img')
const title = getElement('.user-title')
const value = getElement('.user-value')
const btns = [...document.querySelectorAll('.icon')]

let currentPerson = null

const displayUser = (person) => {
  currentPerson = person
  userImage.src = person.image
  title.textContent = 'my name is'
  value.textContent = person.name
  btns.forEach((btn) => btn.classList.remove('active'))
  btns[0].classList.add('active')
}

btns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!currentPerson) return
    const label = btn.dataset.value
    btns.forEach((item) => item.classList.remove('active'))
    btn.classList.add('active')
    title.textContent = `my ${label} is`
    value.textContent = currentPerson[label]
  })
})

export default displayUser
