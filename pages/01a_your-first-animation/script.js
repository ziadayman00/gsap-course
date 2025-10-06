gsap.to('.card', {
  opacity: 1,
  scale: 1,
  duration: 5,
  onComplete: () => {
    gsap.to('.card', {
      y: -20,
      repeat: -1t,
      yoyo: true,
      duration: 0.5
    })
  }
})