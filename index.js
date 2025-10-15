function task1(){
    let a = prompt("Введите число что посчитать сумму:")
    let i = 0
    let sum = 0

    while(i<=a){
        sum += i
        i++
    }
    alert(`сумма чисел до ${a} = ${sum}`)
   
}

function task2(){
    let k = 0
    let a = prompt("Введите число:")
    for(i = 1; i <= a; i++){
        if(i % 2 === 0){
           k ++
        }
    
    } 
    alert(`Кол-во четных чисел от 1 до ${a}: ${k}`)
}

function task3(){

}

function task4(){
  
}

function task5(){
    
}

function task6(){
    let a =parseInt(prompt("Введите число от 1 до 12:")
) 
    switch(a){
        case 1:
        case 2:
        case 12:
            alert("Зима")
            break
        case 3:
        case 4:
        case 5:
            alert("Весна")
            break
        case 6:
        case 7:
        case 8:
            alert("Лето")
            break
        case 9:
        case 10:
        case 11:
            alert("Осень")
            break
        default:
            alert("Значение не найдено")
    }  
}

function task7(){

    let a =parseInt(prompt("Введите число от 1 до 7:")) 
    switch(a){
        case 1:
            alert("Понедельник")
            break
        case 2:
            alert("Вторник")
            break
        case 3:
            alert("Среда")
            break
        case 4:
            alert("Четверг")
            break
        case 5:
            alert("Пятница")
            break
        case 6:
            alert("Суббота")
            break
        case 7:
            alert("Воскресенье")
            break
        default:
            alert("Значение не найдено")
    }
}

function task8(){
    alert("Введите длинны сторон треуголника")
    let a = parseInt(prompt("Сторона a ="))
    let b = parseInt(prompt("Сторона b ="))
    let c = parseInt(prompt("Сторона c ="))

    if(a + b > c && a + c > b && c + b > a)
        alert('Треугольник существует')
    else
        alert('Треугольник не существует')
}

function task9(){
    let num = parseInt(prompt("Введите число:"))
    
    if(num % 2 === 0)
        alert("Чётное")
    else
        alert("Нечётное")

    if (num % 3 === 0)
        alert("Делится на 3")
    else
        alert("Не делится на 3")

    if(num % 5 === 0)
        alert("Делится на 5")
    else
        alert("Не делится на 5")
 
}