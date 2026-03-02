function somar(){
    let num 
    let num1
    num = parseInt(document.getElementById('1').value)
    num1 = parseInt(document.getElementById('2').value)
    console.log(num)
    console.log(num1)
    document.getElementById('resultado').innerText = num+num1
    console.log(num+num1)
}

function subtrair(){
    let x
    let y
    x = parseInt(document.getElementById('3').value)
    y = parseInt(document.getElementById('4').value)
    console.log(x)
    console.log(y)
    document.getElementById('result').innerText = x-y
    console.log(x-y)
}

function multiplicar(){
    let a
    let b
    a = parseInt(document.getElementById('5').value)
    b = parseInt(document.getElementById('6').value)
    console.log(a)
    console.log(b)
    document.getElementById('total').innerText = a*b
    console.log(x*y)
}

function triangulo(){
    let base
    let altura
    base = parseInt(document.getElementById('7').value)
    altura = parseInt(document.getElementById('8').value)
    console.log(base)
    console.log(altura)
    document.getElementById('total1').innerText = base*altura/2
    console.log(base*altura/2)
}