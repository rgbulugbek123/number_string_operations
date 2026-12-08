let arr = [1, 2, 3]

Array.prototype.myPush = function (n) {
    this[this.length] = n
    return this
}

arr.myPush(4)

console.log(arr)

/////////////myPop///////////////
let pop = [1, 3, 4, 5, 6]

Array.prototype.myPop = function () {
    if (this.length == 0) {
        return undefined
    }
    const lastItem = this[this.length - 1]
    this.length--
    return lastItem
}

let something = pop.myPop()
console.log(something)
console.log(pop)
/////////////myShift///////////////
Array.prototype.myShift = function () {
    const firstItem = this[0]
    if (this.length < 2) return firstItem
    for (let i = 1; i < this.length - 1; i++) {
        this[i - 1] = this[i]
    }
    this.length--
    return firstItem
}

let shift = [6, 2, 44, 6, 7]

let firstItem = shift.myShift()

console.log(firstItem, shift)
///////////myUnshift///////////////
Array.prototype.myUnshift = function (...arr) {
    for (let i = this.length - 1; i >= 0; i--) {
        this[i + arr.length] = this[i]
    }

    for (let i = 0; i < arr.length; i++) {
        this[i] = arr[i]
    }

    return this.length
}

let unshift = [1, 3, 4, 5, 6]
unshift.myUnshift(34, 56)
console.log(unshift)
///////////myPush///////////////
Array.prototype.myPush = function (...arr) {
    for (let i = 0; i < arr.length; i++) {
        this[this.length] = arr[i]
    }
    return this.length
}
let mypush = [1, 3, 4, 5, 6]

mypush.myPush(124, 234)

console.log(mypush)

///////////myConcat///////////////
Array.prototype.myReverse = function () {
    let current
    let n = this.length - 1
    for (let i = 0; i < this.length; i++) {
        if (i >= n) return
        current = this[i]
        this[i] = this[n]
        this[n] = current
        n--
    }
    return this.length
}
let myreverse = [1, 3, 4, 5, 6]

myreverse.myReverse()

console.log(myreverse)
