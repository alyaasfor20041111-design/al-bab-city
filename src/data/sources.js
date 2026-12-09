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
]

export const sourcesOf = (ids) => sources.filter((s) => ids.includes(s.id))
