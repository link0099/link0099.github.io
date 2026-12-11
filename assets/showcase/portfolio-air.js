(() => {
  const stars = document.getElementById('stars')
  if (!stars) return
  const specks = [[8,26,2],[13,48,2],[17,15,1],[27,8,2],[35,19,1],[59,5,2],[70,15,1],[76,10,2],[83,17,2],[88,8,1],[92,24,2],[96,15,1],[86,33,1],[94,43,1],[80,4,1],[91,55,1],[9,63,1],[5,42,1]]
  stars.append(...specks.map(([x,y,size],i) => {
    const point = document.createElement('i')
    point.style.cssText = `--x:${x}%;--y:${y}%;--s:${size}px;--delay:-${i%7}s`
    return point
  }))
})()
