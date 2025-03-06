export default function dispatchEventStorage() {
  const signSetItem = localStorage.setItem
  localStorage.setItem = function (key, value) {
    let setEvent = new Event('setItemEvent')
    setEvent.key = key
    setEvent.newValue = value
    window.dispatchEvent(setEvent)
    signSetItem.apply(this,arguments);
  }
}