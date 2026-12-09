import fatimaMosque from '../assets/images/fatima-mosque.jpg'
import minaretMosque from '../assets/images/minaret-mosque.jpg'
import goldDomeMosque from '../assets/images/gold-dome-mosque.jpg'
import peoplesPark from '../assets/images/peoples-park.jpg'
import publicGarden from '../assets/images/public-garden.jpg'
import martyrsGarden from '../assets/images/martyrs-garden.jpg'

export const cityCenter = [36.3725, 37.5178]

export const facts = [
  { icon: 'route', value: 38, unit: 'كم', label: 'عن مدينة حلب', note: 'باتجاه الشمال الشرقي' },
  { icon: 'flag', value: 30, unit: 'كم', label: 'عن الحدود التركية', note: 'باتجاه الشمال' },
  { icon: 'users', value: 63069, unit: 'نسمة', label: 'عدد السكان', note: 'حسب تعداد 2004' },
  { icon: 'mountain', value: 534, unit: 'م', label: 'جبل الشيخ عقيل', note: 'المدينة على سفحه الشرقي' },
]

export const landmarkTypes = ['الكل', 'مساجد', 'أسواق', 'آثار', 'حدائق وطبيعة']

const allLandmarks = [
  { id: 'fatima', where: 'مدينة الباب', slug: 'fatima-al-zahraa', group: 'مساجد', type: 'مسجد', name: 'جامع السيدة فاطمة الزهراء', image: fatimaMosque, text: 'واجهة حجرية مزخرفة بثلاث بوابات مقنطرة ولوحة باسم الجامع بخط ذهبي.' },
  { id: 'minaret', where: 'مدينة الباب', group: 'مساجد', type: 'مسجد', name: null, image: minaretMosque, text: 'جامع بمئذنة حجرية مربعة على أحد شوارع المدينة.' },
  { id: 'gold-dome', where: 'مدينة الباب', group: 'مساجد', type: 'مسجد', name: null, image: goldDomeMosque, text: 'جامع بقبة ذهبية ومئذنة عالية بتبيّن من بعيد.' },
  { id: 'great-mosque', where: 'البلدة القديمة', group: 'مساجد', type: 'مسجد', name: 'الجامع الكبير (الأموي)', icon: 'dome', text: 'جامع أثري بالبلدة القديمة، من أكبر صروح المدينة التاريخية وأهمها.' },
  { id: 'covered-souq', where: 'البلدة القديمة', group: 'أسواق', type: 'سوق', name: 'السوق المسقوف', icon: 'souq', text: 'أقدم أسواق المدينة، عمره أكتر من 250 سنة، وفيه أكتر من 200 محل.' },
  { id: 'hal-souq', where: 'المنطقة الشرقية', group: 'أسواق', type: 'سوق', name: 'سوق الهال', icon: 'souq', text: 'افتتح بثمانينيات القرن الماضي، وفيه حوالي 285 محل للخضار والفواكه.' },
  { id: 'marto-souq', where: 'المنطقة الشمالية', group: 'أسواق', type: 'سوق', name: 'سوق ساحة مرطو', icon: 'souq', text: 'سوق بالمنطقة الشمالية من المدينة.' },
  { id: 'batnan', where: 'شمال المدينة', group: 'آثار', type: 'أثر', name: 'تل بطنان', icon: 'tell', text: 'تل أثري بشمال المدينة، فيه لقى من العهدين الحثي والآرامي.' },
  { id: 'paved-road', where: 'شمال المدينة', group: 'آثار', type: 'أثر', name: 'الطريق المرصوف', icon: 'road', text: 'بقايا طريق بشمال المدينة، يُرجَّح إنها من العهد الروماني.' },
  { id: 'public-garden', where: 'مدينة الباب', group: 'حدائق وطبيعة', type: 'حديقة', name: 'الحديقة العامة', image: publicGarden, text: 'حديقة بمدخل مقنطر أخضر وذهبي جنب دوّار.' },
  { id: 'martyrs-garden', where: 'مدينة الباب', group: 'حدائق وطبيعة', type: 'حديقة', name: 'حديقة الشهداء', image: martyrsGarden, text: 'حديقة على شارع رئيسي، وقريبة منها مئذنتين بيبيّنوا من الشارع.' },
  { id: 'peoples-park', where: 'مدينة الباب', group: 'حدائق وطبيعة', type: 'حديقة', name: 'حديقة الشعب', image: peoplesPark, text: 'حديقة عامة بمدخل على شكل قوس، وجنبها دوّار بنصب حجري.' },
  { id: 'aqil', where: 'غرب المدينة', group: 'حدائق وطبيعة', type: 'طبيعة', name: 'جبل الشيخ عقيل', icon: 'mountain', text: 'جبل ارتفاعه 534 م، والمدينة على سفحه الشرقي.' },
]

export const landmarks = allLandmarks.filter((l) => l.name)

export const landmarksOf = (group) => (group === landmarkTypes[0] ? landmarks : landmarks.filter((l) => l.group === group))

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
  { id: 'health', label: 'الصحة', tag: 'صحة' },
]

const services = [
  { id: 'bawabat-halab', cat: 'food', name: 'مطعم ومنتزه بوابة حلب', where: 'المحلق الغربي، مقابل مشفى الباب الوطني', text: 'مطعم ومنتزه فيه ألعاب للأطفال.' },
  { id: 'al-waseem', cat: 'food', name: 'مطعم الوسيم', where: 'طريق حلب، مقابل سوق الهال الجديد', phone: '+963991969313' },
  { id: 'burj-al-luhoom', cat: 'food', name: 'مطعم برج اللحوم', where: 'قبل جامع فاطمة الزهراء بـ30 متر' },
  { id: 'national-hospital', cat: 'health', name: 'مشفى الباب الوطني', where: 'المنطقة الغربية', text: 'مشفى حكومي افتُتح سنة 2006 بسعة 200 سرير، وفيه مركز لغسيل الكلى.' },
  { id: 'al-salam', cat: 'health', name: 'مشفى السلام الجراحي', where: 'مدينة الباب', text: 'مشفى للجراحة العامة والنسائية والتوليد.' },
  { id: 'health-centre', cat: 'health', name: 'مركز الباب الصحي', where: 'مدينة الباب', text: 'مركز رعاية صحية أولية فيه عيادة خارجية عامة ومتابعة لنمو الأطفال، بالتنسيق مع وزارة الصحة.' },
  { id: 'mental-health', cat: 'health', name: 'مركز الباب للصحة النفسية', where: 'مدينة الباب', text: 'مركز متخصص بالصحة النفسية، فيه قسم إقامة للمرضى.' },
]

export const places = [...landmarks.map((l) => ({ ...l, cat: l.group === 'أسواق' ? 'market' : 'land' })), ...services]

export const placesOf = (cat) => (cat === 'all' ? places : places.filter((p) => p.cat === cat))

export const tagOf = Object.fromEntries(categories.map((c) => [c.id, c.tag]))

export const mapLink = (name) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} الباب حلب`)}`
