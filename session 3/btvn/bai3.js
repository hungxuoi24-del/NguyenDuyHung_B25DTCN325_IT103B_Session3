let success = 0;
let failure = 0;

while(true){
    let request = prompt("Bạn có yêu cầu gia hạn mới không: (có/không)").toLowerCase();
    if(request === "không"){
        break;
    }
    if(request !== "có"){
        alert("Lỗi! Vui lòng nhập lại yêu cầu:");
        continue;
    }
    let fullName = prompt("Họ và tên: ");
    let nameBook = prompt("Tên sách: ");
    let soNgayMuon;
    let soNgayGiaHan;

    do{
        soNgayMuon = Number(prompt("Nhập số ngày mượn sách: "));
        if(soNgayMuon < 1 || !Number.isInteger(soNgayMuon)){
            alert("Lỗi! vui lòng nhập lại số ngày mượn sách.")
        }
    }while(soNgayMuon < 1 || !Number.isInteger(soNgayMuon));

    do{
        soNgayGiaHan = Number(prompt("Nhập số ngày bạn muốn gia hạn: "));
        if(soNgayGiaHan < 1 || !Number.isInteger(soNgayGiaHan)){
            alert("Lỗi! vui lòng nhập lại só ngày bạn muốn gia hạn.")
        }
    }while(soNgayGiaHan < 1 || !Number.isInteger(soNgayGiaHan));
    
    let tinhTrang = "";
    tong = soNgayMuon + soNgayGiaHan;
    if(tong > 60){
        tinhTrang = ("Không được gia hạn: Tổng thời gian ượt quá 60 ngày tối đa");
        failure ++;
    }else if(tong > 45){
        tinhTrang = ("Không được gia hạn: Đã mượn quá lâu.");
        failure ++;
    }else{
        tinhTrang = ("Gia hạn thành công.");
        success++;
    }

    alert(`Tên bạn đọc: ${fullName}
        Tên sách: ${nameBook}
        Số ngày mượn: ${soNgayMuon} ngày
        Số ngày muốn gia hạn thêm: ${soNgayGiaHan}
        tình trạng: ${tinhTrang}`)
}
alert(`Kết thúc ca làm việc: 
    Có ${success} lần gia hạn thành công.
    Có ${failure} làn gia hạn không thành công.`)