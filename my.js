function calculate() {

    var input = document.getElementById("arrayInput").value;

    if (input == "") {
        document.getElementById("result").innerText = "Vui lòng nhập dãy số";
        return;
    }

    var arr = input.split(",");

    var sum = 0;
    var count = 0;
    var text = "";

    for (var i = 0; i < arr.length; i++) {

        var num = parseInt(arr[i]);

        if (isNaN(num) || num > 50) {
            document.getElementById("result").innerText =
                "Chỉ nhập số nguyên <= 50";
            return;
        }
        
        if (i % 2 == 0 && num % 2 != 0) {

            sum = sum + num;
            count = count + 1;

            if (text == "") {
                text = num;
            } else {
                text = text + " + " + num;
            }
        }
    }

    if (count == 0) {
        document.getElementById("result").innerText =
            "Không có số lẻ ở vị trí chẵn";
    } else {
        var avg = sum / count;

        document.getElementById("result").innerText =
            "Trung bình = (" + text + ") / " + count + " = " + avg;
    }
}
