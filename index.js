let attempts = 0;
let isAuthenticated = false;
while (attempts < 3) {
  let user = prompt("Tên đăng nhập:");
  let pass = prompt("Mật khẩu:");
  if (user === "admin" && pass === "12345") {
    alert("Đăng nhập thành công!");
    isAuthenticated = true;
    break;
  }
  attempts++;
  alert(
    `${user !== "admin" ? "Sai tài khoản" : "Sai mật khẩu"}! Còn ${3 - attempts} lần thử.`,
  );
}
if (!isAuthenticated) {
  alert("Tài khoản đã bị khóa!");
} else {
  let libraries = ["Toán", "Văn", "Anh"];
  let choice;
  do {
    let menu = `--- HỆ THỐNG QUẢN TRỊ THƯ VIỆN 4.0 ---
    1. Nhập thêm lô sách mới
    2. Hiển thị danh sách sách
    3. Tìm kiếm sách
    4. Cập nhật tên sách
    5. Đảo ngược thứ tự kệ sách
    6. Nhập kho từ nguồn khác
    7. Thoát chương trình
    Vui lòng chọn (1-7):`;
    choice = Number(prompt(menu));
    switch (choice) {
      case 1:
        let input = prompt("Nhập danh sách tên sách (cách nhau bởi dấu phẩy):");
        if (input) {
          let countAdded = input.split(",").filter((book) => {
            let bookName = book.trim();
            if (bookName) {
              libraries.push(bookName);
              return true;
            }
            return false;
          }).length;
          alert(`Đã thêm thành công ${countAdded} cuốn sách mới.`);
        }
        break;
      case 2:
        console.clear();
        console.log("--- DANH SÁCH SÁCH HIỆN CÓ ---");
        if (libraries.length === 0) {
          console.log("Thư viện hiện đang trống.");
        } else {
          libraries.forEach((book, i) => console.log(`${i + 1}. ${book}`));
        }
        alert("Danh sách đã được in ra console (F12).");
        break;

      case 3:
        let searchName = prompt("Nhập tên cuốn sách cần tìm:");
        let searchIndex = libraries.indexOf(searchName);
        alert(
          searchIndex !== -1
            ? `Sách "${searchName}" được tìm thấy tại vị trí số ${searchIndex} trong mảng.`
            : `Không tìm thấy sách "${searchName}" trong kho.`,
        );
        break;
      case 4:
        let oldName = prompt("Nhập tên sách cần sửa:");
        let foundIndex = libraries.indexOf(oldName);
        if (foundIndex !== -1) {
          let newName = prompt(`Tìm thấy sách "${oldName}". Nhập tên mới:`);
          if (newName) {
            libraries[foundIndex] = newName;
            alert("Cập nhật thành công!");
          }
        } else {
          alert("Sách không tồn tại để sửa.");
        }
        break;
      case 5:
        libraries.reverse();
        console.clear();
        console.log("--- KỆ SÁCH SAU KHI ĐẢO NGƯỢC ---");
        libraries.forEach((book, index) =>
          console.log(`Vị trí index [${index}]: ${book}`),
        );
        alert("Thứ tự trên kệ đã thay đổi. Kiểm tra console.");
        break;
      case 6:
        libraries = libraries.concat(["Sách Kỹ Năng", "Truyện Tranh"]);
        alert("Đã gộp kho sách từ chi nhánh khác thành công.");
        break;
      case 7:
        alert("Hẹn gặp lại!");
        break;
      default:
        alert("Lựa chọn không hợp lệ!");
        break;
    }
  } while (choice !== 7);
}

// Chạy chương trình
