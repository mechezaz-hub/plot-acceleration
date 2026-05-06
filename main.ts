basic.forever(function on_forever() {
    led.plotBarGraph(input.acceleration(Dimension.X), 1000, true)
})
