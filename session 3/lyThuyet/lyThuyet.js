console.log("Hello world");

Vòng lặp biết trước số lần nhập
for (Biến khởi tạo; Điều kiện; Cập nhật biến khởi tạo)
let i = 0, j = 0;
for (; i <= 10  && j == 0; i++, j++ ){
    console.log(`Hello world làn thứ ${i}`);
}

Vòng lặp không biết trước số lần lặp
while và đo...while
while

let number = 0;
while (number <= 10) {
    if(number % 2 == 0){
        console.log(`${number} là số chẵn`)
    }
    number++;
}

let pass;
while(pass != "123") {
    pass = prompt("Nhập mật khẩu của bạn")
    console.log("Bạn đã nhập mật khẩu sai")
    count++;
    if (count == 3){
        break;
    }
}
if (count == 3) {
    console.log("Hết cứu")
}else {
    console.log("Bạn đã nhập đúng")
}

do {
    // code body
}while(count == 3);


let result = ""
for (let khu = 0; khu < 3; khu++ ){
    for(let ke = 0; ke < 5; ke++){
        result = "";
        if(khu == 2 && ke ==3){
            result = "Có người ngồi"

        }
        console.log(`khu ${khu + 1} có - ${ke + 1} ke (${result}).`);
    }
}




