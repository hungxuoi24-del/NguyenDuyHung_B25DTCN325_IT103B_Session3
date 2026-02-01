let tongYeuCau = 0;
let yeuCauBiTuChoi = 0;
let yeuCauThanhCong = 0;
let yeuCauCho = 0;

while(true){
    let request = prompt("Có yêu cầu mượn trước mới không? (có/không)").toLowerCase();
    if(request === "không"){
        break;
    }else if(request !== "có"){
        alert("Lỗi! Vui lòng nhập lại yêu cầu.");
        continue;
    }
    let fullName = prompt("Họ và tên: ");
    let idBook = prompt("Nhập mã sách: ");
    let nameBook =prompt("Nhập mã sách: ");
    
    let day;
    do{
        day = Number(prompt("Số ngày dự kiến chờ: "))
        if(day <= 0 || !Number.isInteger(day)){
            alert("Lỗi! vui lòng nhập lại số ngày chờ dự kiến")
        }
    }while(day <=0 || !Number.isInteger(day));
    
    let role;
    do{
        role = Number(prompt("Nhập vai trò: (1-sinh viên/ 2-Giảng viên/ 3-Nhân viên thư viện"));
        if(![1, 2, 3].includes(role)){
            alert("Lỗi! vui lòng nhập lại vai trò.");
        }
    }while(![1, 2, 3].includes(role));
    
    ketQua = "";
    if(role === 3){
        ketQua = "Đặt trước thành công - Ưu tiên đặc cách cao nhất";
        yeuCauThanhCong++;
    }else if(day > 45){
        ketQua = "Từ chối: Thời gian chờ quá lâu (>45 ng";
        yeuCauBiTuChoi++;
    }else if(role === 2 && day <= 30){
        ketQua = "Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu";
        yeuCauThanhCong++;
    }else if(role === 1 && day <= 21){
        ketQua = "Đặt trước thành công";
        yeuCauThanhCong++;
    }else{
        ketQua = "Đặt trước tạm thời - Chờ xét duyệt thêm"
        yeuCauCho++;
    }

    tongYeuCau++;
    alert(`Họ và tên: ${fullName}
        Mã sách muốn đặt trước: ${idBook}
        Tên sách: ${nameBook}
        Số ngày dự kiến chờ: ${day}
        Nhập vai trò của bạn: ${role}
        Kết quả: ${ketQua}`)
}
 alert(`---TỔNG KẾT---
    Tổng số yêu cầu đã xử lý: ${tongYeuCau}
    Số yêu cầu được đặt trước thành công: ${yeuCauThanhCong}
    Số yêu cầu bị từ chối: ${yeuCauBiTuChoi}
    Số yêu cầu chờ xét duyệt: ${yeuCauCho}`)