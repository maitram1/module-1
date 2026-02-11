function laSoThanThiet(a, b) {

    var sumA = 0;
    for (var i = 1; i < a; i++) {
        if (a % i == 0) {
            sumA = sumA + i;
        }
    }

    var sumB = 0;
    for (var j = 1; j < b; j++) {
        if (b % j == 0) {
            sumB = sumB + j;
        }
    }

    if (sumA == b && sumB == a) {
        return true;
    } else {
        return false;
    }
}

function kiemTra() {
    var a = parseInt(document.getElementById("num1").value);
    var b = parseInt(document.getElementById("num2").value);

    if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
        document.getElementById("result").innerText =
            "Vui lòng nhập hai số nguyên dương!";
        return;
    }

    if (laSoThanThiet(a, b)) {
        document.getElementById("result").innerText =
            " True";
    } else {
        document.getElementById("result").innerText =
             " False";
    }
}