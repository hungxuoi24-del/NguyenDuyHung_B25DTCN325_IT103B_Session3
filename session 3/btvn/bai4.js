let lostBook = 0;
let sachHetHang = 0;
let sachTonKhoNhieu = 0;
let sachTonKhoBinhThuong = 0;
let tongSoSach = 0;

while(true){
    let request = prompt("Tiếp tục kiểm kê sách tiếp theo: (có/không)").toLowerCase();
    if(request === "không"){
        break;
    }else if(request !== "có"){
        alert("Lỗi! vui lòng nhập lại yêu cầu.");
        continue;
    }
    let id;
    do{
        id = prompt("Nhập mã sách: ")
        if(id.trim() === ""){
            alert("Lỗi! Mã sách không đc để trống.")
        }
    }while(id.trim() === "");
    let nameBook = prompt("Nhập tên sách: ");
    
    let quantity;
    do{
        quantity = Number(prompt("Nhập số lượng sách thực tế đang có trong kho: "));
        if(quantity < 0 || !Number.isInteger(quantity)){
            alert("Lỗi! vui lòng nhập lại số lượng sách.");
        }
    }while(quantity < 0 || !Number.isInteger(quantity));

    let tinhTrang;
    do{
        tinhTrang = Number(prompt("Nhập tình trạng sách: (1-bình thường/ 2-sách mất)."));
        if(![1, 2].includes(tinhTrang)){
            alert("Lỗi! Vui lòng nhập lại trình trạng sách.");
        }
    }while(![1, 2].includes(tinhTrang));
    
    let ketQua = "";
    if(tinhTrang === 2){
        if(quantity !== 0){
            alert("Lỗi! Vui lòng nhập lại số sách thực tế trong kho")
            continue;
        }
        ketQua = "Sách mất";
        lostBook++;
    }else if(tinhTrang === 1 && quantity === 0){
        ketQua = "Sách hết (vẫn còn trong hệ thống)";
        sachHetHang++;
    }else if(tinhTrang === 1 && quantity >= 10){
        ketQua = "Sách tồn kho nhiều.";
        sachTonKhoNhieu++;
    }else if(tinhTrang === 1 && quantity >= 1 && quantity <= 9){
        ketQua = "Sách tồn kho bình thường.";
        sachTonKhoBinhThuong++;
    }

    tongSoSach++;
    alert(`Mã của sách: ${id}.
        Tên sách: ${nameBook}.
        Số lượng sách thực tế đang có kho: ${quantity}.
        Tình trạng sách: ${tinhTrang}.
        Kết quả: ${ketQua}.`)
}

alert(`---Tổng kết---
    Tổng số sách đã kiểm kê: ${tongSoSach}.
    Số sách mất: ${lostBook}.
    Số sách hết hàng: ${sachHetHang}.
    Số sách tồn kho nhiều: ${sachTonKhoNhieu}.
    Số sách tồn kho bình thường: ${sachTonKhoBinhThuong}.`)