let quantity = Number(prompt("Hôm nay có bao nhiêu lượt mượn sách:"));
let tongLuotMuon = 0
for(let i = 1; i <= quantity; i = i + 1){
    let fullName = prompt("Tên người mượn:");
    let nameBook = prompt("Tên sách");
    let day = Number(prompt("Số ngày mượn:"));
    
    let tinhTrang = "";
    if(day > 14){
        tinhTrang = ("Thời gian mượn vượt mức quy định.")
    }else if(day >= 0 ){
        tinhTrang = "Mượn thành công."
        tongLuotMuon ++
    }else{
        tinhTrang = "Lỗi! vui lòng nhập lại số ngày mượn"
    }
    alert(`Ten người mượn: ${fullName}
        Tên sách: ${nameBook}
        Số ngày mượn: ${day} ngày
        Tình trạng: ${tinhTrang}`)
}
alert(`Tổng số lượt mượn trong hôm nay ${tongLuotMuon}`);
