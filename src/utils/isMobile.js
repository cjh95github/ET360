const isMobile = () => {
  const userAgent = navigator.userAgent.toLowerCase()
  return /iphone|ipod|android|blackberry|windows phone|symbian|mobile/i.test(userAgent)
}

export default isMobile
