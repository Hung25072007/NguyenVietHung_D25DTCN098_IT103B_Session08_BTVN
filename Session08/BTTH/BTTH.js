const squad = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];

let choice;

do {
    choice = +prompt(`Nhập chức năng:
        1. Xem danh sách đội bóng
        2. Tìm kiếm cầu thủ
        3. Lọc vị trí
        4. Tính tổng bàn thắng
        5. Kiểm tra hiệu suất (ghi nhiều bàn nhất)
        0. Thoát`);

    switch (choice) {
        case 0:
            console.log("Thoát khỏi chương trình");
            break;

        case 1:
            displayPlayer();
            break;

        case 2:
            let player = searchForPlayer();
            if (player) {
                console.log(`Tìm thấy: ${player[0]} - ${player[2]} - ${player[1]} bàn`);
            } else {
                console.log("Không tìm thấy cầu thủ!");
            }
            break;

        case 3:
            filterByIndex();
            break;

        case 4:
            totalGoals();
            break;

        case 5:
            checkBestPerformance();
            break;

        default:
            console.log("Lựa chọn không hợp lệ!");
    }

} while (choice != 0);

function displayPlayer() {
    squad.forEach((value, index) => {
        console.log(`${index + 1}. ${value[0]} - ${value[2]} - ${value[1]} bàn`);
    });
}

function searchForPlayer() {
    let name = prompt("Nhập tên cầu thủ");

    let result = squad.find((value) => {
        return value[0].toLowerCase() === name.toLowerCase();
    });

    return result;
}

function filterByIndex() {
    let position = prompt("Nhập vị trí cần lọc (FW / MF / DF / GK)");

    let result = squad.filter((value) => {
        return value[2].toUpperCase() === position.toUpperCase();
    });

    if (result.length > 0) {
        console.log("Danh sách cầu thủ:");
        result.forEach(player => {
            console.log(`${player[0]} - ${player[1]} bàn`);
        });
    } else {
        console.log("Không có cầu thủ ở vị trí này!");
    }
}

function totalGoals() {
    let total = squad.reduce((sum, player) => {
        return sum + player[1];
    }, 0);

    console.log("Tổng số bàn thắng của đội:", total);
}

function checkBestPerformance() {
    let bestPlayer = squad.reduce((max, player) => {
        return player[1] > max[1] ? player : max;
    });

    console.log(`Cầu thủ ghi nhiều bàn nhất: ${bestPlayer[0]} (${bestPlayer[1]} bàn)`);
}