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


// Quadrado,A=L^2,L é o lado do quadrado.
function Quadrado() {
    let L = parseInt(document.getElementById('9').value);
    console.log(L);
    let area = L * L;
    console.log(area);
    document.getElementById('resultado1').innerText = area;
}

// Retângulo,A=b⋅h,b é a base e h é a altura.
function Retangulo() {
    let b = parseInt(document.getElementById('11').value);
    let h = parseInt(document.getElementById('12').value);
    console.log(b, h);
    let area = b * h;
    console.log(area);
    document.getElementById('resultado2').innerText = area;
}

// Triângulo,A=2b⋅h​,b é a base e h é a altura perpendicular.
function Triangulo() {
    let b = parseInt(document.getElementById('13').value);
    let h = parseInt(document.getElementById('14').value);
    console.log(b, h);
    let area = (b * h) / 2;
    console.log(area);
    document.getElementById('resultado3').innerText = area;
}

// Trapézio,A=2(B+b)⋅h​,B é a base maior e b é a base menor.
function Trapezio() {
    let B = parseInt(document.getElementById('15').value);
    let b = parseInt(document.getElementById('16').value);
    let h = parseInt(document.getElementById('17').value);
    console.log(B, b, h);
    let area = ((B + b) * h) / 2;
    console.log(area);
    document.getElementById('resultado4').innerText = area;
}

// Losango,A=2D⋅d​,D é a diagonal maior e d é a diagonal menor.
function Losango() {
    let D = parseInt(document.getElementById('18').value);
    let d = parseInt(document.getElementById('19').value);
    console.log(D, d);
    let area = (D * d) / 2;
    console.log(area);
    document.getElementById('resultado5').innerText = area;
}

// Círculo,A=π⋅r2,r é o raio (distância do centro à borda).
function Circulo() {
    let r = parseInt(document.getElementById('20').value);
    console.log(r);
    let area = Math.PI * r * r;
    console.log(area);
    document.getElementById('resultado6').innerText = area;
}

// Setor Circular (Fatia de pizza),A=360α⋅π⋅r2​,α é o ângulo do setor em graus e r é o raio.
function SetorCircular() {
    let alpha = parseInt(document.getElementById('21').value);
    let r = parseInt(document.getElementById('22').value);
    console.log(alpha, r);
    let area = (alpha / 360) * Math.PI * r * r;
    console.log(area);
    document.getElementById('resultado7').innerText = area;
}

// Coroa Circular,A=π⋅(R2−r2),R é o raio maior e r é o raio menor interno.
function CoroaCircular() {
    let R = parseInt(document.getElementById('23').value);
    let r = parseInt(document.getElementById('24').value);
    console.log(R, r);
    let area = Math.PI * (R * R - r * r);
    console.log(area);
    document.getElementById('resultado8').innerText = area;
}

// Elipse,A=π⋅a⋅b,a é o semieixo maior e b é o semieixo menor.
function Elipse() {
    let a = parseInt(document.getElementById('25').value);
    let b = parseInt(document.getElementById('26').value);
    console.log(a, b);
    let area = Math.PI * a * b;
    console.log(area);
    document.getElementById('resultado9').innerText = area;
}

// Paralelogramo,A=b⋅h,b é a base e h é a altura perpendicular.
function Paralelogramo() {
    let b = parseInt(document.getElementById('27').value);
    let h = parseInt(document.getElementById('28').value);
    console.log(b, h);
    let area = b * h;
    console.log(area);
    document.getElementById('resultado10').innerText = area;
}

// Polígono Regular (Geral),A=p⋅a,p é o semiperímetro e a é o apótema.
function PoligonoRegular() {
    let p = parseInt(document.getElementById('29').value);
    let a = parseInt(document.getElementById('30').value);
    console.log(p, a);
    let area = p * a;
    console.log(area);
    document.getElementById('resultado11').innerText = area;
}