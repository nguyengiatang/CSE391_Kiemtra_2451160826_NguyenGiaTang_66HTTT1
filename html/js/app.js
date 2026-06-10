const recordList = document.getElementById("recordList");

const schoolName = document.getElementById("schoolName");
const unit = document.getElementById("unit");
const status = document.getElementById("status");
const progress = document.getElementById("progress");

const errorSchool = document.getElementById("errorSchool");
const errorUnit = document.getElementById("errorUnit");
const errorStatus = document.getElementById("errorStatus");
const errorProgress = document.getElementById("errorProgress");

function getStatusClass(status) {

    if (status === "Hoàn thành") return "done";
    if (status === "Đang triển khai") return "processing";
    return "pending";
}

function renderData() {

    recordList.innerHTML = "";

    if (records.length === 0) {
        recordList.innerHTML = `<p>Chưa có dữ liệu</p>`;
        return;
    }

    for (let i = 0; i < records.length; i++) {

        recordList.innerHTML += `
            <div class="card">

                <div class="card-header">

                    <div class="school-name">
                         ${records[i].school}
                    </div>

                    <div class="badge ${getStatusClass(records[i].status)}">
                        ${records[i].status}
                    </div>

                </div>

                <div class="unit">
                     ${records[i].unit}
                </div>

                <div class="progress">
                    ${records[i].progress}
                </div>

            </div>
        `;
    }
}

function clearErrors() {

    errorSchool.innerText = "";
    errorUnit.innerText = "";
    errorStatus.innerText = "";
    errorProgress.innerText = "";
}

function validateForm() {

    clearErrors();

    let isValid = true;

    if (schoolName.value.trim() === "") {
        errorSchool.innerText = "Tên trường không được để trống";
        isValid = false;
    }

    if (unit.value === "") {
        errorUnit.innerText = "Vui lòng chọn đơn vị";
        isValid = false;
    }

    if (status.value === "") {
        errorStatus.innerText = "Vui lòng chọn trạng thái";
        isValid = false;
    }

    if (progress.value.trim() === "") {
        errorProgress.innerText = "Mô tả tiến độ không được để trống";
        isValid = false;
    }
    return isValid;
}

document.querySelector(".left-panel").onsubmit = function (event) {

    event.preventDefault();
    if(!validateForm()) return;
    records.push({
        school: schoolName.value.trim(),
        unit: unit.value,
        status: status.value,
        progress: progress.value.trim()
    });
    renderData();
    this.reset();
    clearErrors();
};

renderData();