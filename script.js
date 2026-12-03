
// 等待 HTML 文件載入完成
document.addEventListener("DOMContentLoaded", function () {

    // 取得主要版面
    const appLayout = document.querySelector(".app-layout");

    // 取得側邊欄收合按鈕
    const sidebarToggle = document.getElementById("sidebarToggle");

    // 取得所有選單按鈕
    const navButtons = document.querySelectorAll(".nav-button");

    // 取得所有內容頁面
    const pages = document.querySelectorAll(".page");

    // 取得右上方頁面標題
    const pageTitle = document.getElementById("pageTitle");


    // 確認必要的 HTML 元素存在
    if (!appLayout || !sidebarToggle) {
        console.error("找不到側邊欄或收合按鈕！");
        return;
    }


    // =========================
    // 一、側邊欄收合功能
    // =========================

    sidebarToggle.addEventListener("click", function () {

        // 切換收合狀態
        appLayout.classList.toggle("is-collapsed");

        // 判斷目前是否已收合
        const isCollapsed =
            appLayout.classList.contains("is-collapsed");

        // 更新按鈕輔助資訊
        sidebarToggle.setAttribute(
            "aria-expanded",
            String(!isCollapsed)
        );

        sidebarToggle.setAttribute(
            "aria-label",
            isCollapsed ? "展開側邊欄" : "收合側邊欄"
        );

        sidebarToggle.title =
            isCollapsed ? "展開側邊欄" : "收合側邊欄";

    });


    // =========================
    // 二、頁面切換功能
    // =========================

    navButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // 取得選單對應的頁面 ID
            const targetPage = button.dataset.page;

            // 找到對應的內容頁
            const selectedPage =
                document.getElementById(targetPage);

            // 避免找不到對應頁面
            if (!selectedPage) {
                console.error("找不到頁面：" + targetPage);
                return;
            }

            // 隱藏所有內容頁
            pages.forEach(function (page) {
                page.hidden = true;
            });

            // 顯示目前選取的頁面
            selectedPage.hidden = false;


            // 移除所有選單的啟用狀態
            navButtons.forEach(function (nav) {

                nav.classList.remove("active");
                nav.removeAttribute("aria-current");

            });

            // 設定目前選取的選單
            button.classList.add("active");
            button.setAttribute("aria-current", "page");


            // 更新右上方標題
            if (pageTitle) {
                pageTitle.textContent = button.dataset.title;
            }

        });

    });


    // 確認 JavaScript 已經成功執行
    console.log("Wu 666");

});
