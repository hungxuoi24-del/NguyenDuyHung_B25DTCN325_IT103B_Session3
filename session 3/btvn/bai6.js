let khieuNaiNghiemTrong = 0;
let khieuNaiTrungBinh = 0;
let khieuNaiNhe = 0;
let deXuat = 0;
let phanHoiTichCuc = 0;
let tongSoPhanHoi = 0;

while(true){
    let request = prompt("Có khiếu nại/phản hồi từ bạn đọc không: (có/không)").toLowerCase();
    if(request === "không"){
        break;
    }else if(request !== "có"){
        alert("Lỗi! Vui lòng nhập có hoặc không.");
        continue;
    }

    let fullName;
    do{
        fullName = prompt("Tên bạn đọc: ");
        if(fullName === null || fullName.trim() === ""){
            alert("Tên bạn đọc không được để trống")
        }
    }while(fullName === null || fullName.trim() === "");

    let idBook = prompt("Mã thẻ bạn đọc: ");
    
    let feedBack;
    do{
        feedBack = Number(prompt(`Mức độ phản hồi: 
            1. Phàn nàn / khiếu nại.
            2. Đề xuất cải thiện.
            3. Phản hồi tích cực / khen ngợi.`));
            if(![1, 2, 3].includes(feedBack)){
                alert("Lỗi! vui lòng chọn lại mức độ phản hồi.");
            }
    }while(![1, 2, 3].includes(feedBack));
    
    if(feedBack === 1){
        let level;
        do{
            level = Number(prompt(`Nhập mức độ nghiêm trọng: 
                1. Nhẹ (có thể xử lý nhanh).
                2. Trung bình. 
                3. Nghiêm trọng (cần báo cáo lãnh đạo).`))
            if(![1, 2, 3].includes(level)){
                alert("Lỗi! vui lòng chọn lại mức độ nghiêm trọng.");
            }
        }while(![1, 2, 3].includes(level));
    }
    let content = prompt("Nội dung: ");
    let ketQua = "";
        if(feedBack === 1 && level === 3){
            ketQua = "Chuyển ngay cho lãnh đạo "
            khieuNaiNghiemTrong++;
        }else if(feedBack === 1 && level === 2){
            ketQua = "Ghi nhận, sẽ xử lý trong ngày"
            khieuNaiTrungBinh++;
        }else if(feedBack === 1 && level === 1){
            ketQua = "Xử lý ngay tại quầy"
            khieuNaiNhe++;
        }else if(feedBack === 2){
            ketQua = "Cảm ơn! Đề xuất đã được ghi nhận"
            deXuat++;
        }else if(feedBack === 3){
            ketQua = "Cảm ơn bạn đã phản hồi tích cực"
            phanHoiTichCuc++;
        }
        tongSoPhanHoi++;

        alert(`Tên bạn đọc: ${fullName}.
            Mã thẻ bạn đọc: ${idBook}
            Loại phản hồi: ${feedBack}
            Mức độ nghiêm trọng: ${level}
            Kết quả: ${ketQua}.`)
}
alert(`---BÁO CÁO CHI TIẾT---
    Tổng số phản hồi/khiếu nại đã xử lý: ${tongSoPhanHoi}
    Số khiếu nại nghiêm trọng (mức 3): ${khieuNaiNghiemTrong}
    Số khiếu nại trung bình (mức 2): ${khieuNaiTrungBinh}
    Số khiếu nại mức nhẹ (mức 1): ${khieuNaiNhe}
    Số đề xuất cải thiện: ${deXuat}
    Số phản hồi tích cực: ${phanHoiTichCuc}`);