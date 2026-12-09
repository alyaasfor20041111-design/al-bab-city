import fatimaMosque from '../assets/images/fatima-mosque.jpg'
import minaretMosque from '../assets/images/minaret-mosque.jpg'
import goldDomeMosque from '../assets/images/gold-dome-mosque.jpg'
import peoplesPark from '../assets/images/peoples-park.jpg'
import publicGarden from '../assets/images/public-garden.jpg'
import martyrsGarden from '../assets/images/martyrs-garden.jpg'

export const photos = { fatimaMosque, minaretMosque, goldDomeMosque, peoplesPark }

export const cityCenter = [36.3725, 37.5178]

export const facts = [
  { icon: 'route', value: 38, unit: 'كم', label: 'عن مدينة حلب', note: 'باتجاه الشمال الشرقي' },
  { icon: 'flag', value: 30, unit: 'كم', label: 'عن الحدود التركية', note: 'باتجاه الشمال' },
  { icon: 'users', value: 63069, unit: 'نسمة', label: 'عدد السكان', note: 'حسب تعداد 2004' },
  { icon: 'mountain', value: 534, unit: 'م', label: 'جبل الشيخ عقيل', note: 'المدينة على سفحه الشرقي' },
]

export const landmarkTypes = ['الكل', 'مساجد', 'أسواق', 'آثار', 'حدائق وطبيعة']

export const landmarks = [
  { id: 'fatima', slug: 'fatima-al-zahraa', group: 'مساجد', type: 'مسجد', name: 'جامع السيدة فاطمة الزهراء', image: fatimaMosque, text: 'واجهة حجرية مزخرفة بثلاث بوابات مقنطرة ولوحة باسم الجامع بخط ذهبي.' },
  { id: 'minaret', group: 'مساجد', type: 'مسجد', name: '[اسم الجامع]', image: minaretMosque, text: 'جامع بمئذنة حجرية مربعة على أحد شوارع المدينة.' },
  { id: 'gold-dome', group: 'مساجد', type: 'مسجد', name: '[اسم الجامع]', image: goldDomeMosque, text: 'جامع بقبة ذهبية ومئذنة عالية بتبيّن من بعيد.' },
  { id: 'great-mosque', group: 'مساجد', type: 'مسجد', name: 'الجامع الكبير (الأموي)', icon: 'dome', text: 'أقدم جوامع المدينة، بقلب البلدة القديمة.' },
  { id: 'covered-souq', group: 'أسواق', type: 'سوق', name: 'السوق المسقوف', icon: 'souq', text: 'عمره أكتر من 250 سنة، وفيه أكتر من 200 محل وحِرف قديمة.' },
  { id: 'hal-souq', group: 'أسواق', type: 'سوق', name: 'سوق الهال', icon: 'souq', text: 'افتتح بثمانينيات القرن الماضي، وفيه حوالي 285 محل للخضار والفواكه.' },
  { id: 'marto-souq', group: 'أسواق', type: 'سوق', name: 'سوق ساحة مرطو', icon: 'souq', text: 'سوق بالمنطقة الشمالية من المدينة.' },
  { id: 'batnan', group: 'آثار', type: 'أثر', name: 'تل بطنان', icon: 'tell', text: 'تل أثري بشمال المدينة، فيه لقى من العهدين الحثي والآرامي.' },
  { id: 'paved-road', group: 'آثار', type: 'أثر', name: 'الطريق المرصوف', icon: 'road', text: 'بقايا طريق بشمال المدينة، يُرجَّح إنها من العهد الروماني.' },
  { id: 'public-garden', group: 'حدائق وطبيعة', type: 'حديقة', name: 'الحديقة العامة', image: publicGarden, text: 'حديقة بمدخل مقنطر أخضر وذهبي على دوّار بوسط المدينة.' },
  { id: 'martyrs-garden', group: 'حدائق وطبيعة', type: 'حديقة', name: 'حديقة الشهداء', image: martyrsGarden, text: 'حديقة على شارع رئيسي، وقريبة منها مئذنتين بيبيّنوا من الشارع.' },
  { id: 'peoples-park', group: 'حدائق وطبيعة', type: 'حديقة', name: 'حديقة الشعب', image: peoplesPark, text: 'حديقة عامة بمدخل على شكل قوس، وجنبها دوّار بنصب حجري.' },
  { id: 'aqil', group: 'حدائق وطبيعة', type: 'طبيعة', name: 'جبل الشيخ عقيل', icon: 'mountain', text: 'جبل ارتفاعه 534 م، والمدينة على سفحه الشرقي.' },
]

export const highlights = [
  { name: 'الجامع الكبير', text: 'الجامع الأموي بالبلدة القديمة، قلب المدينة الأقدم.' },
  { name: 'السوق المسقوف', text: 'أكتر من 250 سنة، وفيه أكتر من 200 محل وحرف قديمة.' },
  { name: 'تل بطنان', text: 'تل أثري بشمال المدينة، فيه لقى من العهدين الحثي والآرامي.' },
  { name: 'الطريق المرصوف', text: 'بقايا طريق بشمال المدينة، يُرجَّح إنها من العهد الروماني.' },
]

export const landmarkDetails = {
  'fatima-al-zahraa': {
    summary: 'من أجمل واجهات المدينة الحجرية، بثلاث بوابات مقنطرة ونقوش هندسية.',
    about: '[نبذة عن تاريخ الجامع وسنة بنائه — بانتظار المعلومات الموثّقة]',
    info: [
      { label: 'النوع', value: 'مسجد' },
      { label: 'المدينة', value: 'الباب · محافظة حلب' },
      { label: 'بالجوار', value: 'مطعم برج اللحوم، قبل الجامع بـ30 متر' },
    ],
    features: [
      { title: 'ثلاث بوابات مقنطرة', text: 'أبواب خشب غامقة بزخارف معدنية ذهبية، جوّا أقواس حجرية.' },
      { title: 'واجهة منقوشة', text: 'حجر منحوت بنقوش هندسية متكررة فوق البوابات.' },
      { title: 'لوحة الاسم', text: 'اسم الجامع مكتوب بخط عربي ذهبي على لوحة كحلية فوق المدخل.' },
    ],
  },
}

export const categories = [
  { id: 'all', label: 'الكل' },
  { id: 'land', label: 'المعالم', tag: 'معلم' },
  { id: 'market', label: 'الأسواق', tag: 'سوق' },
  { id: 'food', label: 'المطاعم', tag: 'مطعم' },
  { id: 'health', label: 'المشافي', tag: 'مشفى' },
]

export const places = [
  { cat: 'land', name: 'الجامع الكبير (الأموي)', where: 'البلدة القديمة' },
  { cat: 'land', name: 'جامع السيدة فاطمة الزهراء', where: 'مدينة الباب' },
  { cat: 'land', name: 'تل بطنان الأثري', where: 'شمال المدينة' },
  { cat: 'land', name: 'جبل الشيخ عقيل', where: 'غرب المدينة' },
  { cat: 'land', name: 'حديقة الشعب', where: 'مدينة الباب' },
  { cat: 'market', name: 'السوق المسقوف', where: 'البلدة القديمة', text: 'عمره أكتر من 250 سنة، وفيه أكتر من 200 محل. فيه أسواق فرعية للقماش والخياطين والحدادين والنجارين والذهب واللحامين.' },
  { cat: 'market', name: 'سوق الهال', where: 'المنطقة الشرقية', text: 'افتتح بثمانينيات القرن الماضي، وفيه حوالي 285 محل للخضار والفواكه.' },
  { cat: 'market', name: 'سوق ساحة مرطو', where: 'المنطقة الشمالية', text: 'سوق بالمنطقة الشمالية من المدينة.' },
  { cat: 'food', name: 'مطعم ومنتزه بوابة حلب', where: 'المحلق الغربي، مقابل مشفى الباب الوطني', text: 'مطعم ومنتزه فيه ألعاب للأطفال.' },
  { cat: 'food', name: 'مطعم الوسيم', where: 'طريق حلب، مقابل سوق الهال الجديد', text: 'هاتف: ‎+963 991 969 313' },
  { cat: 'food', name: 'مطعم برج اللحوم', where: 'قبل جامع فاطمة الزهراء بـ30 متر', text: 'مطعم لحوم ومشاوي.' },
  { cat: 'health', name: 'مشفى الباب الوطني', where: 'المحلق الغربي', text: 'مشفى حكومي عام تأسس عام 2018، فيه 200 سرير و8 غرف عمليات و29 وحدة عناية مركزة، وخدماته مجانية مع طوارئ على مدار الساعة.' },
  { cat: 'health', name: 'مشفى السلام', where: 'مدينة الباب', text: 'مشفى عام بيشتغل على مدار الساعة.' },
]

export const mapLink = (name) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} الباب حلب`)}`
