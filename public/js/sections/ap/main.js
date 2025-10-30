console.log("ap initializing...")

// measure item height

const rootSelector = "[data-component-ap]"

class APComponent {
  selectors = {
    root: rootSelector,
    item: "[data-component-ap-item]",
    contentWrapper: "[data-component-ap-content-wrapper]",
    content: "[data-component-ap-content]",
  }

  constructor(rootElement, turnOffCollection) {
    this.init(rootElement)
    this.turnOffCollection = turnOffCollection
    this.state = {
      opened: false,
    }
  }

  init(rootElement) {
    this.root = rootElement
    this.item = this.root.querySelector(this.selectors.item)
    this.contentWrapper = this.root.querySelector(this.selectors.contentWrapper)
    this.content = this.root.querySelector(this.selectors.content)

    this.contentWrapperHeight = 0

    this.bindEvents(this)

    this.initialEventsFlash()
  }

  onResize(ths) {
    const wrapperHeight = `${ths.contentWrapper.scrollHeight}px`
    const itemHeight = `${ths.item.scrollHeight + 8}px`
    ths.root.style.setProperty("--ap-content-wrapper-height", wrapperHeight)
    ths.root.style.setProperty("--ap-item-height", itemHeight)
  }

  onClickItem(event, ths) {
    if (ths.state.opened) {
      return ths.turnOffCollection()
    }

    ths.turnOffCollection()
    ths.root.classList.toggle("active")
    ths.state.opened = true
  }

  bindEvents() {
    const ths = this
    window.addEventListener("resize", () => this.onResize(this))
    this.item.addEventListener("click", (event) => {
      this.onClickItem(event, this)
    })
    window.addEventListener("keydown", (event) => {
      if (event.code === "Escape") {
        this.turnOffActive(this)
      }
    })

    document.addEventListener("click", function (event) {
      const isInsideApComponent = event.target.closest(ths.selectors.root)
      if (!isInsideApComponent) {
        ths.turnOffCollection()
      }
    })
  }

  turnOffActive(ths) {
    ths.root.classList.remove("active")
    ths.state.opened = false
  }

  turnOffCollection() {}

  initialEventsFlash() {
    this.onResize(this)
  }
}

const trigger = document.querySelector("#trigger")
trigger.addEventListener("click", makeHeight)

function makeHeight() {}

export default class APComponentCollection {
  constructor() {
    this.instances = []

    this.init()
  }

  init() {
    document.querySelectorAll(rootSelector).forEach((element) => {
      this.instances.push(
        new APComponent(element, () => this.turnOffCollection(this))
      )
    })
  }

  bindEvents() {}

  turnOffCollection(ths) {
    ths.instances.forEach((instance) => {
      instance.turnOffActive(instance)
    })
  }
}
