console.log("ap initializing...")

// measure item height

class APComponent {
  selectors = {
    root: "[data-component-ap]",
    item: "[data-component-ap-item]",
    contentWrapper: "[data-component-ap-content-wrapper]",
    content: "[data-component-ap-content]",
  }

  constructor() {
    this.init()
  }

  init() {
    
  }
}

const trigger = document.querySelector("#trigger")
const contentWrapper = document.querySelector(
  "[data-component-ap-content-wrapper]"
)
let heighted = false

trigger.addEventListener("click", makeHeight)

function makeHeight() {
  if (heighted) {
    contentWrapper.style.height = "0px"
  } else {
    contentWrapper.style.height = `${contentWrapper.scrollHeight}px`
  }
  console.log(contentWrapper.scrollHeight)
  heighted = !heighted
}
