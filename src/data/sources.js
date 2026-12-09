export const sources = [
  { id: 'yaqut', title: 'معجم البلدان', by: 'ياقوت الحموي', note: 'التسمية ووصف المدينة وأسواقها' },
  { id: 'jubayr', title: 'رحلة ابن جبير', by: 'ابن جبير', note: 'ذكر المدينة بطريق رحلته' },
  { id: 'discover', title: 'مدينة الباب', by: 'اكتشف سورية', url: 'https://discover-syria.com/bank/5935', note: 'الموقع، تل بطنان، الطريق المرصوف، أصل التسمية' },
  { id: 'wiki', title: 'الباب (حلب)', by: 'ويكيبيديا', url: 'https://ar.wikipedia.org/wiki/الباب_(حلب)', note: 'الأحياء، الاقتصاد، الجامع الكبير، السوق المسقوف وأقسامه، سوق ساحة مرطو، جبل الشيخ عقيل' },
  { id: 'sham', title: 'الباب، حاضرة ريف حلب الشرقي', by: 'الشام المباركة', url: 'https://syrianoornet.syrianoor.com/article/55', note: 'الفتح، الألبان والأجبان، حرفة الحدادة' },
  { id: 'sy24', title: 'السوق المسقوف الأثري في مدينة الباب', by: 'SY24', url: 'https://www.sy-24.com/17188/', note: 'عمر السوق وعدد محلاته وترميمه' },
  { id: 'enab-hal', title: 'سوق الهال ينشط شمالي حلب', by: 'عنب بلدي', url: 'https://www.enabbaladi.net/253287/', note: 'تاريخ سوق الهال وعدد محلاته' },
  { id: 'enab-mosque', title: 'ترميم المسجد الكبير في مدينة الباب', by: 'عنب بلدي', url: 'https://www.enabbaladi.net/284818/', note: 'مكانة الجامع الكبير وترميمه سنة 2019' },
  { id: 'hikma', title: 'الباب (حلب)', by: 'دار الحكمة', url: 'https://daralhikma.org/index.php?title=الباب_(حلب)', note: 'البعد عن الحدود وعدد السكان' },
  { id: 'aksalser', title: 'في مشفى «الباب الوطني» بحلب', by: 'عكس السير', url: 'https://aksalser.com/?ar=457893033&id=455849791466c856a03ed879fca58550&page=view_articles', note: 'افتتاح المشفى الوطني سنة 2006 وعدد أسرّته' },
  { id: 'alameen', title: 'محطة تنقية المياه في مركز غسيل الكلى بمشفى الباب الوطني', by: 'منظمة الأمين', url: 'https://alameen.ngo/ar/محطة-تنقية-المياه-في-مركز-غسيل-الكلى-بم/', note: 'مركز غسيل الكلى بالمشفى الوطني' },
  { id: 'who', title: 'كيف يساعد العاملون الصحيون المجتمعيون العائلات في مدينة الباب', by: 'منظمة الصحة العالمية', url: 'https://www.emro.who.int/ar/press-releases/2025-arabic/how-community-health-workers-help-families-in-al-bab-monitor-their-childrens-growth.html', note: 'خدمات مركز الباب الصحي' },
  { id: 'uossm', title: 'مركز الباب للصحة النفسية', by: 'اتحاد منظمات الرعاية الطبية والإغاثة (UOSSM)', url: 'https://uossm.org/ar/facilities/مركز-الباب-للصحة-النفسية', note: 'خدمات المركز' },
  { id: 'lokman', title: 'أرقام المشافي', by: 'دليل المشافي في سوريا', url: 'http://www.lokmanafrin.com/h%20almashafi.htm', note: 'اختصاص مشفى السلام الجراحي' },
  { id: 'guru', title: 'مطاعم الباب', by: 'Restaurant Guru', url: 'https://es.restaurantguru.com/Al-Bab', note: 'مطعم الوسيم' },
]

export const sourcesOf = (ids) => sources.filter((s) => ids.includes(s.id))
