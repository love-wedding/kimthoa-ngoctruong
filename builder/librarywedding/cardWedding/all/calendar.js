
(function () {

    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();

    let selectedDates = new Set();
    let selectionMode = 'multiple';

    let calendarColors = {
        textColor: '#F1F3F400',
        textHeader: '#F1F3F400',
        wrapperBg: '#F1F3F400',
        dayBg: '#F1F3F400',
        headerBg: '#F1F3F400',
        selectedBg: '#C97FA6'
    };

    // Số ngày trong tháng
    function getDaysInMonth(year, month) {
        return new Date(year, month + 1, 0).getDate();
    }

    // Tính thứ: Thứ 2 = 0, ..., Chủ nhật = 6
    function getFirstDayOfMonth(year, month) {
        return (new Date(year, month, 1).getDay() + 6) % 7;
    }

    // Định dạng ngày
    function formatDate(y, m, d) {
        return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }

    // Render lịch
    function renderCalendar(colors = calendarColors) {

        calendarColors = colors;

        const body = document.getElementById('calendar-body');
        const wrapper = document.getElementById('calendar-wrapper');
        const header = document.querySelector('.calendar-header');
        const headerItems = document.querySelectorAll('.calendar-header div');

        if (!body || !wrapper || !header) return;

        wrapper.style.backgroundColor = colors.wrapperBg;
        header.style.backgroundColor = colors.headerBg;

        headerItems.forEach(el => {
            el.style.color = colors.textHeader;
        });

        body.innerHTML = '';

        const daysInMonth = getDaysInMonth(currentYear, currentMonth);
        const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

        // Ngày cuối tháng trước
        const prevDays = getDaysInMonth(currentYear, currentMonth - 1);

        for (let i = firstDay - 1; i >= 0; i--) {

            const cell = document.createElement('div');

            cell.className = 'calendar-day empty';
            cell.textContent = prevDays - i;
            cell.style.background = colors.dayBg;
            cell.style.color = colors.textColor;

            body.appendChild(cell);
        }

        // Các ngày trong tháng hiện tại
        for (let d = 1; d <= daysInMonth; d++) {

            const cell = document.createElement('div');
            const dateStr = formatDate(currentYear, currentMonth, d);

            cell.className = 'calendar-day';
            cell.textContent = d;

            cell.style.background = colors.dayBg;
            cell.style.color = colors.textColor;

            // Không đánh dấu ngày hôm nay
            // Đã bỏ class today để không xuất hiện khung vàng

            // Đánh dấu ngày cưới được chọn
            if (selectedDates.has(dateStr)) {

                cell.classList.add('selected');
                cell.style.background = colors.selectedBg;

            }

            body.appendChild(cell);
        }

        // Bổ sung ngày tháng tiếp theo cho đủ hàng
        const total = firstDay + daysInMonth;
        const remain = (7 - (total % 7)) % 7;

        for (let i = 1; i <= remain; i++) {

            const cell = document.createElement('div');

            cell.className = 'calendar-day empty';
            cell.textContent = i;

            cell.style.background = colors.dayBg;
            cell.style.color = colors.textColor;

            body.appendChild(cell);
        }
    }

    // =========================
    // API
    // =========================

    // Chọn ngày cưới
    window.setCalendarDate = function (y, m, d, mode) {

        currentYear = y;
        currentMonth = m - 1;

        if (mode) {
            selectionMode = mode;
        }

        if (d) {

            const dateStr = formatDate(y, currentMonth, d);

            if (selectionMode === 'single') {
                selectedDates.clear();
            }

            selectedDates.add(dateStr);
        }

        renderCalendar();
    };

    // Cập nhật màu sắc
    window.setCalendarColors = function (colors) {

        renderCalendar({
            ...calendarColors,
            ...colors
        });
    };

    // Xóa tất cả ngày được chọn
    window.clearCalendarDates = function () {

        selectedDates.clear();

        renderCalendar();
    };

    // Cập nhật tên thứ trong tuần
    window.setCalendarHeaderLabels = function (labels) {

        const headerItems = document.querySelectorAll('.calendar-header div');

        headerItems.forEach((el, index) => {

            if (labels[index] !== undefined) {
                el.textContent = labels[index];
            }

        });
    };

    // Render lần đầu
    renderCalendar();

})();
