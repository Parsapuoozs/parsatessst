// داده‌های DNS - قابل ویرایش دستی
const dnsServers = [
    { 
        id: 1, 
        primary: "31.129.110.240", 
        secondary: "45.90.33.120",
        tags: ["تهران", "اکس‌باکس", "همراه اول-ایرانسل", "دانلود"],
        console: "xbox",
        provider: "mci",
        service: "مناسب بازی",
        compatibility: getRandomCompatibility()
    },
    { 
        id: 2, 
        primary: "64.6.64.6", 
        secondary: "64.6.65.6",
        tags: ["مشهد", "ps - xbox", "ایرانسل", "بازی"],
        console: "ps",
        provider: "irancell",
        service: "دانلود پایدار",
        compatibility: getRandomCompatibility()
    },
    { 
        id: 3, 
        primary: "208.67.222.222", 
        secondary: "208.67.220.220",
        tags: ["اصفهان", "اکس‌باکس", "رایتل", "دانلود"],
        console: "xbox",
        provider: "rightel",
        service: "download",
        compatibility: getRandomCompatibility()
    },
    { 
        id: 4, 
        primary: "4.2.2.4", 
        secondary: "4.2.2.2",
        tags: ["تبریز", "ps", "شاتل", "بازی"],
        console: "ps",
        provider: "shatel",
        service: "gaming",
        compatibility: getRandomCompatibility()
    },
    { 
        id: 5, 
        primary: "9.9.9.9", 
        secondary: "149.112.112.112",
        tags: ["شیراز", "اکس‌باکس", "ایرانسل", "بازی"],
        console: "xbox",
        provider: "irancell",
        service: "gaming",
        compatibility: getRandomCompatibility()
    },
    { 
        id: 6, 
        primary: "76.76.19.19", 
        secondary: "76.76.10.10",
        tags: ["تهران", "ps", "همراه‌اول", "دانلود"],
        console: "ps",
        provider: "mci",
        service: "download",
        compatibility: getRandomCompatibility()
    }
];

// داده‌های آماری برای هر DNS - قابل ویرایش دستی
const dnsStats = {
    1: {
        satisfaction: [10, 5, 20, 25, 40], // بسیار ضعیف، ضعیف، متوسط، خوب، عالی
        devices: [35, 65], // PlayStation, Xbox
        providers: [49, 49, 1, 1] // ایرانسل, همراه اول, رایتل, شاتل
    },


    2: {
        satisfaction: [5, 10, 10, 6, 30],
        devices: [20, 80],
        providers: [97, 1, 1, 1]
    },






    3: {
        satisfaction: [10, 15, 30, 35, 10],
        devices: [40, 60],
        providers: [25, 30, 30, 15]
    },




    

    4: {
        satisfaction: [15, 20, 30, 25, 10],
        devices: [55, 45],
        providers: [35, 25, 25, 15]
    },
    5: {
        satisfaction: [5, 10, 20, 40, 25],
        devices: [45, 55],
        providers: [40, 20, 25, 15]
    },
    6: {
        satisfaction: [20, 25, 30, 15, 10],
        devices: [60, 40],
        providers: [30, 35, 20, 15]
    }
};

// پیام خوش‌آمدگویی - قابل ویرایش
const welcomeMessage = "به Vexo.wz خوش آمدید! بهترین DNSها برای کنسول بازی";

// تعداد کاربران - قابل ویرایش
let usersCount = 573;

// تابع تولید عدد رندوم برای سازگاری
function getRandomCompatibility() {
    return Math.floor(Math.random() * 16) + 32; // عدد بین 32 تا 47
}

// داده‌های نظرات کاربران
const userReviews = [
    {
        name: "محمد رضایی",
        city: "تهران",
        rating: 5,
        comment: "با استفاده از DNSهای این سایت سرعت دانلود من از 2 مگ به 20 مگ رسید. واقعا عالیه!",
        date: "2 روز پیش"
    },
    {
        name: "فاطمه محمدی",
        city: "مشهد",
        rating: 4,
        comment: "پینگ بازی‌هام بسیار پایین اومد. ممنون از تیم خوبتون.",
        date: "5 روز پیش"
    },
    {
        name: "امیرحسین احمدی",
        city: "اصفهان",
        rating: 5,
        comment: "دیگه هنگام بازی قطعی ندارم. بهترین سایتی که تاحالا دیدم.",
        date: "1 هفته پیش"
    },
    {
        name: "زهرا کریمی",
        city: "تبریز",
        rating: 5,
        comment: "برای کنسول PS5 عالی کار می‌کنه. به همه توصیه می‌کنم.",
        date: "1 هفته پیش"
    },
    {
        name: "علیرضا حسینی",
        city: "شیراز",
        rating: 4,
        comment: "سرعت اینترنت من رو چند برابر کرد. فقط کاش پشتیبانی سریع‌تر پاسخ بده.",
        date: "2 هفته پیش"
    },
    {
        name: "سمیرا جعفری",
        city: "اهواز",
        rating: 5,
        comment: "دی ان اس های ارائه شده واقعا بهینه و کارآمد هستند. ممنونم.",
        date: "2 هفته پیش"
    },
    {
        name: "مهدی موسوی",
        city: "کرج",
        rating: 5,
        comment: "با ایرانسل خیلی خوب کار می‌کنه. پینگ من از 150 به 40 رسید.",
        date: "3 هفته پیش"
    },
    {
        name: "نازنین قاسمی",
        city: "رشت",
        rating: 4,
        comment: "برای دانلود بازی‌ها واقعا عالیه. سرعت دانلود من دوبرابر شده.",
        date: "3 هفته پیش"
    },
    {
        name: "حسین اکبری",
        city: "ارومیه",
        rating: 5,
        comment: "من که راضی هستم. به دوستام هم معرفی کردم.",
        date: "1 ماه پیش"
    },
    {
        name: "سارا امینی",
        city: "قم",
        rating: 5,
        comment: "دیگه هنگام بازی آنلاین Lag ندارم. واقعا محشره.",
        date: "1 ماه پیش"
    },
    {
        name: "پوریا رضوی",
        city: "یزد",
        rating: 4,
        comment: "سایت بسیار کاربردی و مفیدی دارید. موفق باشید.",
        date: "1 ماه پیش"
    },
    {
        name: "مریم طاهری",
        city: "کرمان",
        rating: 5,
        comment: "برای Xbox Series X عالی عمل می‌کنه. توصیه می‌کنم.",
        date: "1 ماه پیش"
    },
    {
        name: "مجتبی نوروزی",
        city: "همدان",
        rating: 5,
        comment: "با همراه اول خیلی خوب جواب داد. پینگ پایین و ثابت.",
        date: "1 ماه پیش"
    },
    {
        name: "لیلا صادقی",
        city: "بندرعباس",
        rating: 4,
        comment: "سرعت دانلود من بهبود پیدا کرد. ممنون از راهنمایی‌هاتون.",
        date: "2 ماه پیش"
    },
    {
        name: "رضا محمدپور",
        city: "زنجان",
        rating: 5,
        comment: "بهترین دی ان اس برای کنسول بازی. دست مریزاد.",
        date: "2 ماه پیش"
    }
];