let correctPassword = "admin123";
let attempts = 0;
let loggedIn = false;

while (attempts < 3) {
    let password = prompt("Nhập mật khẩu:");

    if (password === correctPassword) {
        console.log("Đăng nhập thành công");
        loggedIn = true;
        break;
    } else {
        attempts++;
        console.log("Sai mật khẩu!");
    }
}

if (!loggedIn) {
    console.log("Hệ thống bị khóa");
} else {

    while (true) {
        let choice = prompt(
            "MENU\n" +
            "1. Nhập lô sách mới\n" +
            "2. Vẽ sơ đồ kệ sách\n" +
            "3. Thoát\n" +
            "Chọn (1-3):"
        );
        if (choice === "1") {
            let n = Number(prompt("Bạn muốn nhập bao nhiêu cuốn sách?"));
            let total = 0;

            for (let i = 1; i <= n; i++) {
                let price = Number(prompt(`Nhập giá tiền cuốn sách thứ ${i}:`));

                if (price <= 0) {
                    console.log("Giá không hợp lệ, bỏ qua cuốn này!");
                    continue;
                }

                total += price;
            }
            console.log("Tổng giá trị nhập kho đợt này là: " + total);
        } else if (choice === "2") {

            for (let khu = 1; khu <= 3; khu++) {
                for (let ke = 1; ke <= 5; ke++) {

                    if (khu === 2 && ke === 3) {
                        console.log("Khu vực 2 - Kệ 3 (Đang sửa chữa)");
                        continue;
                    }

                    console.log(`Khu vực ${khu} - Kệ ${ke}`);
                }
            }
        } else if (choice === "3") {
            console.log("Hẹn gặp lại!");
            break;

        } else {
            console.log("Lựa chọn không hợp lệ!");
        }
    }
}
