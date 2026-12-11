controller.B.onEvent(ControllerButtonEvent.Repeated, function () {
    歩く速さ = 2
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (ジャンプ中 == 0) {
        ジャンプ中 = 1
        mySprite.vy += -80
    }
})
controller.right.onEvent(ControllerButtonEvent.Repeated, function () {
    mySprite.x += 歩く速さ
})
controller.B.onEvent(ControllerButtonEvent.Released, function () {
    歩く速さ = 1
})
controller.left.onEvent(ControllerButtonEvent.Repeated, function () {
    mySprite.x += -1 * 歩く速さ
})
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    if (sprite.isHittingTile(CollisionDirection.Bottom)) {
        ジャンプ中 = 0
    }
})
let 歩く速さ = 0
let ジャンプ中 = 0
let mySprite: Sprite = null
scene.setBackgroundColor(1)
tiles.setCurrentTilemap(tilemap`レベル1`)
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . f f f f f f . . . . 
    . . . . f f e e e e f 2 f . . . 
    . . . f f e e e e f 2 2 2 f . . 
    . . . f e e e f f e e e e f . . 
    . . . f f f f e e 2 2 2 2 e f . 
    . . . f e 2 2 2 f f f f e 2 f . 
    . . f f f f f f f e e e f f f . 
    . . f f e 4 4 e b f 4 4 e e f . 
    . . f e e 4 d 4 1 f d d e f . . 
    . . . f e e e e e d d d f . . . 
    . . . . . f 4 d d e 4 e f . . . 
    . . . . . f e d d e 2 2 f . . . 
    . . . . f f f e e f 5 5 f f . . 
    . . . . f f f f f f f f f f . . 
    . . . . . f f . . . f f f . . . 
    `, SpriteKind.Player)
mySprite.ay = 100
ジャンプ中 = 0
歩く速さ = 1
forever(function () {
    if (mySprite.tileKindAt(TileDirection.Center, sprites.dungeon.hazardWater)) {
        mySprite.startEffect(effects.spray)
    } else {
        effects.clearParticles(mySprite)
    }
})
