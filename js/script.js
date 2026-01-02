// ============================================
// CONFIGURATION
// ============================================

// WhatsApp phone number (format: country code + number, no + or spaces)
// Example: 212600583968 for Morocco
const WHATSAPP_PHONE = '212600583968';

// ============================================
// WEEKLY OFFER CONFIGURATION
// ============================================
// Configure your weekly offer here
const weeklyOffer = {
    enabled: true, // Set to false to disable the popup
    productId: 1, // ID of the product on offer (from products array)
    discount: 20, // Discount percentage (e.g., 20 for 20% off)
    // The popup will automatically calculate prices and show product details
};

// ============================================
// SAMPLE PRODUCT DATA
// ============================================

const products = [
    // Men's Clothing
    {
        id: 1,
        name: 'جاكيت جلدي أسود',
        category: 'mens-clothing',
        categoryName: "ملابس رجالية",
        price: '1200 درهم',
        description: 'جاكيت جلدي أسود عالي الجودة بتصميم أنيق. مثالي لأي مناسبة.',
        images: [
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Black+Leather+Jacket+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Black+Leather+Jacket+2',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Black+Leather+Jacket+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Black+Leather+Jacket+4',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Black+Leather+Jacket+5'
        ],
        featured: true
    },
    {
        id: 2,
        name: 'قميص أبيض كلاسيكي',
        category: 'mens-clothing',
        categoryName: "ملابس رجالية",
        price: '450 درهم',
        description: 'قميص قطني أبيض أنيق بلمسة نهائية عالية الجودة. قطعة أساسية في الخزانة.',
        images: [
            'https://via.placeholder.com/800/f5f5f5/666?text=White+Shirt+1',
            'https://via.placeholder.com/800/ffffff/666?text=White+Shirt+2',
            'https://via.placeholder.com/800/f5f5f5/666?text=White+Shirt+3',
            'https://via.placeholder.com/800/ffffff/666?text=White+Shirt+4',
            'https://via.placeholder.com/800/f5f5f5/666?text=White+Shirt+5'
        ],
        featured: false
    },
    // Women's Clothing
    {
        id: 3,
        name: 'فستان سهرة أنيق',
        category: 'womens-clothing',
        categoryName: "ملابس نسائية",
        price: '1800 درهم',
        description: 'فستان سهرة مذهل بتفاصيل معقدة. ابرزي أناقتك في أي مناسبة.',
        images: [
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Evening+Dress+1',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Evening+Dress+2',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Evening+Dress+3',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Evening+Dress+4',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Evening+Dress+5'
        ],
        featured: true
    },
    {
        id: 4,
        name: 'بليزر مصمم',
        category: 'womens-clothing',
        categoryName: "ملابس نسائية",
        price: '950 درهم',
        description: 'بليزر راقي بقصة عصرية. مثالي للعمل أو للاستخدام اليومي.',
        images: [
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Blazer+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Blazer+2',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Blazer+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Blazer+4',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Blazer+5'
        ],
        featured: false
    },
    // Watches
    {
        id: 5,
        name: 'ساعة ذهبية فاخرة',
        category: 'watches',
        categoryName: 'ساعات',
        price: '3500 درهم',
        description: 'ساعة ذهبية فاخرة بحركة سويسرية. أناقة ودقة خالدة.',
        images: [
            'https://via.placeholder.com/800/d4af37/1a1a1a?text=Gold+Watch+1',
            'https://via.placeholder.com/800/c9a52e/1a1a1a?text=Gold+Watch+2',
            'https://via.placeholder.com/800/d4af37/1a1a1a?text=Gold+Watch+3',
            'https://via.placeholder.com/800/c9a52e/1a1a1a?text=Gold+Watch+4',
            'https://via.placeholder.com/800/d4af37/1a1a1a?text=Gold+Watch+5'
        ],
        featured: true
    },
    {
        id: 6,
        name: 'ساعة فضية كلاسيكية',
        category: 'watches',
        categoryName: 'ساعات',
        price: '2200 درهم',
        description: 'ساعة فضية أنيقة بحزام جلدي. تصميم كلاسيكي يلتقي بالتكنولوجيا العصرية.',
        images: [
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Silver+Watch+1',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Silver+Watch+2',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Silver+Watch+3',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Silver+Watch+4',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Silver+Watch+5'
        ],
        featured: false
    },
    // Perfumes
    {
        id: 7,
        name: 'عطر فاخر',
        category: 'perfumes',
        categoryName: 'عطور',
        price: '650 درهم',
        description: 'عطر فاخر برائحة طويلة الأمد. نفحات من الياسمين والفانيليا.',
        images: [
            'https://via.placeholder.com/800/f8f6f0/666?text=Perfume+1',
            'https://via.placeholder.com/800/ffffff/666?text=Perfume+2',
            'https://via.placeholder.com/800/f8f6f0/666?text=Perfume+3',
            'https://via.placeholder.com/800/ffffff/666?text=Perfume+4',
            'https://via.placeholder.com/800/f8f6f0/666?text=Perfume+5'
        ],
        featured: true
    },
    {
        id: 8,
        name: 'مجموعة عطور حصرية',
        category: 'perfumes',
        categoryName: 'عطور',
        price: '850 درهم',
        description: 'عطر إصدار محدود بمزيج فريد. رائحة تعرّف الفخامة.',
        images: [
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Perfume+Collection+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Perfume+Collection+2',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Perfume+Collection+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Perfume+Collection+4',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Perfume+Collection+5'
        ],
        featured: false
    },
    // Jewelry
    {
        id: 9,
        name: 'طقم قلادة ذهبية',
        category: 'jewelry',
        categoryName: 'مجوهرات',
        price: '2800 درهم',
        description: 'قلادة ذهبية راقية مع أقراط متطابقة. مصنوعة يدوياً بدقة فائقة.',
        images: [
            'https://via.placeholder.com/800/d4af37/1a1a1a?text=Necklace+Set+1',
            'https://via.placeholder.com/800/c9a52e/1a1a1a?text=Necklace+Set+2',
            'https://via.placeholder.com/800/d4af37/1a1a1a?text=Necklace+Set+3',
            'https://via.placeholder.com/800/c9a52e/1a1a1a?text=Necklace+Set+4',
            'https://via.placeholder.com/800/d4af37/1a1a1a?text=Necklace+Set+5'
        ],
        featured: true
    },
    {
        id: 10,
        name: 'خاتم ماسي',
        category: 'jewelry',
        categoryName: 'مجوهرات',
        price: '4200 درهم',
        description: 'خاتم ماسي مذهل بإطار من البلاتين. رمز الأناقة والرقي.',
        images: [
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Diamond+Ring+1',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Diamond+Ring+2',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Diamond+Ring+3',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Diamond+Ring+4',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Diamond+Ring+5'
        ],
        featured: false
    },
    // Additional Men's Clothing Products (3-10)
    {
        id: 11,
        name: 'بدلة زرقاء قاطبة',
        category: 'mens-clothing',
        categoryName: "ملابس رجالية",
        price: '2100 درهم',
        description: 'بدلة زرقاء أنيقة بقصة عصرية قاطبة. مثالية للأعمال والفعاليات الرسمية.',
        images: [
            'https://via.placeholder.com/800/1a1a3a/d4af37?text=Navy+Suit+1',
            'https://via.placeholder.com/800/2c2c4c/d4af37?text=Navy+Suit+2',
            'https://via.placeholder.com/800/1a1a3a/d4af37?text=Navy+Suit+3',
            'https://via.placeholder.com/800/2c2c4c/d4af37?text=Navy+Suit+4',
            'https://via.placeholder.com/800/1a1a3a/d4af37?text=Navy+Suit+5'
        ],
        featured: false
    },
    {
        id: 12,
        name: 'معطف كشمير شتوي',
        category: 'mens-clothing',
        categoryName: "ملابس رجالية",
        price: '2800 درهم',
        description: 'معطف كشمير فاخر للشتاء. ناعم جداً ودافئ بتصميم أنيق.',
        images: [
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Winter+Coat+1',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Winter+Coat+2',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Winter+Coat+3',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Winter+Coat+4',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Winter+Coat+5'
        ],
        featured: true
    },
    {
        id: 13,
        name: 'جينز مصمم',
        category: 'mens-clothing',
        categoryName: "ملابس رجالية",
        price: '750 درهم',
        description: 'جينز عالي الجودة بقصة مثالية. مريح وأنيق للاستخدام اليومي.',
        images: [
            'https://via.placeholder.com/800/1a3a5a/d4af37?text=Jeans+1',
            'https://via.placeholder.com/800/2c4c6c/d4af37?text=Jeans+2',
            'https://via.placeholder.com/800/1a3a5a/d4af37?text=Jeans+3',
            'https://via.placeholder.com/800/2c4c6c/d4af37?text=Jeans+4',
            'https://via.placeholder.com/800/1a3a5a/d4af37?text=Jeans+5'
        ],
        featured: false
    },
    {
        id: 14,
        name: 'مجموعة قمصان بولو',
        category: 'mens-clothing',
        categoryName: "ملابس رجالية",
        price: '380 درهم',
        description: 'قمصان بولو كلاسيكية بألوان متعددة. قماش قطني عالي الجودة بقصة مثالية.',
        images: [
            'https://via.placeholder.com/800/ffffff/666?text=Polo+Shirt+1',
            'https://via.placeholder.com/800/f5f5f5/666?text=Polo+Shirt+2',
            'https://via.placeholder.com/800/ffffff/666?text=Polo+Shirt+3',
            'https://via.placeholder.com/800/f5f5f5/666?text=Polo+Shirt+4',
            'https://via.placeholder.com/800/ffffff/666?text=Polo+Shirt+5'
        ],
        featured: false
    },
    {
        id: 15,
        name: 'أحذية رسمية جلدية',
        category: 'mens-clothing',
        categoryName: "ملابس رجالية",
        price: '890 درهم',
        description: 'أحذية رسمية جلدية مصنوعة يدوياً. نمط أوكسفورد كلاسيكي بجودة فاخرة.',
        images: [
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Dress+Shoes+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Dress+Shoes+2',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Dress+Shoes+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Dress+Shoes+4',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Dress+Shoes+5'
        ],
        featured: false
    },
    {
        id: 16,
        name: 'معطف ترينش من خليط الصوف',
        category: 'mens-clothing',
        categoryName: "ملابس رجالية",
        price: '1650 درهم',
        description: 'معطف ترينش راقي من خليط الصوف. أسلوب خالد بأناقة عصرية.',
        images: [
            'https://via.placeholder.com/800/3a3a3a/d4af37?text=Trench+Coat+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Trench+Coat+2',
            'https://via.placeholder.com/800/3a3a3a/d4af37?text=Trench+Coat+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Trench+Coat+4',
            'https://via.placeholder.com/800/3a3a3a/d4af37?text=Trench+Coat+5'
        ],
        featured: false
    },
    {
        id: 17,
        name: 'مجموعة تي شيرت قطني',
        category: 'mens-clothing',
        categoryName: "ملابس رجالية",
        price: '320 درهم',
        description: 'تي شيرتات قطنية عالية الجودة بألوان متعددة. ناعمة ومريحة ومتعددة الاستخدامات.',
        images: [
            'https://via.placeholder.com/800/f5f5f5/666?text=T-Shirt+Set+1',
            'https://via.placeholder.com/800/ffffff/666?text=T-Shirt+Set+2',
            'https://via.placeholder.com/800/f5f5f5/666?text=T-Shirt+Set+3',
            'https://via.placeholder.com/800/ffffff/666?text=T-Shirt+Set+4',
            'https://via.placeholder.com/800/f5f5f5/666?text=T-Shirt+Set+5'
        ],
        featured: false
    },
    {
        id: 18,
        name: 'صدرية مخصصة',
        category: 'mens-clothing',
        categoryName: "ملابس رجالية",
        price: '580 درهم',
        description: 'صدرية أنيقة مخصصة. إضافة مثالية للملابس الرسمية أو شبه الرسمية.',
        images: [
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Waistcoat+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Waistcoat+2',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Waistcoat+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Waistcoat+4',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Waistcoat+5'
        ],
        featured: false
    },
    // Additional Women's Clothing Products (3-10)
    {
        id: 19,
        name: 'فستان سهرة حريري',
        category: 'womens-clothing',
        categoryName: "ملابس نسائية",
        price: '3200 درهم',
        description: 'فستان سهرة حريري فاخر بتصميم متدفق. مثالي للمناسبات الخاصة.',
        images: [
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Silk+Gown+1',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Silk+Gown+2',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Silk+Gown+3',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Silk+Gown+4',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Silk+Gown+5'
        ],
        featured: true
    },
    {
        id: 20,
        name: 'فستان صيفي غير رسمي',
        category: 'womens-clothing',
        categoryName: "ملابس نسائية",
        price: '520 درهم',
        description: 'فستان صيفي متدفق بقماش خفيف. مريح وأنيق للطقس الدافئ.',
        images: [
            'https://via.placeholder.com/800/f8f6f0/d4af37?text=Summer+Dress+1',
            'https://via.placeholder.com/800/ffffff/d4af37?text=Summer+Dress+2',
            'https://via.placeholder.com/800/f8f6f0/d4af37?text=Summer+Dress+3',
            'https://via.placeholder.com/800/ffffff/d4af37?text=Summer+Dress+4',
            'https://via.placeholder.com/800/f8f6f0/d4af37?text=Summer+Dress+5'
        ],
        featured: false
    },
    {
        id: 21,
        name: 'معطف صوفي شتوي',
        category: 'womens-clothing',
        categoryName: "ملابس نسائية",
        price: '1950 درهم',
        description: 'معطف صوفي أنيق للشتاء. دافئ وأنيق ومثالي للفصول الباردة.',
        images: [
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Wool+Coat+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Wool+Coat+2',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Wool+Coat+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Wool+Coat+4',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Wool+Coat+5'
        ],
        featured: false
    },
    {
        id: 22,
        name: 'حقيبة يد مصممة',
        category: 'womens-clothing',
        categoryName: "ملابس نسائية",
        price: '1450 درهم',
        description: 'حقيبة يد فاخرة مصممة من جلد عالي الجودة. واسعة ومصنوعة بأناقة.',
        images: [
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Handbag+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Handbag+2',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Handbag+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Handbag+4',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Handbag+5'
        ],
        featured: true
    },
    {
        id: 23,
        name: 'طقم تنورة أنيق',
        category: 'womens-clothing',
        categoryName: "ملابس نسائية",
        price: '680 درهم',
        description: 'طقم تنورة وبلوزة راقي. متعدد الاستخدامات للمكتب أو المناسبات غير الرسمية.',
        images: [
            'https://via.placeholder.com/800/f5f5f5/666?text=Skirt+Set+1',
            'https://via.placeholder.com/800/ffffff/666?text=Skirt+Set+2',
            'https://via.placeholder.com/800/f5f5f5/666?text=Skirt+Set+3',
            'https://via.placeholder.com/800/ffffff/666?text=Skirt+Set+4',
            'https://via.placeholder.com/800/f5f5f5/666?text=Skirt+Set+5'
        ],
        featured: false
    },
    {
        id: 24,
        name: 'أحذية بكعب عالي',
        category: 'womens-clothing',
        categoryName: "ملابس نسائية",
        price: '720 درهم',
        description: 'أحذية بكعب عالي كلاسيكية من جلد فاخر. تصميم أنيق ومريح.',
        images: [
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Heels+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Heels+2',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Heels+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Heels+4',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Heels+5'
        ],
        featured: false
    },
    {
        id: 25,
        name: 'سترة كشمير',
        category: 'womens-clothing',
        categoryName: "ملابس نسائية",
        price: '850 درهم',
        description: 'سترة كشمير فاخرة. ناعمة جداً ودافئة، مثالية للأناقة اليومية.',
        images: [
            'https://via.placeholder.com/800/f8f6f0/d4af37?text=Cashmere+Sweater+1',
            'https://via.placeholder.com/800/ffffff/d4af37?text=Cashmere+Sweater+2',
            'https://via.placeholder.com/800/f8f6f0/d4af37?text=Cashmere+Sweater+3',
            'https://via.placeholder.com/800/ffffff/d4af37?text=Cashmere+Sweater+4',
            'https://via.placeholder.com/800/f8f6f0/d4af37?text=Cashmere+Sweater+5'
        ],
        featured: false
    },
    {
        id: 26,
        name: 'جاكيت دينيم',
        category: 'womens-clothing',
        categoryName: "ملابس نسائية",
        price: '580 درهم',
        description: 'جاكيت دينيم كلاسيكي بقصة عصرية. قطعة متعددة الاستخدامات لأي خزانة.',
        images: [
            'https://via.placeholder.com/800/1a3a5a/d4af37?text=Denim+Jacket+1',
            'https://via.placeholder.com/800/2c4c6c/d4af37?text=Denim+Jacket+2',
            'https://via.placeholder.com/800/1a3a5a/d4af37?text=Denim+Jacket+3',
            'https://via.placeholder.com/800/2c4c6c/d4af37?text=Denim+Jacket+4',
            'https://via.placeholder.com/800/1a3a5a/d4af37?text=Denim+Jacket+5'
        ],
        featured: false
    },
    // Additional Watches (3-10)
    {
        id: 27,
        name: 'ساعة غوص',
        category: 'watches',
        categoryName: 'ساعات',
        price: '2800 درهم',
        description: 'ساعة غوص احترافية مقاومة للماء. تصميم قوي يلتقي بالأناقة.',
        images: [
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Diver+Watch+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Diver+Watch+2',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Diver+Watch+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Diver+Watch+4',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Diver+Watch+5'
        ],
        featured: false
    },
    {
        id: 28,
        name: 'ساعة كرونوغراف',
        category: 'watches',
        categoryName: 'ساعات',
        price: '3200 درهم',
        description: 'ساعة كرونوغراف رياضية بوظائف متعددة. دقة التوقيت والأسلوب مجتمعان.',
        images: [
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Chronograph+1',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Chronograph+2',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Chronograph+3',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Chronograph+4',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Chronograph+5'
        ],
        featured: true
    },
    {
        id: 29,
        name: 'ساعة ذهب وردي',
        category: 'watches',
        categoryName: 'ساعات',
        price: '3800 درهم',
        description: 'ساعة ذهب وردي أنيقة مع قرص من عرق اللؤلؤ. تصميم فاخر أنثوي.',
        images: [
            'https://via.placeholder.com/800/d4a5a5/1a1a1a?text=Rose+Gold+Watch+1',
            'https://via.placeholder.com/800/e5b6b6/1a1a1a?text=Rose+Gold+Watch+2',
            'https://via.placeholder.com/800/d4a5a5/1a1a1a?text=Rose+Gold+Watch+3',
            'https://via.placeholder.com/800/e5b6b6/1a1a1a?text=Rose+Gold+Watch+4',
            'https://via.placeholder.com/800/d4a5a5/1a1a1a?text=Rose+Gold+Watch+5'
        ],
        featured: false
    },
    {
        id: 30,
        name: 'ساعة ذكية',
        category: 'watches',
        categoryName: 'ساعات',
        price: '2500 درهم',
        description: 'ساعة ذكية عصرية مع تتبع اللياقة البدنية. التقنية تلتقي بتصميم الساعة الكلاسيكي.',
        images: [
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Smart+Watch+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Smart+Watch+2',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Smart+Watch+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Smart+Watch+4',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Smart+Watch+5'
        ],
        featured: false
    },
    {
        id: 31,
        name: 'ساعة بحزام جلدي',
        category: 'watches',
        categoryName: 'ساعات',
        price: '1800 درهم',
        description: 'ساعة كلاسيكية بحزام جلدي أصلي. تصميم خالد للأناقة اليومية.',
        images: [
            'https://via.placeholder.com/800/3a2a1a/d4af37?text=Leather+Watch+1',
            'https://via.placeholder.com/800/4a3a2a/d4af37?text=Leather+Watch+2',
            'https://via.placeholder.com/800/3a2a1a/d4af37?text=Leather+Watch+3',
            'https://via.placeholder.com/800/4a3a2a/d4af37?text=Leather+Watch+4',
            'https://via.placeholder.com/800/3a2a1a/d4af37?text=Leather+Watch+5'
        ],
        featured: false
    },
    {
        id: 32,
        name: 'ساعة مينيماليست',
        category: 'watches',
        categoryName: 'ساعات',
        price: '1650 درهم',
        description: 'تصميم مينيماليست أنيق بخطوط نظيفة. أناقة متكتمة للأسلوب العصري.',
        images: [
            'https://via.placeholder.com/800/ffffff/1a1a1a?text=Minimalist+Watch+1',
            'https://via.placeholder.com/800/f5f5f5/1a1a1a?text=Minimalist+Watch+2',
            'https://via.placeholder.com/800/ffffff/1a1a1a?text=Minimalist+Watch+3',
            'https://via.placeholder.com/800/f5f5f5/1a1a1a?text=Minimalist+Watch+4',
            'https://via.placeholder.com/800/ffffff/1a1a1a?text=Minimalist+Watch+5'
        ],
        featured: false
    },
    {
        id: 33,
        name: 'ساعة بإطار ماسي',
        category: 'watches',
        categoryName: 'ساعات',
        price: '5200 درهم',
        description: 'ساعة فاخرة بإطار ماسي. الأناقة والرقي في أسمى صورهما.',
        images: [
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Diamond+Bezel+1',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Diamond+Bezel+2',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Diamond+Bezel+3',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Diamond+Bezel+4',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Diamond+Bezel+5'
        ],
        featured: true
    },
    {
        id: 34,
        name: 'ساعة بطابع قديم',
        category: 'watches',
        categoryName: 'ساعات',
        price: '1950 درهم',
        description: 'ساعة مستوحاة من الماضي بسحر قديم. تصميم كلاسيكي مع موثوقية عصرية.',
        images: [
            'https://via.placeholder.com/800/3a3a2a/d4af37?text=Vintage+Watch+1',
            'https://via.placeholder.com/800/4a4a3a/d4af37?text=Vintage+Watch+2',
            'https://via.placeholder.com/800/3a3a2a/d4af37?text=Vintage+Watch+3',
            'https://via.placeholder.com/800/4a4a3a/d4af37?text=Vintage+Watch+4',
            'https://via.placeholder.com/800/3a3a2a/d4af37?text=Vintage+Watch+5'
        ],
        featured: false
    },
    // Additional Perfumes (3-10)
    {
        id: 35,
        name: 'عطر حمضيات منعش',
        category: 'perfumes',
        categoryName: 'عطور',
        price: '580 درهم',
        description: 'عطر حمضيات منعش بنفحات من الليمون والبرغموت. مثالي للنهار.',
        images: [
            'https://via.placeholder.com/800/fff8dc/666?text=Citrus+Perfume+1',
            'https://via.placeholder.com/800/ffffff/666?text=Citrus+Perfume+2',
            'https://via.placeholder.com/800/fff8dc/666?text=Citrus+Perfume+3',
            'https://via.placeholder.com/800/ffffff/666?text=Citrus+Perfume+4',
            'https://via.placeholder.com/800/fff8dc/666?text=Citrus+Perfume+5'
        ],
        featured: false
    },
    {
        id: 36,
        name: 'عطر توابل شرقية',
        category: 'perfumes',
        categoryName: 'عطور',
        price: '720 درهم',
        description: 'عطر شرقي غريب بتوابل دافئة وعنبر. غامض وجذاب.',
        images: [
            'https://via.placeholder.com/800/2c1a1a/d4af37?text=Oriental+Perfume+1',
            'https://via.placeholder.com/800/3a2a2a/d4af37?text=Oriental+Perfume+2',
            'https://via.placeholder.com/800/2c1a1a/d4af37?text=Oriental+Perfume+3',
            'https://via.placeholder.com/800/3a2a2a/d4af37?text=Oriental+Perfume+4',
            'https://via.placeholder.com/800/2c1a1a/d4af37?text=Oriental+Perfume+5'
        ],
        featured: true
    },
    {
        id: 37,
        name: 'عطر باقة زهور',
        category: 'perfumes',
        categoryName: 'عطور',
        price: '680 درهم',
        description: 'مزيج زهري رقيق من الورد والياسمين. عطر رومانسي وأنثوي.',
        images: [
            'https://via.placeholder.com/800/f8f0f8/666?text=Floral+Perfume+1',
            'https://via.placeholder.com/800/ffffff/666?text=Floral+Perfume+2',
            'https://via.placeholder.com/800/f8f0f8/666?text=Floral+Perfume+3',
            'https://via.placeholder.com/800/ffffff/666?text=Floral+Perfume+4',
            'https://via.placeholder.com/800/f8f0f8/666?text=Floral+Perfume+5'
        ],
        featured: false
    },
    {
        id: 38,
        name: 'عطر خشبي مسك',
        category: 'perfumes',
        categoryName: 'عطور',
        price: '750 درهم',
        description: 'عطر خشبي ذكوري بالصندل والمسك. جريء وراقي.',
        images: [
            'https://via.placeholder.com/800/3a2a1a/d4af37?text=Woody+Perfume+1',
            'https://via.placeholder.com/800/4a3a2a/d4af37?text=Woody+Perfume+2',
            'https://via.placeholder.com/800/3a2a1a/d4af37?text=Woody+Perfume+3',
            'https://via.placeholder.com/800/4a3a2a/d4af37?text=Woody+Perfume+4',
            'https://via.placeholder.com/800/3a2a1a/d4af37?text=Woody+Perfume+5'
        ],
        featured: false
    },
    {
        id: 39,
        name: 'عطر نسيم المحيط',
        category: 'perfumes',
        categoryName: 'عطور',
        price: '620 درهم',
        description: 'عطر مائي منعش بنفحات بحرية. رائحة خفيفة ومنشطة.',
        images: [
            'https://via.placeholder.com/800/e0f0ff/666?text=Ocean+Perfume+1',
            'https://via.placeholder.com/800/f0f8ff/666?text=Ocean+Perfume+2',
            'https://via.placeholder.com/800/e0f0ff/666?text=Ocean+Perfume+3',
            'https://via.placeholder.com/800/f0f8ff/666?text=Ocean+Perfume+4',
            'https://via.placeholder.com/800/e0f0ff/666?text=Ocean+Perfume+5'
        ],
        featured: false
    },
    {
        id: 40,
        name: 'كولونيا فاخرة',
        category: 'perfumes',
        categoryName: 'عطور',
        price: '920 درهم',
        description: 'كولونيا رجالية فاخرة بمزيج راقي. طويلة الأمد ومميزة.',
        images: [
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Cologne+1',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Cologne+2',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Cologne+3',
            'https://via.placeholder.com/800/2c2c2c/d4af37?text=Cologne+4',
            'https://via.placeholder.com/800/1a1a1a/d4af37?text=Cologne+5'
        ],
        featured: false
    },
    {
        id: 41,
        name: 'عطر فانيليا حلو',
        category: 'perfumes',
        categoryName: 'عطور',
        price: '690 درهم',
        description: 'عطر حلو بالفانيليا والكراميل. شهي ودافئ.',
        images: [
            'https://via.placeholder.com/800/fff8dc/666?text=Vanilla+Perfume+1',
            'https://via.placeholder.com/800/fffff0/666?text=Vanilla+Perfume+2',
            'https://via.placeholder.com/800/fff8dc/666?text=Vanilla+Perfume+3',
            'https://via.placeholder.com/800/fffff0/666?text=Vanilla+Perfume+4',
            'https://via.placeholder.com/800/fff8dc/666?text=Vanilla+Perfume+5'
        ],
        featured: false
    },
    {
        id: 42,
        name: 'مجموعة عطور التوقيع',
        category: 'perfumes',
        categoryName: 'عطور',
        price: '1200 درهم',
        description: 'مجموعة عطور فاخرة بروائح متعددة. مجموعة هدايا مثالية.',
        images: [
            'https://via.placeholder.com/800/f8f6f0/666?text=Perfume+Set+1',
            'https://via.placeholder.com/800/ffffff/666?text=Perfume+Set+2',
            'https://via.placeholder.com/800/f8f6f0/666?text=Perfume+Set+3',
            'https://via.placeholder.com/800/ffffff/666?text=Perfume+Set+4',
            'https://via.placeholder.com/800/f8f6f0/666?text=Perfume+Set+5'
        ],
        featured: true
    },
    // Additional Jewelry (3-10)
    {
        id: 43,
        name: 'أقراط لؤلؤ',
        category: 'jewelry',
        categoryName: 'مجوهرات',
        price: '980 درهم',
        description: 'أقراط لؤلؤ أنيقة متدلية. جمال ورقي خالدان.',
        images: [
            'https://via.placeholder.com/800/ffffff/d4af37?text=Pearl+Earrings+1',
            'https://via.placeholder.com/800/f8f8f8/d4af37?text=Pearl+Earrings+2',
            'https://via.placeholder.com/800/ffffff/d4af37?text=Pearl+Earrings+3',
            'https://via.placeholder.com/800/f8f8f8/d4af37?text=Pearl+Earrings+4',
            'https://via.placeholder.com/800/ffffff/d4af37?text=Pearl+Earrings+5'
        ],
        featured: false
    },
    {
        id: 44,
        name: 'سوار فضي',
        category: 'jewelry',
        categoryName: 'مجوهرات',
        price: '650 درهم',
        description: 'سوار فضي عالي الجودة بتصميم معقد. إكسسوار أنيق ومتعدد الاستخدامات.',
        images: [
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Silver+Bracelet+1',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Silver+Bracelet+2',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Silver+Bracelet+3',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Silver+Bracelet+4',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Silver+Bracelet+5'
        ],
        featured: false
    },
    {
        id: 45,
        name: 'قلادة سلسلة ذهبية',
        category: 'jewelry',
        categoryName: 'مجوهرات',
        price: '1850 درهم',
        description: 'قلادة سلسلة ذهبية كلاسيكية بأطوال متنوعة. قطعة مجوهرات فاخرة أساسية.',
        images: [
            'https://via.placeholder.com/800/d4af37/1a1a1a?text=Gold+Chain+1',
            'https://via.placeholder.com/800/c9a52e/1a1a1a?text=Gold+Chain+2',
            'https://via.placeholder.com/800/d4af37/1a1a1a?text=Gold+Chain+3',
            'https://via.placeholder.com/800/c9a52e/1a1a1a?text=Gold+Chain+4',
            'https://via.placeholder.com/800/d4af37/1a1a1a?text=Gold+Chain+5'
        ],
        featured: false
    },
    {
        id: 46,
        name: 'أقراط ماسية',
        category: 'jewelry',
        categoryName: 'مجوهرات',
        price: '3800 درهم',
        description: 'أقراط ماسية مذهلة. بريق متألق للمناسبات الخاصة.',
        images: [
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Diamond+Earrings+1',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Diamond+Earrings+2',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Diamond+Earrings+3',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Diamond+Earrings+4',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Diamond+Earrings+5'
        ],
        featured: true
    },
    {
        id: 47,
        name: 'قلادة زمردية',
        category: 'jewelry',
        categoryName: 'مجوهرات',
        price: '3200 درهم',
        description: 'قلادة زمردية رائعة على سلسلة ذهبية. حجر كريم أخضر نابض بالحياة في إطار أنيق.',
        images: [
            'https://via.placeholder.com/800/2d5016/d4af37?text=Emerald+Pendant+1',
            'https://via.placeholder.com/800/3d6026/d4af37?text=Emerald+Pendant+2',
            'https://via.placeholder.com/800/2d5016/d4af37?text=Emerald+Pendant+3',
            'https://via.placeholder.com/800/3d6026/d4af37?text=Emerald+Pendant+4',
            'https://via.placeholder.com/800/2d5016/d4af37?text=Emerald+Pendant+5'
        ],
        featured: false
    },
    {
        id: 48,
        name: 'سوار تنس',
        category: 'jewelry',
        categoryName: 'مجوهرات',
        price: '4500 درهم',
        description: 'سوار تنس كلاسيكي مع الماس. خط متواصل أنيق من البريق.',
        images: [
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Tennis+Bracelet+1',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Tennis+Bracelet+2',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Tennis+Bracelet+3',
            'https://via.placeholder.com/800/d3d3d3/1a1a1a?text=Tennis+Bracelet+4',
            'https://via.placeholder.com/800/c0c0c0/1a1a1a?text=Tennis+Bracelet+5'
        ],
        featured: true
    },
    {
        id: 49,
        name: 'خاتم ذهب وردي',
        category: 'jewelry',
        categoryName: 'مجوهرات',
        price: '1650 درهم',
        description: 'خاتم ذهب وردي رقيق بتفاصيل معقدة. تصميم أنثوي وأنيق.',
        images: [
            'https://via.placeholder.com/800/d4a5a5/1a1a1a?text=Rose+Gold+Ring+1',
            'https://via.placeholder.com/800/e5b6b6/1a1a1a?text=Rose+Gold+Ring+2',
            'https://via.placeholder.com/800/d4a5a5/1a1a1a?text=Rose+Gold+Ring+3',
            'https://via.placeholder.com/800/e5b6b6/1a1a1a?text=Rose+Gold+Ring+4',
            'https://via.placeholder.com/800/d4a5a5/1a1a1a?text=Rose+Gold+Ring+5'
        ],
        featured: false
    },
    {
        id: 50,
        name: 'طقم ياقوت وذهب',
        category: 'jewelry',
        categoryName: 'مجوهرات',
        price: '5200 درهم',
        description: 'طقم مجوهرات ياقوت وذهب فاخر يتضمن قلادة وأقراط وخاتم.',
        images: [
            'https://via.placeholder.com/800/8b0000/d4af37?text=Ruby+Set+1',
            'https://via.placeholder.com/800/a02020/d4af37?text=Ruby+Set+2',
            'https://via.placeholder.com/800/8b0000/d4af37?text=Ruby+Set+3',
            'https://via.placeholder.com/800/a02020/d4af37?text=Ruby+Set+4',
            'https://via.placeholder.com/800/8b0000/d4af37?text=Ruby+Set+5'
        ],
        featured: false
    }
];

// ============================================
// STATE MANAGEMENT
// ============================================

let currentCategory = 'all';
let currentProductModal = null;

// ============================================
// DOM ELEMENTS
// ============================================

const productsGrid = document.getElementById('productsGrid');
const featuredProducts = document.getElementById('featuredProducts');
const filterButtons = document.querySelectorAll('.filter-btn');
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Generate WhatsApp URL with pre-filled message
 */
function generateWhatsAppURL(product) {
    const message = `مرحباً، أود أن أطلب:\nالمنتج: ${product.name}\nالفئة: ${product.categoryName}\nالسعر: ${product.price}`;
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;
}

/**
 * Create product card HTML
 */
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.category = product.category;
    card.dataset.productId = product.id;
    
    // Main image
    const imageContainer = document.createElement('div');
    imageContainer.className = 'product-image-container';
    const mainImage = document.createElement('img');
    mainImage.className = 'product-main-image';
    mainImage.src = product.images[0];
    mainImage.alt = product.name;
    mainImage.loading = 'lazy';
    imageContainer.appendChild(mainImage);
    
    // Thumbnails
    const thumbnailsContainer = document.createElement('div');
    thumbnailsContainer.className = 'product-thumbnails';
    product.images.forEach((image, index) => {
        const thumbnail = document.createElement('img');
        thumbnail.className = `product-thumbnail ${index === 0 ? 'active' : ''}`;
        thumbnail.src = image;
        thumbnail.alt = `${product.name} - View ${index + 1}`;
        thumbnail.dataset.index = index;
        thumbnail.addEventListener('click', (e) => {
            e.stopPropagation();
            changeProductImage(card, index, product.images);
        });
        thumbnailsContainer.appendChild(thumbnail);
    });
    
    // Product info
    const productInfo = document.createElement('div');
    productInfo.className = 'product-info';
    
    const category = document.createElement('div');
    category.className = 'product-category';
    category.textContent = product.categoryName;
    
    const name = document.createElement('h3');
    name.className = 'product-name';
    name.textContent = product.name;
    
    const description = document.createElement('p');
    description.className = 'product-description';
    description.textContent = product.description;
    
    const price = document.createElement('div');
    price.className = 'product-price';
    price.textContent = product.price;
    
    const whatsappBtn = document.createElement('a');
    whatsappBtn.className = 'whatsapp-btn';
    whatsappBtn.href = generateWhatsAppURL(product);
    whatsappBtn.target = '_blank';
    whatsappBtn.rel = 'noopener noreferrer';
    whatsappBtn.textContent = 'اطلب عبر واتساب';
    whatsappBtn.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    productInfo.appendChild(category);
    productInfo.appendChild(name);
    productInfo.appendChild(description);
    productInfo.appendChild(price);
    productInfo.appendChild(whatsappBtn);
    
    card.appendChild(imageContainer);
    card.appendChild(thumbnailsContainer);
    card.appendChild(productInfo);
    
    // Open modal on card click
    card.addEventListener('click', () => {
        openProductModal(product);
    });
    
    return card;
}

/**
 * Change product main image when thumbnail is clicked
 */
function changeProductImage(card, imageIndex, images) {
    const mainImage = card.querySelector('.product-main-image');
    const thumbnails = card.querySelectorAll('.product-thumbnail');
    
    // Update main image
    mainImage.src = images[imageIndex];
    mainImage.alt = `Product image ${imageIndex + 1}`;
    
    // Update active thumbnail
    thumbnails.forEach((thumb, index) => {
        if (index === imageIndex) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

/**
 * Render products based on current category filter
 */
function renderProducts() {
    // Clear existing products
    productsGrid.innerHTML = '';
    
    // Filter products
    const filteredProducts = currentCategory === 'all' 
        ? products 
        : products.filter(p => p.category === currentCategory);
    
    // Render products
    filteredProducts.forEach(product => {
        const card = createProductCard(product);
        productsGrid.appendChild(card);
    });
    
    // Update active filter button
    filterButtons.forEach(btn => {
        if (btn.dataset.category === currentCategory) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

/**
 * Render featured products
 */
function renderFeaturedProducts() {
    featuredProducts.innerHTML = '';
    
    const featured = products.filter(p => p.featured);
    
    featured.forEach(product => {
        const card = createProductCard(product);
        featuredProducts.appendChild(card);
    });
}

/**
 * Open product modal with image gallery
 */
function openProductModal(product) {
    currentProductModal = product;
    
    modalBody.innerHTML = '';
    
    // Image container
    const imageContainer = document.createElement('div');
    imageContainer.className = 'modal-image-container';
    const mainImage = document.createElement('img');
    mainImage.className = 'modal-main-image';
    mainImage.src = product.images[0];
    mainImage.alt = product.name;
    mainImage.id = 'modalMainImage';
    imageContainer.appendChild(mainImage);
    
    // Thumbnails
    const thumbnailsContainer = document.createElement('div');
    thumbnailsContainer.className = 'modal-thumbnails';
    product.images.forEach((image, index) => {
        const thumbnail = document.createElement('img');
        thumbnail.className = `modal-thumbnail ${index === 0 ? 'active' : ''}`;
        thumbnail.src = image;
        thumbnail.alt = `${product.name} - View ${index + 1}`;
        thumbnail.dataset.index = index;
        thumbnail.addEventListener('click', () => {
            changeModalImage(index, product.images);
        });
        thumbnailsContainer.appendChild(thumbnail);
    });
    
    // Product info
    const productInfo = document.createElement('div');
    productInfo.className = 'modal-product-info';
    
    const category = document.createElement('div');
    category.className = 'modal-product-category';
    category.textContent = product.categoryName;
    
    const name = document.createElement('h2');
    name.className = 'modal-product-name';
    name.textContent = product.name;
    
    const description = document.createElement('p');
    description.className = 'modal-product-description';
    description.textContent = product.description;
    
    const price = document.createElement('div');
    price.className = 'modal-product-price';
    price.textContent = product.price;
    
    const whatsappBtn = document.createElement('a');
    whatsappBtn.className = 'whatsapp-btn';
    whatsappBtn.href = generateWhatsAppURL(product);
    whatsappBtn.target = '_blank';
    whatsappBtn.rel = 'noopener noreferrer';
    whatsappBtn.textContent = 'اطلب عبر واتساب';
    
    productInfo.appendChild(category);
    productInfo.appendChild(name);
    productInfo.appendChild(description);
    productInfo.appendChild(price);
    productInfo.appendChild(whatsappBtn);
    
    modalBody.appendChild(imageContainer);
    modalBody.appendChild(thumbnailsContainer);
    modalBody.appendChild(productInfo);
    
    // Show modal
    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Change modal main image when thumbnail is clicked
 */
function changeModalImage(imageIndex, images) {
    const mainImage = document.getElementById('modalMainImage');
    const thumbnails = modalBody.querySelectorAll('.modal-thumbnail');
    
    // Update main image
    mainImage.src = images[imageIndex];
    mainImage.alt = `Product image ${imageIndex + 1}`;
    
    // Update active thumbnail
    thumbnails.forEach((thumb, index) => {
        if (index === imageIndex) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

/**
 * Close product modal
 */
function closeProductModal() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
    currentProductModal = null;
}

// ============================================
// EVENT LISTENERS
// ============================================

// Category filter buttons
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        currentCategory = btn.dataset.category;
        renderProducts();
        
        // Smooth scroll to products section
        document.querySelector('.main-content').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Close modal
modalClose.addEventListener('click', closeProductModal);

// Close modal when clicking outside
productModal.addEventListener('click', (e) => {
    if (e.target === productModal) {
        closeProductModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && productModal.classList.contains('active')) {
        closeProductModal();
    }
});

// ============================================
// DARK MODE FUNCTIONALITY
// ============================================

/**
 * Toggle dark mode
 */
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

/**
 * Initialize dark mode from localStorage
 */
function initDarkMode() {
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true') {
        document.body.classList.add('dark-mode');
    }
}

// ============================================
// WHATSAPP FLOATING BUTTON
// ============================================

/**
 * Generate general WhatsApp URL
 */
function generateGeneralWhatsAppURL() {
    const message = `مرحباً، أنا مهتم بمنتجاتكم. هل يمكنكم مساعدتي؟`;
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;
}

// ============================================
// WEEKLY OFFER FUNCTIONALITY
// ============================================

/**
 * Show weekly offer popup
 */
function showWeeklyOffer() {
    if (!weeklyOffer.enabled) return;
    
    // Check if popup was already closed this session
    const offerClosed = sessionStorage.getItem('weeklyOfferClosed');
    if (offerClosed === 'true') return;
    
    // Find the product
    const offerProduct = products.find(p => p.id === weeklyOffer.productId);
    if (!offerProduct) return;
    
    const popup = document.getElementById('weeklyOfferPopup');
    if (!popup) return;
    
    // Extract price number from string (e.g., "1200 درهم" -> 1200)
    const priceMatch = offerProduct.price.match(/(\d+)/);
    if (!priceMatch) return;
    
    const originalPrice = parseInt(priceMatch[1]);
    const discountAmount = Math.round(originalPrice * (weeklyOffer.discount / 100));
    const newPrice = originalPrice - discountAmount;
    
    // Update popup content
    document.getElementById('offerProductImage').src = offerProduct.images[0];
    document.getElementById('offerProductName').textContent = offerProduct.name;
    document.getElementById('offerProductDescription').textContent = offerProduct.description;
    document.getElementById('discountBadge').textContent = `-${weeklyOffer.discount}%`;
    document.getElementById('offerOldPrice').textContent = `${originalPrice} درهم`;
    document.getElementById('offerNewPrice').textContent = `${newPrice} درهم`;
    
    // Generate WhatsApp URL for offer
    const offerMessage = `مرحباً، أود أن أطلب:\nالمنتج: ${offerProduct.name}\nالفئة: ${offerProduct.categoryName}\nالسعر الأصلي: ${originalPrice} درهم\nالسعر بعد الخصم: ${newPrice} درهم\nالخصم: ${weeklyOffer.discount}%\n\nهذا من عرض هذا الأسبوع!`;
    const encodedMessage = encodeURIComponent(offerMessage);
    document.getElementById('offerWhatsAppBtn').href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;
    
    // Show popup
    popup.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Close weekly offer popup
 */
function closeWeeklyOffer() {
    const popup = document.getElementById('weeklyOfferPopup');
    if (popup) {
        popup.classList.remove('active');
        document.body.style.overflow = '';
        // Remember that user closed it this session
        sessionStorage.setItem('weeklyOfferClosed', 'true');
    }
}

// ============================================
// INITIALIZATION
// ============================================

// Initialize the page
function init() {
    // Initialize dark mode
    initDarkMode();
    
    // Render products
    renderFeaturedProducts();
    renderProducts();
    
    // Setup floating buttons
    const darkModeToggle = document.getElementById('darkModeToggle');
    const whatsappFloat = document.getElementById('whatsappFloat');
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
    
    if (whatsappFloat) {
        whatsappFloat.href = generateGeneralWhatsAppURL();
    }
    
    // Setup weekly offer popup
    const offerClose = document.getElementById('offerClose');
    const offerPopup = document.getElementById('weeklyOfferPopup');
    
    if (offerClose) {
        offerClose.addEventListener('click', closeWeeklyOffer);
    }
    
    if (offerPopup) {
        offerPopup.addEventListener('click', (e) => {
            if (e.target === offerPopup) {
                closeWeeklyOffer();
            }
        });
    }
    
    // Show weekly offer after a short delay
    if (weeklyOffer.enabled) {
        setTimeout(() => {
            showWeeklyOffer();
        }, 1000); // Show after 1 second
    }
}

// Run initialization when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

