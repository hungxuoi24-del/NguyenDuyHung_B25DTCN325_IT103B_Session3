let quantity;
do{
    quantity = Number(prompt("Hôm nay có bao nhiêu lượt trả sách: "));
    if (quantity < 1 || !Number.isInteger(quantity)){
        alert("Lỗi! vui lòng nhập lại số lượt trả.");
    }
}while(quantity < 1 || !Number.isInteger(quantity));

let tinhTrang = "";
let soLuotTraMuon = 0;
for (let i = 1; i <= quantity; i++){
    let fullName = prompt("Tên người trả sách: ");
    let nameBook = prompt("Tên sách: ");
    let day;
    do{
        day = Number(prompt("Nhập số ngày mượn sách: "));
        if(day < 1 || !Number.isInteger(day)){
            alert("Lỗi! Vui lòng nhập lại số ngày mượn.")
        }
    }while(day < 1 || !Number.isInteger(day));
    if(day <= 14){
        tinhTrang = "Trả đúng hạn.";
    }else if (day <= 21){
        tinhTrang = "Trả muộn, nhắc nhở.";
        soLuotTraMuon ++;
    }else{
        tinhTrang = "Trả sách muộn, lập biên bản!";
        soLuotTraMuon++;
    }
    alert(`Lượt mượn thứ ${i}.
        Tên người mượn: ${fullName}.
        Tên sách: ${nameBook};
        Số ngày mượn sách: ${day} ngày.
        Tình trạng trả sách: ${tinhTrang}. `)  
}

alert(`Tổng số lượt trả sách ngày hôm nay: ${quantity}
    Số lượt trả sách muộn: ${soLuotTraMuon}.`)
 