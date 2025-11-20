let distince = 0
basic.forever(function () {
    basic.showIcon(IconNames.SmallDiamond)
    rekabit.setServoPosition(ServoChannel.S1, 180)
    rekabit.setAllRgbPixelsColor(0x007fff)
    distince = sonar.ping(
    DigitalPin.P0,
    DigitalPin.P1,
    PingUnit.Centimeters
    )
    if (distince <= 10) {
        rekabit.setAllRgbPixelsColor(0xff0000)
        basic.showLeds(`
            . . # . .
            . . # . .
            # # # # #
            . # # # .
            . . # . .
            `)
        rekabit.setServoPosition(ServoChannel.S1, 50)
        basic.pause(100)
        rekabit.setServoPosition(ServoChannel.S1, 180)
        rekabit.clearAllRgbPixels()
        basic.pause(200)
    }
})
