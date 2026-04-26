
const menuData = {
    "مصري": {
        "فطار": ["فول", "طعمية", "بيض بسطرمة", "مشلتت", "شكشكوكه", "جبنة طماطم", "عسل", "فطير", "مربى", "قشطة"],
        "غداء": ["كشري", "ملوخية", "فتة", "محشي", "حمام", "بط", "كفتة", "أرز صيادية", "صينية بطاطس", "بشاميل"],
        "عشاء": ["حواوشي", "سجق", "كبدة", "بيتزا شرقي", "شاورما", "فطائر", "جبن مقلي", "بطاطس محمرة", "طعمية سخنة", "ميكس جبن"],
        "حلويات": ["بسبوسة", "كنافة", "أم علي", "أرز بلبن", "مهلبية", "زلابية", "بلح الشام", "عاشورة", "قنبلة", "لقمة القاضي"]
    },
    "ايطالي": {
        "فطار": ["بروسكيتا", "أومليت إيطالي", "توست طماطم", "كرواسون", "كابتشينو وكيك", "فطيرة سبانخ", "ساندوتش كابريزي", "سلطة فواكه", "زبادي بالجرانولا", "مافن"],
        "غداء": ["بيتزا مارجريتا", "لازانيا", "باستا ألفريدو", "ريزوتو", "بيتزا بيبروني", "رافيولي", "سباجيتي بولونيز", "دجاج بارميجانا", "بيتزا خضار", "باستا بحرية"],
        "عشاء": ["سلطة سيزر", "شوربة مينستروني", "كالزوني", "باستا أرابيتا", "خبز ثوم", "بيتزا رقيقة", "كرات لحم", "سلطة كابريزي", "بيني وايت صوص", "فوكاشيا"],
        "حلويات": ["تيراميسو", "بانا كوتا", "جيلاتو", "كانولي", "كيكة ليمون", "تارت شوكولاتة", "بسكويت إيطالي", "كعكة الجبن", "رافيلو", "قهوة مثلجة"]
    },
    "صيني": {
        "فطار": ["زلابية بخار", "نودلز فطار", "خبز الباو", "أرز مسلوق", "فطيرة بصل", "بيض صيني", "شاي أخضر", "سبرينج رولز", "شوربة أرز", "توفو"],
        "غداء": ["دجاج كانتون", "نودلز خضار", "جمبري سويت آند ساور", "أرز مقلي", "بط بكين", "لحم بروكلي", "دجاج كونغ باو", "توفو حار", "شاو مين", "سمك صيني"],
        "عشاء": ["شوربة ذرة", "وانتون", "نودلز صويا", "دجاج فلفل", "سوشي رول", "أجنحة حارة", "سلطة صينية", "أرز أبيض", "لحم صوص أسود", "جمبري مقلي"],
        "حلويات": ["موز مقلي", "كعكة أرز", "كرات سمسم", "تارت بيض", "أيس كريم مقلي", "مانجو بودينج", "بسكويت الحظ", "فواكه", "جيلي", "كيكة شاي"]
    },
    "خليجي": {
        "فطار": ["شكشوكة", "بلاليط", "خبز رقاق", "تمر وقشطة", "فاصوليا", "كبدة غنم", "لقيمات مالح", "قرص عقيلي", "هريس", "جبن وعسل"],
        "غداء": ["كبسة لحم", "مندى", "مضغوط", "جريش", "حنيذ", "برياني", "سليق", "مثلوثة", "مظبي", "مقلوبة"],
        "عشاء": ["مطبق", "معصوب", "عريكة", "شوربة جريس", "كبدة مقلية", "ساندوتشات شواية", "مطبق مالح", "سمبوسة", "فتة تمر", "خبز تميس"],
        "حلويات": ["لقيمات", "حلوى بحرينية", "عصيدة", "تمر محشي", "بسبوسة جالكسي", "كنافة قشطة", "لقيمات جبن", "خنفروش", "كيكة تمر", "قهوة وقشر"]
    }
};

let currentMain = "مصري";
let currentSub = "فطار";

function initMenu() {
    const mainContainer = document.getElementById('main-tabs-container');
    const subContainer = document.getElementById('sub-tabs-container');

    // إنشاء تابات المطابخ
    Object.keys(menuData).forEach(kitchen => {
        const btn = document.createElement('button');
        btn.className = `tab-btn ${kitchen === currentMain ? 'active' : ''}`;
        btn.innerText = kitchen;
        btn.onclick = () => {
            currentMain = kitchen;
            updateTabs();
            renderDishes();
        };
        mainContainer.appendChild(btn);
    });

    // إنشاء تابات الوجبات
    ["فطار", "غداء", "عشاء", "حلويات"].forEach(meal => {
        const btn = document.createElement('button');
        btn.className = `tab-btn ${meal === currentSub ? 'active' : ''}`;
        btn.innerText = meal;
        btn.onclick = () => {
            currentSub = meal;
            updateTabs();
            renderDishes();
        };
        subContainer.appendChild(btn);
    });

    renderDishes();
}

function updateTabs() {
    document.querySelectorAll('#main-tabs-container .tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText === currentMain);
    });
    document.querySelectorAll('#sub-tabs-container .tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText === currentSub);
    });
}

function renderDishes() {
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = "";
    const dishes = menuData[currentMain][currentSub];

    dishes.forEach(dish => {
        // تم تثبيت الصورة هنا لتكون ثابتة.jpg
        grid.innerHTML += `
            <div class="card" data-name="${dish}">
                <img src="ثابتة.jpg" alt="${dish}">
                <h3>${dish}</h3>
                <p>${Math.floor(Math.random() * 100) + 50} EGP</p>
                <button class="order-btn">طلب</button>
            </div>
        `;
    });
}

// السيرش والسمة (Dark mode)
document.getElementById('theme-toggle').onclick = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
};

document.getElementById('main-search').oninput = (e) => {
    const term = e.target.value.toLowerCase();
    document.querySelectorAll('.card').forEach(card => {
        const name = card.getAttribute('data-name').toLowerCase();
        card.style.display = name.includes(term) ? 'block' : 'none';
    });
};

initMenu();